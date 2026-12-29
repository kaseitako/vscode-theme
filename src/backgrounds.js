const fs = require('node:fs/promises');
const path = require('node:path');
const manifest = require('../package.json');

const formats = { svg: 'svg+xml', png: 'png', jpg: 'jpeg', jpeg: 'jpeg', webp: 'webp' };

// VS Code's ColorThemeData.toCSSSelector uses the extension ID and theme path.
// The class changes even while previewing two themes of the same light/dark kind.
function themeSelector(theme) {
  const id = `${manifest.publisher}.${manifest.name}-${theme.path.replace(/^\.\//, '')}`;
  return '.monaco-workbench.' + id.replace(/[^_a-zA-Z0-9-]/g, '-');
}

async function backgroundStyles(directory) {
  const files = await fs.readdir(directory);
  const rules = [];
  for (const theme of manifest.contributes.themes) {
    const stem = path.basename(theme.path, '-color-theme.json');
    const matches = Object.keys(formats).filter(ext => files.includes(`${stem}.${ext}`));
    if (!matches.length) continue;
    if (matches.length > 1) throw new Error(`${theme.label} の背景画像が複数あります。`);
    const [ext] = matches;
    const bytes = await fs.readFile(path.join(directory, `${stem}.${ext}`));
    const url = `data:image/${formats[ext]};base64,${bytes.toString('base64')}`;
    const editor = `${themeSelector(theme)} .part.editor .editor-instance > .monaco-editor > .overflow-guard > .editor-scrollable`;

    // Draw behind the scrolling text layer, leaving the gutter, widgets and tabs alone.
    rules.push(`${editor}::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: url("${url}") right bottom / ${ext === 'svg' ? 'contain' : 'cover'} no-repeat;
  opacity: ${ext === 'svg' ? 0.48 : 0.16};
  mask-image: linear-gradient(110deg, transparent 5%, #0002 40%, #000 85%);
}
${editor} > .lines-content.monaco-editor-background {
  background-color: transparent;
}`);
  }
  if (!rules.length) throw new Error('テーマに対応する画像がありません。');
  return rules.join('\n');
}

module.exports = { backgroundStyles };
