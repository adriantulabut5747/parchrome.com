// node --test tests/home.test.mjs : the home page's event calendar, resets and ticks, and the marks behind Jett, no browser needed.
import assert from 'node:assert/strict';
import test from 'node:test';
import { DAY, isDone, left, nextDaily, supercell, upcoming, weekAndLater } from '../app/sections/home/events.ts';
import { gust, LOOP, marks } from '../app/sections/home/scene.ts';
import { whoseTurn } from '../app/sections/home/turn.ts';
import { dollars, handSize, primos, readArmy, shuffled, totals } from '../app/sections/home/play/rules.ts';
import { NEW_LUCK, wish } from '../app/sections/gi/odds.ts';
import fs from 'node:fs';

const at = s => Date.parse(s + 'Z');
const find = (now, id) => supercell(at(now)).find(e => e.id === id);
const iso = t => new Date(t).toISOString().slice(0, 16);

test('Clash of Clans: this month until it ends, then the next, over a new year', () => {
  assert.equal(iso(find('2026-12-28T07:59', 'clan-games').start), '2026-12-22T08:00');
  assert.equal(iso(find('2026-12-28T08:00', 'clan-games').start), '2027-01-22T08:00');
  assert.equal(iso(find('2026-12-22T10:00', 'war-league').start), '2027-01-01T08:00');
  assert.equal(iso(find('2026-12-22T10:00', 'battle-pass').end), '2027-01-01T08:00');
  assert.equal(iso(find('2027-01-01T03:00', 'battle-pass').end), '2027-01-01T08:00'); // before the 1st's reset
});

test('Raid Weekend: Friday to Monday, 07:00 UTC', () => {
  assert.equal(iso(find('2026-12-22T10:00', 'raid').start), '2026-12-25T07:00'); // Tuesday
  assert.equal(iso(find('2026-12-28T06:59', 'raid').start), '2026-12-25T07:00'); // Monday, still on
  assert.equal(iso(find('2026-12-28T07:00', 'raid').start), '2027-01-01T07:00');
  assert.equal(iso(find('2026-12-25T06:00', 'raid').start), '2026-12-25T07:00'); // Friday, before it opens
});

test('Clash Royale: first Monday, 08:00 UTC', () => {
  assert.equal(iso(find('2026-12-22T10:00', 'clash-royale').end), '2027-01-04T08:00');
  assert.equal(iso(find('2027-01-04T08:00', 'clash-royale').end), '2027-02-01T08:00');
});

test('every hour of two years: nothing over, nothing upside down', () => {
  for (let t = at('2026-01-01T00:00'); t < at('2028-01-01T00:00'); t += DAY / 24)
    for (const e of supercell(t)) assert.ok(e.end > t && e.end > e.start && (e.start <= t || e.start - t < 32 * DAY), e.id + ' ' + iso(t));
});

test('order, text, resets', () => {
  const now = at('2026-12-22T09:54');
  assert.deepEqual(upcoming(supercell(now), now).map(e => e.id), ['raid', 'clan-games', 'war-league', 'battle-pass', 'clash-royale']);
  assert.deepEqual(upcoming([{ id: 'over', start: 0, end: now }], now), []);
  assert.deepEqual([left(2 * DAY + 36e5), left(5 * 36e5 + 7 * 6e4), left(18 * 6e4), left(15 * DAY, true)], ['2d 1h', '5h 07m', '18m', 'about 15d']);
  assert.equal(iso(nextDaily(now, 10)), '2026-12-22T10:00');
  assert.equal(iso(nextDaily(now, 8)), '2026-12-23T08:00');
});

test('the phone list: split at a week, without the event a job already names', () => {
  const now = at('2026-12-24T00:00'), { week, later } = weekAndLater(supercell(now), now, ['clan-games', undefined]);
  assert.deepEqual([week.map(e => e.id), later.map(e => e.id)], [['raid'], ['war-league', 'battle-pass', 'clash-royale']]);
});

