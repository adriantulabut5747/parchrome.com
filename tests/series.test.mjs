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
const { gameOn, menuOf, SERIES, seriesLinks } = await import('../app/shell/series.ts'), { gameNav, buildSectionNav } = await import('../app/shell/nav.ts'), { buildSubNav } = await import('../app/shell/subnav.ts');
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
  for (const [at, id] of [['/gta-5', 'gta-5'], ['/gta-5/map', 'gta-5'], ['/gta-4', 'gta-4'], ['/gta-san-andreas', 'gta-san-andreas']]) assert.equal(gameOn(at.split('/')[1], at, 'gta-4').id, id);
  assert.equal(gameOn('valorant', '/valorant', '7'), undefined);
  assert.equal(gameOn(undefined, '/', ''), undefined);
});
test('the pictures under the name lead to the same page of the other game, or to its Discover', () => {
  const to = (key, at) => Object.fromEntries(seriesLinks(key, at).map(x => [x.game.id, x.href]));
  assert.deepEqual(to('gta-4', '/gta-4/cheats'), { 'gta-5': '/gta-5/tools/cheats', 'gta-4': '/gta-4/cheats', 'gta-san-andreas': '/gta-san-andreas/cheats' });
  assert.deepEqual(to('gta-5', '/gta-5/tools/rare-cars'), { 'gta-5': '/gta-5/tools/rare-cars', 'gta-4': '/gta-4/cars', 'gta-san-andreas': '/gta-san-andreas/cars' });
  assert.deepEqual(to('gta-san-andreas', '/gta-san-andreas/myths'), { 'gta-5': '/gta-5/', 'gta-4': '/gta-4/', 'gta-san-andreas': '/gta-san-andreas/myths' });
  assert.equal(to('assassins-creed/odyssey', '/assassins-creed/odyssey/checklist').mirage, '/assassins-creed/mirage/checklist');
  assert.equal(to('assassins-creed', '/assassins-creed').shadows, '/assassins-creed/?game=shadows');
  assert.equal(to('horizon/zero-dawn', '/horizon/zero-dawn/shield-weaver')['forbidden-west'], '/horizon/?game=forbidden-west');
  assert.deepEqual(to('metal-gear', '/metal-gear/map'), { v: '/metal-gear/map?game=v', delta: '/metal-gear/map?game=delta', mgs4: '/metal-gear/?game=mgs4' });
  assert.equal(to('metal-gear', '/metal-gear/tools/camo').v, '/metal-gear/?game=v'); // a page about the other one only
  assert.deepEqual(to('tekken', '/tekken/ranks'), { 8: '/tekken/ranks?game=8', 7: '/tekken/ranks?game=7' });
  assert.deepEqual(to('tekken', '/tekken/7/jin'), { 8: '/tekken/fighters/jin', 7: '/tekken/7/jin' });
  assert.equal(to('tekken', '/tekken/7/akuma')[8], '/tekken/fighters/?game=8');
  assert.equal(seriesLinks('valorant', '/valorant'), undefined);
});
test('from every page, every picture leads to a real page of its own game', () => {
  for (const [key, { games }] of Object.entries(SERIES)) for (const g of games) for (const at of [menuOf(key, g).home, ...menuOf(key, g).groups.flatMap(x => [x.link, ...x.pages.map(p => p.link)])].filter(Boolean).map(l => new URL(l, 'http://x').pathname.replace(/(.)\/$/, '$1')))
    for (const { game, href } of seriesLinks(key, at)) {
      const u = new URL(href, 'http://x'), path = u.pathname.replace(/(.)\/$/, '$1');
      assert.equal(gameOn(key, path, u.searchParams.get('game') ?? '').id, game.id, `${at} -> ${href}`);
      if (game.id === g.id) assert.equal(path, at, `${at} stays`);
    }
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
    for (const p of gameNav[key].groups.flatMap(x => x.pages)) { if (p.only) assert.ok(games.some(x => x.id === p.only), p.link); if (!g.bare && !g.own && !gameNav[`${key}/${g.id}`]) assert.equal(links(nav).includes(p.link), !p.only || p.only === g.id, `${g.name} ${p.link}`); }
  }
});
test("Tekken 7's menu pictures are its own", { skip: !isFile('public/icons/tekken-nav') && 'public/ is not here' }, () => {
  const icons = menuOf('tekken', SERIES.tekken.games[1]).groups.flatMap(g => [g.img ?? g.icon, ...g.pages.map(p => p.icon)]);
  for (const i of icons) assert.ok(i.includes('/tekken-nav/7/') && isFile('public' + i), i);
});
test('every Triple A menu row has an icon of the one silver set', () => {
  const homes = json('data/sidebar.json').tripleA.flatMap(g => g.link ?? []);
  for (const [key, nav] of Object.entries(gameNav)) if (homes.includes(nav.home) || nav.home.startsWith('/gta-')) for (const g of nav.groups) for (const p of [g, ...g.pages]) if (g.name !== 'Articles') { assert.match(p.icon, /^\/aaa\/nav\/[\w-]+\.svg$/, `${key} ${p.name}`); assert.ok(isFile('public' + p.icon), p.icon); }
});
test("Silksong's pages are the ones its lobby has", () => {
  const skip = /skip: \[([^\]]+)\]\.map/.exec(fs.readFileSync(new URL('sections/hk/data.ts', app), 'utf8'))[1].match(/[\w-]+/g).map(x => '/hollow-knight/tools/' + x);
  assert.deepEqual(gameNav['hollow-knight'].groups.flatMap(g => g.pages).filter(p => p.only).map(p => p.link).sort(), skip.sort());
});

test('every Tools, Resources and Archive page finds its own icon for the banner', () => {
  for (const [key, nav] of Object.entries(gameNav)) for (const g of nav.groups ?? []) if (g.pages.length && g.icon?.startsWith('/aaa/nav/'))
    assert.equal(buildSectionNav(key, g.link.replace(/\/$/, '')).hub.find(h => h.active)?.img, g.icon, `${key} ${g.name}`);
});
