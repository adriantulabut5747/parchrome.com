// node --test tests/mgs.test.mjs : Metal Gear Solid V's and Snake Eater Delta's places, lists, links, pictures and menu. No browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const url = p => new URL('../' + p, import.meta.url), read = p => fs.readFileSync(url(p), 'utf8'), json = p => JSON.parse(read(p));
const D = 'app/sections/mgs/', v = json(D + 'data/map-v.json'), delta = json(D + 'data/map-delta.json'), all = [...v, ...delta], ids = new Set(all.map(p => p.id));
const src = fs.readdirSync(url(D), { recursive: true }).filter(f => /\.(tsx?|json)$/.test(f)).map(f => [f.replaceAll('\\', '/'), read(D + f)]), words = src.map(x => x[1]).join('\n');
const routes = read('app/routes.ts'), nav = json('app/data/game-nav.json')['metal-gear'], added = json('app/legacy/added.json').filter(x => x.path?.startsWith('/metal-gear/'));
const count = (list, by) => list.reduce((o, p) => ({ ...o, [p[by]]: (o[p[by]] ?? 0) + 1 }), {});
const load = f => import('../' + D + 'data/' + f + '.ts');

test('every place is there once, on its map, with the way and the prize', () => {
  assert.equal(ids.size, all.length);
  for (const p of all) {
    assert.ok(p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1, p.id); assert.ok(p.name && p.how?.length > 8 && p.sheet, p.id);
    if (p.kind !== 'last') assert.ok(p.gets, p.id + ' gets');
    assert.doesNotMatch(JSON.stringify(p), /undefined|NaN|[–—]|\bTODO\b/, p.id);
  }
});
test('the counts the games give', () => {
  const a = count(v, 'kind'), b = count(delta, 'kind');
  assert.equal(a.invoice, 21); assert.equal(a.animal, 47); assert.equal(b.kerotan, 64); assert.equal(b.gako, 64); assert.equal(a.photo, 10);
  const inv = count(v.filter(p => p.kind === 'invoice'), 'sheet'); assert.deepEqual(Object.values(inv).sort((x, y) => x - y), [9, 12]);
  for (const p of delta.filter(p => p.kind === 'kerotan' || p.kind === 'gako')) assert.ok(p.video?.id && p.video.at >= 0, p.id);
  for (const p of v.filter(p => ['invoice', 'blueprint', 'key', 'animal'].includes(p.kind))) assert.ok(p.video?.id && p.video.at >= 0, p.id);
});
test('the lists: 59 camos, 25 faces, the prologue and 50 missions, 20 key items', async () => {
  const { CAMOS, FACES, PICKS, BOARDS } = await load('camo'), { MISSIONS } = await load('missions'), { KEYS } = await load('unlocks');
  assert.equal(CAMOS.length, 59); assert.equal(FACES.length, 25); assert.equal(KEYS.length, 20);
  assert.deepEqual(MISSIONS.map(m => m.n), Array.from({ length: 51 }, (_, i) => i));
  for (const list of [CAMOS, FACES, KEYS]) assert.equal(new Set(list.map(x => x.id)).size, list.length);
  const wear = new Set([...CAMOS, ...FACES].map(x => x.name)), boards = new Set(BOARDS.map(b => b[0]));
  for (const p of PICKS) { assert.ok(p.camo.split(', then ').every(c => wear.has(c)) || /^(Any|All but)/.test(p.camo), p.area + ' ' + p.camo); assert.ok(p.face.split(', then ').every(f => wear.has(f) || f === 'Any'), p.area + ' ' + p.face); assert.ok(boards.has(p.board), p.board); if (p.get) assert.ok(ids.has(p.get), p.get); }
});
test('every boss has a way without killing and one with', async () => {
  const { BOSSES } = await load('bosses'); assert.ok(BOSSES.length >= 9);
  for (const b of BOSSES) { if (b.pin) assert.ok(ids.has(b.pin), b.id); for (const w of [b.soft, b.hard].filter(Boolean)) assert.ok(w.answer && w.steps.length, b.id); }
});
test('every radio number is a real one', async () => {
  const { RADIO } = await load('radio');
  for (const r of RADIO) for (const n of r.at) if (n) assert.match(n, /^1[45]\d\.\d\d$/, r.name);
});
test('every link to a pin or a kind of pin leads somewhere', () => {
  for (const [f, t] of src) {
    for (const [, id] of t.matchAll(/(?:\bpin: |<P id=|onMap\()["']([a-z0-9-]+)["']/g)) assert.ok(ids.has(id) || id.endsWith('-'), f + ' ' + id);
    for (const [, g, k] of t.matchAll(/map\?game=(v|delta)&kind=([a-z]+)/g)) assert.ok((g === 'v' ? v : delta).some(p => p.kind === k), f + ' ' + k);
  }
});
test('every inner link has a page', () => {
  for (const [f, t] of src) for (const [, p] of t.matchAll(/(?:at="|\/metal-gear\/|['"`\[]\/?)((?:tools|guides)\/[a-z][a-z0-9-]+)["'`?#]/g)) assert.ok(routes.includes(`'metal-gear/${p}'`), f + ' ' + p);
});
test('the menu, the pages and the addresses fit together', () => {
  assert.deepEqual(nav.groups.map(g => g.name).slice(-3), ['Map', 'Tools', 'Guides']);
  const paths = new Set(added.map(x => x.path.replace(/\/$/, '')));
  for (const g of nav.groups) for (const p of g.pages) { assert.ok(!p.soon && p.link, p.name); assert.ok(p.name.length <= 18, p.name); assert.ok(paths.has(p.link.replace(/\/$/, '')), p.link); }
  for (const x of added) { assert.ok(x.title.length <= 95, x.title); assert.ok(x.description.length >= 70 && x.description.length <= 200, x.path + ' ' + x.description.length); }
});
test('every painted icon a page asks for is there', async () => {
  const { placeIcon, swatch } = await load('icons'), { CAMOS, FACES, PICKS } = await load('camo'), there = n => fs.existsSync(url(`public/aaa/metal-gear/icons/${n}.svg`));
  for (const [kind, list] of [['c', CAMOS], ['f', FACES]]) for (const c of list) assert.ok(there(swatch(kind, c.name)), kind + ' ' + c.name);
  for (const p of PICKS) assert.ok(there(swatch('c', p.camo)) && there(swatch('f', p.face)), p.area);
  for (const p of all) if (['animal', 'food', 'camo', 'face', 'weapon', 'gear', 'key', 'blueprint', 'plant'].includes(p.kind)) assert.ok(there(placeIcon(p.id, p.name)), p.id);
  for (const [, n] of words.matchAll(/(?:\bico(?:=|: )|<Ico n=|\bat\()["']([a-z0-9-]+)["']/g)) assert.ok(there(n), n);
});
test('guides: at least fourteen, both games, each with its picture and its page', () => {
  const list = [...read(D + 'guides/list.ts').matchAll(/^  g\('([a-z0-9-]+)', '[^']+', '[^']+', '([vd]\d+)'(?:, '(v|delta)')?\)/gm)];
  assert.ok(list.length >= 14); assert.ok(list.filter(g => g[3] === 'v').length >= 5 && list.filter(g => g[3] === 'delta').length >= 5);
  for (const [, slug, img] of list) { assert.ok(routes.includes(`'metal-gear/guides/${slug}'`), slug); for (const s of ['', '-s']) assert.ok(fs.existsSync(url(`public/aaa/metal-gear/${img}${s}.webp`)), img); }
  for (const [, row] of read(D + 'guides/list.ts').matchAll(/^const (?:V|DELTA) = \[(.*)\];/gm)) for (const [, s] of row.matchAll(/'([a-z-]+)'/g)) assert.ok(list.some(g => g[1] === s), s);
});
test('our own words: no long dashes, no British spelling, no leftovers', () => {
  for (const [f, t] of src) assert.doesNotMatch(t, /[–—]|\bcolours?\b|\bdefence\b|\bcentre\b|lorem|TODO|FIXME/i, f);
  assert.ok(!/i\.imgur|c46xM5-wScg|n9ox4NisSIQ/.test(words));
});
test('every screenshot slot in the list is a real one', () => {
  const used = new Set([...ids, ...[...words.matchAll(/shot="([a-z0-9-]+)"/g)].map(m => m[1])]);
  for (const [, id] of read('docs/triple-a/metal-gear-shots.md').matchAll(/^\| `([a-z0-9-]+)`/gm)) assert.ok(used.has(id) || id.startsWith('d-boss-'), id);
});
