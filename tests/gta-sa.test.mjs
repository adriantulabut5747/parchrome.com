// node --test tests/gta-sa.test.mjs : San Andreas. Every PC code goes through the game's own check, and nothing is missing or dead.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { crc32 } from 'node:zlib';
import { CHEATS } from '../app/sections/gta-san-andreas/cheatList.ts';
import { CHEATS as IV } from '../app/sections/gta-4/cheatList.ts';
import { CHEATS as V } from '../app/sections/gta-5/cheatList.ts';
import { NEW_GAME, plan, treadmillDays } from '../app/sections/gta-san-andreas/body.ts';
import { FIXES, pic as fixPic } from '../app/sections/gta-san-andreas/fixes.ts';
import { GIRLS, homeAt, isHome, missing } from '../app/sections/gta-san-andreas/girls.ts';
import { best, PIECES } from '../app/sections/gta-san-andreas/clothes.ts';
import { SHOTS } from '../app/sections/gta-san-andreas/hardShots.ts';
import { BONUS, EXPORTS, RIDES, TOUGH, WEEK } from '../app/sections/gta-san-andreas/lists.ts';
import { ALL, HARD } from '../app/sections/gta-san-andreas/missionList.ts';
import { FALSE, REAL } from '../app/sections/gta-san-andreas/mythList.ts';
import { EVENTS, FINDS, FLIGHTS, HOMES, RACES } from '../app/sections/gta-san-andreas/trackList.ts';

const at = p => new URL('../' + p, import.meta.url), text = p => fs.readFileSync(at(p), 'utf8'), json = p => JSON.parse(text(p)), D = 'app/sections/gta-san-andreas/';
const files = fs.readdirSync(at(D)).filter(f => /\.tsx?$/.test(f)).map(f => [f, text(D + f)]), pages = json(D + 'pages.json');
const pic = (f, why = f) => assert.ok(fs.existsSync(at('public/aaa/' + f)), why);

// The game keeps no words, only a number for each: the CRC-32 of what you typed, last letter first (Cheat.cpp of gta-reversed).
const HASHES = 'de4b237d b22a28d1 5a783fae eeccea2b 42af1e28 555fc201 2a845345 e1ef01ea 771b83fc 5bf12848 44453a17 fcff1d08 b69e8532 8b828076 dd6ed9e9 a290fd8c 3484b5a7 43db914e dbc0dd65 00000000 d08a30fe 37bf1b4e b5d40866 e63b0d99 675b8945 4987d5ee 2e8f84e8 1a9aa3d6 e842f3bc 0d5c6a4e 74d4fcb1 66516ebc 4b137e45 78520e33 3a577325 d4966d59 5fd1b49d a7613f99 1792d871 cbc579df 4fedccff 44b34866 2ef877db 2781e797 2bc1a045 b2afe368 fa8dd45b 8ded75bd 1a5526bc a48a770b b07d3b32 80c1e54b 5dad0087 7f80b950 6c0fa650 f46f2fa4 70164385 885d0b50 151bdcb3 adfa640a e57f96ce 040cf761 e1b33eb9 feda77f7 8ca870dd 9a629401 f53ef5a5 f2aa0c1d f36345a8 8990d5e1 b7013b1b caec94ee 31f0c3cc b3b3e72a c25cdbff d5cf4eff 680416b1 cf5fda18 f01286e9 a841cc0a 31ea09cf e958788a 02c83a7c e49c3ed4 171ba8cc 86988dae 2bdd2fa1'.split(' ');
const hash = w => ((~crc32([...w].reverse().join(''))) >>> 0).toString(16).padStart(8, '0');

