// The Artifact scorer's numbers: how 5-star artifacts roll. Values and odds: the Genshin Impact Wiki's Artifact/Stats,
// Artifact/Scaling and Artifact/Distribution pages (checked Oct 26 2026).

// Substats: the four roll sizes (70 / 80 / 90 / 100% of the biggest) and the weight that decides which one appears.
export const SUB: Record<string, { n: string; s?: string; t: number[]; w: number; flat?: boolean }> = {
  hp: { n: 'HP', t: [209.13, 239.0, 268.88, 298.75], w: 6, flat: true },
  atk: { n: 'ATK', t: [13.62, 15.56, 17.51, 19.45], w: 6, flat: true },
  def: { n: 'DEF', t: [16.2, 18.52, 20.83, 23.15], w: 6, flat: true },
  hpp: { n: 'HP%', t: [4.08, 4.66, 5.25, 5.83], w: 4 },
  atkp: { n: 'ATK%', t: [4.08, 4.66, 5.25, 5.83], w: 4 },
  defp: { n: 'DEF%', t: [5.1, 5.83, 6.56, 7.29], w: 4 },
  er: { n: 'Energy Recharge', s: 'ER', t: [4.53, 5.18, 5.83, 6.48], w: 4 },
  em: { n: 'Elemental Mastery', s: 'EM', t: [16.32, 18.65, 20.98, 23.31], w: 4, flat: true },
  cr: { n: 'CRIT Rate', t: [2.72, 3.11, 3.5, 3.89], w: 3 },
  cd: { n: 'CRIT DMG', t: [5.44, 6.22, 6.99, 7.77], w: 3 },
};
export const SUB_KEYS = Object.keys(SUB);
// Main stat at +0 .. +20. Several stats share a curve.
const CURVE: Record<string, number[]> = {
  hp: [717, 920, 1123, 1326, 1530, 1733, 1936, 2139, 2342, 2545, 2749, 2952, 3155, 3358, 3561, 3764, 3967, 4171, 4374, 4577, 4780],
  atk: [47, 60, 73, 86, 100, 113, 126, 139, 152, 166, 179, 192, 205, 219, 232, 245, 258, 272, 285, 298, 311],
  p7: [7.0, 9.0, 11.0, 12.9, 14.9, 16.9, 18.9, 20.9, 22.8, 24.8, 26.8, 28.8, 30.8, 32.8, 34.7, 36.7, 38.7, 40.7, 42.7, 44.6, 46.6],
  p87: [8.7, 11.2, 13.7, 16.2, 18.6, 21.1, 23.6, 26.1, 28.6, 31.0, 33.5, 36.0, 38.5, 40.9, 43.4, 45.9, 48.4, 50.8, 53.3, 55.8, 58.3],
  em: [28.0, 35.9, 43.8, 51.8, 59.7, 67.6, 75.5, 83.5, 91.4, 99.3, 107.2, 115.2, 123.1, 131.0, 138.9, 146.9, 154.8, 162.7, 170.6, 178.6, 186.5],
  er: [7.8, 10.0, 12.2, 14.4, 16.6, 18.8, 21.0, 23.2, 25.4, 27.6, 29.8, 32.0, 34.2, 36.4, 38.6, 40.8, 43.0, 45.2, 47.4, 49.6, 51.8],
  cr: [4.7, 6.0, 7.3, 8.6, 9.9, 11.3, 12.6, 13.9, 15.2, 16.6, 17.9, 19.2, 20.5, 21.8, 23.2, 24.5, 25.8, 27.1, 28.4, 29.8, 31.1],
  cd: [9.3, 12.0, 14.6, 17.3, 19.9, 22.5, 25.2, 27.8, 30.5, 33.1, 35.7, 38.4, 41.0, 43.7, 46.3, 49.0, 51.6, 54.2, 56.9, 59.5, 62.2],
  heal: [5.4, 6.9, 8.4, 10.0, 11.5, 13.0, 14.5, 16.1, 17.6, 19.1, 20.6, 22.1, 23.7, 25.2, 26.7, 28.2, 29.8, 31.3, 32.8, 34.3, 35.9],
};
// Main stats: name and curve. One that is also a substat (same key) rules that substat out.
export const MAIN: Record<string, { n: string; c: string; flat?: boolean }> = {
  hp: { n: 'HP', c: 'hp', flat: true },
  atk: { n: 'ATK', c: 'atk', flat: true },
  hpp: { n: 'HP%', c: 'p7' },
  atkp: { n: 'ATK%', c: 'p7' },
  defp: { n: 'DEF%', c: 'p87' },
  er: { n: 'Energy Recharge', c: 'er' },
  em: { n: 'Elemental Mastery', c: 'em', flat: true },
  cr: { n: 'CRIT Rate', c: 'cr' },
  cd: { n: 'CRIT DMG', c: 'cd' },
  heal: { n: 'Healing Bonus', c: 'heal' },
  pyro: { n: 'Pyro DMG Bonus', c: 'p7' },
  hydro: { n: 'Hydro DMG Bonus', c: 'p7' },
  electro: { n: 'Electro DMG Bonus', c: 'p7' },
  cryo: { n: 'Cryo DMG Bonus', c: 'p7' },
  dendro: { n: 'Dendro DMG Bonus', c: 'p7' },
  anemo: { n: 'Anemo DMG Bonus', c: 'p7' },
  geo: { n: 'Geo DMG Bonus', c: 'p7' },
  phys: { n: 'Physical DMG Bonus', c: 'p87' },
};
// Each piece, its main stats' drop chances, and a picture of it (Gladiator's Finale, the plainest set).
export const SLOTS = [
  { k: 'flower', n: 'Flower of Life', s: 'Flower', art: '15001_4', main: { hp: 100 } },
  { k: 'plume', n: 'Plume of Death', s: 'Plume', art: '15001_2', main: { atk: 100 } },
  { k: 'sands', n: 'Sands of Eon', s: 'Sands', art: '15001_5', main: { hpp: 26.68, atkp: 26.66, defp: 26.66, er: 10, em: 10 } },
  { k: 'goblet', n: 'Goblet of Eonothem', s: 'Goblet', art: '15001_1', main: { hpp: 19.25, atkp: 19.25, defp: 19, pyro: 5, hydro: 5, electro: 5, cryo: 5, dendro: 5, anemo: 5, geo: 5, phys: 5, em: 2.5 } },
  { k: 'circlet', n: 'Circlet of Logos', s: 'Circlet', art: '15001_3', main: { hpp: 22, atkp: 22, defp: 22, cr: 10, cd: 10, heal: 10, em: 4 } },
] as { k: string; n: string; s: string; art: string; main: Record<string, number> }[];
export const slotOf = (k: string) => SLOTS.find(s => s.k === k)!;

