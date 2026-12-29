import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { backgroundStyles } from '../src/backgrounds.js';
import { updateBlock, updateStylesheet } from '../src/stylesheet.js';

async function temporaryDirectory(t) {
  const directory = await mkdtemp(path.join(tmpdir(), 'kaseitako-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test('each image is embedded only under its registered VS Code theme class', async () => {
  const css = await backgroundStyles('backgrounds');
  const { contributes } = JSON.parse(await readFile('package.json', 'utf8'));
  const files = (await readdir('backgrounds')).filter(file => !file.startsWith('.'));
  const slugs = files.map(file => path.parse(file).name);
  for (const slug of [
    'dark-aurora-observatory', 'dark-matcha-library', 'light-milky-galaxy', 'light-nerikiri-sakura',
    'dark-cat-paw-nebula', 'dark-rosette-nebula', 'dark-helix-nebula', 'dark-trifid-nebula',
    'dark-southern-pinwheel-galaxy'
  ]) {
    assert.ok(slugs.includes('kaseitako-' + slug), slug);
  }

  const rules = css.split('::before {');
  assert.equal(rules.length - 1, files.length);
  for (const file of files) {
    const { name, ext } = path.parse(file);
    assert.ok(contributes.themes.some(theme => theme.path === `./themes/${name}-color-theme.json`), file);
    const selector = `.monaco-workbench.kaseitako-vscode-theme-themes-${name}-color-theme-json .part.editor`;
    const rule = css.split(selector)[1];
    assert.ok(rule, file);
    const image = await readFile(path.join('backgrounds', file));
    assert.ok(image.length > 0 && rule.includes(image.toString('base64')), file);
    if (ext === '.svg') {
      assert.match(image.toString(), /^<svg\b/);
      assert.doesNotMatch(image.toString(), /<script\b|href="(?!#)/i);
    } else if (ext === '.jpg' || ext === '.jpeg') {
      assert.match(rule, /data:image\/jpeg;base64,/);
      assert.equal(image.readUInt16BE(0), 0xffd8, file);
      assert.equal(image.readUInt16BE(image.length - 2), 0xffd9, file);
    }
  }
  assert.equal(css.match(/\.monaco-workbench\./g).length, files.length * 2);
  assert.doesNotMatch(css, /https?:\/\//);
});

test('a custom image works without editing the manifest and duplicate images are rejected', async t => {
  const directory = await temporaryDirectory(t);
  const stem = path.join(directory, 'kaseitako-light-clear-stationery');
  await assert.rejects(backgroundStyles(directory), /画像がありません/);
  await writeFile(stem + '.jpg', Buffer.from([0xff, 0xd8, 0xff]));
  const css = await backgroundStyles(directory);
  assert.match(css, /clear-stationery-color-theme-json/);
  assert.match(css, /data:image\/jpeg;base64,\/9j\//);
  assert.doesNotMatch(css, /aurora-observatory/);
  await writeFile(stem + '.png', 'other');
  await assert.rejects(backgroundStyles(directory), /複数/);
});

test('refresh and removal leave other CSS in its original position', () => {
  const before = '.monaco-editor{}\r\n';
  const after = '\n.other-extension{}';
  const first = updateBlock(before, '.first{}') + after;
  assert.equal(updateBlock(first, '.first{}'), first);
  const refreshed = updateBlock(first, '.second{}');
  assert.equal(refreshed, updateBlock(before, '.second{}') + after);
  assert.equal(updateBlock(refreshed, ''), before + after);
});

test('incomplete, reversed or duplicate markers are never overwritten', () => {
  const block = updateBlock('', 'test');
  const [, start, , end] = block.split('\n');
  for (const broken of [start, end, end + start, block + block]) {
    for (const styles of ['', 'updated']) {
      assert.throws(() => updateBlock('original\n' + broken, styles), /区切り/);
    }
  }
});

test('a full enable, repeat, update and disable round trip preserves bytes and permissions', async t => {
  const directory = await temporaryDirectory(t);
  const file = path.join(directory, 'workbench.desktop.main.css');
  const original = Buffer.from('\uFEFF/* 文字 */\r\n.monaco-editor { color: red }\r\n');
  await writeFile(file, original, { mode: 0o640 });
  const { mode } = await stat(file);
  const css = await backgroundStyles('backgrounds');
  assert.equal(await updateStylesheet(file, css), true);
  assert.equal(await updateStylesheet(file, css), false);
  assert.equal(await updateStylesheet(file, '.changed{}'), true);
  assert.equal(await updateStylesheet(file, ''), true);
  assert.equal(await updateStylesheet(file, ''), false);
  assert.deepEqual(await readFile(file), original);
  assert.equal((await stat(file)).mode, mode);
  assert.deepEqual(await readdir(directory), [path.basename(file)]);
});

test('unexpected file types, unknown CSS and invalid UTF-8 are left untouched', async t => {
  const directory = await temporaryDirectory(t);
  await assert.rejects(updateStylesheet(directory, 'new'), /通常の CSS/);
  const file = path.join(directory, 'unknown.css');
  for (const original of [Buffer.from('other{}'), Buffer.concat([Buffer.from('.monaco-editor{}'), Buffer.from([0xff])])]) {
    await writeFile(file, original);
    await assert.rejects(updateStylesheet(file, 'new'), /対応していません/);
    assert.deepEqual(await readFile(file), original);
  }
});
