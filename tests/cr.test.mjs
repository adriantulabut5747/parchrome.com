// node --test tests/cr.test.mjs : the Clash Royale season clock and the lobby's pictures, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { find, flat } from '../app/sections/cr/find.ts';
import { events, season, SEASON, through } from '../app/sections/cr/season.ts';

const at = (...d) => season(Date.UTC(...d));
test('season: number, day and days left', () => {
  const s = at(2026, 11, 23, 12);
  assert.deepEqual([s.n, s.day, s.days, s.left], [90, 17, 28, 12]);
  assert.equal(new Date(s.end).toISOString(), '2027-01-04T08:00:00.000Z');
});
test('season: before the first Monday it is still last month’s, also over New Year', () => {
  assert.equal(at(2026, 11, 7, 7).n, 89);
  assert.equal(at(2026, 11, 7, 8).n, 90);
  assert.equal(at(2027, 0, 2).n, 90);
  assert.equal(at(2027, 0, 4, 8).n, 91);
  for (let t = Date.UTC(2026, 11, 7, 8); t < Date.UTC(2028, 11, 1); t += 36e5 * 7) { const s = season(t); assert.ok(s.end > t && s.left >= 0 && s.day >= 1 && s.day <= s.days + 1, new Date(t).toISOString()); }
});
test('events: on now first, then next, over ones gone, a new season shows none', () => {
  const list = (...d) => events(Date.UTC(...d)).map(e => `${e.name}: ${e.when}`);
  assert.deepEqual(list(2026, 11, 23, 12), ['Naughty or Nice: 2 days left', 'Clashmas Lights: 2 days left', 'Legends of C.H.A.O.S: 12 days left', 'Daily Puzzles: Starts in 2 days', 'Album Event: Starts in 2 days']);
  assert.deepEqual(list(2026, 11, 25, 7).slice(0, 2), ['Naughty or Nice: Ends today', 'Clashmas Lights: Ends today']);
  assert.deepEqual(list(2027, 0, 3, 12), ['Legends of C.H.A.O.S: Ends tomorrow', 'Album Event: Ends tomorrow']);
  assert.deepEqual(list(2027, 0, 4, 8), []);
  for (const e of events(Date.UTC(2026, 11, 7, 8))) for (const b of e.bars) assert.ok(b.left >= 0 && b.width > 0 && b.left + b.width <= 100.01, e.name);
  assert.ok(SEASON.events.every(e => e.runs.every(([a, b]) => a < b)));
  assert.equal(Math.round(through(Date.UTC(2026, 11, 21, 8))), 50);
});
test('pictures: every win card has its painting and its figure, every planned tool its icon', () => {
  const art = d => fs.readdirSync(new URL('../app/sections/cr/art/' + d, import.meta.url)).map(f => f.replace('.webp', ''));
  assert.deepEqual(art('win'), art('paint'));
  const src = fs.readFileSync(new URL('../app/sections/cr/Lobby.tsx', import.meta.url), 'utf8');
  const used = [...src.matchAll(/ico: '(\w+)'/g)].map(m => m[1]);
  assert.ok(used.length > 5);
  for (const i of used) assert.ok(art('ico').includes(i), i);
});
test('deck search: a whole name first, else every word, dots and dashes do not matter', () => {
  const deck = (...names) => ({ id: names[0], names: names.map(flat) });
  const list = [deck('Log Bait', 'Bait', 'Goblin Barrel', 'The Log'), deck('Giant Sparky', 'Beatdown', 'Goblin Gang', 'Barbarian Barrel'), deck('2.6 Hog', 'Cycle', 'Hog Rider', 'The Log'), deck('PEKKA Bridge Spam', 'Bridge Spam', 'P.E.K.K.A', 'X-Bow')];
  const ids = q => find(list, q).map(d => d.id);
  assert.equal(ids('').length, 4);
  assert.equal(ids(' - ').length, 4);
  assert.deepEqual(ids('goblin barrel'), ['Log Bait']);
  assert.deepEqual(ids('p.e.k'), ['PEKKA Bridge Spam']);
  assert.deepEqual(ids('xbow'), ['PEKKA Bridge Spam']);
  assert.deepEqual(ids('hog 2.6'), ['2.6 Hog']);
  assert.deepEqual(ids('hog log'), ['2.6 Hog']);
  assert.deepEqual(ids('zzz'), []);
});