const MAX_ROLLS = 6; // a substat's first roll + all five upgrades
const avg = (k: string) => SUB[k].t.reduce((a, b) => a + b, 0) / 4; // the four sizes are 25% each
const fmt = (v: number, flat?: boolean) => (flat ? Math.round(v).toLocaleString('en-US') : v.toFixed(1) + '%');
export const subFmt = (k: string, v: number) => fmt(v, SUB[k].flat);
export const mainFmt = (k: string, lv: number) => fmt(CURVE[MAIN[k].c][lv], MAIN[k].flat);
const fact = (n: number): number => (n < 2 ? 1 : n * fact(n - 1));

export interface Sub { k: string; v: number }
export interface Rolls { n: number; ways: number; tiers: number[] }

// ---- ROLLS: every way n rolls of the four sizes can add up to the shown value ----
// The game shows % stats to one decimal and flat stats as whole numbers, so a sum fits if it rounds to what's
// shown. ways = how many roll orders give that sum.
const cache: Record<string, Rolls[]> = {};
export function candidates(k: string, v: number): Rolls[] {
  const key = k + ':' + v;
  if (cache[key]) return cache[key];
  const t = SUB[k].t, tol = SUB[k].flat ? 0.5001 : 0.0501, out: Rolls[] = [];
  for (let n = 1; n <= MAX_ROLLS; n++) {
    let ways = 0, best: { w: number; tiers: number[] } | null = null;
    for (let a = 0; a <= n; a++)
      for (let b = 0; a + b <= n; b++)
        for (let c = 0; a + b + c <= n; c++) {
          const d = n - a - b - c;
          if (Math.abs(a * t[0] + b * t[1] + c * t[2] + d * t[3] - v) > tol) continue;
          const w = fact(n) / (fact(a) * fact(b) * fact(c) * fact(d));
          ways += w;
          if (!best || w > best.w) best = { w, tiers: [...Array(d).fill(3), ...Array(c).fill(2), ...Array(b).fill(1), ...Array(a).fill(0)] };
        }
    if (best) out.push({ n, ways, tiers: best.tiers });
  }
  return (cache[key] = out);
}

// Which roll counts fit together? A 5-star starts with 3 or 4 substats and gets one upgrade every 4 levels (5 in all):
// at +lv it has had (3 or 4) + floor(lv / 4) rolls, and one that starts with 3 gets its 4th at +4. Every fit is
// weighted by how likely the game is to produce it (80% start with three from a domain; each upgrade picks one of the
// four substats; each size 25%). null = a value no roll can give; [] = the values don't fit the level.
export interface Fit { n: number; tiers: number[]; alt: number | null }
export function solve(subs: Sub[], lv: number): Fit[] | null {
  const u = Math.floor(lv / 4), lists = subs.map(s => candidates(s.k, s.v));
  if (lists.some(l => !l.length)) return null;
  const starts = subs.length === 4 ? (u >= 1 ? [3, 4] : [4]) : subs.length === 3 && u === 0 ? [3] : [];
  const sols: { pick: Rolls[]; w: number }[] = [];
  const walk = (i: number, pick: Rolls[]) => {
    if (i < lists.length) return lists[i].forEach(c => walk(i + 1, [...pick, c]));
    const extra = pick.reduce((t, c) => t + c.n - 1, 0);
    starts.forEach(st => {
      if (extra !== (st === 4 ? u : Math.max(0, u - 1))) return;
      let w = (st === 3 ? 0.8 : 0.2) * (fact(extra) / pick.reduce((t, c) => t * fact(c.n - 1), 1)) * 0.25 ** extra;
      pick.forEach(c => (w *= c.ways * 0.25 ** c.n));
      sols.push({ pick, w });
    });
  };
  walk(0, []);
  if (!sols.length) return [];
  const total = sols.reduce((t, s) => t + s.w, 0), best = sols.reduce((a, b) => (b.w > a.w ? b : a));
  return subs.map((_, i) => {
    const m: Record<number, number> = {};
    sols.forEach(s => (m[s.pick[i].n] = (m[s.pick[i].n] || 0) + s.w / total));
    const other = Object.entries(m).filter(([n]) => +n !== best.pick[i].n).sort((a, b) => b[1] - a[1])[0];
    return { n: best.pick[i].n, tiers: best.pick[i].tiers, alt: other && other[1] >= 0.15 ? +other[0] : null };
  });
}

