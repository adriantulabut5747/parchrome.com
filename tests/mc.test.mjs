// node --test tests/mc.test.mjs : the Minecraft tools' own maths, no browser needed.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { partAt, penAt, plain, restyle, retype, tokens } from '../app/sections/mc/styled.ts';
import { beam, search } from '../app/sections/mc/tools/beaconSearch.ts';
import { find, mix } from '../app/sections/mc/tools/leather.ts';
import { levelOf, total } from '../app/sections/mc/tools/levels.ts';
import { caught, EMPTY, selector } from '../app/sections/mc/tools/pick.ts';
import { ball, count, layer } from '../app/sections/mc/tools/round.ts';
import { mirrorOf, parts, where } from '../app/sections/mc/tools/skin.ts';

const c = (text, more = {}) => ({ type: 'text', text, color: '', bold: false, italic: false, underlined: false, strikethrough: false, obfuscated: false, click: null, hover: '', ...more });
const short = list => list.map(x => x.text + (x.bold ? '*' : '') + (x.click ? '@' : ''));

test('book: styles stay on their words while the text changes', () => {
  const page = restyle([c('Hello big world')], 6, 9, { bold: true });
  assert.deepEqual(short(page), ['Hello ', 'big*', ' world']);
  assert.deepEqual(short(retype(page, 'Hello bigger world')), ['Hello ', 'bigger*', ' world']); // typing carries the style on
  assert.deepEqual(short(retype(page, 'Hello  world')), ['Hello  world']); // the bold word deleted: one part again
  assert.deepEqual(short(retype(page, 'Hexx world')), ['Hexx world']); // typed over plain and bold
  assert.deepEqual(short(retype(page, 'Hello big world!', c('', { bold: true }))), ['Hello ', 'big*', ' world', '!*']); // the pen wins
  assert.deepEqual(short(retype(page, '')), ['']); // an empty page keeps one part
  assert.equal(plain(restyle(page, 0, 15, { bold: true })), 'Hello big world');
  assert.equal(restyle(page, 0, 15, { bold: true }).length, 1);
});

test('book: a link ends where it ends', () => {
  const link = { action: 'change_page', value: '2' };
  const page = restyle([c('See rules')], 4, 9, { click: link });
  assert.deepEqual(partAt(page, 6), { part: page[1], from: 4, to: 9 });
  assert.equal(penAt(page, 6).click, link);
  assert.deepEqual(short(retype(page, 'See rules now')), ['See ', 'rules@', ' now']);
  assert.deepEqual(short(retype(page, 'See the rules')), ['See the ', 'rules@']);
});

const near = (a, b) => [16, 8, 0].reduce((d, s) => d + (((a >> s) & 255) - ((b >> s) & 255)) ** 2, 0);
const DYES = 'f9fffe f9801d c74ebd 3ab3da fed83d 80c71f f38baa 474f52 9d9d97 169c9c 8932b8 3c44aa 835432 5e7c16 b02e26 1d1d21'.split(' ').map(x => parseInt(x, 16));

test('leather: one dye gives that dye, and every recipe gives the colour it says', () => {
  assert.equal(mix([DYES[4]]), DYES[4]);
  const best = find(DYES, 0x7be0c3, near);
  assert.equal(best.length, 9);
  best.slice(1).forEach((list, i) => {
    assert.ok(list.length);
    for (const m of list) {
      assert.equal(m.dyes.reduce((a, b) => a + b), i + 1);
      assert.equal(mix(m.dyes.flatMap((n, k) => Array(n).fill(DYES[k]))), m.color);
    }
  });
});

test('beacon: a glass colour is one glass, and each stack gives the colour it says', () => {
  const best = search(DYES, DYES[14], 3, 8);
  assert.deepEqual(best[1][0].idx, [14]);
  for (const x of best.flat()) assert.equal(beam(x.idx.map(i => DYES[i])).at(-1), x.color);
});