test('the game knows every PC code, and its long word is the same cheat', () => {
  const all = CHEATS.flatMap(g => g[2]);
  assert.equal(new Set(all.map(c => c.word)).size, all.length, 'a code twice');
  for (const c of all) {
    if (c.only !== 'de' && !c.late && c.word !== 'YLTEICZ' /* its number is missing in Cheat.cpp */) assert.ok(HASHES.includes(hash(c.word)), c.word + ' ' + hash(c.word));
    if (c.say) assert.equal(hash(c.say), hash(c.word), c.say);
    if (c.code) assert.match(c.code, /^[XCST1234UDLR]{7,12}$/, c.word);
    pic(`gta-5/icons/${c.icon}.svg`, c.icon);
  }
});
test('every page has its route and its pictures, and every inner link has a page', () => {
  for (const p of pages) { assert.ok(fs.existsSync(at(`app/routes/gta-san-andreas/${p.slug}.tsx`)), p.slug); pic(`gta-san-andreas/art/${p.slug}.webp`); pic(p.icon.slice(5)); }
  for (const [f, t] of files) for (const [, p] of t.matchAll(/['"`]\/gta-san-andreas\/([a-z0-9-]+)/g)) assert.ok(pages.some(x => x.slug === p), f + ' ' + p);
});
test('there are as many of each as in the game', () => {
  assert.deepEqual([ALL, EXPORTS, BONUS, WEEK, GIRLS, EVENTS].map(l => l.length), [105, 30, 3, 7, 6, 9]);
  assert.equal(RACES.length + FLIGHTS.length, 22, 'street and air races');
  const homes = HOMES.flatMap(h => h[2]); assert.deepEqual([homes.length, homes.reduce((n, h) => n + h[1], 0)], [29, 879000]);
  const ids = [...ALL, ...EXPORTS].map(x => x.id); assert.equal(new Set(ids).size, ids.length, 'an id is used twice');
  for (const h of HARD) assert.ok(ALL.some(m => m.id === h.id) && h.steps.length && /^[\w-]{11}$/.test(h.yt), h.id);
});
test('every picture is there', () => {
  for (const c of [...EXPORTS, ...RIDES, ...TOUGH]) pic(`gta-san-andreas/cars/${c.pic}.webp`);
  for (const [, name] of WEEK) pic(`gta-san-andreas/cars/${name.toLowerCase().replace(/\W+/g, '-')}.webp`);
  for (const m of ALL) pic(`gta-san-andreas/m/${m.id.slice(2)}.webp`);
  for (const [id, shots] of Object.entries(SHOTS)) shots.forEach((_, i) => pic(`gta-san-andreas/hard/${id}-${i + 1}.webp`));
  for (const c of PIECES) pic(`gta-san-andreas/wear/${c.id}.webp`);
  for (const p of pages) pic(`home/gta-san-andreas/p/${p.slug}.webp`);
  for (const v of ['de', 'og']) if (FIXES[v]) for (const f of FIXES[v]) pic(fixPic(v)(f.id).slice(5), f.id);
  for (const g of GIRLS) pic(`gta-san-andreas/people/${g.id}.webp`);
  for (const m of [...FALSE, ...REAL]) pic(`gta-san-andreas/myths/${m.id}.webp`);
  for (const id of Object.keys(json('app/sections/gta-5/home.json').find(g => g.key === 'gta-san-andreas').art)) pic(`home/gta-san-andreas/p/${id}.webp`);
});
test('each achievement on Steam is explained once', () => {
  const plain = s => s.replace(/’/g, "'").toLowerCase(), src = files.find(f => f[0] === 'Achievements.tsx')[1], how = src.slice(src.indexOf('const HOW'), src.indexOf('export function')).matchAll(/\['(?:once|short|long|story)', '([^']+)',/g);
  assert.deepEqual([...how].map(m => plain(m[1])).sort(), json('app/sections/gta-5/home.json').find(g => g.key === 'gta-san-andreas').cups.map(c => plain(c[0])).sort());
});
test('who is home, over midnight too, and what she still wants', () => {
  const g = id => GIRLS.find(x => x.id === id);
  assert.deepEqual([isHome(g('denise'), 5), isHome(g('denise'), 6), isHome(g('helena'), 12), isHome(g('helena'), 1), homeAt(g('denise'), 6), homeAt(g('millie'), 23)], [true, false, false, true, 16, 12]);
  assert.deepEqual(missing(g('michelle'), NEW_GAME), ['35% more fat', '40% more sex appeal']);
  assert.deepEqual([missing(g('denise'), NEW_GAME), missing(g('michelle'), { ...NEW_GAME, oysters: true })], [[], []]);
});
test('the small cheat list: every name of the three games says enough alone, in a few words', () => {
  for (const rows of [CHEATS.flatMap(g => g[2]), IV.flatMap(g => g[2]), V]) {
    assert.equal(new Set(rows.map(c => c.name)).size, rows.length, 'two cheats with one name');
    for (const c of rows) { assert.ok(c.name && c.name.length <= 33, c.name); pic(`gta-5/icons/${c.icon}.svg`); }
  }
  const nums = IV.flatMap(g => g[2]).map(c => c.num); assert.equal(new Set(nums).size, nums.length, 'a number twice'); for (const n of nums) assert.match(n, /^\d{3}-555-\d{4}$/);
});
test('the tracker: every picture it names is there', () => {
  const prizes = text(D + 'Tracker.tsx').match(/const PRIZES = (.*) as const/)[1];
  for (const [, i] of prizes.matchAll(/\['([\w-]+)',/g)) pic(`gta-5/icons/${i}.svg`);
  for (const f of FINDS) pic(`gta-5/icons/${f[3]}.svg`);
  for (const [, id] of text(D + 'Tracker.tsx').matchAll(/^  \{ id: '(\w+)', name/gm)) pic(`gta-san-andreas/track/${id}.webp`);
});
test('the gym plan: only the bars that are off, and the days add up', () => {
  assert.deepEqual(plan(NEW_GAME, { fat: [0, 100] }), []);
  assert.deepEqual([treadmillDays(0, 10), treadmillDays(40, 100), treadmillDays(100, 100)], [0, 1, 3]);
  assert.deepEqual(plan(NEW_GAME, { fat: [55, 100], muscle: [75, 100] }).map(j => [j.bar, j.do]), [['Fat', 'Eat 10 big meals'], ['Muscle', 'Weights, 4 days at the gym']]);
});
test('the map: as many pins as in the game, each inside the picture, named and in its own city', () => {
  const m = json(D + 'places.json'), rows = Object.values(m).flat();
  assert.deepEqual(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.length])), { tag: 100, jump: 70, snap: 50, shoe: 50, oyster: 50 });
  for (const [n, part, name, x, y] of rows) assert.ok(n && part && /^[A-Z][^â€]+$/.test(name) && x > 0 && x < 1 && y > 0 && y < 1, name);
  for (const [k, v] of Object.entries(m)) { assert.equal(new Set(v.map(r => r[0])).size, v.length, k); assert.equal(new Set(v.map(r => r[2])).size, v.length, k + ': two pins with one name'); }
  assert.ok(m.tag.every(r => r[3] > 0.5 && r[4] > 0.6), 'tags are in Los Santos'); assert.ok(m.shoe.every(r => r[3] > 0.6 && r[4] < 0.45), 'horseshoes are in Las Venturas');
  const src = text(D + 'places.ts'); for (const [, id] of src.matchAll(/myth\('(\w+)'/g)) assert.ok(REAL.some(r => r.id === id), id);
  for (const [, i] of src.matchAll(/icon: icon\('([\w-]+)'\)/g)) pic(`gta-5/icons/${i}.svg`); pic('gta-san-andreas/map/state.webp'); pic('gta-san-andreas/map/state-s.webp');
});
test('the clothes: what the best sets cost and give', () => {
  const sum = set => Object.values(set).map(id => PIECES.find(p => p.id === id)).reduce(([l, d], p) => [l + p.looks, d + p.price], [0, 0]);
  assert.equal(PIECES.length, 243); assert.deepEqual([sum(best('looks')), sum(best('looks', 200))], [[47, 7845], [39, 735]]);
});
