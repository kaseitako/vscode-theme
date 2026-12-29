const fs = require('node:fs/promises');
const path = require('node:path');
const { isUtf8 } = require('node:buffer');
const { randomUUID } = require('node:crypto');

const start = '/* kaseitako.vscode-theme backgrounds start */';
const end = '/* kaseitako.vscode-theme backgrounds end */';

function updateBlock(source, styles) {
  const first = source.indexOf(start);
  const last = source.indexOf(end);
  const block = styles ? `\n${start}\n${styles}\n${end}` : '';
  if (first === -1 && last === -1) return source + block;

  // Only replace our own complete block. Keep any styles that were added after it.
  if (first < 1 || source[first - 1] !== '\n' || last <= first ||
      source.lastIndexOf(start) !== first || source.lastIndexOf(end) !== last) {
    throw new Error('背景 CSS の区切りが不正です。ファイルは変更しません。');
  }
  return source.slice(0, first - 1) + block + source.slice(last + end.length);
}

async function updateStylesheet(file, styles) {
  const stat = await fs.lstat(file);
  if (!stat.isFile()) throw new Error('通常の CSS ファイル以外は変更できません。');
  const bytes = await fs.readFile(file);
  if (!isUtf8(bytes) || !bytes.includes('.monaco-editor')) {
    throw new Error('この VS Code のスタイルシートには対応していません。');
  }
  const original = bytes.toString('utf8');
  const next = updateBlock(original, styles);
  if (next === original) return false;

  // Stage in the same directory so a failed write cannot truncate the workbench CSS.
  const temporary = path.join(path.dirname(file), `.kaseitako-${randomUUID()}.tmp`);
  const handle = await fs.open(temporary, 'wx', stat.mode);
  try {
    try {
      await handle.writeFile(next);
      await handle.chmod(stat.mode);
    } finally {
      await handle.close();
    }
    if (!(await fs.readFile(file)).equals(bytes)) {
      throw new Error('操作中に VS Code の CSS が変更されました。もう一度実行してください。');
    }
    await fs.rename(temporary, file);
    return true;
  } finally {
    await fs.rm(temporary, { force: true });
  }
}

module.exports = { updateBlock, updateStylesheet };