// ---- WHAT'S LEFT: the chance that k of the upgrades still to come land in the stats you want ----
export function outlook(subs: Sub[], main: string, lv: number, want: string[]) {
  const u = Math.floor(lv / 4), R = 5 - u;
  if (!R) return null;
  const binom = (n: number, p: number) => Array.from({ length: n + 1 }, (_, k) => (fact(n) / (fact(k) * fact(n - k))) * p ** k * (1 - p) ** (n - k));
  const crit = (k: string) => (k === 'cr' ? 2 : k === 'cd' ? 1 : 0) * avg(k);
  const have = subs.map(s => s.k), short = subs.length === 3 && u === 0;
  // With three substats below +4, the first upgrade adds a 4th one, picked by weight.
  const pool = SUB_KEYS.filter(k => k !== main && !have.includes(k)), W = pool.reduce((t, k) => t + SUB[k].w, 0);
  const branches = short ? pool.map(k => ({ p: SUB[k].w / W, add: k as string | null, rolls: R - 1 })) : [{ p: 1, add: null as string | null, rolls: R }];
  const dist: number[] = Array(R + 1).fill(0);
  let cv = 0;
  for (const b of branches) {
    const keys = b.add ? [...have, b.add] : have, bonus = b.add && want.includes(b.add) ? 1 : 0;
    binom(b.rolls, keys.filter(k => want.includes(k)).length / 4).forEach((p, k) => (dist[k + bonus] += b.p * p));
    cv += b.p * ((b.rolls / 4) * keys.reduce((t, k) => t + crit(k), 0) + (b.add ? crit(b.add) : 0));
  }
  return { left: R, dist, cv, adds: short };
}

// ---- A MADE-UP PIECE, with the game's own odds ----
type Rnd = () => number;
function pickW(obj: Record<string, number>, rnd: Rnd) {
  let r = rnd() * Object.values(obj).reduce((a, b) => a + b, 0);
  for (const k in obj) if ((r -= obj[k]) <= 0) return k;
  return Object.keys(obj)[0];
}
function rollSubs(main: string, u: number, rnd: Rnd): Sub[] {
  const subs: Sub[] = [], size = (k: string) => SUB[k].t[Math.floor(rnd() * 4)];
  const add = () => {
    const k = pickW(Object.fromEntries(SUB_KEYS.filter(x => x !== main && !subs.some(s => s.k === x)).map(x => [x, SUB[x].w])), rnd);
    subs.push({ k, v: size(k) });
  };
  for (let i = rnd() < 0.2 ? 4 : 3; i--;) add();
  while (u--) {
    if (subs.length < 4) { add(); continue; }
    const s = subs[Math.floor(rnd() * 4)];
    s.v += size(s.k);
  }
  return subs;
}
export function random(slot: string, lv: number) {
  const main = pickW(slotOf(slot).main, Math.random);
  return { main, subs: rollSubs(main, Math.floor(lv / 4), Math.random).map(s => ({ k: s.k, v: +s.v.toFixed(SUB[s.k].flat ? 0 : 1) })) };
}

// ---- BETTER THAN HOW MANY? The piece against 10,000 made-up ones with the same main stat and level, by how much was
// rolled into the stats you want. The same seed each time, so a shared link reads the same for everyone. ----
const N = 10000;
export const worth = (subs: Sub[], want: string[]) => subs.reduce((t, s) => t + (want.includes(s.k) ? s.v / SUB[s.k].t[3] : 0), 0);
const crowds: Record<string, Sub[][]> = {};
export function betterThan(subs: Sub[], main: string, lv: number, want: string[]) {
  const u = Math.floor(lv / 4), key = (SUB[main] ? main : '') + u;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const crowd = (crowds[key] ??= Array.from({ length: N }, () => rollSubs(main, u, rnd)));
  const mine = worth(subs, want);
  let less = 0;
  for (const c of crowd) {
    const d = mine - worth(c, want);
    less += d > 0.02 ? 1 : d > -0.02 ? 0.5 : 0; // the game rounds what it shows, so near ties count as half
  }
  return less / N;
}
