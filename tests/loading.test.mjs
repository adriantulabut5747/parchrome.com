// node --test tests/loading.test.mjs : what the skeleton waits for and what a click downloads, no browser needed.
import assert from 'node:assert/strict';
import test from 'node:test';
import { UNSAFE_decodeViaTurboStream as decode } from 'react-router';
import { dropRoute } from '../scripts/trim-data.mjs';

test('a click downloads the page without the shared layout, and reads the same', async () => {
  const read = async text => (await decode(new Blob([text]).stream(), globalThis)).value;
  // {layout: {data: {css: 'x'}}, page: {data: {title: 'Hi', list: [1, 'x'], none: null}}}
  const text = JSON.stringify([{ _1: 2, _6: 7 }, 'layout', { _3: 4 }, 'data', { _5: 13 }, 'css', 'page', { _3: 8 }, { _9: 10, _11: 12, _14: -5 }, 'title', 'Hi', 'list', [15, 13], 'x', 'none', 1]) + '\n';
  const page = (await read(text)).page;
  assert.deepEqual(page, { data: { title: 'Hi', list: [1, 'x'], none: null } });
  const cut = dropRoute(text, 'layout');
  assert.deepEqual(await read(cut), { page });
  assert.ok(!cut.includes('css'));
  assert.equal(dropRoute(text, 'other'), text);
});

test('the site\'s own data files count until they are read; live services never do', async () => {
  const answers = {};
  globalThis.location = new URL('https://site.test/coc/');
  globalThis.window = { fetch: u => new Promise(r => { answers[u] = r; }) };
  const { countFiles, loading } = await import('../app/shell/busy.ts');
  const tick = () => new Promise(r => setTimeout(r));
  countFiles();
  countFiles(); // a second layout doesn't count twice
  window.fetch('https://api.test/clan.json');
  window.fetch('/coc/tools.data');
  assert.equal(loading().pending, 0);
  const file = window.fetch('/th17.json');
  assert.equal(loading().pending, 1);
  let parsed;
  answers['/th17.json']({ json: () => new Promise(r => { parsed = r; }) });
  const body = (await file).json();
  await tick();
  assert.equal(loading().pending, 1, 'answered but not read yet');
  parsed([1]);
  assert.deepEqual(await body, [1]);
  await tick();
  assert.equal(loading().pending, 0);
});
