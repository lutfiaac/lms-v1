const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { tokenizeCss, formatCss } = require('./format-css.cjs');

const root = path.resolve(__dirname, '..');
const files = JSON.parse(fs.readFileSync(path.join(root, 'styles/manifest.json'), 'utf8'));
const definitions = new Map();
const references = new Set();
const sources = new Map();

// Drawer placement is calculated by JavaScript rather than a static CSS token.
for (const file of fs.readdirSync(root).filter(name => name.endsWith('.js'))) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  for (const property of source.matchAll(/\.setProperty\(['"](--[\w-]+)['"]/g)) {
    definitions.set(property[1], 'runtime');
  }
}

for (const file of files) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  sources.set(file, source);
  assert.equal(formatCss(source), source, `${file}: formatting is not stable`);
  for (const token of tokenizeCss(source)) {
    if (token.kind !== 'statement') continue;
    const definition = token.text.match(/^(--[\w-]+):\s*(.+)$/);
    if (definition) definitions.set(definition[1], definition[2]);
    for (const reference of token.text.matchAll(/var\((--[\w-]+)/g)) {
      references.add(reference[1]);
    }
    for (const asset of token.text.matchAll(/url\((?:['"])?([^)'"\s]+)(?:['"])?\)/g)) {
      if (/^(?:data:|https?:|#)/.test(asset[1])) continue;
      const target = path.resolve(root, path.dirname(file), asset[1].split(/[?#]/)[0]);
      assert(fs.existsSync(target), `Missing asset: ${file} -> ${asset[1]}`);
    }
  }
}

for (const reference of references) {
  assert(definitions.has(reference), `Undefined design token: ${reference}`);
}

function checkCycle(name, stack = []) {
  assert(!stack.includes(name), `Circular design token: ${[...stack, name].join(' -> ')}`);
  for (const dependency of definitions.get(name).matchAll(/var\((--[\w-]+)/g)) {
    checkCycle(dependency[1], [...stack, name]);
  }
}
for (const name of definitions.keys()) checkCycle(name);

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const links = [...html.matchAll(/<link\b[^>]*href="([^"?]+)(?:\?[^\"]*)?"/g)].map(match => match[1]);
assert.deepEqual(links, files, 'Stylesheet loading order changed');
assert.equal(new Set(links).size, links.length, 'Stylesheet loaded twice');
assert.equal(definitions.get('--space-3'), '12px');
assert.equal(definitions.get('--control-height'), '44px');
const profileSpacing = tokenizeCss([...sources.values()].join('\n')).filter(token =>
  token.kind === 'statement' && token.text === 'padding: 0 0 var(--space-3)'
);
assert.equal(profileSpacing.length, 2, 'Desktop/mobile profile-to-banner spacing changed');

const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
assert(app.includes("'assets/original/gambar_2f32cb8cfbd79a3e.png'"), 'Leaderboard asset changed');
assert(app.includes("if(location.hash.startsWith(routes.detail))return '';"), 'Detail activity button behavior changed');

console.log(`Design system verified: ${files.length} stylesheets, ${definitions.size} CSS variables, valid local CSS assets, no unresolved tokens or cycles.`);
console.log('Profile spacing: 12 px on desktop and mobile. Existing leaderboard and activity behavior retained.');
