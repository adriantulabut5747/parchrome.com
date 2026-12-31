// Mirage: every picture is there, no id stands twice, and every row of the lists has a picture.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { TOPICS, pic as canPic } from '../app/sections/ac/mirage/can.ts';
import { FIXES, pic as fixPic } from '../app/sections/ac/mirage/fixes.ts';
import { MODS, PACKS } from '../app/sections/ac/mirage/modList.ts';

const at = p => new URL('../' + p, import.meta.url), pub = p => existsSync(at('public' + p));
const once = (l, what) => assert.equal(new Set(l).size, l.length, what + ' stands twice');

test('Fix my game', () => {
  once(FIXES.map(f => f.id), 'a problem');
  for (const f of FIXES) { assert.ok(pub(fixPic(f.id)), f.id); assert.ok(f.steps.length > 2, f.id); once(f.steps.map(s => s.do), f.id); }
});

test('Can I...?', () => {
  once(TOPICS.flatMap(t => t.asks.map(a => a.q)), 'a question');
  for (const t of TOPICS) { assert.ok(pub(canPic(t.id)), t.id); for (const a of t.asks) assert.ok(a.q.endsWith('?') && a.why.endsWith('.'), a.q); }
});

test('mods and packs', () => {
  const pic = f => ['', '-s'].every(s => pub(`/aaa/mods/acm-${f}${s}.webp`)), ids = MODS.map(m => m.id);
  once(ids, 'a mod'); once(MODS.map(m => m.href), 'a page');
  for (const m of MODS) assert.ok(pic(m.id) && m.install.length && /likes, .* downloads$/.test(m.rated) && /20\d\d$/.test(m.version), m.id);
  for (const p of PACKS) { assert.ok(pic('pack-' + p.id), p.id); for (const id of p.mods) assert.ok(ids.includes(id), id); }
});

test('every row of the lists has its pictures', async () => {
  const pics = JSON.parse(readFileSync(at('app/sections/ac/mirage/pics.json'), 'utf8')), { CHESTS, SHARDS, ENIGMAS, BOOKS, ARTIFACTS, TALES } = await import('../app/sections/ac/mirage/finds.ts');
  const quests = [...readFileSync(at('app/sections/ac/mirage/Quests.tsx'), 'utf8').matchAll(/id: '(q-[a-z]+)'/g)].map(m => m[1]), early = [...readFileSync(at('app/sections/ac/mirage/Early.tsx'), 'utf8').matchAll(/id: '(get-[a-z]+)'/g)].map(m => m[1]);
  const alula = [...Array(8)].map((_, i) => `goods-${i + 1}`).concat([1, 2, 3, 4, 5, 6].map(n => 'oud-' + n), [1, 2, 3, 4, 5].map(n => 'folk-' + n), [1, 2, 3, 4].map(n => 'alula-' + n));
  const ids = [...[CHESTS, SHARDS, ENIGMAS, BOOKS, ARTIFACTS, TALES].flatMap(l => l.map(x => x.id)), ...quests, ...early, ...alula, ...['knife', 'smoke', 'dart', 'noise', 'trap'].map(t => 'tool-' + t)];
  assert.equal(quests.length, 9); once(ids, 'an id');
  for (const id of ids) assert.ok(pics[id]?.length, 'no picture: ' + id);
  for (const [id, list] of Object.entries(pics)) { assert.ok(ids.includes(id), 'pictures nobody shows: ' + id); once(list.map(p => p[0]), id); for (const [file, alt] of list) { assert.ok(pub(`/aaa/ac/mirage/g/${file}.webp`), file); assert.ok(alt.length > 3, file); } }
});

test('gear, costumes, skills and posters have their pictures', async () => {
  const { GEAR, LOOKS, pic } = await import('../app/sections/ac/mirage/gear.ts');
  for (const g of GEAR) assert.ok(pub(pic(g.id)), g.id);
  for (const [, items] of LOOKS) for (const [p] of items) assert.ok(pub(`/aaa/ac/mirage/looks/${p}.webp`), p);
  for (const [, p] of readFileSync(at('app/sections/ac/mirage/Skills.tsx'), 'utf8').matchAll(/\['([a-z0-9-]+)', '[^']+', \d,/g)) assert.ok(pub(`/aaa/ac/mirage/skills/${p}.webp`), p);
  for (const f of readFileSync(at('app/sections/ac/mirage/hunts.ts'), 'utf8').matchAll(/'(gear\/want-[a-z]+)'/g)) assert.ok(pub(`/aaa/ac/mirage/${f[1]}.webp`), f[1]);
  for (const p of JSON.parse(readFileSync(at('app/sections/ac/mirage/pages.json'), 'utf8'))) assert.ok(pub(`/aaa/home/mirage/p/${p.slug}.webp`), 'no poster: ' + p.slug);
});

test('the checklist’s pictures exist', () => {
  for (const [, n] of readFileSync(at('app/sections/ac/mirage/Checklist.tsx'), 'utf8').matchAll(/pic: g\('([^']+)'\)/g)) assert.ok(pub(`/aaa/ac/mirage/g/${n}.webp`), n);
});
