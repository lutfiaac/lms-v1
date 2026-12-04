/* Browser regression check. Uses an isolated Chrome profile and Node 22+ CDP. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const root=path.resolve(__dirname,'..'),port=Number(process.env.TEST_PORT||8127);
const base=`http://localhost:${port}`,artifacts=path.join(root,'tmp','task-modes-'+Date.now());
fs.mkdirSync(artifacts,{recursive:true});
const chromePath=process.env.CHROME_PATH||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const server=spawn(process.execPath,[path.join(__dirname,'serve.cjs')],{env:{...process.env,PORT:String(port)},windowsHide:true,stdio:'pipe'});
const chrome=spawn(chromePath,['--headless=new','--no-first-run','--no-default-browser-check','--remote-debugging-port=0',`--user-data-dir=${path.join(artifacts,'profile')}`,'about:blank'],{windowsHide:true,stdio:['ignore','ignore','pipe']});
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let socket,counter=0,sessionId;const pending=new Map(),errors=[];
function send(method,params={},session=sessionId){return new Promise((resolve,reject)=>{const id=++counter;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params,...(session?{sessionId:session}:{})}));});}
async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;}
async function until(expression){for(let i=0;i<200;i++){if(await evaluate(expression))return;await delay(100);}throw Error('Timed out: '+expression);}
async function open(route){await send('Page.navigate',{url:base+route});await until(`location.href===${JSON.stringify(base+route)} || (document.readyState==='complete' && !!window.LMSLearning)`);await until(`document.readyState==='complete' && !!window.MarketIntermediateLearning && document.querySelector('#app').children.length>0`);}
async function check(label,action){await action();console.log('PASS '+label);}
async function state(){return evaluate('LMSLearning.getState()');}
async function route(hash){await evaluate(`location.hash=${JSON.stringify(hash)}`);await delay(150);}
async function submitQuiz(){await evaluate(`document.querySelectorAll('#learning-quiz fieldset').forEach(field=>field.querySelector('input').click());document.querySelector('#learning-quiz').requestSubmit()`);}
(async()=>{
 try{
  const wsUrl=await new Promise((resolve,reject)=>{let output='';chrome.stderr.on('data',chunk=>{output+=chunk;const found=output.match(/DevTools listening on (ws:\/\/\S+)/);if(found)resolve(found[1]);});chrome.on('error',reject);setTimeout(()=>reject(Error('Chrome startup timeout')),15000).unref();});
  socket=new WebSocket(wsUrl);await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
  socket.addEventListener('message',event=>{const msg=JSON.parse(event.data);if(msg.id){const p=pending.get(msg.id);pending.delete(msg.id);msg.error?p.reject(Error(msg.error.message)):p.resolve(msg.result);}if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails);});
  const {targetId}=await send('Target.createTarget',{url:'about:blank'},null);
  sessionId=(await send('Target.attachToTarget',{targetId,flatten:true},null)).sessionId;
  await send('Runtime.enable');await send('Page.enable');
  await send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:artifacts},null);
  await open('/');
  await check('normal progress baseline',async()=>{await evaluate(`LMSLearning.complete('video')`);assert.equal((await state()).completed.length,1);});
  const normalKey=await evaluate('LMSLearning.key'),normalData=await evaluate(`localStorage.getItem(LMSLearning.key)`);
  for(const [task,count] of [[1,0],[2,5],[3,12]])await check(`task ${task}: ${count}/12, dashboard and certificate state`,async()=>{
   await open(`/?task=${task}&run=browser-${task}#/Activity/detail?materi=4`);
   assert.equal(await evaluate('location.hash'),'#/Dashboard');assert.equal((await state()).completed.length,count);
   assert.equal((await state()).certificateAvailable,task===3);
   assert.equal(await evaluate(`availableCertificates().some(c=>c.id==='pasar-modal-basic')`),task===3);
   const expectedCertificates=task===3?2:1;
   assert.equal(await evaluate(`Number(document.querySelector('.metric-certificates b').textContent)`),expectedCertificates);
   assert.equal(await evaluate(`document.querySelector('.metric-certificates').getAttribute('aria-label')`),`Lihat ${expectedCertificates} sertifikat saya`);
   assert.equal(await evaluate(`certificateSummary()`),`${expectedCertificates} sertifikat tersedia`);
   if(task===2){assert.equal(await evaluate(`document.querySelector('[data-module="Pasar Modal"] .module-action').getAttribute('href')`),'#/Activity/detail?materi=3');assert.equal(await evaluate(`moduleProgress(3).percent`),42);}
  });
  await check('T3 certificate view and real PDF download',async()=>{
   await route('#/Dashboard/sertifikat');
   assert.equal(await evaluate(`document.querySelector('#certificate-results .certificate-card').dataset.certificate`),'pasar-modal-basic');
   const view=await evaluate(`document.querySelector('[data-certificate="pasar-modal-basic"] .certificate-view').getAttribute('href')`);
   assert.match(view,/sertifikat-pasar-modal-basic\.pdf/);
   await evaluate(`document.querySelector('[data-certificate="pasar-modal-basic"] .certificate-download').click()`);
   const pdf=path.join(artifacts,'sertifikat-pasar-modal-basic.pdf');
   for(let i=0;i<100&&!fs.existsSync(pdf);i++)await delay(100);
   assert.equal(fs.readFileSync(pdf).subarray(0,5).toString(),'%PDF-');
  });
  await check('T1 video, quiz and material advance with existing UI',async()=>{
   await open('/?task=1&run=browser-1');await route('#/Activity/detail?type=video');
   await evaluate(`document.querySelector('.video-center-play').click()`);
   await until(`LMSLearning.status('video')==='Completed'`);
   await route('#/Activity/detail?type=pretest');await submitQuiz();
   for(let i=0;i<3;i++){await route('#/Activity/detail?materi='+i);await until(`LMSLearning.status('materi-${i}')==='Completed'`);}
   assert.equal((await state()).completed.length,5);
  });
  await check('T1 reload keeps page and progress',async()=>{
   await send('Page.reload');await delay(300);await until(`document.readyState==='complete' && !!window.MarketIntermediateLearning`);
   assert.equal((await state()).completed.length,5);assert.equal(await evaluate('location.hash'),'#/Activity/detail?materi=2');
  });
  await check('T2 resumes independently and completes through Post Test',async()=>{
   await open('/?task=2&run=browser-2');assert.equal((await state()).completed.length,5);
   for(let i=3;i<9;i++){await route('#/Activity/detail?materi='+i);await until(`LMSLearning.status('materi-${i}')==='Completed'`);}
   await route('#/Activity/detail?type=posttest');await submitQuiz();assert.equal((await state()).completed.length,12);assert.equal((await state()).certificateAvailable,true);
   await route('#/Dashboard/sertifikat');
   assert.equal(await evaluate(`document.querySelector('#certificate-results .certificate-card').dataset.certificate`),'keuangan-syariah-basic');
  });
  await check('new run and explicit reset restore initial state for all courses',async()=>{
   await open('/?task=2&run=new-attempt');assert.equal((await state()).completed.length,5);
   await evaluate(`LMSLearning.complete('materi-3');SyariahLearning.start('basic','video');MarketIntermediateLearning.start('intermediate','video')`);
   const syariahKey=await evaluate(`SyariahLearning.key('basic')`);
   await open('/?task=2&run=new-attempt&reset=1');assert.equal((await state()).completed.length,5);
   assert.equal(await evaluate(`localStorage.getItem(${JSON.stringify(syariahKey)})`),null);
   assert.equal(await evaluate(`location.search.includes('reset=')`),false);
  });
  await check('task-only URL survives reload; fresh tab session gets new attempt',async()=>{
   await open('/?task=2');const key=await evaluate('LMSLearning.key');await evaluate(`LMSLearning.complete('materi-3')`);
   await open('/?task=2');assert.equal((await state()).completed.length,6);assert.equal(await evaluate('LMSLearning.key'),key);
   await evaluate('sessionStorage.clear()');await open('/?task=2');assert.equal((await state()).completed.length,5);assert.notEqual(await evaluate('LMSLearning.key'),key);
  });
  await check('normal data unchanged after all tasks, even reset without task',async()=>{
   await open('/?reset=1');assert.equal(await evaluate('LMSLearning.key'),normalKey);assert.equal(await evaluate('localStorage.getItem(LMSLearning.key)'),normalData);
  });
  assert.deepEqual(errors,[]);console.log('PASS no uncaught JavaScript errors');console.log('Downloaded PDF: '+path.join(artifacts,'sertifikat-pasar-modal-basic.pdf'));
 }finally{
  if(socket?.readyState===1){await send('Browser.close',{},null).catch(()=>{});socket.close();}
  chrome.kill();server.kill();
 }
})().catch(error=>{console.error(error);process.exitCode=1;});
