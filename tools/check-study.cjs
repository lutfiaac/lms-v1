/* Chrome UI regression against the backend's real HTTP handler and SQL in PGlite. */
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { createHash, randomBytes } = require('node:crypto');
const fs = require('node:fs');
const { createRequire } = require('node:module');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const root = path.resolve(__dirname, '..');
const backend = path.resolve(process.env.STUDY_BACKEND_DIR || path.join(root, '../lmsku-testing'));
const backendRequire = createRequire(path.join(backend, 'package.json'));
const { require: requireTs } = backendRequire('tsx/cjs/api');
const { PGlite } = backendRequire('@electric-sql/pglite');
const { handleStudyRequest } = requireTs(path.join(backend, 'src/study/http.ts'), __filename);
const { inviteToken } = requireTs(path.join(backend, 'src/study/tokens.ts'), __filename);
const api = 'https://lmsku-testing.vercel.app/api/study/';
const redesign = 'https://lmsku-v1.vercel.app';
const key = randomBytes(32);
const adminToken = randomBytes(32).toString('hex');
const database = new PGlite();
const requests = [];
const port = Number(process.env.TEST_PORT || 8128);
const origin = `http://localhost:${port}`;
const artifacts = path.join(root, 'tmp', 'study-' + Date.now());
let dropResponseFor;
let nextPreparationGate;
let shortenDeadlineOnStart = false;

async function initializeDatabase() {
  process.env.STUDY_TOKEN_KEY = key.toString('hex');
  process.env.STUDY_ADMIN_TOKEN = adminToken;
  await database.exec('create role anon; create role authenticated; create role service_role bypassrls');
  const migration = path.join(backend, 'supabase/migrations/20261202090000_create_study.sql');
  await database.exec(fs.readFileSync(migration, 'utf8'));
}

async function rpc(name, args) {
  const values = Object.entries(args);
  const parameters = values.map(([arg], index) => `${arg} => $${index + 1}`).join(', ');
  const result = await database.query(`select public.${name}(${parameters}) as value`,
    values.map(([arg, value]) => arg === 'p_payload' ? JSON.stringify(value) : value));
  return result.rows[0].value;
}

async function serveApi(request) {
  const route = request.url.slice(api.length).split('?')[0];
  const segments = route.split('/');
  const headers = new Headers(request.headers);
  if (headers.has('origin')) headers.set('Origin', redesign);
  const body = request.postData;
  const options = { method: request.method, headers, body };
  if (request.method !== 'OPTIONS') requests.push({ route, body });
  if (route === 'attempts' && request.method === 'POST' && nextPreparationGate) {
    const gate = nextPreparationGate;
    nextPreparationGate = undefined;
    await gate;
  }
  let response = await handleStudyRequest(new Request(request.url, options), segments, rpc);
  if (shortenDeadlineOnStart && request.method === 'POST' && segments.at(-1) === 'start' && response.ok) {
    shortenDeadlineOnStart = false;
    await database.query(`
      update study_attempts
      set prepared_at = clock_timestamp() - interval '300 sec',
          started_at = clock_timestamp() - interval '297 sec'
      where id = $1`, [segments[1]]);
    response = await handleStudyRequest(new Request(api + segments.slice(0, 2).join('/'), { headers }),
      segments.slice(0, 2), rpc);
  }
  return response;
}

async function storedAttempts(code) {
  const result = await database.query(`
    select task, status, cohort, variant, started_at, finished_at, duration_ms,
           event_count, evidence, verification_status, study_attempts.id
    from study_attempts join study_participants on participant_id = study_participants.id
    where participant_code = $1 order by task`, [code]);
  return result.rows;
}

function invitation(code, includeIdentity = true) {
  const token = inviteToken(key, 'internal', 'redesign', code);
  const fragment = new URLSearchParams({ invite: token });
  if (includeIdentity) {
    fragment.set('participantCode', code);
    fragment.set('cohort', 'internal');
  }
  return '/?study=1#' + fragment;
}

