// node --test tests/elden-ring.test.mjs : Elden Ring's weapon numbers and item lists, no browser needed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hits, letter, somber } from '../app/sections/eld/power.ts';

const json = f => JSON.parse(readFileSync(new URL('../app/sections/eld/data/' + f, import.meta.url), 'utf8'));
const T = json('ar.json'), GEAR = json('gear.json'), W = Object.fromEntries(GEAR.weapon.map(w => [w.n, w]));
const best = (n, v, two = false, up = 25, aff) => { const l = hits(T, W[n], { v, two, up }); return Math.floor((aff == null ? l[0] : l.find(h => h.aff === aff)).total); };

test('Heavy Giant-Crusher matches the published numbers', () => {
  assert.equal(best('Giant-Crusher', [80, 10, 10, 10, 10], false, 25, 1), 893);
  assert.equal(best('Giant-Crusher', [80, 10, 10, 10, 10], true, 25, 1), 965);
});
test('staves match the published spell power at 80 Intelligence', () => {
  const at80 = { 'Lusat’s Glintstone Staff': 413, 'Azur’s Glintstone Staff': 362, 'Carian Regal Scepter': 373, 'Academy Glintstone Staff': 345, 'Astrologer’s Staff': 340, 'Digger’s Staff': 305, 'Crystal Staff': 367, 'Staff of Loss': 339 };
  for (const [n, want] of Object.entries(at80)) assert.equal(Math.floor(hits(T, W[n], { v: [80, 80, 80, 80, 80].map((_, i) => (i === 2 ? 80 : 10)), two: true, up: 25 }, true)[0].total), want, n);
});
test('a stat you are short of costs 40 percent', () => {
  const short = hits(T, W['Uchigatana'], { v: [1, 1, 1, 1, 1], two: false, up: 0 }).find(h => h.aff === 0);
  assert.equal(short.ok, false); assert.ok(Math.abs(short.total - T.w['Uchigatana'][0][3][0] * 0.6) < 0.01);
});
test('levels and letters', () => { assert.equal(somber(25), 10); assert.equal(somber(0), 0); assert.equal(somber(12), 5); assert.equal(letter(175), 'S'); assert.equal(letter(0), ''); });
test('every item says where it is and has its picture', () => {
  const pins = new Set([...json('pins.json').map(p => p.id), ...json('gearpins.json').map(p => p[0])]);
  for (const [kind, list] of Object.entries(GEAR)) {
    assert.equal(new Set(list.map(r => r.n)).size, list.length, kind + ' has a name twice');
    for (const r of list) {
      assert.ok(r.w && r.w.length < 165 && !/ {2}|undefined|None/.test(r.w), r.n + ': ' + r.w);
      if (r.g) assert.ok(pins.has(r.g), r.n + ' has no pin ' + r.g);
      readFileSync(new URL(`../public/aaa/elden-ring/items/${r.i}.webp`, import.meta.url));
    }
  }
});
