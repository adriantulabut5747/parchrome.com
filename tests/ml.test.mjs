// node --test tests/ml.test.mjs : the Mobile Legends calculators, tiers, draft advice and data files, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { DIVISIONS, matchesTo, MYTHIC, rankAt, winsNeeded } from '../app/sections/ml/calc.ts';

const root = fileURLToPath(new URL('../', import.meta.url)).replaceAll('\\', '/');
const json = n => JSON.parse(fs.readFileSync(new URL(`../app/data/${n}.json`, import.meta.url), 'utf8'));

test('win rate: wins in a row to a goal', () => {
  assert.equal(winsNeeded(100, 50, 60), 25);
  assert.equal(winsNeeded(100, 60, 60), 0);
  assert.equal(winsNeeded(10, 50, 100), null);
  assert.equal(winsNeeded(400, 48, 55), 63);
});
test('stars: the ladder and the matches left', () => {
  assert.equal(MYTHIC, 112);
  assert.deepEqual([0, 8, 9, 62, 111, 112].map(n => rankAt(n).name), ['Warrior III', 'Warrior I', 'Elite III', 'Epic V', 'Legend I', 'Mythic']);
  assert.deepEqual(rankAt(140), { name: 'Mythical Honor', stars: 28 });
  assert.equal(matchesTo(62, 112, 55), 500);
  assert.equal(matchesTo(62, 112, 50), null);
  assert.equal(matchesTo(112, 112, 40), 0);
  for (const d of DIVISIONS.slice(0, -1)) assert.deepEqual([rankAt(d.at), rankAt(d.at + d.size - 1)], [{ name: d.name, stars: 0 }, { name: d.name, stars: d.size - 1 }]);
});
test('numbers: every hero has a row at every rank, and a picture', () => {
  const d = JSON.parse(fs.readFileSync(new URL('../app/data/mobile-legends.json', import.meta.url), 'utf8'));
  for (const r of ['epic', 'legend', 'mythic', 'honor', 'glory', 'all']) {
    assert.equal(d.stats[r].length, d.heroes.length);
    assert.equal(d.month[r].length, d.heroes.length);
    assert.ok(d.stats[r].flat().every(n => n >= 0 && n <= 100));
  }
  for (const h of d.heroes) assert.ok(fs.existsSync(new URL(`../app/sections/ml/art/h/${h.id}.webp`, import.meta.url)), h.n);
});

// the draft's advice and the tiers, loaded the way the site loads them
const vite = await createServer({ configFile: false, root, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, ws: false, watch: null }, optimizeDeps: { noDiscovery: true }, resolve: { alias: { '~': root + 'app' } } });
const D = await vite.ssrLoadModule('/app/sections/ml/data.ts'), P = await vite.ssrLoadModule('/app/sections/ml/pairs.ts');
await vite.close();
const five = [null, null, null, null, null];
test('draft: suggestions are free, play the lane and gain from the enemy team', () => {
  const start = { ally: five, enemy: five, ban: [] }, first = P.suggest(start, 'Mid', 2, 5);
  assert.equal(first.length, 5);
  for (const { i } of first) assert.ok(D.H[i].l.includes('Mid'));
  const banned = P.suggest({ ...start, ban: [first[0].i] }, 'Mid', 2, 5);
  assert.equal(banned[0].i, first[1].i);
  const foe = P.losesTo(D.ix('Xavier'))[0][0]; // whoever does best against Xavier climbs once Xavier is there
  const score = d => P.suggest(d, D.H[foe].l[0], 0, 134).find(x => x.i === foe).score;
  assert.ok(score({ ...start, enemy: [D.ix('Xavier'), ...five.slice(1)] }) > score(start));
});
test('counters: what one hero gains the other loses', () => {
  for (const [i] of D.H.entries()) for (const [h, v] of P.beats(i)) assert.ok(v > 0 && h !== i, D.H[i].n);
  const [h, v] = P.losesTo(D.ix('Fanny'))[0];
  assert.equal(P.against(D.ix('Fanny'), h), -v);
});
test('tiers: every hero once, at every rank and by every number', () => {
  for (const r of ['all', 'glory', 'honor', 'mythic', 'legend', 'epic']) for (const s of ['win', 'pick', 'ban']) {
    const { rows, out } = D.tiers(s, r);
    assert.equal(new Set([...rows.flatMap(x => x.list), ...out]).size, D.H.length);
    assert.equal(rows.flatMap(x => x.list).length + out.length, D.H.length);
  }
});
test('builds and M8: complete rows, known heroes, pictures', () => {
  const b = json('ml-builds'), m = json('ml-m8'), art = id => fs.existsSync(new URL(`../app/sections/ml/art/b/${id}.webp`, import.meta.url));
  D.H.forEach((h, i) => h.l.forEach(l => { for (const [items, emblem, talents, spell] of b.heroes[i][l]) assert.ok([...items.map(x => 'i' + x), 'e' + emblem, ...talents.map(x => 't' + x), 's' + spell].every(art), h.n); }));
  for (const x of m.matches) {
    assert.ok(m.teams[x.a] && m.teams[x.b]);
    if (x.done) assert.equal(x.maps.length, x.won[0] + x.won[1]);
    for (const g of x.maps) assert.ok(g.p.every(l => l.length === 5) && g.p.flat().every(i => D.H[i]));
  }
});
test('styles: every block is closed', () => {
  // the dev server forgives an open block, the build puts the next file's rules inside it
  const dir = new URL('../app/sections/ml/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.css'))) { const s = fs.readFileSync(new URL(f, dir), 'utf8').replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)/g, ''); assert.equal(s.split('{').length, s.split('}').length, f); }
});
