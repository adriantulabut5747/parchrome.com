// The Assassin's Creed pages: each game's list has its files and no address twice, and the nine endings of Odyssey add up.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { BEST, DINNERS, endOf } from '../app/sections/ac/odyssey/rules.ts';

const GAMES = ['black-flag', 'shadows', 'mirage', 'valhalla', 'odyssey'], at = f => new URL('../' + f, import.meta.url);

test('every listed page has its file, its words and an address of its own', () => {
  const titles = new Set();
  for (const g of GAMES) {
    const pages = JSON.parse(readFileSync(at(`app/sections/ac/${g}/pages.json`), 'utf8'));
    assert.equal(new Set(pages.map(p => p.slug)).size, pages.length, g);
    for (const p of pages) {
      const name = `${g}/${p.slug}`;
      assert.match(p.slug, /^[a-z0-9-]+$/, name); assert.ok(!['resources', 'tools', 'archive'].includes(p.slug), name);
      assert.ok(['Resources', 'Tools', 'Archive'].includes(p.group), name);
      assert.ok(p.name && p.sub && p.icon && p.description.length > 40 && p.title.endsWith(' | Parchrome'), name);
      assert.ok(existsSync(at(`app/routes/ac/${name}.tsx`)), name + ' has no route file');
      assert.ok(p.icon[0] === '<' || existsSync(at('public' + p.icon)), name + ': no icon');
      assert.ok(!titles.has(p.title), p.title); titles.add(p.title);
    }
  }
});

test('Odyssey: six choices lead to nine dinners, and "How to get it" leads to its own', () => {
  const keys = Object.keys(BEST), seen = new Set();
  for (let n = 0; n < 64; n++) seen.add(endOf(Object.fromEntries(keys.map((k, i) => [k, !!(n >> i & 1)]))).key);
  assert.deepEqual([...seen].sort(), DINNERS.map(d => d.key).sort()); assert.equal(seen.size, 9);
  for (const d of DINNERS) { assert.equal(endOf(d.picks).key, d.key, d.name); assert.ok(endOf(d.picks).sure && d.end > d.at, d.name); }
  assert.equal(endOf({ ...BEST, peace: false }).fate.myrrine, 'Leaves you for the broken promise');
  assert.equal(endOf({ ...BEST, doubt: false }).fate.myrrine, 'Killed by Deimos');
});