test('tellraw: @p, {key.jump} and {score:kills} become parts of their own, in the style they are written in', () => {
  assert.deepEqual(tokens([c('Hi @a, press {key.jump}: {score:kills}!', { color: 'red' })]).map(x => [x.type, x.text || x.selector || x.key || x.objective, x.color]),
    [['text', 'Hi ', 'red'], ['selector', '@a', 'red'], ['text', ', press ', 'red'], ['keybind', 'key.jump', 'red'], ['text', ': ', 'red'], ['score', 'kills', 'red'], ['text', '!', 'red']]);
  assert.deepEqual(tokens([c('mail@a.com @parties {x} @')]).map(x => x.type), ['text']); // an address or a bare @ is only text
});

test('circle: the quick count of a sphere is the same as counting its layers', () => {
  for (const d of [1, 2, 3, 4, 7, 16, 21, 40]) for (const filled of [true, false]) for (const from of [0, Math.floor(d / 2)]) {
    let total = 0; for (let y = from; y < d; y++) total += count(layer(d, y, filled));
    assert.equal(ball(d, from, filled).total, total, `${d} ${filled} ${from}`);
  }
});

test('skin: every pixel mirrors onto its other side and back', () => {
  for (const slim of [false, true]) { const P = parts(slim); let seen = 0;
    for (let x = 0; x < 64; x++) for (let y = 0; y < 64; y++) { const m = mirrorOf(P, x, y); if (!m) continue; seen++; assert.deepEqual(mirrorOf(P, ...m), [x, y]); assert.equal(where(P, ...m).part, P[where(P, x, y).part].mate); }
    assert.equal(seen, slim ? 3136 : 3264); }
  assert.deepEqual(mirrorOf(parts(false), 44, 20), [39, 52]); // the right arm's outer front edge -> the left arm's
});

test('selector: only what was asked for goes in, and words with spaces get quotes', () => {
  const at = more => selector({ ...EMPTY, type: '', max: 0, ...more });
  assert.equal(selector(EMPTY), '@e[type=zombie,distance=..20]');
  assert.equal(at({}), '@e');
  assert.equal(at({ who: 's', max: 9 }), '@s[distance=..9]');
  assert.equal(at({ type: 'player', not: true, min: 5, max: 50 }), '@e[type=!player,distance=5..50]');
  assert.equal(at({ type: 'creeper', limit: 1 }), '@e[type=creeper,limit=1,sort=nearest]');
  assert.equal(at({ who: 'p', type: 'zombie', limit: 1 }), '@p'); // one is what @p means, and a type means nothing to it
  assert.equal(at({ who: 'a', lvMax: '5', mode: '!creative' }), '@a[gamemode=!creative,level=..5]');
  assert.equal(at({ name: 'Big "Bob"', tag: '!boss' }), '@e[name="Big \\"Bob\\"",tag=!boss]');
  assert.equal(at({ box: { ...EMPTY.box, x: '10', dx: '4', y: 'abc' } }), '@e[x=10,dx=4]');
});

test('selector: the crowd in the picture is caught by the same rules', () => {
  const crowd = [{ id: 'player', x: 0, z: 0, you: true }, { id: 'zombie', x: 3, z: 4 }, { id: 'zombie', x: 30, z: 0 }, { id: 'cow', x: 0, z: 10 }, { id: 'player', x: 6, z: 0 }];
  const who = more => [...caught({ ...EMPTY, ...more }, crowd)].map(b => crowd.indexOf(b)).sort();
  assert.deepEqual(who({}), [1]);
  assert.deepEqual(who({ max: 0 }), [1, 2]);
  assert.deepEqual(who({ max: 0, limit: 1, sort: 'furthest' }), [2]);
  assert.deepEqual(who({ type: 'player', not: true, max: 0 }), [1, 2, 3]);
  assert.deepEqual(who({ who: 'p', max: 0 }), [0]); // you are the nearest to yourself, as in the game
  assert.deepEqual(who({ who: 's' }), [0]);
  assert.equal(who({ who: 'r', max: 0 }).length, 1);
});

