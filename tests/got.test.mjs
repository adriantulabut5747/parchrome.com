// node --test tests/got.test.mjs : Ghost of Tsushima's data, links and pictures, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const url = p => new URL('../' + p, import.meta.url);
const json = p => JSON.parse(fs.readFileSync(url(p), 'utf8'));
const pins = json('app/sections/got/data/pins.json'), places = json('app/sections/got/data/places.json');
const shrines = json('app/sections/got/data/shrines.json'), trophies = json('app/sections/got/data/trophies.json');
const nav = json('app/data/game-nav.json')['ghost-of-tsushima'], added = json('app/legacy/added.json');
const src = fs.readdirSync(url('app/sections/got'), { recursive: true }).filter(f => f.endsWith('.tsx')).map(f => [f, fs.readFileSync(url('app/sections/got/' + f), 'utf8')]);

test('every place is on one board, inside it, once', () => {
  const ids = new Set();
  for (const p of pins) {
    assert.ok(!ids.has(p.id), 'twice: ' + p.id); ids.add(p.id);
    assert.ok(['izuhara', 'toyotama', 'kamiagata', 'iki'].includes(p.sheet), p.id);
    assert.ok(p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1, p.id);
    assert.ok(p.name && p.how, p.id);
  }
  assert.equal(pins.length, places.length);
});
test('the counts the guides agree on', () => {
  const n = (kind, iki = false) => pins.filter(p => p.kind === kind && (p.sheet === 'iki') === iki).length;
  assert.equal(n('fox-den'), 49); assert.equal(n('hot-spring'), 18); assert.equal(n('bamboo-strike'), 16); assert.equal(n('shinto-shrine'), 16);
  assert.equal(n('lighthouse'), 8); assert.equal(n('mythic'), 7); assert.equal(n('mythic', true), 2); assert.equal(n('archery-challenge', true), 8);
  assert.equal(n('animal-sanctuary', true), 9); assert.equal(n('memory', true), 5);
  assert.equal(trophies.length, 77); assert.equal(trophies.filter(t => t.group === 'base').length, 52);
  assert.equal(new Set(trophies.map(t => t.id)).size, 77);
});
test('shrine cards and easter eggs point at real pins', () => {
  const ids = new Set(pins.map(p => p.id));
  for (const s of shrines) assert.ok(ids.has(s.id), s.id);
  for (const id of ['forgotten-shrine-iki-1', 'forgotten-shrine-iki-2', 'forgotten-shrine-iki-3']) assert.ok(ids.has(id), id);
  for (const [f, s] of src) for (const m of s.matchAll(/mythic-tales#(mythic-[a-z-]+)/g)) assert.ok(ids.has(m[1]), f + ': ' + m[1]);
});
test('every menu row has its page, and every page its prerender line', () => {
  const paths = new Set(added.map(a => a.path ?? a.url ?? a.href ?? a[0]).filter(Boolean));
  for (const g of nav.groups) for (const p of g.pages) {
    if (p.soon) continue;
    assert.ok(paths.has(p.link) || paths.has(p.link.replace(/\/$/, '')) || paths.has(p.link + '/'), 'no prerender line: ' + p.link);
  }
});
test('links inside the game go through the base path', () => {
  for (const [f, s] of src) assert.ok(!/href=\{`\$\{HOME\}|href="\/ghost-of-tsushima/.test(s), f + ' has a raw link: use to() or <Go>');
});
test('the map boards and icons exist', () => {
  for (const b of ['izuhara', 'toyotama', 'kamiagata', 'iki']) for (const s of ['', '-s']) assert.ok(fs.existsSync(url(`public/aaa/ghost-of-tsushima/map/${b}${s}.webp`)), b + s);
  for (const f of ['photos/duel', 'photos/duel-s', 'photos/lilies', 'photos/bridge', 'photos/coast', 'photos/ride', 'photos/temple', 'photos/iki', 'photos/iki-s']) assert.ok(fs.existsSync(url(`public/aaa/ghost-of-tsushima/${f}.webp`)), f);
  const core = fs.readFileSync('app/sections/got/core.tsx', 'utf8');
  const keys = [...core.match(/const KEYS = \[([^\]]+)\]/)[1].matchAll(/'([a-z-]+)'/g)].map(m => m[1]);
  assert.ok(keys.length >= 26, 'picture list');
  for (const k of keys) for (const s of ['', '-s']) assert.ok(fs.existsSync(url(`public/aaa/ghost-of-tsushima/photos/${k}${s}.webp`)), 'photo ' + k + s);
  for (const c of ['samurai', 'hunter', 'ronin', 'assassin']) assert.ok(fs.existsSync(url(`public/aaa/ghost-of-tsushima/photos/legends-${c}.webp`)), c);
  const items = fs.readFileSync('app/sections/got/tools/Items.tsx', 'utf8');
  for (const [, n] of items.matchAll(/\{ name: '([^']+)'/g)) assert.ok(fs.existsSync(url(`public/aaa/ghost-of-tsushima/icons/${n.toLowerCase().replace(/ /g, '-')}.svg`)), 'item icon ' + n);
  for (const f of ['icon', 'cover', 'tile']) assert.ok(fs.existsSync(url(`public/aaa/ghost-of-tsushima/${f}.webp`)), f);
});

test('every source has its own written title', () => {
  const src = JSON.parse(fs.readFileSync('app/sections/got/data/sources.json', 'utf8'));
  const titles = JSON.parse(fs.readFileSync('app/sections/got/data/source-titles.json', 'utf8'));
  for (const u of new Set(Object.values(src).flat())) {
    assert.ok(titles[u], 'no title for ' + u);
    assert.ok(/^[^:]+: \S/.test(titles[u]) && !/\b\d{6,}\b|\.com\b|\bghost tsushima\b/i.test(titles[u]), 'rough title: ' + titles[u]);
  }
});
