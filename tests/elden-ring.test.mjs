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
test('an item a boss gives is in that boss’s own list of rewards, by its whole name', () => {
  const all = json('bosses.json').areas.flatMap(a => a.list);
  const gives = new Map(all.map(b => [b.id, (b.gets ?? '').replace(/Ash of War:? /g, '').split(/, |; | and |\. |¦|\.$/).map(x => x.trim())]));
  for (const [kind, list] of Object.entries(GEAR)) for (const g of list) if (g.g?.startsWith('b') && g.w.startsWith('From ') && gives.has(g.g)) {
    const near = gives.get(g.g).filter(x => x.includes(g.n));
    if (near.length) assert.ok(near.some(x => x.replace(/^(the|an?) /, '') === g.n || x.startsWith(g.n + ' (') || x.startsWith(g.n + ' +')), `${kind} ${g.n}: ${g.g} gives ${near}`);
  }
});

test('every class adds up, and every build can use what it is told to carry', async () => {
  const { BUILDS, CLASSES } = await import('../app/sections/eld/builds.ts');
  const by = new Map(Object.entries(GEAR).flatMap(([k, l]) => l.map(x => [k + ':' + x.n, x])));
  for (const c of CLASSES) {
    assert.equal(c.v.reduce((a, b) => a + b, 0) - c.level, 79, c.name);
    for (const n of c.gear) assert.ok(by.get('weapon:' + n) ?? by.get('spell:' + n) ?? by.get('ash:' + n), n);
  }
  for (const b of BUILDS) {
    const k = CLASSES.find(c => c.id === b.start);
    assert.ok(by.get('weapon:' + b.pic), b.pic);
    for (const s of b.stages) {
      s.v.forEach((x, i) => assert.ok(x >= k.v[i], `${b.name} ${s.name}: stat ${i} is below what ${k.name} begins with`));
      for (const p of s.picks) {
        const g = by.get(p.kind + ':' + p.n); assert.ok(g, p.n);
        // two hands count Strength as half as much again
        if (g.q) g.q.forEach((q, i) => assert.ok(Math.floor(s.v[3 + i] * (i ? 1 : 1.5)) >= q, `${b.name} ${s.name}: ${p.n} needs ${q}`));
      }
    }
  }
});
