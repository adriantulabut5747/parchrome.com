// node --test tests/ac-games.test.mjs : the numbers and rules behind the Assassin's Creed tools, against the totals the guides give.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
// the app leaves ".ts" out of its imports, node wants it
registerHooks({ resolve: (id, from, next) => next(/^\.\.?\/[^.]*$/.test(id) && from.parentURL?.includes('/app/') ? id + '.ts' : id, from) });
const at = f => import('../app/sections/ac/' + f), none = () => false, unique = (list, what) => assert.equal(new Set(list.map(x => x.id)).size, list.length, what + ': an id twice');

test('Black Flag: the whole ship costs what the guides say, and the planner buys all of it', async () => {
  const s = await at('black-flag/ship.ts'), start = s.PARTS.map(p => p.from);
  assert.deepEqual(s.need(start, 0), { reales: 315800, metal: 4755, wood: 2750, cloth: 550, plans: 12 });
  assert.deepEqual(s.need(s.PARTS.map(s.MAX), 3), { reales: 0, metal: 0, wood: 0, cloth: 0, plans: 0 });
  assert.deepEqual(s.levelsOf('9.x.-1'), [s.MAX(s.PARTS[0]), ...start.slice(1)]); assert.equal(s.harborOf('7'), 3);
  unique(s.PLANS, 'plans'); for (const u of s.PARTS.flatMap(p => p.up)) if (u.plan) assert.ok(s.PLANS.some(p => p.id === u.plan), u.plan);
  let lv = [...start], harbor = 0, paid = 0;
  for (let n = 0; n < 200; n++) {
    const { buy, harbor: up } = s.nextBuys(lv, harbor, () => true); if (up) { paid += up; harbor++; continue; } if (!buy.length) break;
    const { part, to, up: u } = buy[0]; assert.ok(u.harbor <= harbor); lv[s.PARTS.indexOf(part)] = to; paid += u.reales;
  }
  assert.equal(paid, 315800, 'following "Buy next" ends with a finished ship'); assert.equal(s.nextBuys(start, 3, none).buy.length, 3);
});

test('Black Flag: the three board games follow their rules and see a win', async () => {
  const { GAMES, MILLS, best } = await at('black-flag/games.ts'), perft = (g, s, d) => (d ? g.moves(s).reduce((n, m) => n + perft(g, m.next, d - 1), 0) : 1);
  // the known counts of positions in English checkers
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(d => perft(GAMES.checkers, GAMES.checkers.start(), d)), [7, 49, 302, 1469, 7361, 36768]);
  assert.equal(MILLS.length, 16); assert.equal(perft(GAMES.morris, GAMES.morris.start(), 2), 24 * 23); assert.equal(GAMES.fanorona.start().b.filter(x => x === 1).length, 22);
  for (const id of ['morris', 'fanorona', 'checkers']) { const s = GAMES[id].start(), r = best(id, s, 60); assert.ok(GAMES[id].moves(s).some(m => m.taps.join() === r.move.taps.join()), id); }
  // two in a row and they have three left: close the row, take one, won
  const b = Array(24).fill(0); [MILLS[0][0], MILLS[0][1]].forEach(i => (b[i] = 1)); b[12] = b[17] = b[22] = 2;
  const win = best('morris', { b, turn: 1, hand: [1, 0] }, 300); assert.ok(win.move.take.length === 1 && win.win === 1, 'the winning row');
  assert.equal(GAMES.checkers.moves({ b: GAMES.checkers.start().b.map(() => 0), turn: 1, hand: [0, 0] }).length, 0, 'no pieces, no moves');
});

test('Black Flag, Shadows and Mirage: the lists have as many as the game', async () => {
  const bf = await at('black-flag/finds.ts'), sh = await at('shadows/finds.ts'), mi = await at('mirage/finds.ts');
  const counts = { MAPS: 30, GEAR: 86, STONES: 16, MODELS: 20, PORTRAITS: 11 }; for (const [k, n] of Object.entries(counts)) { assert.equal(bf[k].length, n, k); unique(bf[k], k); }
  for (const [k, n] of Object.entries({ CASTLES: 38, KOFUN: 10, GEAR: 128, KUJI: 22, KATA: 18, EVENTS: 14 })) { assert.equal(sh[k].length, n, k); unique(sh[k], k); }
  for (const [k, n] of Object.entries({ CHESTS: 30, SHARDS: 10, ENIGMAS: 12, BOOKS: 7, ARTIFACTS: 18, TALES: 6 })) { assert.equal(mi[k].length, n, k); unique(mi[k], k); }
});