test('ticks: clear at the reset, or when a new code comes out', () => {
  assert.equal(isDone(100, 99), true);
  assert.equal(isDone(100, 100), false);
  assert.equal(isDone(undefined, 0), false);
  assert.equal(isDone(['A', 'B'], 0, ['A']), true); // B expired
  assert.equal(isDone(['A', 'B'], 0, ['A', 'C']), false);
});

test('behind Jett: no mark on the words, a few of them on the left, calm where the loop restarts', () => {
  for (const [w, h] of [[899, 540], [1067, 561], [1611, 607], [2251, 626]]) {
    const words = [{ x: 163, y: 140, w: w * 0.3, h: 170 }, { x: 163, y: 400, w: w * 0.34, h: 56 }], all = marks(w, h, words);
    for (const m of all) assert.ok(!words.some(c => m.x < c.x + c.w && m.x + m.w > c.x && m.y < c.y + c.h && m.y + m.h > c.y), `${w}: ${JSON.stringify(m)}`);
    assert.ok(all.filter(m => m.x < w / 2).length >= 4, `${w}: ${all.filter(m => m.x < w / 2).length} on the left`);
    assert.deepEqual(marks(w, h, words), all); // the same on every visit
  }
  assert.equal(gust(0), 0);
  assert.equal(gust(LOOP - 3.05), 0);
  assert.equal(gust(0.25), 1);
});

test('the banner: one character a visit, in turn, Jett when storage is off', () => {
  const store = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
  const browser = store(), visit = () => { const tab = store(); return [0, 1].map(() => whoseTurn(() => tab, () => browser)); };
  assert.deepEqual([visit(), visit(), visit(), visit()], [['jett', 'jett'], ['queen', 'queen'], ['arlecchino', 'arlecchino'], ['jett', 'jett']]);
  assert.equal(whoseTurn(() => { throw new Error('denied'); }), 'jett');
});

// ---- the games (play/rules.ts, gi/odds.ts). `seeded` gives the same run every time
const seeded = (n = 7) => () => (n = (n * 16807) % 2147483647) / 2147483647;
const read = f => JSON.parse(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'));

test('every army on the site reads, and fits its camps', () => {
  const units = read('public/coc-army-data.json'), space = Object.fromEntries([...units.eventTroops, ...units.troops].map(t => [t.id, t.space]));
  for (let th = 9; th <= 18; th++) for (const a of read(`public/th${th}-army.json`).armies) {
    const { troops, spells } = readArmy(a.link), used = troops.reduce((n, [c, id]) => n + c * (space[id] ?? 0), 0);
    assert.ok(troops.length && spells.length && [...troops, ...spells].every(([n, id]) => n > 0 && id >= 0), `TH${th} ${a.name}`);
    assert.ok(used <= units.townHalls[th].troops, `TH${th} ${a.name}: ${used} of ${units.townHalls[th].troops}`);
  }
});

test('elixir: the right total is among the four, hands grow to eight', () => {
  const rnd = seeded();
  for (let right = 3; right < 60; right++) { const t = totals(right, rnd); assert.ok(t.includes(right) && t.length === 4 && t[0] >= 1); }
  assert.deepEqual([0, 1, 2, 9, 10, 40].map(handSize), [3, 3, 4, 7, 8, 8]);
  assert.deepEqual(shuffled([1, 2, 3, 4], rnd).sort(), [1, 2, 3, 4]);
});

test('wishes: pity, the 50/50 and the known average', () => {
  const rnd = seeded();
  let s = NEW_LUCK, fives = 0, lostBefore = false, dry = 0, most = 0;
  for (let i = 0; i < 300000; i++) {
    const [next, d] = wish(s, rnd);
    dry = d.stars >= 4 ? 0 : dry + 1;
    most = Math.max(most, dry);
    if (d.stars === 5) { fives++; assert.ok(d.pity <= 90); if (lostBefore) assert.ok(d.featured); lostBefore = !d.featured; }
    s = next;
  }
  assert.equal(s.n, 300000);
  assert.ok(most <= 10); // a due 4-star can wait one wish behind a 5-star
  assert.ok(Math.abs(300000 / fives - 62.3) < 1, String(300000 / fives)); // 1.6% overall, the rate the game states
  assert.deepEqual([primos(10), dollars(90)], [1600, 178]);
});
