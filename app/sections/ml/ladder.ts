// What each of the ten ranks means: bans, the points for a bonus star, and where a new season puts you. Stars and divisions are in calc.ts.
// Bans are Moonton's (patch 1.8.66). The points are players' own counts. Moonton gives no chart for the reset: players' charts agree up to
// Epic II, and above it two of them differ, so a row has the lowest and the highest place they give. Check it when a season turns.
import { MARKS, STEPS } from './calc';

/** One for each of MARKS. `points` fill the bar for a bonus star, which Mythic no longer has; `guard` fills the one that saves a star. */
export const RULES = [
  { bans: 0, points: 100, guard: 100 }, { bans: 0, points: 200, guard: 200 }, { bans: 0, points: 300, guard: 300 }, { bans: 0, points: 500, guard: 500 },
  { bans: 3, points: 700, guard: 700 }, { bans: 4, points: 1000, guard: 1000 }, ...Array.from({ length: 4 }, () => ({ bans: 5, points: 0, guard: 1500 })),
];
export const tierOf = (star: number) => MARKS.findLastIndex(m => m.at <= star);

/** From where, what that row is called, and where it lands: nothing when the rank stays, two places when the charts differ. */
const LANDS: [from: string, name: string, low?: string, high?: string][] = [
  ['Warrior III', 'Warrior'], ['Elite III', 'Elite'],
  ['Master IV', 'Master IV, III', 'Elite II'], ['Master II', 'Master II, I', 'Elite I'],
  ['Grandmaster V', 'Grandmaster V', 'Master II'], ['Grandmaster IV', 'Grandmaster IV', 'Master I'], ['Grandmaster III', 'Grandmaster III', 'Grandmaster V'], ['Grandmaster II', 'Grandmaster II', 'Grandmaster IV'], ['Grandmaster I', 'Grandmaster I', 'Grandmaster III'],
  ['Epic V', 'Epic V', 'Grandmaster II'], ['Epic IV', 'Epic IV', 'Grandmaster I'], ['Epic III', 'Epic III, II', 'Epic V'], ['Epic I', 'Epic I', 'Epic V', 'Epic IV'],
  ['Legend V', 'Legend V', 'Epic V', 'Epic IV'], ['Legend IV', 'Legend IV to I', 'Epic V', 'Epic III'],
  ['Mythic', 'Mythic', 'Epic IV', 'Epic II'], ['Mythical Honor', 'Mythical Honor', 'Epic III', 'Epic I'], ['Mythical Glory', 'Mythical Glory', 'Epic II', 'Legend V'], ['Mythical Immortal', 'Mythical Immortal', 'Epic I', 'Legend V'],
];
export const RESET = LANDS.map(([from, name, low, high]) => ({ at: STEPS.find(s => s.name === from)!.at, name, low, high }));
export const resetOf = (star: number) => RESET.findLast(r => r.at <= star)!;