test('Shadows: the hideout, the seasons and the builds', async () => {
  const r = await at('shadows/rooms.ts'), f = await at('shadows/finds.ts'), { BUILDS } = await at('shadows/sets.ts'), start = r.levelsOf('');
  assert.deepEqual(r.left(start), { crops: 11240, wood: 8690, minerals: 3045, mon: 14910 }); assert.deepEqual(r.left(r.ROOMS.map(r.MAX)), { crops: 0, wood: 0, minerals: 0, mon: 0 });
  let lv = [...start], n = 0; for (let x; (x = r.next(lv, 1)[0]); n++) { assert.equal(x.to, lv[r.ROOMS.indexOf(x.room)] + 1, x.room.name + ': a level jumped over'); lv[r.ROOMS.indexOf(x.room)] = x.to; }
  assert.deepEqual(lv, r.ROOMS.map(r.MAX)); assert.equal(n, r.ORDER.length);
  assert.equal(f.hoursTo('Spring', 0, ['Summer']), 3); assert.equal(f.hoursTo('Winter', 0.5, ['Spring']), 1.5); assert.equal(f.hoursTo('Spring', 0.5, ['Spring', 'Winter']), 0); assert.equal(f.hoursTo('Spring', 0, []), 0);
  assert.equal(BUILDS.length, 6); for (const b of BUILDS) for (const p of b.pieces) assert.ok(p.gear.hero === b.hero, `${b.id}: ${p.gear.name}`);
});

test('Mirage: every way to play names three real pieces', async () => {
  const g = await at('mirage/gear.ts'); unique(g.GEAR, 'gear'); const S = g.SLOTS.map(x => x[0]);
  for (const raw of ['', 'nonsense', 'a.b.c']) { const s = g.setOf(raw); assert.deepEqual(s.map(id => g.GEAR.find(x => x.id === id)?.slot), S, raw); }
});

test('Valhalla: the Order, the flytings, your brother and where to go', async () => {
  const { ORDER } = await at('valhalla/order.ts'), { RIVALS } = await at('valhalla/insults.ts'), { LIMIT, STRIKES, stays } = await at('valhalla/strikes.ts'), r = await at('valhalla/regions.ts'), { HUNTS, LEGS } = await at('valhalla/hunts.ts');
  assert.equal(ORDER.length, 45); unique(ORDER, 'the Order'); assert.equal(RIVALS.length, 16); unique(RIVALS, 'flyting');
  const ids = STRIKES.map(s => s.id); assert.ok(LIMIT === 3 && stays([]) && stays(ids.slice(0, 2)) && !stays(ids.slice(0, 3)) && !stays(ids));
  const now = (p, done = none) => r.plan(p, done).now.map(x => x.id); assert.ok(!now(400).includes('reg-vinland')); assert.ok(now(1, id => id === 'reg-lunden').includes('reg-vinland'));
  for (const p of [1, 90, 400]) { const x = r.plan(p, id => id === 'reg-cent'); assert.equal(x.now.length + x.later.length + x.over.length, r.REGIONS.length); assert.ok(x.now.every(y => y.power <= p + r.REACH)); }
  unique(HUNTS, 'hunts'); for (const h of HUNTS) unique(h.legs, h.name); assert.ok(LEGS.length >= 50);
});

test('Valhalla: every picture of Legendary Gear is there, and a weapon told in full has all its steps', async () => {
  const { HUNTS, pic } = await at('valhalla/hunts.ts'), { WEAPONS } = await at('valhalla/weapons.ts'), there = p => assert.ok(existsSync(new URL('../public' + p, import.meta.url)), p + ' is missing');
  for (const h of HUNTS) if (h.pic) there(h.pic);
  assert.deepEqual(Object.keys(WEAPONS).sort(), HUNTS.map(h => h.id).sort(), 'everything is told in full');
  for (const [id, w] of Object.entries(WEAPONS)) {
    const h = HUNTS.find(h => h.id === id), legs = h.legs.map(l => l.id), clips = h.legs.flatMap(l => l.at ? [l.at[0]] : []); assert.equal(new Set(clips).size, 1, id + ' has one video'); assert.deepEqual(Object.keys(w.steps).sort(), [...legs].sort(), id);
    for (const p of w.need?.pieces ?? []) assert.ok(legs.includes(p.leg), p.name);
    for (const p of [w.photo, w.poster, ...Object.values(w.steps).flatMap(s => [s.pic, s.icon, s.spot ?? s.pic])].flat().concat( (w.need?.pieces ?? []).map(x => x.pic))) there(pic(p));
  }
});