test('experience: the game\'s totals, there and back', () => {
  assert.deepEqual([0, 1, 16, 17, 30, 31, 32, 50].map(total), [0, 7, 352, 394, 1395, 1507, 1628, 5345]);
  for (const l of [0, 1, 15, 16, 17, 31, 32, 60]) assert.deepEqual(levelOf(total(l)), { level: l, over: 0 });
  assert.deepEqual(levelOf(1394), { level: 29, over: 1394 - total(29) });
});

const list = f => JSON.parse(readFileSync(new URL(`../app/data/mc/${f}.json`, import.meta.url), 'utf8'));
const pic = id => existsSync(new URL(`../app/sections/mc/icons/${id}.png`, import.meta.url)) || existsSync(new URL(`../public/minecrafticons/items/${id}.png`, import.meta.url));

test('recipes: every slot points at an item, and every item has a picture', () => {
  const d = list('recipes');
  assert.equal(d.kinds.length, d.items.length);
  assert.deepEqual(d.items.filter(id => !pic(id)), []);
  for (const c of d.choices) assert.ok(c.say && c.of.length > 1 && c.of.every(i => d.items[i]));
  for (const [, out, n, slots] of d.recipes) {
    assert.ok(d.items[out] && n > 0, d.items[out]);
    // -1 = empty, 0 and up = an item, under -1 = any of a list
    for (const s of slots) assert.ok(s >= -1 ? s === -1 || d.items[s] : d.choices[-2 - s], `${d.items[out]}: slot ${s}`);
  }
});

test('trades: every villager has its five levels, and every thing in them a picture', () => {
  const { jobs } = list('trades'), lost = new Set();
  assert.equal(Object.keys(jobs).length, 14);
  for (const [job, levels] of Object.entries(jobs)) {
    if (job !== 'wandering_trader') assert.equal(levels.length, 5, job);
    for (const l of levels) {
      assert.ok(l.trades.length, job);
      for (const t of l.trades) { assert.ok(t.max > 0, job); for (const id of [...t.w.map(w => w[0]), t.g[0], ...t.any ?? []]) if (!pic(id)) lost.add(id); }
    }
  }
  assert.deepEqual([...lost], []);
});

test('ores: the best heights are the ones players know', () => {
  const best = Object.fromEntries(Object.entries(list('ores')).map(([k, v]) => [k, v.findIndex(x => x > Math.max(...v) * 0.995) - (/quartz|nether|debris/.test(k) ? 0 : 64)]));
  assert.ok(best.diamond <= -58 && best.redstone <= -58, JSON.stringify(best));
  assert.ok(Math.abs(best.lapis) <= 3 && Math.abs(best.gold + 16) <= 4 && Math.abs(best.copper - 48) <= 5 && Math.abs(best.debris - 15) <= 3, JSON.stringify(best));
});

test('every tool has its own banner picture and an icon', () => {
  const tools = [...new Set([...readFileSync(new URL('../app/data/game-nav.json', import.meta.url), 'utf8').matchAll(/\/minecraft\/tools\/([a-z-]+)/g)].map(m => m[1]))];
  assert.deepEqual(tools.filter(t => !existsSync(new URL(`../app/sections/mc/scenes/${t}.webp`, import.meta.url))), []);
});

test('lobby: every pack, animal and cover has its picture', () => {
  const src = readFileSync(new URL('../app/sections/mc/lobby/data.ts', import.meta.url), 'utf8');
  const packs = [...src.matchAll(/^    \['[^']+', '[^']*', '[^']+', '([^']+)'/gm)].map(m => m[1]);
  assert.equal(packs.length, 18);
  const gone = [...packs, 'parkour-spiral', 'horse', 'wolf', 'first-hardcore-world', '3x3-piston-door'].filter(n => !existsSync(new URL(`../app/sections/mc/lobby/art/${n}.webp`, import.meta.url)));
  assert.deepEqual(gone, []);
});
