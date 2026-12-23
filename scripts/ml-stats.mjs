// Refreshes the numbers in app/data/mobile-legends.json from Moonton's own hero rankings (the data behind
// https://www.mobilelegends.com/rank): win, ban and pick rate of every hero at each rank over the last 3 days,
// the 30-day win rate next to it, and about how many matches each rank played.
// Usage: node scripts/ml-stats.mjs   (a new hero needs its own row and pictures first; the script stops and says so)
import fs from 'node:fs';

const FILE = new URL('../app/data/mobile-legends.json', import.meta.url);
const RANKS = { epic: '5', legend: '6', mythic: '7', honor: '8', glory: '9', all: '101' }; // Moonton counts Immortal inside 9
const DAYS3 = 2756568, DAYS30 = 2756570;
const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const ids = data.heroes.map(h => h.id);

async function get(source, rank) {
  const filters = [{ field: 'bigrank', operator: 'eq', value: rank }, { field: 'match_type', operator: 'eq', value: 0 }];
  const fields = ['main_heroid', 'main_hero_win_rate', 'main_hero_ban_rate', 'main_hero_appearance_rate'];
  const r = await fetch(`https://api.gms.moontontech.com/api/gms/source/2669606/${source}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(40000),
    body: JSON.stringify({ pageSize: 300, pageIndex: 1, filters, sorts: [], fields }),
  });
  if (!r.ok) throw new Error(`Moonton answered ${r.status}`);
  const rows = new Map(((await r.json()).data?.records ?? []).map(x => [x.data.main_heroid, x.data]));
  const extra = [...rows.keys()].filter(i => !ids.includes(i)), gone = ids.filter(i => !rows.has(i));
  if (extra.length) throw new Error(`Hero ${extra} is not in mobile-legends.json yet`);
  if (gone.length) throw new Error(`Rank ${rank} has no numbers for hero ${gone}`);
  return ids.map(i => rows.get(i));
}
const keys = Object.keys(RANKS);
const [now, month] = await Promise.all([DAYS3, DAYS30].map(async s => Object.fromEntries(await Promise.all(keys.map(async k => [k, await get(s, RANKS[k])])))));

// Moonton gives rates only. "All" is a blend of the five ranks, so their shares are the least squares fit of its pick rates.
const five = keys.slice(0, 5), pickOf = k => now[k].map(x => x.main_hero_appearance_rate);
const A = five.map(pickOf), b = pickOf('all'), dot = (x, y) => x.reduce((n, v, i) => n + v * y[i], 0);
const M = A.map(x => [...A.map(y => dot(x, y)), dot(x, b)]);
for (let c = 0; c < 5; c++) {
  const p = M.slice(c).reduce((best, _, i) => (Math.abs(M[c + i][c]) > Math.abs(M[best][c]) ? c + i : best), c);
  [M[c], M[p]] = [M[p], M[c]];
  for (let r = 0; r < 5; r++) if (r !== c) { const f = M[r][c] / M[c][c]; M[r] = M[r].map((v, i) => v - f * M[c][i]); }
}
const share = M.map((row, i) => row[5] / row[i]);

// Glory is small enough for its rates to give away its size: the right number of picks turns every pick and win rate
// back into whole games. When no number stands out the counts are left out, and the page leaves them out too.
const top = now.glory.map(x => [x.main_hero_appearance_rate, x.main_hero_win_rate]).sort((x, y) => x[0] - y[0]).slice(0, 25);
const score = N => top.reduce((sum, [p, w]) => {
  const n = Math.max(1, Math.round(p * N));
  return sum + (Math.abs(Math.round(w * n) / n - w) < 6e-7 && Math.abs(n / N - p) < 8e-7 ? -Math.log(Math.min(1, n * 1.2e-6)) : -1.2);
}, 0);
const scores = Array.from({ length: 3e6 - 50000 }, (_, i) => score(50000 + i));
const high = scores.reduce((x, y) => Math.max(x, y)), best = 50000 + scores.indexOf(high);
// the next best guess; twice or three times the right number fits too, so those don't count against it
const near = scores.reduce((x, y, i) => { const N = 50000 + i, off = Math.abs(N - Math.max(1, Math.round(N / best)) * best); return off > 5000 && y > x ? y : x; }, -Infinity);
const sure = high > near * 1.3 && high > 20 && share.every(s => s > 0);
const all = best / share[4] / 10; // ten picks a match

const day = new Date(), from = new Date(day - 2 * 864e5), name = (d, o) => d.toLocaleDateString('en-US', { timeZone: 'UTC', day: 'numeric', ...o });
data.taken = day.toISOString().slice(0, 10);
data.days = `${name(from, { month: 'long' })} to ${name(day, from.getUTCMonth() === day.getUTCMonth() ? {} : { month: 'long' })}`;
data.games = sure ? Object.fromEntries(keys.map((k, i) => [k, Math.round(k === 'all' ? all : all * share[i])])) : null;
const pct = (v, d) => +(v * 100).toFixed(d);
data.stats = Object.fromEntries(keys.map(k => [k, now[k].map(x => [pct(x.main_hero_win_rate, 1), pct(x.main_hero_ban_rate, 1), pct(x.main_hero_appearance_rate, 2)])]));
data.month = Object.fromEntries(keys.map(k => [k, month[k].map(x => pct(x.main_hero_win_rate, 1))]));
fs.writeFileSync(FILE, JSON.stringify(data));
console.log(data.days, data.games ?? `match counts unclear (${high.toFixed(0)} against ${near.toFixed(0)})`);
