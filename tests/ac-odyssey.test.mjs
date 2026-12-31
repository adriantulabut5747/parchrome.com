// Odyssey: every mod has its picture and its steps, a pack puts what a mod needs before that mod, and every row of the lists has its pictures.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { CULT } from '../app/sections/ac/odyssey/cult.ts';
import { MODS, PACKS } from '../app/sections/ac/odyssey/modList.ts';

// the app leaves ".ts" out of its imports, node wants it
registerHooks({ resolve: (id, from, next) => next(/^\.\.?\/[^.]*$/.test(id) && from.parentURL?.includes('/app/') ? id + '.ts' : id, from) });
const at = p => new URL('../' + p, import.meta.url);
test('mods and packs', () => {
  const by = Object.fromEntries(MODS.map(m => [m.id, m])), pic = f => ['', '-s'].every(s => existsSync(at(`public/aaa/mods/aco-${f}${s}.webp`)));
  assert.equal(Object.keys(by).length, MODS.length); assert.equal(new Set(MODS.map(m => m.href)).size, MODS.length);
  for (const m of MODS) assert.ok(pic(m.id) && m.install.length && /likes, .* downloads$/.test(m.rated) && /20\d\d$/.test(m.version), m.id);
  for (const p of PACKS) {
    assert.ok(pic('pack-' + p.id), p.id);
    p.mods.forEach((id, i) => { assert.ok(by[id], id); for (const n of by[id].needs ?? []) if (by[n]) assert.ok(p.mods.slice(0, i).includes(n), `${p.id}: ${n} before ${id}`); });
  }
});

test('pictures of the lists', () => {
  const read = f => readFileSync(at('app/sections/ac/odyssey/' + f), 'utf8'), pics = JSON.parse(read('pics.json'));
  for (const [id, l] of Object.entries(pics)) for (const [file, alt] of l) assert.ok(alt && existsSync(at(`public/aaa/ac/odyssey/g/${file}.webp`)), `${id}: ${file}`);
  const rows = ['Lists.tsx', 'Choices.tsx', 'ExtrasPage.tsx'].flatMap(f => [...read(f).matchAll(/\bid: '((?:first|say|stuck|tale|extra)-[^']+)'/g)].map(m => m[1]));
  for (const c of CULT) { assert.ok(pics['cult-' + c.id] && pics['who-' + c.id], c.id); if (c.secret || c.way === 'sage' || c.way === 'last') assert.ok(pics['cover-' + c.id], c.id + ' has no cover'); }
  assert.ok(rows.length >= 46); assert.deepEqual(rows.filter(id => !pics[id]?.length), []); assert.equal(new Set(rows).size, rows.length);
});

test('every build piece and every region has its picture', async () => {
  const { BUILDS, picsOfPart } = await import('../app/sections/ac/odyssey/builds.ts'), { REGIONS } = await import('../app/sections/ac/odyssey/regions.ts');
  const pic = f => assert.ok(existsSync(at(`public/aaa/ac/odyssey/${f}.webp`)), f);
  for (const b of BUILDS) for (const p of b.parts) { const l = picsOfPart(p); assert.ok(l.length, `${b.id}: ${p.name}`); if (p.each) assert.equal(l.length, p.each.length, p.name); l.forEach(x => pic('gear/' + x)); }
  for (const r of REGIONS) pic('reg/' + r.id.slice(4));
});

test('Weapons and Armor: every pick is told in full, with a picture for each step it can have one for', async () => {
  const { HUNTS, KITS, TOLD } = await import('../app/sections/ac/odyssey/full.ts'), { WEAPONS } = await import('../app/sections/ac/odyssey/gear.ts'), pics = JSON.parse(readFileSync(at('app/sections/ac/odyssey/pics.json'), 'utf8'));
  const file = f => assert.ok(existsSync(at('public' + f)), f), bare = /^(set-arena-[2-5]|cult-|first-)/;
  assert.equal(new Set(HUNTS.map(h => h.id)).size, HUNTS.length); assert.deepEqual(HUNTS.map(h => h.id).sort(), Object.keys(KITS).sort());
  for (const h of HUNTS) {
    const k = KITS[h.id]; file(h.pic); for (const x of k.pics) assert.ok(pics['kit-' + x], x);
    assert.equal(new Set(h.legs.map(l => l.id)).size, h.legs.length, h.id);
    for (const l of h.legs) assert.ok(pics[l.id] || bare.test(l.id), l.id);
    for (const x of k.pieces ?? []) { file(`/aaa/ac/odyssey/gear/${x.id}.webp`); assert.ok(!x.leg || h.legs.some(l => l.id === x.leg), x.id); }
    for (const id of Object.keys(k.more ?? {})) assert.ok(h.legs.some(l => l.id === id), id);
  }
  for (const w of WEAPONS) if (!TOLD.has(w.id)) assert.ok(pics[w.id] || pics[w.id.replace('cult-', 'sage-')], w.id);
  assert.equal(WEAPONS.filter(w => TOLD.has(w.id)).length, TOLD.size);
});

test('Monsters: every picture is there, and no tick is used twice', async () => {
  const { ANIMALS, ANSWERS, ATLANTIS, BEASTS, sign } = await import('../app/sections/ac/odyssey/beasts.ts'), pics = JSON.parse(readFileSync(at('app/sections/ac/odyssey/pics.json'), 'utf8')), files = new Set(Object.values(pics).flat().map(p => p[0]));
  const ids = [...BEASTS, ...ANIMALS, ...ATLANTIS].map(x => x.id); assert.equal(new Set(ids).size, 21);
  for (const b of BEASTS) { assert.equal(b.way.length, 4, b.id); for (const f of [b.big + '-1', ...b.way.map(w => w.pic)]) assert.ok(files.has(f), f); }
  for (const x of [...ANIMALS, ...ATLANTIS]) assert.ok(pics[x.id]?.length >= 2, x.id);
  assert.equal(ANSWERS.length, 12); for (const [a] of ANSWERS) assert.ok(existsSync(at('public' + sign(a))), a);
});

test('Riddles and tombs: a map for each, and a photo of the spot for all but one', async () => {
  const { RIDDLES, TOMBS } = await import('../app/sections/ac/odyssey/ostraka.ts'), pics = JSON.parse(readFileSync(at('app/sections/ac/odyssey/pics.json'), 'utf8')), files = [...RIDDLES, ...TOMBS].flatMap(x => pics[x.id].map(p => p[0]));
  for (const x of [...RIDDLES, ...TOMBS]) { assert.match(pics[x.id][0][1], /^Map: /, x.id); assert.ok(pics[x.id].length > 1 || x.id === 'tomb-artemision', x.id); }
  assert.equal(new Set(files).size, files.length); assert.equal(new Set(RIDDLES.map(r => r.part)).size, 5); assert.equal(new Set(RIDDLES.map(r => r.says)).size, 60);
});
