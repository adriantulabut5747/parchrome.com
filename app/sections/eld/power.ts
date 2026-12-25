// How hard a weapon hits with your stats, worked out the way the game does it, from the game's own numbers (data/ar.json).
// Tested against published numbers in tests/elden-ring.test.mjs. ar.json: w = weapon -> [affinity, upgrade table, stat table, base damage,
// scaling, curve]; r = upgrade tables; c = which stat feeds which damage; g = the curves with their soft caps.
type Row = [aff: number, up: number, feed: number, base: number[], scale: number[], curve?: number | number[]];
export interface Tables { w: Record<string, Row[]>; r: Record<string, [atk: number | number[], scale: number | number[]][]>; c: Record<string, number[][]>; g: Record<string, number[][]> }
export const AFFINITIES = ['Standard', 'Heavy', 'Keen', 'Quality', 'Fire', 'Flame Art', 'Lightning', 'Sacred', 'Magic', 'Cold', 'Poison', 'Blood', 'Occult'] as const;
export const DAMAGE = ['Physical', 'Magic', 'Fire', 'Lightning', 'Holy'] as const;
/** What you typed in: Strength, Dexterity, Intelligence, Faith, Arcane; both hands; the level of a normal weapon, 0 to 25. */
export interface Mine { v: number[]; two: boolean; up: number }

const at = (x: number | number[], i: number) => (typeof x === 'number' ? x : x[i] ?? 0);
/** A curve's height at a stat of 1 to 148. Each stage: the stat it ends at, the height there, and how it bends on the way to the next. */
function height(stages: number[][], v: number) {
  v = Math.min(148, Math.max(1, v));
  let i = 1; while (i < stages.length - 1 && v > stages[i][0]) i++;
  const [from, low, bend] = stages[i - 1], [upTo, high] = stages[i], r = (v - from) / (upTo - from);
  return low + (high - low) * (bend > 0 ? r ** bend : bend < 0 ? 1 - (1 - r) ** -bend : r);
}
/** A somber weapon's level that asks for the same stones: +25 is +10. */
export const somber = (up: number) => Math.floor((up + 0.5) / 2.5);
/** How many of each stone, [1] to [9] and the Ancient Dragon's, take a normal weapon from one level to another: 2, 4, then 6 for the three levels of a stone, and a single one for +25. */
export const stonesFor = (from: number, to: number) => Array.from({ length: 10 }, (_, i) => {
  let n = 0;
  for (let l = from + 1; l <= to; l++) if (l === 25 ? i === 9 : i === Math.ceil(l / 3) - 1) n += l === 25 ? 1 : 2 * ((l - 1) % 3 + 1);
  return n;
});
/** Weapons you hold one of in each hand when you two-hand them: no Strength bonus. */
const PAIRED = new Set(['Fist', 'Claw', 'Beast Claw', 'Hand-to-hand', 'Backhand Blade', 'Throwing Blade']), TWINS = new Set(['Starscourge Greatsword', 'Ornamental Straight Sword', 'Rellana’s Twin Blades']);
const LONG = new Set(['Light Bow', 'Bow', 'Greatbow']); // always in both hands
export function strength(g: { n: string; k?: string }, m: Mine) {
  return LONG.has(g.k!) || (m.two && !PAIRED.has(g.k!) && !TWINS.has(g.n)) ? Math.floor(m.v[0] * 1.5) : m.v[0];
}
export interface Hit { aff: number; level: number; total: number; by: number[]; /** Its scaling with each stat, as the game's percent. */ scale: number[]; ok: boolean }
/** One weapon in one affinity. `tool`: a staff's or a seal's spell power, which starts from 100. */
export function hit(t: Tables, g: { n: string; k?: string; q?: number[]; u?: number }, row: Row, m: Mine, tool?: boolean): Hit {
  const [aff, upId, feedId, base, sc, curve = 0] = row, table = t.r[upId], level = Math.min(table.length - 1, table.length > 12 ? m.up : somber(m.up));
  const [atk, grow] = table[level], mine = [strength(g, m), ...m.v.slice(1)], short = mine.map((v, i) => v < (g.q?.[i] ?? 0));
  const by = DAMAGE.map((_, e) => {
    if (tool ? e !== 1 : !base[e]) return 0;
    const feed = t.c[feedId][e]; let k = 1;
    if (feed.some((f, s) => f && short[s])) k = 0.6; // a stat you are short of takes 40 percent off
    else feed.forEach((f, s) => { const own = f === 1 ? sc[s] ?? 0 : f; if (own) k += height(t.g[at(curve, e)], mine[s]) * own * at(grow, s); });
    return (tool ? 100 : base[e] * at(atk, e)) * k;
  });
  return { aff, level, by, total: by.reduce((a, b) => a + b, 0), scale: STAT5.map(s => (sc[s] ?? 0) * at(grow, s) * 100), ok: !short.some(Boolean) };
}
const STAT5 = [0, 1, 2, 3, 4];
/** Every affinity of a weapon, the hardest first. */
export const hits = (t: Tables, g: Parameters<typeof hit>[1], m: Mine, tool?: boolean) => (t.w[g.n] ?? []).map(r => hit(t, g, r, m, tool)).sort((a, b) => b.total - a.total);
/** The game's letter for a scaling. */
export const letter = (p: number) => (p >= 175 ? 'S' : p >= 140 ? 'A' : p >= 90 ? 'B' : p >= 60 ? 'C' : p >= 25 ? 'D' : p >= 1 ? 'E' : '');
