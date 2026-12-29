import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const { contributes: { themes } } = JSON.parse(readFileSync('package.json', 'utf8'));
const hexColor = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

test('each theme has one file, a unique label and a unique settings ID', () => {
  const paths = readdirSync('themes')
    .filter(file => file.endsWith('.json'))
    .map(file => `./themes/${file}`);
  assert.ok(paths.length > 0);
  assert.deepEqual(themes.map(theme => theme.path).sort(), paths.sort());
  assert.equal(new Set(themes.map(theme => theme.label)).size, themes.length);
  assert.equal(new Set(themes.map(theme => theme.id ?? theme.label)).size, themes.length);
});

for (const { label, uiTheme, path } of themes) {
  test(label, () => {
    const slug = label.toLowerCase().replaceAll(' ', '-');
    assert.equal(path, `./themes/${slug}-color-theme.json`);
    const theme = JSON.parse(readFileSync(path, 'utf8'));
    assert.equal(theme.name, label);
    assert.ok(['dark', 'light'].includes(theme.type));
    assert.equal(uiTheme, theme.type === 'dark' ? 'vs-dark' : 'vs');

    assert.ok(theme.colors['editor.background']);
    assert.ok(theme.colors['editor.foreground']);
    for (const [key, color] of Object.entries(theme.colors)) {
      assert.match(color, hexColor, key);
    }

    const scopes = new Set();
    for (const { scope, settings } of theme.tokenColors) {
      for (const selector of [scope].flat()) {
        assert.ok(!scopes.has(selector), `Duplicate TextMate scope: ${selector}`);
        scopes.add(selector);
      }
      assert.equal(settings.background, undefined, 'VS Code ignores TextMate token backgrounds');
      if (settings.foreground !== undefined) assert.match(settings.foreground, hexColor);
    }

    for (const [selector, style] of Object.entries(theme.semanticTokenColors ?? {})) {
      const color = typeof style === 'string' ? style : style.foreground;
      if (color !== undefined) assert.match(color, hexColor, selector);
    }
  });
}
