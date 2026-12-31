// node --test tests/boss-tiers.test.mjs : the boss tier list, and the server that counts its votes on a real SQLite table.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { rolldown } from 'rolldown';
import worker, { BASE, DLC } from '../workers/boss-votes/worker.js';

const read = async f => {
  const b = await rolldown({ input: new URL('../' + f, import.meta.url).pathname.replace(/^\/(\w:)/, '$1'), external: id => /^(react|react-router|~)/.test(id), logLevel: 'silent' });
  return import('data:text/javascript,' + encodeURIComponent((await b.generate({ format: 'esm' })).output[0].code));
};
const T = await read('app/sections/eld/tierList.ts');
const said = (t, more) => ({ t, lv: {}, n: [0, 0, 0, 0, 0], ...more });

test('twenty bosses, each with a level that fits, and every link to a boss exists', () => {
  assert.equal(T.BIG.length, 20); assert.equal(new Set(T.BIG.map(b => b.slug)).size, 20);
  for (const b of T.BIG) { assert.ok(b.lo > 0 && b.hi >= b.lo && b.hi <= (b.dlc ? 20 : 200), b.slug); assert.ok(b.area && b.k, b.slug); }
  assert.deepEqual(T.ROAD.map(b => b.slug).slice(0, 2), ['margit', 'godrick']); assert.equal(T.ROAD.length, 13); assert.ok(T.ROAD.every(b => !b.dlc));
  for (const [slug] of T.FOUGHT) assert.ok(!slug || T.big(slug), slug);
});
test('the server knows the same bosses as the page', () => {
  assert.deepEqual([...DLC].sort(), T.BIG.filter(b => b.dlc).map(b => b.slug).sort()); assert.deepEqual([...BASE].sort(), T.BIG.filter(b => !b.dlc).map(b => b.slug).sort());
});
test('are you ready: short, in between, above', () => {
  const m = T.big('malenia');
  assert.equal(T.ready(m, m.lo - 1)[0], 'Get stronger first'); assert.match(T.ready(m, m.lo - 1)[1], /1 level short/); assert.equal(T.ready(m, m.lo)[0], 'You are ready'); assert.equal(T.ready(m, m.hi)[0], 'You are ready'); assert.equal(T.ready(m, m.hi + 1)[0], 'You are strong enough');
  assert.match(T.ready(T.big('bayle'), 0)[1], /blessings short/);
});
test('votes move a boss only once there are enough', () => {
  const m = T.big('margit'), few = { b: { margit: said([19, 0, 0, 0, 0]) }, fav: {} }, many = { b: { margit: said([20, 0, 0, 0, 0]) }, fav: {} };
  assert.equal(T.tierOf(m, few), 'C'); assert.equal(T.tierOf(m, many), 'S'); assert.equal(T.inTier('S', many).length, 3); assert.equal(T.tierOf(m, { b: { margit: said([0, 0, 0, 0, 30]) }, fav: {} }), 'D');
  assert.equal(T.TIERS.flatMap(t => T.inTier(t, many)).length, 20);
  assert.equal(T.half([10, 0, 0, 0, 10]), '1'); assert.equal(T.half([1, 2, 10, 2, 1]), '6 to 15'); assert.equal(T.half([0, 0, 0, 1, 9]), 'More');
});

/** Cloudflare's database, as far as the server uses it. */
export function fake() {
  const db = new DatabaseSync(':memory:'); db.exec(readFileSync(new URL('../workers/boss-votes/schema.sql', import.meta.url), 'utf8'));
  const st = (q, a = []) => ({ bind: (...x) => st(q, x), all: () => ({ results: db.prepare(q).all(...a) }), first: async () => db.prepare(q).get(...a) });
  return { SALT: 'x', DB: { prepare: q => st(q), batch: async l => l.map(s => s.all()) }, db };
}
const post = (env, body, ip = '1.1.1.1', origin = 'https://parchrome.com') => worker.fetch(new Request('https://v.test/', { method: 'POST', headers: { origin, 'cf-connecting-ip': ip }, body: typeof body === 'string' ? body : JSON.stringify(body) }), env).then(r => r.status);
const get = env => worker.fetch(new Request('https://v.test/'), env).then(r => r.json());
const id = n => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;

test('the server counts, changes and takes back a vote', async () => {
  const env = fake();
  assert.equal(await post(env, { id: id(1), boss: 'malenia', t: 'S', lv: 134, n: 3, fav: true }), 200); assert.equal(await post(env, { id: id(2), boss: 'bayle', t: 'A', lv: 0, n: 0 }), 200);
  assert.deepEqual(await get(env), { b: { malenia: { t: [1, 0, 0, 0, 0], lv: { 13: 1 }, n: [0, 0, 0, 1, 0] }, bayle: { t: [0, 1, 0, 0, 0], lv: { 0: 1 }, n: [1, 0, 0, 0, 0] } }, fav: { malenia: 1 } });
  await post(env, { id: id(1), boss: 'malenia', t: 'A', fav: false }); await post(env, { id: id(1), boss: 'bayle', fav: true }); await post(env, { id: id(1), boss: 'mohg', fav: true });
  const now = await get(env); assert.deepEqual(now.b.malenia, { t: [0, 1, 0, 0, 0], lv: {}, n: [0, 0, 0, 0, 0] }); assert.deepEqual(now.fav, { mohg: 1 });
  assert.ok(!JSON.stringify(env.db.prepare('SELECT * FROM votes').all()).includes('1.1.1.1'));
});
test('the server refuses what is not a vote, other sites and too many from one address', async () => {
  const env = fake(), ok = { id: id(1), boss: 'malenia', t: 'S' };
  for (const bad of ['{', 'null', '[]', { ...ok, boss: 'x' }, { ...ok, id: "1'; DROP" }, { ...ok, t: 'SA' }, { ...ok, t: 1 }, { ...ok, lv: 0 }, { ...ok, lv: 1.5 }, { ...ok, lv: '9' }, { ...ok, n: 5 }, { ...ok, boss: 'bayle', lv: 21 }, { ...ok, more: 'x'.repeat(600) }]) assert.equal(await post(env, bad), 400, JSON.stringify(bad).slice(0, 80));
  assert.equal(await post(env, ok, '1.1.1.1', 'https://parchrome.com.evil.test'), 403);
  for (let i = 0; i < 10; i++) assert.equal(await post(env, { ...ok, id: id(i) }), 200);
  assert.equal(await post(env, { ...ok, id: id(10) }), 429); assert.equal(await post(env, { ...ok, id: id(3), t: 'D' }), 200); assert.equal(await post(env, { ...ok, id: id(10) }, '2.2.2.2'), 200);
});
