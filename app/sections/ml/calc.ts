// The win rate and star sums. Checked by tests/ml.test.mjs.
/** More matches that take `matches` at `now`% to `goal`% while you win `rate`% of them, so wins in a row at 100. 0 when already there, null when that rate never gets there. */
export function winsNeeded(matches: number, now: number, goal: number, rate = 100): number | null {
  if (goal <= now) return 0;
  if (goal >= rate) return null;
  return Math.ceil((matches * (goal - now)) / (rate - goal) - 1e-9);
}
/** The win rate after `more` matches when `rate`% of them are won. */
export const rateAfter = (matches: number, won: number, more: number, rate: number) => ((won + Math.round((more * rate) / 100)) / (matches + more)) * 100;
/** Every win rate above `now` in steps, up to 99, with your own goal among them. */
export function goalsFrom(now: number, step: number, goal: number): number[] {
  const list = Array.from({ length: Math.floor(99 / step) }, (_, i) => (i + 1) * step).filter(g => g > now);
  return goal > now && !list.includes(goal) ? [...list, goal].sort((a, b) => a - b) : list;
}

/** The ladder from Warrior III, in stars. [name, divisions, stars in each]; Mythic counts on from 0. */
const LADDER: [string, number, number][] = [['Warrior', 3, 3], ['Elite', 3, 4], ['Master', 4, 4], ['Grandmaster', 5, 5], ['Epic', 5, 5], ['Legend', 5, 5]];
const NUM = ['I', 'II', 'III', 'IV', 'V'];
export const MYTHIC = LADDER.reduce((n, [, d, s]) => n + d * s, 0); // 112
export const TOP = MYTHIC + 100;
/** Every division you can stand in, the star count it starts at and how many stars it holds. */
export const DIVISIONS = [
  ...LADDER.flatMap(([name, d, s], k) => Array.from({ length: d }, (_, i) => ({ name: `${name} ${NUM[d - 1 - i]}`, at: LADDER.slice(0, k).reduce((n, [, x, y]) => n + x * y, 0) + i * s, size: s }))),
  { name: 'Mythic and up', at: MYTHIC, size: 100 },
];
export const MARKS: { name: string; at: number }[] = [
  ...LADDER.map(([name], k) => ({ name, at: LADDER.slice(0, k).reduce((n, [, d, s]) => n + d * s, 0) })),
  { name: 'Mythic', at: MYTHIC }, { name: 'Mythical Honor', at: MYTHIC + 25 }, { name: 'Mythical Glory', at: MYTHIC + 50 }, { name: 'Mythical Immortal', at: TOP },
];
/** Every rank you can aim for. `at` is where it starts and `from` where its stars are counted from: Mythic and up count on in one row, as the game shows them. */
export const STEPS = [
  ...DIVISIONS.slice(0, -1).map(d => ({ ...d, from: d.at })),
  ...MARKS.slice(6).map((m, k, l) => ({ ...m, size: (l[k + 1]?.at ?? TOP + 400) - m.at, from: MYTHIC })),
];
export const stepOf = (star: number) => STEPS.findLast(s => s.at <= star)!;
export function rankAt(star: number): { name: string; stars: number } {
  let n = star;
  for (const [name, d, s] of LADDER) {
    if (n < d * s) return { name: `${name} ${NUM[d - 1 - Math.floor(n / s)]}`, stars: n % s };
    n -= d * s;
  }
  return { name: MARKS.filter(m => m.at <= star).at(-1)!.name, stars: n };
}
/** Where each of DIVISIONS starts in the game's own rank number, from its official table. */
const START = [1, 5, 8, 11, 16, 21, 26, 31, 36, 41, 46, 52, 58, 64, 70, 76, 82, 88, 94, 100, 106, 112, 118, 124, 130, 136];
/** The rank number the game gives a player, as a rank. `star` counts from Warrior III. Null when there is no rank yet. */
export function rankOf(id: number): { name: string; stars: number; star: number } | null {
  const k = START.findLastIndex(s => id >= s); if (k < 0) return null;
  const stars = id - START[k] + +(k === 1 || k === 2), star = DIVISIONS[k].at + stars; // Warrior II and I have no number for 0 stars
  return { name: k === START.length - 1 ? rankAt(star).name : DIVISIONS[k].name, stars, star };
}
/** The next big rank up and the stars to it: 0 with every star filled, when one more win goes up. Null at the top. */
export function nextOf(id: number): { name: string; at: number; left: number } | null {
  const r = rankOf(id)!, next = MARKS.find(m => m.at > r.star - (r.name.startsWith('Mythic') ? 0 : r.stars));
  return next ? { ...next, left: next.at - r.star } : null;
}
/** The game's own rank number for a star count, the way back from rankOf. */
export function idOf(star: number): number {
  const k = DIVISIONS.findLastIndex(d => d.at <= star);
  return START[k] + star - DIVISIONS[k].at - +(k === 1 || k === 2);
}
/** Stars a match brings on average: a win gives one, a loss takes one unless the game's star protection saves it (`saved`% of losses). */
export const perMatch = (rate: number, saved = 0) => (rate - (100 - rate) * (1 - saved / 100)) / 100;
/** Matches from one star count to another. Null when that rate can't climb. */
export const matchesTo = (from: number, to: number, rate: number, saved = 0): number | null => (to <= from ? 0 : perMatch(rate, saved) <= 1e-9 ? null : Math.ceil((to - from) / perMatch(rate, saved) - 1e-9));
const swing = (rate: number, saved: number) => Math.sqrt(Math.max(0, (rate + (100 - rate) * (1 - saved / 100)) / 100 - perMatch(rate, saved) ** 2)); // how far one match strays from the average
const LUCK = 1.2816; // eight in ten players land inside this many swings
export const LONG = 20000; // more matches than anyone plays, where the count below stops
/** How many matches eight in ten players need: with good luck, and with bad. Counted match by match, so it is exact. */
export function luckTo(from: number, to: number, rate: number, saved = 0): [number, number] {
  const up = rate / 100, down = (1 - up) * (1 - saved / 100), stay = 1 - up - down;
  let at = new Float64Array(to), next = new Float64Array(to), there = 0, soon = 0; // the share of players on each star, and those who made it
  at[from] = 1;
  for (let n = 1; n <= LONG; n++) {
    there += at[to - 1] * up;
    for (let s = 0; s < to; s++) next[s] = at[s] * stay + (s ? at[s - 1] * up : at[0] * down) + (s < to - 1 ? at[s + 1] * down : 0);
    [at, next] = [next, at];
    if (!soon && there >= 0.1) soon = n;
    if (there >= 0.9) return [soon, n];
  }
  return [soon || LONG, LONG];
}
/** Where `more` matches leave a player: with bad luck, on average, with good luck. */
export function starsAfter(from: number, more: number, rate: number, saved = 0): [number, number, number] {
  const m = from + more * perMatch(rate, saved), s = swing(rate, saved) * LUCK * Math.sqrt(more);
  return [m - s, m, Math.min(m + s, from + more)].map(x => Math.max(0, Math.round(x))) as [number, number, number];
}
