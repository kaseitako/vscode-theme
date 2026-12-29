import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

// For a translucent selection, use white underneath as the brightest possible star.
function luminance(color) {
  assert.match(color, /^#[\da-f]{6}([\da-f]{2})?$/i);
  const [r, g, b, alpha = 1] = color.slice(1).match(/../g).map(hex => parseInt(hex, 16) / 255);
  const linear = channel => {
    const value = channel * alpha + 1 - alpha;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

for (const object of ['cat-paw-nebula', 'rosette-nebula', 'helix-nebula', 'trifid-nebula', 'southern-pinwheel-galaxy']) {
  test(`${object} syntax contrast on the base color and a selection over white`, () => {
    const file = `themes/kaseitako-dark-${object}-color-theme.json`;
    const theme = JSON.parse(readFileSync(file, 'utf8'));
    const foregrounds = new Set([
      theme.colors['editor.foreground'],
      ...theme.tokenColors.map(token => token.settings.foreground),
      ...Object.values(theme.semanticTokenColors)
    ]);
    for (const key of ['editor.background', 'editor.selectionBackground']) {
      const background = luminance(theme.colors[key]);
      for (const color of foregrounds) {
        const ratio = (luminance(color) + 0.05) / (background + 0.05);
        assert.ok(ratio >= 4.5, `${color} on ${key} has contrast ${ratio.toFixed(2)}`);
      }
    }
  });
}
