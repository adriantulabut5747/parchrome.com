// node --test tests/cr.test.mjs : the Clash Royale season clock and the lobby's pictures, no browser needed.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { check, NEEDS } from '../app/sections/cr/check.ts';
import { blocked, readDeck, withSlot } from '../app/sections/cr/deck.ts';
import { find, flat } from '../app/sections/cr/find.ts';
import { scale, settle } from '../app/sections/cr/map.ts';
import { after } from '../app/sections/cr/queue.ts';
import { calendar, season, SEASON } from '../app/sections/cr/season.ts';

const json = p => JSON.parse(fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8'));
const cards = json('public/cr-cards.json'), byId = new Map([...cards.cards, ...cards.towers].map(c => [c.id, c])), decks = json('public/cr-decks.json').decks.map(d => d.cards);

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
test('calendar: whole weeks, bars inside them, no two on top of each other', () => {
  const now = Date.UTC(2026, 11, 26, 12), weeks = calendar(now), all = weeks.flatMap(w => w.bars);
  assert.ok(weeks.length >= 4 && weeks.every(w => w.days.length === 7));
  assert.equal(weeks.flatMap(w => w.days).filter(d => d.at === 0).length, 1);
  assert.equal(weeks.flatMap(w => w.days).find(d => d.at === 0).date, 26);
  assert.deepEqual([...new Set(all.map(b => b.name))].sort(), SEASON.events.map(e => e.name).sort());
  for (const { bars } of weeks) for (const a of bars) {
    assert.ok(a.from >= 0 && a.to <= 7 && a.from < a.to, a.name);
    for (const b of bars) assert.ok(a === b || a.lane !== b.lane || a.to <= b.from || b.to <= a.from, a.name + ' on ' + b.name);
  }
  assert.ok(SEASON.events.every(e => e.runs.every(([a, b]) => a < b)));
});
test('card map: every card inside the box and none covering another', () => {
  const list = cards.cards.filter(c => c.games >= 100).sort((a, b) => b.usage - a.usage);
  for (const [n, W, H, s] of [[46, 950, 470, 46], [30, 290, 370, 27], [1, 290, 370, 27]]) {
    const spots = settle(list.slice(0, n).map(c => ({ u: c.usage, w: c.winRate })), W, H, s), h = s * 1.36;
    assert.equal(spots.length, n);
    for (const p of spots) assert.ok(p.x >= s / 2 - 0.01 && p.x <= W - s / 2 + 0.01 && p.y >= h / 2 - 0.01 && p.y <= H - h / 2 + 0.01, `${n}: ${p.x} ${p.y}`);
    const over = spots.flatMap((a, i) => spots.slice(i + 1).filter(b => Math.abs(a.x - b.x) < s * 0.8 && Math.abs(a.y - b.y) < h * 0.8));
    assert.equal(over.length, 0, `${n} cards: ${over.length} still cover each other`);
  }
  const { x, y } = scale([{ u: 1, w: 50 }, { u: 30, w: 50 }], 900, 400, 46);
  assert.ok(x(30) > x(1) && y(54) < y(46));
});
test('deck links: ours, the game’s own, and nonsense', () => {
  const ours = readDeck('?deck=26000000,26000010,99,26000010,159000000&slots=2,1&tt=159000000', byId);
  assert.deepEqual(ours, { deck: [[26000000, 2], [26000010, 1]], tower: 159000000 });
  assert.deepEqual(readDeck('Look! https://link.clashroyale.com/en/?clashroyale://copyDeck?deck=26000000;28000000&slots=0;1&tt=159000000&l=Royals', byId).deck, [[26000000, 0], [28000000, 0]]);
  assert.equal(readDeck('?deck=26000000%3B26000010', byId).deck.length, 2);
  assert.deepEqual(readDeck('hello', byId), { deck: [], tower: undefined });
  const nine = cards.cards.slice(0, 9).map(c => c.id).join(',');
  assert.equal(readDeck('?deck=' + nine, byId).deck.length, 8);
});
test('special slots: 2 evolutions, 2 heroes, 3 in all', () => {
  assert.equal(blocked([[1, 1], [2, 0]], 2, 1), '');
  assert.match(blocked([[1, 1], [2, 1], [3, 0]], 3, 1), /evolution/);
  assert.match(blocked([[1, 1], [2, 1], [3, 2], [4, 0]], 4, 2), /3 special/);
  assert.deepEqual(withSlot([[1, 1], [2, 1], [3, 0]], 3, 1), [[1, 1], [2, 1], [3, 0]]);
});
test('Deck Check: its card names are real, the top decks pass it, a bad deck does not', () => {
  const src = fs.readFileSync(new URL('../app/sections/cr/check.ts', import.meta.url), 'utf8'), known = new Set(cards.cards.map(c => c.name));
  for (const [, list] of src.matchAll(/', '([^']+, [^']+, [^']+)'(?:, 2)?\),/g)) for (const n of list.split(', ')) assert.ok(known.has(n), n);
  const passed = decks.filter(d => check(d.map(c => c[0]), byId, decks).every(r => r.ok || !r.must)).length;
  assert.ok(passed / decks.length > 0.9, `${passed} of ${decks.length}`);
  const id = n => cards.cards.find(c => c.name === n).id;
  const bad = check(['Golem', 'P.E.K.K.A', 'Lightning', 'Rocket'].map(id), byId, decks), miss = bad.filter(r => r.must && !r.ok).map(r => r.need.key);
  assert.deepEqual(miss, ['air', 'splash', 'small', 'cheap']);
  assert.ok(bad.every(r => r.tips.every(c => r.need.has(c)) && !r.tips.some(c => c.name === 'Golem')));
  assert.equal(NEEDS.length, 8);
});
test('Elixir Trainer: right goes away, wrong comes back after three others', () => {
  assert.deepEqual(after([1, 2, 3, 4, 5], true), [2, 3, 4, 5]);
  assert.deepEqual(after([1, 2, 3, 4, 5], false), [2, 3, 4, 1, 5]);
  assert.deepEqual(after([1], false), [1]);
});
test('pages: every win card has its painting and its figure, every page its icon, its place in the menu and its address', () => {
  const art = d => fs.readdirSync(new URL('../app/sections/cr/art/' + d, import.meta.url)).map(f => f.replace('.webp', ''));
  assert.deepEqual(art('win'), art('paint'));
  const nav = json('app/data/game-nav.json')['clash-royale'].groups.flatMap(g => [g, ...g.pages]);
  for (const r of nav) assert.ok(fs.existsSync(new URL('../public' + (r.icon || r.img), import.meta.url)), r.name);
  const routes = fs.readFileSync(new URL('../app/routes/cr/rebuilt.ts', import.meta.url), 'utf8').match(/CR_PAGES = \[([^\]]+)/)[1].match(/[a-z-]+/g);
  assert.deepEqual(nav.map(r => r.link).filter(l => l && l !== '/clash-royale/').map(l => l.split('/')[2]).sort(), [...routes].sort());
  const known = new Set([...json('app/legacy/pages.json'), ...json('app/legacy/added.json')].map(p => p.path));
  for (const r of routes) assert.ok(known.has('/clash-royale/' + r), r);
  const lobby = fs.readFileSync(new URL('../app/sections/cr/Lobby.tsx', import.meta.url), 'utf8');
  for (const [, l] of lobby.matchAll(/'\/clash-royale\/([a-z-]+)'/g)) assert.ok(routes.includes(l), l);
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
test('the crawl: a battle counts once, runs of one day add up, days older than a week are out', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cr-')), days = path.join(dir, 'days'), past = n => new Date(Date.now() - n * 864e5).toISOString();
  const file = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  // the API with 500 players: number 1 and 2 have the same battle in their logs, 40 minutes ago; nobody else played
  fs.writeFileSync(path.join(dir, 'api.mjs'), `
    const cards = n => Array.from({ length: 8 }, (_, i) => ({ id: 26000000 + n + i })), at = new Date(Date.now() - 24e5).toISOString().replace(/[-:]/g, '');
    const side = (tag, n, crowns) => [{ tag, crowns, cards: cards(n), supportCards: [{ id: 159000000 }] }], a = side('#1', 0, 1), b = side('#2', 10, 0);
    const log = { '#1': [{ type: 'pathOfLegend', battleTime: at, team: a, opponent: b }], '#2': [{ type: 'pathOfLegend', battleTime: at, team: b, opponent: a }] };
    globalThis.fetch = async url => Response.json(url.endsWith('/cards') ? { items: cards(0).map(c => ({ ...c, name: 'Card', rarity: 'common', elixirCost: 3 })) }
      : url.includes('/locations/') ? { items: Array.from({ length: 500 }, (_, i) => ({ rank: i + 1, tag: '#' + (i + 1), name: 'P' + i })) }
      : log[decodeURIComponent(url.split('/players/')[1].split('/')[0])] ?? []);`);
  fs.mkdirSync(days);
  const old = (n, g) => fs.writeFileSync(path.join(days, past(n).slice(0, 10) + '.json'), JSON.stringify({ from: past(n + 1), to: past(n), battles: g, decks: { '26000000-26000001': { g, w: g / 2, t: { 159000000: g } } }, cards: { 26000000: [g, g / 2, 0, 0] }, towers: {} }));
  old(50, 900); old(3, 60);
  const run = () => execFileSync(process.execPath, ['--import', pathToFileURL(path.join(dir, 'api.mjs')).href, fileURLToPath(new URL('../scripts/cr-meta.mjs', import.meta.url)), dir, days], { env: { ...process.env, CR_API_KEY: 'x' } });
  run();
  assert.equal(file('cr-decks.json').battles, 61); // 60 of three days ago and the one new battle, not the 900
  assert.deepEqual(file('cr-decks.json').decks.map(d => [d.games, d.winRate]), [[60, 50]]);
  assert.equal(file('cr-cards.json').cards[0].games, 61);
  assert.equal(file('cr-top.json').players.length, 500);
  assert.equal(fs.readdirSync(days).length, 2);
  run(); // the same battle is still in both logs
  assert.equal(file('cr-decks.json').battles, 61);
  fs.rmSync(dir, { recursive: true });
});
