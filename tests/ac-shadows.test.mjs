// Shadows: every mod has its picture and its steps, a pack puts what a mod needs before that mod, and Fix my game and Can I...? have their pictures.
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
registerHooks({ resolve: (id, from, next) => next(/^\.\.?\/[^.]*$/.test(id) && from.parentURL?.includes('/app/') ? id + '.ts' : id, from) });

const there = p => assert.ok(existsSync(new URL('../public' + p, import.meta.url)), p + ' is missing'), at = f => import('../app/sections/ac/shadows/' + f), unique = (l, what) => assert.equal(new Set(l).size, l.length, what + ' twice');
test('mods and packs', async () => {
  const { MODS, PACKS } = await at('modList.ts'), by = Object.fromEntries(MODS.map(m => [m.id, m])), pic = f => ['', '-s'].forEach(s => there(`/aaa/mods/acs-${f}${s}.webp`));
  unique(MODS.map(m => m.id), 'a mod'); unique(MODS.map(m => m.href), 'a page');
  for (const m of MODS) { pic(m.id); assert.ok(m.install.length && /likes, .* downloads$/.test(m.rated) && /20\d\d$/.test(m.version), m.id); }
  for (const p of PACKS) { pic('pack-' + p.id); p.mods.forEach((id, i) => { assert.ok(by[id], id); for (const n of by[id].needs ?? []) { if (by[n]) assert.ok(p.mods.slice(0, i).includes(n), `${p.id}: ${n} before ${id}`); if (n.startsWith('A loader')) assert.ok(p.mods.slice(0, i).includes('fix'), `${p.id}: the loader before ${id}`); } }); }
});
test('Fix my game and Can I...? have their pictures, and only story answers are covered', async () => {
  const f = await at('fixes.ts'), c = await at('can.ts');
  unique(f.FIXES.map(x => x.id), 'a problem'); for (const x of f.FIXES) { there(f.pic(x.id)); assert.ok(x.steps.length >= 3, x.name); unique(x.steps.map(s => s.do), x.name + ': a step'); }
  for (const t of c.TOPICS) { there(c.pic(t.id)); for (const x of t.asks) { assert.equal(!!x.tells, t.id === 'story', x.q); if (x.more) assert.ok(existsSync(new URL('../app/routes/ac/' + x.more[1].replace('/assassins-creed/', '').split('#')[0] + '.tsx', import.meta.url)), x.q); } }
});
test('every row and every step has its pictures, and no row shows one twice', async () => {
  const { default: pics } = await import('../app/sections/ac/shadows/pics.json', { with: { type: 'json' } }), f = await at('finds.ts'), { PIECES, GOLD } = await at('trail.ts'), on = new Set(readdirSync(new URL('../public/aaa/ac/shadows/g', import.meta.url))), g = n => assert.ok(on.has(n + '.webp'), n + ' is missing'), sg = new Set(f.GEAR.map(x => x.id));
  for (const [id, l] of Object.entries(pics)) { unique(l.map(p => p[0]), id + ': a picture'); for (const [file, alt] of l) { g(file); assert.ok(alt, id); } }
  for (const x of [...f.GEAR, ...f.CASTLES, ...f.KOFUN, ...f.KUJI, ...f.KATA, ...f.EVENTS]) assert.ok(pics[x.id]?.length, x.id + ' has no picture');
  assert.equal(PIECES.length, 12); unique(PIECES.flatMap(p => p.legs.map(l => l.id)), 'a step');
  for (const p of PIECES) { there(p.pic); assert.ok(p.legs.some(l => l.at), p.id + ' has no video'); for (const l of p.legs) { l.pics.forEach(x => g(x[0])); if (l.icon) g(l.icon); assert.ok(l.id.startsWith('way-') || sg.has(l.id), l.id); } }
  for (const [file] of GOLD) g('i-' + file);
  for (const x of f.GEAR) if (x.kind === 'quest' && !x.name.startsWith('Destroyer')) assert.ok(f.clipOf(x), x.name + ' has no video');
});
