// node --test tests/hk.test.mjs : Hollow Knight's and Silksong's data, links and pictures, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const url = p => new URL('../' + p, import.meta.url), read = p => fs.readFileSync(url(p), 'utf8'), json = p => JSON.parse(read(p));
const D = 'app/sections/hk/', hk = json(D + 'map-hk.json'), ss = json(D + 'map-ss.json'), pins = new Set([...hk, ...ss].map(p => p.id));
const nav = json('app/data/game-nav.json')['hollow-knight'], added = json('app/legacy/added.json').filter(x => x.path?.startsWith('/hollow-knight/'));
const src = fs.readdirSync(url(D)).filter(f => /\.tsx?$/.test(f)).map(f => [f, read(D + f)]), one = f => src.find(x => x[0] === f)[1];
const paths = new Set(added.map(x => x.path)), n = (list, kind) => list.filter(p => p.kind === kind).length;

test('every place is there once, inside its map', () => {
  assert.equal(pins.size, hk.length + ss.length);
  for (const p of [...hk, ...ss]) { assert.ok(p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1 && p.name && p.how && p.area, p.id); assert.equal(p.id.startsWith('ss-'), ss.includes(p), p.id); }
});
test('the counts of both games', () => {
  assert.equal(n(hk, 'grub'), 46); assert.equal(n(hk, 'mask'), 16); assert.equal(n(hk, 'vessel'), 9); assert.equal(n(hk, 'ore'), 6);
  assert.equal(n(ss, 'flea'), 30); assert.equal(n(ss, 'mask'), 20); assert.equal(n(ss, 'spool'), 18); assert.equal(n(ss, 'oil'), 3);
});
test('40 charms, and every set fits 11 notches', async () => {
  const { CHARMS, CHARM_BUILDS, TOOL_BUILDS } = await import('../app/sections/hk/charms.ts');
  assert.equal(CHARMS.length, 40);
  for (const [name, , list] of CHARM_BUILDS) { assert.equal(new Set(list).size, list.length, name); assert.ok(list.reduce((s, i) => s + CHARMS[i - 1][0], 0) <= 11, name); }
  const tools = new Set(ss.filter(p => p.kind === 'tool').map(p => p.name));
  for (const [name, , , list] of TOOL_BUILDS) for (const t of list) assert.ok(tools.has(t), `${name}: ${t}`);
});
test('60 reelbugs', async () => {
  const { REELBUGS } = await import('../app/sections/hk/reelbugs.ts');
  assert.equal(new Set(Object.values(REELBUGS).flat().map(x => x[0])).size, 60);
});
test('every boss has its guide, its pictures and a video', async () => {
  const [{ FREE, MAIN }, { HK_GUIDES }, { SS_GUIDES }, { VIDEOS }] = await Promise.all(['guides', 'guides-hk', 'guides-ss', 'videos'].map(f => import(`../app/sections/hk/${f}.ts`)));
  const guides = { ...HK_GUIDES, ...SS_GUIDES }, ids = [...[...hk, ...ss].filter(p => p.kind === 'boss').map(p => p.id), ...FREE.map(f => f.id)].sort();
  assert.deepEqual(Object.keys(guides).sort(), ids); assert.equal(new Set(MAIN).size, MAIN.length);
  for (const id of [...MAIN, ...Object.keys(VIDEOS)]) assert.ok(ids.includes(id), id);
  for (const id of ids) {
    const g = guides[id]; assert.ok(g.plan.length > 40 && g.moves.length && g.moves.every(m => m.length === 3 && m.every(Boolean)), id); assert.equal(new Set(g.moves.map(m => m[0])).size, g.moves.length, id);
    for (const d of ['boss', 'art']) assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/${d}/${id}.webp`)), d + '/' + id);
    if (id !== 'grimmkin') assert.ok(VIDEOS[id]?.length && VIDEOS[id].every(v => /^[\w-]{11}$/.test(v[0]) && v[1] && v[2] > 0), 'video: ' + id);
  }
});
test('every page has its address, its menu line, its search line and its route', () => {
  const menu = nav.groups.flatMap(g => [g.link, ...g.pages.map(p => p.link)]), search = read('app/data/search.json'), routes = read('app/routes.ts');
  assert.deepEqual(new Set(menu), paths);
  for (const p of paths) { assert.ok(search.includes(`"link": "${p}"`), 'search: ' + p); assert.ok(routes.includes(`route('${p.replace(/^\/|\/$/g, '')}'`), 'route: ' + p); }
  for (const x of added) assert.ok(x.title && x.description && x.description.length > 40 && !/undefined/.test(x.title + x.description), x.path);
  assert.equal(new Set(added.map(x => x.title)).size, added.length);
});
test('every link goes somewhere', () => {
  for (const [f, s] of src) {
    for (const m of s.matchAll(/pin(?:=|\(')((?:ss-)?[a-z0-9]+(?:-[a-z0-9]+)*)/g)) if (!s.slice(m.index, m.index + 60).includes('${')) assert.ok(pins.has(m[1]), `${f}: ${m[1]}`);
    for (const m of s.matchAll(/\bkind=(\w+)/g)) assert.ok([...hk, ...ss].some(p => p.kind === m[1]), `${f}: ${m[1]}`);
    for (const m of s.matchAll(/'(\/hollow-knight\/[a-z0-9/-]*)(?:[?#][^']*)?'/g)) if (!/\/(tools|guides)\/$/.test(m[1])) assert.ok(paths.has(m[1]), `${f}: ${m[1]}`);
    for (const m of s.matchAll(/at="((?:tools|guides)\/[a-z0-9-]+)/g)) assert.ok(paths.has('/hollow-knight/' + m[1]), `${f}: ${m[1]}`);
  }
});
test('a banner for every page, and the game’s own picture for everything on a wall', async () => {
  const pic = p => fs.existsSync(url('public/aaa/hollow-knight/' + p + '.webp'));
  const { CHARMS, TOOLS } = await import('../app/sections/hk/charms.ts'), { ITEMS, WISH_KIND, DOES, pinArt } = await import('../app/sections/hk/more.ts'), { REELBUGS } = await import('../app/sections/hk/reelbugs.ts');
  const slug = s => s.toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-'), art = id => assert.ok(pic('art/' + id), 'picture: ' + id);
  for (const p of [...hk, ...ss]) { const id = pinArt(p); if (id) art(id); else assert.ok(!['boss', 'ability', 'tool', 'charm', 'crest', 'key'].includes(p.kind) || p.id.startsWith('white-'), p.id); }
  CHARMS.forEach((_, i) => art('charm-' + (i + 1)));
  for (const g of ['hk', 'ss']) for (const x of ITEMS[g]) { art(`item-${g === 'ss' ? 'ss-' : ''}${slug(x.name)}`); assert.ok(x.kind, x.name); }
  for (const [name] of Object.values(REELBUGS).flat()) art('ss-reelbug-' + slug(name));
  for (const k of Object.values(WISH_KIND)) art('quest-' + k);
  assert.deepEqual(new Set(Object.keys(TOOLS)), new Set(ss.filter(p => p.kind === 'tool').map(p => p.id.slice(8))));
  for (const p of [...hk, ...ss]) if (p.kind === 'ability') assert.ok(p.gets || DOES[p.id], 'what it does: ' + p.id);
  for (const id of Object.keys(WISH_KIND)) assert.ok(pins.has('ss-wish-' + id), id);
  for (const p of paths) if (p !== '/hollow-knight/') assert.ok(pic('banners/' + p.replace(/\/$/, '').split('/').pop()), p);
  for (const p of ['hero-hk', 'hero-ss', 'hero-hk-phone', 'hero-ss-phone']) assert.ok(pic(p), p);
});
test('a line that leaves a piece of a music pillar goes on in the piece below', async () => {
  const { PILLARS } = await import('../app/sections/hk/pillars.ts'), at = (p, end, v) => p.stems.filter(s => s[end] === v).map(s => s[0]).sort((a, b) => a - b);
  assert.equal(PILLARS.length, 4);
  for (const [name, list] of PILLARS) {
    assert.equal(list.length, 4, name); assert.deepEqual(at(list[0], 1, 0), [], name + ': nothing comes from above the first'); assert.deepEqual(at(list[3], 2, 68), [], name + ': nothing leaves the last');
    for (let i = 0; i < 3; i++) { const out = at(list[i], 2, 68), into = at(list[i + 1], 1, 0); assert.ok(out.length && out.length === into.length && out.every((x, k) => Math.abs(x - into[k]) < 1), `${name}, piece ${i + 1}: ${out} / ${into}`); }
  }
});
test('the songs page opens places that are on the map', async () => {
  const { BELLS, SONGS } = await import('../app/sections/hk/more.ts');
  for (const id of [...BELLS.map(b => b[1]), ...SONGS.flatMap(s => (s.pin ? [s.pin[0]] : []))]) assert.ok(pins.has(id), id);
});
