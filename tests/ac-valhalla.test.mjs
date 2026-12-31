// Valhalla: every mod has its picture and its steps, a pack puts what a mod needs before that mod, and every row of the lists has its pictures.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { MODS, PACKS } from '../app/sections/ac/valhalla/modList.ts';
import { RIVALS } from '../app/sections/ac/valhalla/insults.ts';
import { ORDER } from '../app/sections/ac/valhalla/order.ts';
import { REGIONS } from '../app/sections/ac/valhalla/regions.ts';
import { PUZZLES } from '../app/sections/ac/valhalla/stuck.ts';

const at = p => new URL('../' + p, import.meta.url);
test('mods and packs', () => {
  const by = Object.fromEntries(MODS.map(m => [m.id, m])), pic = f => ['', '-s'].every(s => existsSync(at(`public/aaa/mods/acv-${f}${s}.webp`)));
  assert.equal(Object.keys(by).length, MODS.length); assert.equal(new Set(MODS.map(m => m.href)).size, MODS.length);
  for (const m of MODS) assert.ok(pic(m.id) && m.install.length && /likes, .* downloads$/.test(m.rated) && /20\d\d$/.test(m.version), m.id);
  for (const p of PACKS) {
    assert.ok(pic('pack-' + p.id), p.id);
    p.mods.forEach((id, i) => { assert.ok(by[id], id); for (const n of by[id].needs ?? []) if (by[n]) assert.ok(p.mods.slice(0, i).includes(n), `${p.id}: ${n} before ${id}`); });
  }
});

test('pictures of the lists', () => {
  const pics = JSON.parse(readFileSync(at('app/sections/ac/valhalla/pics.json'), 'utf8')), rows = [...PUZZLES, ...ORDER, ...RIVALS];
  for (const [id, l] of Object.entries(pics)) for (const [file, alt] of l) assert.ok((alt || id.startsWith('who-')) && existsSync(at(`public/aaa/ac/valhalla/g/${file}.webp`)), `${id}: ${file}`);
  assert.deepEqual(rows.map(r => r.id).filter(id => !pics[id]?.length), []); assert.equal(new Set(rows.map(r => r.id)).size, rows.length);
  for (const r of REGIONS) assert.ok(existsSync(at(`public/aaa/ac/valhalla/reg/${r.id.slice(4)}.webp`)), r.id);
  for (const n of ['birna', 'finnr', 'rollo', 'vili']) assert.ok(existsSync(at(`public/aaa/ac/valhalla/g/join-${n}.webp`)), n);
});
