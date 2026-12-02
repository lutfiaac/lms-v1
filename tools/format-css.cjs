const fs = require('node:fs');

// Keep selector order, declaration order, strings and function values intact.
function tokenizeCss(source) {
  const tokens = [];
  let buffer = '';
  let quote = '';
  let depth = 0;

  const flush = (kind) => {
    let text = buffer.trim();
    if (kind === 'statement') {
      text = text.replace(/^([\w-]+)\s*:\s*/, '$1: ');
    }
    if (text) tokens.push({ kind, text });
    buffer = '';
  };

  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quote) {
      buffer += char;
      if (char === '\\') buffer += source[++i] || '';
      else if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      buffer += char;
      continue;
    }
    if (char === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2);
      if (end < 0) throw new Error('Unclosed CSS comment');
      const comment = source.slice(i, end + 2);
      if (buffer.trim()) buffer += comment;
      else tokens.push({ kind: 'comment', text: comment });
      i = end + 1;
      continue;
    }
    if (char === '(' || char === '[') depth += 1;
    if (char === ')' || char === ']') depth -= 1;
    if (depth < 0) throw new Error('Unbalanced CSS expression');
    if (!depth && char === '{') flush('open');
    else if (!depth && char === ';') flush('statement');
    else if (!depth && char === '}') {
      flush('statement');
      tokens.push({ kind: 'close', text: '' });
    } else buffer += char;
  }
  flush('statement');
  if (quote || depth) throw new Error('Unclosed CSS expression');
  return tokens;
}

function formatCss(source) {
  let indent = 0;
  const lines = [];
  for (const token of tokenizeCss(source)) {
    if (token.kind === 'close') indent -= 1;
    if (indent < 0) throw new Error('Unexpected closing brace');
    const pad = '  '.repeat(indent);
    if (token.kind === 'open') {
      lines.push(`${pad}${token.text} {`);
      indent += 1;
    } else if (token.kind === 'close') {
      lines.push(`${pad}}`);
      if (!indent) lines.push('');
    } else if (token.kind === 'comment') {
      if (!indent && lines.length && lines.at(-1) !== '') lines.push('');
      lines.push(`${pad}${token.text}`);
    } else {
      lines.push(`${pad}${token.text};`);
    }
  }
  if (indent) throw new Error('Unclosed CSS block');
  return `${lines.join('\n').trim()}\n`;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const files = args.length === 1 && args[0] === '--all'
    ? JSON.parse(fs.readFileSync(require('node:path').join(__dirname, '../styles/manifest.json'), 'utf8'))
    : args;
  if (!files.length) throw new Error('Usage: node tools/format-css.cjs <file.css> [...] or --all');
  for (const file of files) {
    const before = fs.readFileSync(file, 'utf8');
    const after = formatCss(before);
    if (JSON.stringify(tokenizeCss(before)) !== JSON.stringify(tokenizeCss(after))) {
      throw new Error(`Formatting changed CSS tokens: ${file}`);
    }
    fs.writeFileSync(file, after);
    console.log(`Formatted ${file}`);
  }
}

module.exports = { tokenizeCss, formatCss };
