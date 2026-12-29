import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

function channels(hex) {
  assert.match(hex, /^#[\da-f]{6}([\da-f]{2})?$/i);
  return hex.slice(1).match(/../g).map(pair => parseInt(pair, 16) / 255);
}

function composite(hex, background) {
  const [r, g, b, alpha = 1] = channels(hex);
  return [r, g, b].map((c, i) => c * alpha + background[i] * (1 - alpha));
}

// WCAG relative luminance after compositing the translucent editor highlights.
function luminance(rgb) {
  const [r, g, b] = rgb.map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const type of ['dark', 'light']) {
  test(`Frosted Glass (${type}) keeps syntax legible over editor highlights`, () => {
    const path = `themes/kaseitako-${type}-frosted-glass-color-theme.json`;
    const { colors, tokenColors, semanticTokenColors } = JSON.parse(readFileSync(path, 'utf8'));
    const foregrounds = new Set([
      colors['editor.foreground'],
      ...tokenColors.map(rule => rule.settings.foreground),
      ...Object.values(semanticTokenColors).map(style => typeof style === 'string' ? style : style.foreground)
    ]);
    const base = channels(colors['editor.background']);
    assert.equal(base.length, 3, 'Frosted Glass uses an opaque editor background');
    const backgrounds = [
      'editor.background',
      'editor.lineHighlightBackground',
      'editor.selectionBackground',
      'editor.findMatchBackground',
      'editor.wordHighlightStrongBackground'
    ];
    for (const key of backgrounds) {
      const background = composite(colors[key], base);
      const bg = luminance(background);
      for (const color of foregrounds) {
        if (color === undefined) continue; // A font style alone inherits the text color.
        const fg = luminance(composite(color, background));
        const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
        assert.ok(ratio >= 4.5, `${color} on ${key} has contrast ${ratio.toFixed(2)}:1`);
      }
    }
  });
}
