// node --test tests/series.test.mjs : the menus that hold several games (app/shell/series.ts), no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';

const app = new URL('../app/', import.meta.url), isFile = u => fs.existsSync(new URL('../' + u, import.meta.url)), json = p => JSON.parse(fs.readFileSync(new URL(p, app), 'utf8'));
// what Vite does for the app: "~/", no ".ts", plain JSON imports, import.meta.env and glob
registerHooks({
  resolve(id, from, next) {
    const mine = id.startsWith('~/') ? new URL(id.slice(2), app).href : id.startsWith('.') && from.parentURL?.includes('/app/') ? new URL(id, from.parentURL).href : null;
    if (!mine) return next(id, from);
    return mine.endsWith('.json') ? { ...next(mine, { ...from, importAttributes: { type: 'json' } }), importAttributes: { type: 'json' } } : next(/\.\w+$/.test(mine) ? mine : mine + '.ts', from);
  },
  load(url, ctx, next) { const r = next(url, ctx); return /\/shell\/(paths|games)\.ts$/.test(url) ? { ...r, source: 'import.meta.env = {}; import.meta.glob = () => ({});' + r.source } : r; },
});
const { gameOn, menuOf, SERIES } = await import('../app/shell/series.ts'), { gameNav } = await import('../app/shell/nav.ts'), { buildSubNav } = await import('../app/shell/subnav.ts');
const links = nav => nav.groups.flatMap(g => g.pages.map(p => p.link));

test('the address wins, then a page about one game, then the pick', () => {
  assert.equal(gameOn('tekken', '/tekken', '').id, '8');
  assert.equal(gameOn('tekken', '/tekken/ranks', '7').id, '7');
  assert.equal(gameOn('tekken', '/tekken/7/jin', '8').id, '7');
  assert.equal(gameOn('tekken', '/tekken/win-rates', '7').id, '8');
  assert.equal(gameOn('metal-gear', '/metal-gear/tools/camo', 'v').id, 'delta');
  assert.equal(gameOn('hollow-knight', '/hollow-knight/tools/songs', 'hollow-knight').id, 'silksong');
  assert.equal(gameOn('assassins-creed/odyssey', '/assassins-creed/odyssey/tools', 'shadows').id, 'odyssey');
  assert.equal(gameOn('assassins-creed', '/assassins-creed', 'nonsense').id, 'black-flag');
  assert.equal(gameOn('horizon', '/horizon', 'zero-dawn').id, 'zero-dawn');
  assert.equal(gameOn('valorant', '/valorant', '7'), undefined);
  assert.equal(gameOn(undefined, '/', ''), undefined);
});
test('a game that is only a lobby stays on the lobby', () => {
  assert.equal(gameOn('metal-gear', '/metal-gear', 'mgs4').id, 'mgs4');
  assert.equal(gameOn('metal-gear', '/metal-gear/map', 'mgs4').id, 'v');
});
test('each menu has its name, its pages and its pictures, and nothing of the other game', () => {
  for (const [key, { games }] of Object.entries(SERIES)) for (const g of games) {
    const nav = menuOf(key, g), sub = buildSubNav('/' + key, key, '', '', g);
    assert.equal(sub.id.name, g.name); assert.equal(sub.trail[0].name, g.name); assert.ok(isFile('public' + g.pic), g.pic);
    assert.ok(isFile(`app/shell/strips/${key}-${g.id}.webp`) || (g.id === games[0].id && isFile(`app/shell/strips/${key}.webp`)), `${key}-${g.id} strip`);
    assert.ok(nav.groups.every(x => !x.pages.length || x.pages.every(p => !p.only || p.only === g.id)), g.name);
    for (const p of gameNav[key].groups.flatMap(x => x.pages)) { if (p.only) assert.ok(games.some(x => x.id === p.only), p.link); if (!g.bare && !gameNav[`${key}/${g.id}`]) assert.equal(links(nav).includes(p.link), !p.only || p.only === g.id, `${g.name} ${p.link}`); }
  }
});
test("Tekken 7's menu pictures are its own", { skip: !isFile('public/icons/tekken-nav') && 'public/ is not here' }, () => {
  const icons = menuOf('tekken', SERIES.tekken.games[1]).groups.flatMap(g => [g.img ?? g.icon, ...g.pages.map(p => p.icon)]);
  for (const i of icons) assert.ok(i.includes('/tekken-nav/7/') && isFile('public' + i), i);
});
test("the colours are the lobbies' own, and Silksong's pages the ones its lobby has", () => {
  const colour = new Map(['ac', 'hk', 'hz', 'mgs'].flatMap(s => json(`sections/${s}/home.json`).map(g => [g.key, g.accent])));
  const KEY = { v: 'mgv', delta: 'mgd', mgs4: 'mg4', 'hollow-knight': 'hk', silksong: 'ss' };
  for (const [key, { games }] of Object.entries(SERIES)) if (key !== 'tekken') for (const g of games) assert.equal(g.color, colour.get(KEY[g.id] ?? g.id), g.name);
  const skip = /skip: \[([^\]]+)\]\.map/.exec(fs.readFileSync(new URL('sections/hk/data.ts', app), 'utf8'))[1].match(/[\w-]+/g).map(x => '/hollow-knight/tools/' + x);
  assert.deepEqual(gameNav['hollow-knight'].groups.flatMap(g => g.pages).filter(p => p.only).map(p => p.link).sort(), skip.sort());
});