test('Valhalla: Fix my game and Can I...? have their pictures, and only story answers are covered', async () => {
  const f = await at('valhalla/fixes.ts'), c = await at('valhalla/can.ts'), there = p => assert.ok(existsSync(new URL('../public' + p, import.meta.url)), p + ' is missing');
  unique(f.FIXES, 'problems'); for (const x of f.FIXES) { there(f.pic(x.id)); assert.ok(x.steps.length >= 3 && new Set(x.steps.map(s => s.do)).size === x.steps.length, x.name); }
  unique(c.TOPICS, 'topics'); for (const t of c.TOPICS) { there(c.pic(t.id)); for (const x of t.asks) { assert.equal(!!x.tells, t.id === 'story', x.q); if (x.more) assert.ok(existsSync(new URL('../app/routes/ac/' + x.more[1].replace('/assassins-creed/', '') + '.tsx', import.meta.url)), x.q); } }
});

test('Odyssey: the cult, the spear and who can be hunted', async () => {
  const c = await at('odyssey/cult.ts'), ghost = c.CULT.find(x => x.way === 'last'), sages = c.CULT.filter(x => x.way === 'sage');
  assert.equal(c.CULT.length, 44); unique(c.CULT, 'cultists'); for (const b of c.BRANCHES) assert.ok(c.CULT.some(x => x.branch === b.name), b.name);
  assert.equal(c.SPEAR.reduce((n, s) => n + s.need, 0), 41); assert.deepEqual([0, 2, 3, 10, 19, 41, 44].map(n => c.spear(n).level), [2, 2, 3, 4, 5, 6, 6]);
  for (const s of sages) { const five = c.before(s); assert.equal(five.length, 5, s.name); assert.equal(c.stateOf(s, 99, none), 'closed'); const dead = id => five.some(x => c.cultId(x.id) === id); assert.equal(c.stateOf(s, 99, dead), 'now'); assert.equal(c.stateOf(s, 1, dead), 'strong'); }
  assert.equal(c.stateOf(ghost, 99, none), 'closed'); assert.equal(c.before(ghost).length, 43);
});

test('Odyssey: gear, builds, riddles, tombs and regions', async () => {
  const g = await at('odyssey/gear.ts'), b = await at('odyssey/builds.ts'), o = await at('odyssey/ostraka.ts'), r = await at('odyssey/regions.ts');
  assert.equal(g.WEAPONS.length, 45); unique(g.WEAPONS, 'weapons'); assert.equal(g.SETS.length, 12); assert.equal(g.SET_IDS.length, 57); assert.equal(o.RIDDLES.length, 60); unique(o.RIDDLES, 'riddles'); assert.equal(o.TOMBS.length, 22); unique(o.TOMBS, 'tombs');
  const by = {}; for (const x of o.RIDDLES) by[x.effect] = (by[x.effect] ?? 0) + 1; assert.deepEqual(Object.values(by), Array(12).fill(5), 'five riddles for every effect');
  for (const s of ['Hunter', 'Warrior', 'Assassin']) assert.deepEqual([1, 21, 22, 49, 50, 99].map(l => b.buildFor(s, l).from), [1, 1, 22, 22, 50, 50], s);
  for (const p of b.BUILDS.flatMap(x => x.parts)) if (p.set) assert.ok(b.setOf(p.set).legs.length === 5, p.name);
  assert.equal(r.REGIONS.length, 28); unique(r.REGIONS, 'regions'); const p = r.plan(14, id => id === 'reg-megaris'); assert.equal(p.now.length + p.later.length + p.over.length, 28); assert.ok(p.now[0].level >= p.now.at(-1).level && p.later[0].level > 16);
});

test('every page has a banner picture of its own', () => {
  for (const g of ['black-flag', 'shadows', 'mirage', 'valhalla', 'odyssey']) {
    const dir = new URL(`../app/sections/ac/${g}/`, import.meta.url), seen = new Map();
    for (const f of readdirSync(dir).filter(x => x.endsWith('.tsx'))) for (const [, title, n, own] of readFileSync(new URL(f, dir), 'utf8').matchAll(/title="([^"]+)"[^>]*? art=(?:\{(\d+)\}|"([^"]+)")/g)) {
      const pic = n ?? 'p/' + own;
      assert.ok(!seen.has(pic), `${g}: ${title} and ${seen.get(pic)} share ${pic}`); seen.set(pic, title);
      assert.ok(existsSync(new URL(`../public/aaa/home/${g}/${pic}.webp`, import.meta.url)), `${g}/${pic}.webp is missing`);
    }
    assert.ok(seen.size >= 9, g);
  }
});
