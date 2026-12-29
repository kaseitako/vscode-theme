const fs = require('node:fs/promises');
const path = require('node:path');
const manifest = require('../package.json');

const formats = { svg: 'svg+xml', png: 'png', jpg: 'jpeg', jpeg: 'jpeg', webp: 'webp' };

// Center each object in the open part of the editor. Width is relative to the
// editor pane, so splitting the editor also scales down the photograph.
const photos = {
  'kaseitako-dark-cat-paw-nebula': { width: 132, opacity: 0.56 },
  'kaseitako-dark-rosette-nebula': { width: 109, opacity: 0.52 },
  'kaseitako-dark-helix-nebula': { width: 98, opacity: 0.50 },
  'kaseitako-dark-trifid-nebula': { width: 105, opacity: 0.56 },
  'kaseitako-dark-southern-pinwheel-galaxy': { width: 110, opacity: 0.47 }
};

// VS Code's ColorThemeData.toCSSSelector uses the extension ID and theme path.
// The class changes even while previewing two themes of the same light/dark kind.
function themeSelector(theme) {
  const id = `${manifest.publisher}.${manifest.name}-${theme.path.replace(/^\.\//, '')}`;
  return '.monaco-workbench.' + id.replace(/[^_a-zA-Z0-9-]/g, '-');
}

function photoLayout({ width, opacity }) {
  return `left: 73%;
  top: 61%;
  transform: translate(-50%, -50%);
  width: min(${width}%, 155vh);
  aspect-ratio: 3 / 2;
  opacity: ${opacity};
  mask-image: radial-gradient(ellipse closest-side, #000 35%, #000a 68%, transparent);`;
}

function illustrationLayout(ext) {
  return `inset: 0;
  opacity: ${ext === 'svg' ? 0.48 : 0.16};
  mask-image: linear-gradient(110deg, transparent 5%, #0002 40%, #000 85%);`;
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
    const photo = ext === 'jpg' && photos[stem];

    // Draw behind the scrolling text layer, leaving the gutter, widgets and tabs alone.
    const size = ext === 'svg' ? 'contain' : 'cover';
    const position = photo ? 'center' : 'right bottom';
    const layout = photo ? photoLayout(photo) : illustrationLayout(ext);
    const shadow = photo
      ? '\n  text-shadow: 0 1px 2px var(--vscode-editor-background), 0 0 4px var(--vscode-editor-background);'
      : '';
    rules.push(`${editor}::before {
  content: "";
  position: absolute;
  pointer-events: none;
  background: url("${url}") ${position} / ${size} no-repeat;
  ${layout}
}
${editor} > .lines-content.monaco-editor-background {
  background-color: transparent;${shadow}
}`);
  }
  if (!rules.length) throw new Error('テーマに対応する画像がありません。');
  return rules.join('\n');
}

module.exports = { backgroundStyles };
