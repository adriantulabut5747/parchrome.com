// The win rate and star sums. Checked by tests/ml.test.mjs.
/** Wins in a row that take `matches` at `now`% to `goal`%. 0 when already there, null when no streak can do it. */
export function winsNeeded(matches: number, now: number, goal: number): number | null {
  if (goal <= now) return 0;
  if (goal >= 100) return null;
  return Math.ceil((matches * (goal - now)) / (100 - goal) - 1e-9);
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
export function rankAt(star: number): { name: string; stars: number } {
  let n = star;
  for (const [name, d, s] of LADDER) {
    if (n < d * s) return { name: `${name} ${NUM[d - 1 - Math.floor(n / s)]}`, stars: n % s };
    n -= d * s;
  }
  return { name: MARKS.filter(m => m.at <= star).at(-1)!.name, stars: n };
}
/** Matches from one star count to another when a win gives one star and a loss takes one. Null when the rate can't climb. */
export const matchesTo = (from: number, to: number, rate: number): number | null => (to <= from ? 0 : rate <= 50 ? null : Math.ceil((to - from) / ((2 * rate) / 100 - 1) - 1e-9));