async function run() {
  await initializeDatabase();
  fs.mkdirSync(artifacts, { recursive: true });
  const chromePath = process.env.CHROME_PATH
    || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const server = spawn(process.execPath, [path.join(__dirname, 'serve.cjs')], {
    env: { ...process.env, PORT: String(port) }, windowsHide: true, stdio: 'pipe',
  });
  const chrome = spawn(chromePath, [
    '--headless=new', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0',
    '--window-size=1440,960', `--user-data-dir=${path.join(artifacts, 'profile')}`, 'about:blank',
  ], { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] });

  let socket;
  let session;
  let nextCommand = 0;
  const pending = new Map();
  const errors = [];

  function send(method, params = {}, sessionId = session) {
    return new Promise((resolve, reject) => {
      const id = ++nextCommand;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params, ...(sessionId && { sessionId }) }));
    });
  }

  async function respond({ requestId, request }) {
    const response = await serveApi(request);
    if (request.method !== 'OPTIONS' && request.url.endsWith('/' + dropResponseFor)) {
      assert(response.ok);
      dropResponseFor = undefined;
      await send('Fetch.failRequest', { requestId, errorReason: 'ConnectionReset' });
      return;
    }
    const headers = new Headers(response.headers);
    if (headers.get('access-control-allow-origin') === redesign) {
      headers.set('Access-Control-Allow-Origin', origin);
    }
    await send('Fetch.fulfillRequest', {
      requestId,
      responseCode: response.status,
      responseHeaders: [...headers].map(([name, value]) => ({ name, value })),
      body: Buffer.from(await response.arrayBuffer()).toString('base64'),
    });
  }

  async function evaluate(expression) {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error('Browser evaluation failed: ' + expression);
    return result.result.value;
  }

  async function until(expression) {
    for (let attempt = 0; attempt < 150; attempt += 1) {
      if (errors.length) throw new Error(errors[0]);
      try {
        if (await evaluate(expression)) return;
      } catch (error) {
        if (!/Cannot find context|Execution context was destroyed|Inspected target navigated/.test(error.message)) {
          throw error;
        }
      }
      await delay(100);
    }
    const page = await evaluate(`({
      search: location.search,
      route: location.hash.startsWith('#/') ? location.hash : '',
      state: document.readyState,
      open: document.querySelector('.study-dialog')?.open,
      dialog: document.querySelector('.study-dialog')?.innerText,
      tracking: window.LMSStudy?.tracking,
    })`);
    throw new Error('Timed out: ' + expression + '\n' + JSON.stringify(page)
      + '\nAPI routes: ' + requests.map(({ route }) => route.replace(/attempts\/[^/]+/, 'attempts/{id}')).join(', '));
  }

  async function click(selector) {
    const locate = `(async () => {
      const element = document.querySelector(${JSON.stringify(selector)});
      if (!element) return null;
      element.scrollIntoView({ block: 'center', behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      if (!element.isConnected) return null;
      const rect = element.getBoundingClientRect();
      const point = { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
      return element.contains(document.elementFromPoint(point.x, point.y)) ? point : null;
    })()`;
    let point;
    for (let wait = 0; !point && wait < 30; wait += 1) {
      point = await evaluate(locate);
      if (!point) await delay(50);
    }
    assert(point, 'Control cannot receive a click: ' + selector);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', ...point, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...point, button: 'left', clickCount: 1 });
  }

  async function open(route) {
    const url = new URL(route, origin);
    await send('Page.navigate', { url: url.href });
    await until('document.readyState === "complete" && !!window.MarketIntermediateLearning'
      + ' && location.search === ' + JSON.stringify(url.search));
  }

  async function reload() {
    await send('Page.reload');
    await until('document.readyState === "complete" && !!window.MarketIntermediateLearning');
  }

  async function task(number, progress) {
    await until(`document.querySelector('.study-dialog[open] h2')?.textContent.startsWith('Tugas ${number} ·')`);
    assert.equal(await evaluate('location.hash'), '#/Dashboard');
    assert.equal(await evaluate('LMSLearning.getState().completed.length'), progress);
    assert.equal(await evaluate('document.querySelector(".study-controls").hidden'), true);
    const minutes = number === 3 ? 3 : 5;
    const copy = await evaluate('document.querySelector(".study-dialog").textContent');
    assert(copy.includes(`Batas waktu ${minutes} menit.`));
    assert(!copy.includes('**'));
    assert.equal(await evaluate('document.querySelectorAll(".study-dialog p strong").length'), number === 1 ? 3 : 2);
  }

  async function startTask() {
    await click('.study-primary');
    await until('window.LMSStudy?.tracking && !document.querySelector(".study-dialog[open]")');
    assert.equal(await evaluate('document.querySelector(".study-controls").innerText'), 'Menyerah');
  }

  async function taskCompleted(number, participantCode) {
    await until(`document.querySelector('.study-dialog[open] h2')?.textContent === 'Tugas ${number} selesai'`);
    assert.equal(await evaluate('document.querySelector(".study-dialog button").textContent'), 'Lanjutkan');
    assert.equal(await evaluate('LMSStudy.tracking'), false);
    assert.equal(await evaluate('document.querySelector(".study-controls").hidden'), true);
    const attempts = await storedAttempts(participantCode);
    assert.equal(attempts.length, number);
    assert.equal(attempts.at(-1).status, 'success');
    return attempts;
  }

  async function quiz() {
    await until('!!document.querySelector("#learning-quiz")');
    for (let question = 0; question < 4; question += 1) {
      await click(`#learning-quiz input[name="q${question}"][value="0"]`);
    }
    await click('#learning-quiz button[type="submit"]');
  }

  async function completeMaterial(index) {
    await until('!!document.querySelector("#lesson-reading")');
    await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 520, y: 330, deltaX: 0, deltaY: 170 });
    await until(`window.LMSLearning?.status('materi-${index}') === 'Completed'
      || document.querySelector('.study-dialog[open]')`);
  }

  try {
    const debuggerUrl = await new Promise((resolve, reject) => {
      let output = '';
      chrome.stderr.on('data', chunk => {
        output += chunk;
        const match = output.match(/DevTools listening on (ws:\/\/\S+)/);
        if (match) resolve(match[1]);
      });
      chrome.on('error', reject);
      setTimeout(() => reject(new Error('Chrome startup timed out')), 15000).unref();
    });
    socket = new globalThis.WebSocket(debuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve, { once: true });
      socket.addEventListener('error', reject, { once: true });
    });
    socket.addEventListener('message', ({ data }) => {
      const message = JSON.parse(data);
      if (message.id) {
        const command = pending.get(message.id);
        pending.delete(message.id);
        if (message.error) command.reject(new Error(message.error.message));
        else command.resolve(message.result);
      }
      if (message.method === 'Fetch.requestPaused') {
        void respond(message.params).catch(error => errors.push(error.message));
      }
      if (message.method === 'Runtime.exceptionThrown') {
        errors.push(message.params.exceptionDetails.exception?.description || 'Browser exception');
      }
    });
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' }, null);
    session = (await send('Target.attachToTarget', { targetId, flatten: true }, null)).sessionId;
    await send('Runtime.enable');
    await send('Page.enable');
    await send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    await send('Fetch.enable', { patterns: [{ urlPattern: api + '*' }] });
    await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: artifacts }, null);

    await open('/');
    const normalKey = await evaluate('LMSLearning.key');
    const normalData = await evaluate('localStorage.getItem(LMSLearning.key)');
    assert.equal(await evaluate('!!window.LMSStudy || !!document.querySelector(".study-dialog")'), false);
    for (const [number, progress] of [[1, 0], [2, 5], [3, 12]]) {
      await open('/?task=' + number + '&run=study-regression');
      assert.equal(await evaluate('!!window.LMSStudy || !!document.querySelector(".study-dialog")'), false);
      assert.equal(await evaluate('LMSLearning.getState().completed.length'), progress);
    }
    await open('/?study=1');
    await until('document.querySelector("#study-title")?.textContent === "Undangan diperlukan"');
    assert.equal(requests.length, 0);

    await open(invitation('TEST01'));
    await task(1, 0);
    assert.equal(await evaluate('location.href.includes("invite")'), false);
    assert.equal((await storedAttempts('TEST01'))[0].started_at, null);
    const firstId = (await storedAttempts('TEST01'))[0].id;
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await task(1, 0);
    await reload();
    await task(1, 0);
    assert.equal((await storedAttempts('TEST01'))[0].id, firstId);
    assert.equal(requests.some(({ route }) => route.endsWith('/start')), false);

    dropResponseFor = 'start';
    await click('.study-primary');
    await until('!!document.querySelector(".study-error")');
    const startedAt = (await storedAttempts('TEST01'))[0].started_at;
    await startTask();
    assert.deepEqual((await storedAttempts('TEST01'))[0].started_at, startedAt);
    await click('[data-nav="modules"]');
    await until('document.querySelector(\'[data-nav="modules"][aria-current]\') !== null');
    await click('#available [data-module="Pasar Modal"] .catalog-action');
    await click('[data-level="basic"] .stage-action');
    await click('.learning-next a');
    dropResponseFor = 'events';
    await click('.video-center-play');
    await until('document.querySelector(".study-sync-message").textContent.includes("belum tersinkron")');
    assert.equal(await evaluate('LMSLearning.status("video")'), 'Completed');
    const firstEvent = requests.find(({ route }) => route.endsWith('/events'));
    await reload();
    await until('window.LMSStudy?.tracking && !document.querySelector(".study-dialog[open]")');
    await until(`!JSON.parse(localStorage.getItem('lmsku:study:evidence:${firstId}'))?.pending`);
    assert.equal(await evaluate('location.hash'), '#/Activity/detail?type=video');
    const retry = requests.filter(({ route }) => route.endsWith('/events')).at(-1);
    assert.deepEqual(JSON.parse(retry.body), JSON.parse(firstEvent.body));
    assert.equal((await storedAttempts('TEST01'))[0].event_count, 1);
    await click('.lesson-next');
    await quiz();
    for (let index = 0; index < 3; index += 1) {
      await click('.lesson-next');
      await completeMaterial(index);
    }
    const acknowledgedLater = await taskCompleted(1, 'TEST01');
    await reload();
    assert.deepEqual(await taskCompleted(1, 'TEST01'), acknowledgedLater);
    const preparation = Promise.withResolvers();
    nextPreparationGate = preparation.promise;
    await click('.study-primary');
    await until('document.querySelector(".study-dialog button")?.disabled');
    assert.equal(await evaluate('document.querySelector("#study-title").textContent'), 'Tugas 1 selesai');
    assert.equal(await evaluate('document.querySelector(".study-dialog button").textContent'), 'Menyiapkan…');
    preparation.resolve();
    await task(2, 5);
    console.log('PASS T1 actual UI, prepared/running reload, idempotent replay, and success notice before T2');

    await startTask();
    await click('.accessed-grid [data-module="Pasar Modal"] .module-action');
    for (let index = 3; index < 9; index += 1) {
      await completeMaterial(index);
      await click('.lesson-next');
    }
    await quiz();
    await taskCompleted(2, 'TEST01');
    await click('.study-primary');
    await task(3, 12);
    const expectedT2 = ['materi_4', 'materi_5', 'materi_6', 'materi_7', 'materi_8', 'materi_9',
      'post_test', 'module_completed'];
    assert.deepEqual(Object.keys((await storedAttempts('TEST01'))[1].evidence).sort(), expectedT2.sort());
    console.log('PASS T2 Lanjutkan Belajar, 5/12 seed and only new activity/module evidence');

    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    const screenshot = await send('Page.captureScreenshot');
    fs.writeFileSync(path.join(artifacts, 'instructions-mobile.png'), Buffer.from(screenshot.data, 'base64'));
    await send('Emulation.clearDeviceMetricsOverride');
    await startTask();
    await click('[data-nav="certificates"]');
    await until('!!document.querySelector("#open-certificate")');
    assert.equal(await evaluate('document.querySelector("#certificate-results .certificate-card").dataset.certificate'),
      'pasar-modal-basic');
    assert.equal((await storedAttempts('TEST01'))[2].event_count, 0);
    await click('[data-certificate="pasar-modal-basic"] .certificate-download');
    await taskCompleted(3, 'TEST01');
    await click('.study-primary');
    await until('document.querySelector("#study-title")?.textContent === "Pengujian selesai"');
    const pdfPath = path.join(artifacts, 'sertifikat-pasar-modal-basic.pdf');
    for (let wait = 0; !fs.existsSync(pdfPath) && wait < 30; wait += 1) await delay(100);
    const pdf = fs.readFileSync(pdfPath);
    const successful = await storedAttempts('TEST01');
    assert.deepEqual(successful.map(row => row.status), ['success', 'success', 'success']);
    assert.deepEqual(successful.map(row => row.event_count), [5, 8, 1]);
    assert(successful.every(row => row.cohort === 'internal' && row.variant === 'redesign'
      && row.started_at && row.finished_at && Number.isInteger(row.duration_ms) && row.duration_ms >= 0));
    assert.equal(successful[2].verification_status, 'client_pdf_checked');
    assert.equal(successful[2].evidence.pdf.sha256, createHash('sha256').update(pdf).digest('hex'));
    await reload();
    await until('document.querySelector("#study-title")?.textContent === "Pengujian selesai"');
    assert.deepEqual(await storedAttempts('TEST01'), successful);
    console.log('PASS T3 real PDF, backend durations, final screen and terminal reload');

    await open(invitation('TEST02', false));
    await until('document.querySelector("#study-title")?.textContent === "Identifikasi peserta"');
    await evaluate(`document.querySelector('[name="participantCode"]').value = 'test02';
      document.querySelector('[name="cohort"]').value = 'internal'`);
    await click('.study-primary');
    await task(1, 0);
    await startTask();
    await click('.study-controls button:last-child');
    await click('.study-actions button:first-child');
    assert.equal(await evaluate('LMSStudy.tracking'), true);
    await click('.study-controls button:last-child');
    dropResponseFor = 'complete';
    await click('.study-actions button:last-child');
    await until('document.querySelector("#study-title")?.textContent === "Hasil tugas belum terkonfirmasi"');
    await reload();
    await task(2, 5);
    assert.equal((await storedAttempts('TEST02'))[0].status, 'failed');
    shortenDeadlineOnStart = true;
    await startTask();
    await click('.study-controls button:last-child');
    await task(3, 12);
    assert.equal(await evaluate('document.querySelector(".study-dialog").textContent.includes("Waktu Tugas 2 habis")'), true);
    assert.equal((await storedAttempts('TEST02'))[1].duration_ms, 300000);
    assert(requests.some(({ route }) => route.endsWith('/timeout')));
    await reload();
    await task(3, 12);
    await startTask();
    await click('[data-nav="certificates"]');
    await click('#open-certificate');
    await taskCompleted(3, 'TEST02');
    await send('Page.bringToFront');
    await click('.study-primary');
    await until('document.querySelector("#study-title")?.textContent === "Pengujian selesai"');
    const outcomes = await storedAttempts('TEST02');
    assert.deepEqual(outcomes.map(row => row.status), ['failed', 'timeout', 'success']);
    assert.equal(outcomes[2].verification_status, 'link_opened');
    assert((await send('Target.getTargets', {}, null)).targetInfos.some(target =>
      target.url.endsWith('/assets/sertifikat-pasar-modal-basic.pdf')));
    console.log('PASS token-only invitation, cancel/confirm surrender, timeout in dialog and actual certificate tab');

    for (const cohort of ['research', 'internal']) {
      const response = await handleStudyRequest(new Request(api + 'admin/export?cohort=' + cohort, {
        headers: { Authorization: 'Bearer ' + adminToken },
      }), ['admin', 'export'], rpc);
      assert.equal(response.status, 200);
      assert.equal((await response.text()).includes('TEST01'), cohort === 'internal');
    }
    await open('/');
    assert.equal(await evaluate('LMSLearning.key'), normalKey);
    assert.equal(await evaluate('localStorage.getItem(LMSLearning.key)'), normalData);
    assert.deepEqual(errors, []);
    console.log('PASS internal/research export separation and normal progress isolation');
    console.log('Artifacts: ' + artifacts);
  } finally {
    if (socket?.readyState === globalThis.WebSocket.OPEN) {
      await send('Browser.close', {}, null).catch(() => {});
      socket.close();
    }
    chrome.kill();
    server.kill();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => database.close());
