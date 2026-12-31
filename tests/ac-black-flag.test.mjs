// Black Flag Resynced: every mod has its picture and its steps, a pack puts what a mod needs before that mod, and every picture of the lists exists.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { MODS, PACKS } from '../app/sections/ac/black-flag/modList.ts';

const at = p => new URL('../' + p, import.meta.url);
test('mods and packs', () => {
  const by = Object.fromEntries(MODS.map(m => [m.id, m])), pic = f => ['', '-s'].every(s => existsSync(at(`public/aaa/mods/acb-${f}${s}.webp`)));
  assert.equal(Object.keys(by).length, MODS.length); assert.equal(new Set(MODS.map(m => m.href)).size, MODS.length);
  for (const m of MODS) assert.ok(pic(m.id) && m.install.length && /likes, .* downloads$/.test(m.rated) && /20\d\d$/.test(m.version), m.id);
  for (const p of PACKS) {
    assert.ok(pic('pack-' + p.id), p.id);
    p.mods.forEach((id, i) => { assert.ok(by[id], id); for (const n of by[id].needs ?? []) if (by[n]) assert.ok(p.mods.slice(0, i).includes(n), `${p.id}: ${n} before ${id}`); });
  }
});

test('pictures of the lists', () => {
  const pics = JSON.parse(readFileSync(at('app/sections/ac/black-flag/pics.json'), 'utf8'));
  for (const [id, l] of Object.entries(pics)) for (const [file, alt] of l) assert.ok(alt && existsSync(at(`public/aaa/ac/black-flag/g/${file}.webp`)), `${id}: ${file}`);
});

test('every row has a picture or is one of the known ones without, and the big seven are whole', async () => {
  const pics = JSON.parse(readFileSync(at('app/sections/ac/black-flag/pics.json'), 'utf8')), f = await import('../app/sections/ac/black-flag/finds.ts'), { HUNTS, WEAPONS } = await import('../app/sections/ac/black-flag/hunts.ts');
  const rows = [...f.MAPS, ...f.GEAR, ...f.ART, ...f.PORTRAITS, ...f.PAINTINGS, ...f.MODELS, ...f.STONES], ids = new Set(rows.map(r => r.id)), legs = new Set(HUNTS.flatMap(h => h.legs.map(l => l.id))), have = l => l.filter(r => pics[r.id]).length;
  assert.equal(ids.size, rows.length, 'an id twice');
  // a picture whose row is gone would never be seen
  for (const id of Object.keys(pics)) assert.ok(ids.has(id) || /^(q|get|plan)-/.test(id), id);
  // without a picture: one map, the trinkets nobody has to dig for, fleet art, and what the story gives
  assert.deepEqual([f.MAPS, f.STONES, f.PORTRAITS].map(l => l.filter(r => !pics[r.id]).map(r => r.id)), [['map-3'], ['stone-1'], ['portrait-casse']]);
  assert.equal(have(f.GEAR.filter(g => !g.id.startsWith('gear-') || (g.group !== 'Trinkets' && !legs.has(g.id)))), f.GEAR.filter(g => g.group !== 'Trinkets' && !legs.has(g.id)).length, 'weapons and outfits');
  const pic = n => existsSync(at(`public/aaa/ac/black-flag/g/${n}.webp`));
  for (const h of HUNTS) {
    const w = WEAPONS[h.id]; assert.ok(pic(w.photo) && pic(w.poster) && h.legs.some(l => l.at), h.id); assert.deepEqual(Object.keys(w.steps).sort(), h.legs.map(l => l.id).sort(), h.id);
    for (const s of Object.values(w.steps)) assert.ok(pic(s.pic) && pic(s.icon) && (!s.spot || pic(s.spot)), `${h.id}: ${s.pic}`);
    const shown = Object.values(w.steps).flatMap(s => s.spot ? [s.pic, s.spot] : [s.pic]); assert.equal(new Set(shown).size, shown.length, `${h.id}: a picture twice`);
  }
  for (const [id, n] of [['prince', 3], ['dama', 5], ['twins', 4], ['impoluto', 4]]) for (let i = 1; i <= n; i++) assert.ok(pic(`ship-${id}-${i}`) && pic(`ship-${id}-map`), id);
});

test('Controls shows the PlayStation, Xbox and keyboard switch its text points to', () => {
  assert.ok(!readFileSync(at('app/sections/ac/black-flag/Controls.tsx'), 'utf8').includes('noButtons'));
});
