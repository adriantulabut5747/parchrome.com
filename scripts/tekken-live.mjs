// Real Tekken 8 ranked games from Wavu Wank (wank.wavu.wiki): how often each fighter is played, their win rate, every matchup, how many
// players hold each rank and the best players per region. node scripts/tekken-live.mjs [windows, 90 by default] writes app/data/tekken-live.json.
// Their API page asks for one request at a time and robots.txt for 10 seconds between ordinary pages: both are kept here.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const API = 'https://wank.wavu.wiki', AGENT = { 'user-agent': 'parchrome-stats' }, SPAN = 700, DAYS = 7;
/** The site's number for each fighter. A new one: compare /api/ratings with that player's page. */
export const CHARS = { 0: 'paul', 1: 'law', 2: 'king', 3: 'yoshimitsu', 4: 'hwoarang', 5: 'xiaoyu', 6: 'jin', 7: 'bryan', 8: 'kazuya', 9: 'steve', 10: 'jack-8', 11: 'asuka', 12: 'devil-jin', 13: 'feng', 14: 'lili', 15: 'dragunov', 16: 'leo', 17: 'lars', 18: 'alisa', 19: 'claudio', 20: 'shaheen', 21: 'nina', 22: 'lee', 23: 'kuma', 24: 'panda', 28: 'zafina', 29: 'leroy', 32: 'jun', 33: 'reina', 34: 'azucena', 35: 'victor', 36: 'raven', 38: 'eddy', 39: 'lidia', 40: 'heihachi', 41: 'clive', 42: 'anna', 43: 'fahkumram', 44: 'armor-king', 45: 'miary-zo', 46: 'kunimitsu', 47: 'bob', 48: 'roger-jr' };
const REGIONS = [['asia', 'East Asia'], ['am', 'North America'], ['eu', 'Europe'], ['sam', 'South America'], ['mesa', 'Middle East and South Asia'], ['oce', 'Oceania'], ['saf', 'Southern Africa']];
/** Rank 25 is Tekken King (0 is Beginner). */
export const HIGH = 25;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(path, type = 'json') {
  for (let n = 0; ; n++) {
    try { const r = await fetch(API + path, { headers: AGENT, signal: AbortSignal.timeout(60000) }); if (!r.ok) throw Error(`${r.status} ${path}`); return await r[type](); }
    catch (e) { if (n === 3) throw e; await sleep(4000 * (n + 1)); }
  }
}

/** Adds games to the table: [games, wins] of a against b, for every rank and for the high ranks. Mirrors count as played, not as won.
 *  `seen` keeps each player's best rank. */
export function count(games, ids, all, high, seen = new Map()) {
  const at = new Map(ids.map((id, i) => [id, i])); let n = 0;
  for (const g of games) {
    const a = at.get(CHARS[g.p1_chara_id]), b = at.get(CHARS[g.p2_chara_id]); if (g.battle_type !== 2 || a === undefined || b === undefined || (g.winner !== 1 && g.winner !== 2)) continue; // draws and quits have no winner
    for (const p of ['p1', 'p2']) seen.set(g[p + '_polaris_id'], Math.max(g[p + '_rank'], seen.get(g[p + '_polaris_id']) ?? 0));
    n++; for (const t of g.p1_rank >= HIGH && g.p2_rank >= HIGH ? [all, high] : [all]) { t[a][b][0]++; if (a !== b) { t[b][a][0]++; t[g.winner === 1 ? a : b][g.winner === 1 ? b : a][1]++; } }
  }
  return n;
}
const text = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;/g, "'").replace(/\s+/g, ' ').trim();
/** A leaderboard page as [name, player's code, fighter, games, rating]. */
export const board = html => [...html.matchAll(/<a href="\/player\/([^"]+)">([\s\S]*?)<\/a>\s*<\/td>\s*<td class="char">(.*?)<\/td>\s*<td class="games">(\d+) games<\/td>\s*<td class="mu">\D*(\d+)<\/td>/g)].map(m => [text(m[2]), m[1], text(m[3]), +m[4], +m[5]]);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = new URL('../app/data/', import.meta.url), { fighters } = JSON.parse(fs.readFileSync(new URL('tekken.json', root), 'utf8')), ids = fighters.map(f => f.id), named = new Map(fighters.map(f => [f.name.replace(/ Jr\.$/, ''), f.id]));
  const seen = new Map(), empty = () => ids.map(() => ids.map(() => [0, 0])), all = empty(), high = empty(), many = +process.argv[2] || 90;
  let before, games = 0, to = 0;
  for (let k = 0; k < many; k++) { // spread over the week, so every hour of the day and every region is in it
    const list = await get('/api/replays' + (before ? '?before=' + before : '')); if (!list.length) break;
    to ||= list[0].battle_at; games += count(list, ids, all, high, seen); before = to - Math.round(((k + 1) * DAYS * 86400) / many); await sleep(400);
  }
  if (games < 1000) throw Error('Only ' + games + ' games: the old file stays');
  const regions = [];
  for (const [id, name] of REGIONS) { await sleep(10000); const top = board(await get('/leaderboard/' + id, 'text')).slice(0, 100).map(r => [r[0], r[1], ids.indexOf(named.get(r[2])), r[3], r[4]]); if (top.length < 10) throw Error('No players for ' + id); regions.push({ id, name, top }); }
  const ranks = Array(30).fill(0); for (const r of seen.values()) ranks[Math.min(r, 29)]++; // 29 and up are all God of Destruction
  const flat = t => t.map(r => r.flat());
  fs.writeFileSync(new URL('tekken-live.json', root), JSON.stringify({ updated: new Date(to * 1000).toISOString(), days: DAYS, games, ranks, ids, all: flat(all), high: flat(high), regions }));
  console.log(games, 'games', regions.map(r => r.id + ' ' + r.top.length).join(', '));
}
