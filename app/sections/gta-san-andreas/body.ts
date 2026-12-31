// How CJ's bars move, in percent. The game's own numbers, from the GTA Wiki: 14 seconds on the treadmill or the bike is one step.
export interface Body { fat: number; muscle: number; stamina: number; looks: number; oysters: boolean }
export const NEW_GAME: Body = { fat: 20, muscle: 5, stamina: 10, looks: 20, oysters: false };
type Range = readonly [number, number];
export type Want = { fat?: Range; muscle?: Range; stamina?: Range };
const STEP = { fat: 2.5, stamina: 4, muscle: 1 }, DAY = { fat: 40, stamina: 20, muscle: 20 }; // a day ends when one of these is reached
const BIG_MEAL = 3.5, SICK = 12, RUN_FAT = 1.5 / 2.5; // percent a meal; the meal that makes him sick; percent a minute on the street
const n = (x: number, one: string, many = one + 's') => `${x} ${x === 1 ? one : many}`;

/** Days of treadmill until the fat is gone. Stamina fills the day first, as long as it can still grow. */
export function treadmillDays(fat: number, stamina: number) {
  let days = 0;
  while (fat > 0.001 && days < 99) { days++; let f = 0, s = 0, m = 0; while (fat > 0.001 && f < DAY.fat && s < DAY.stamina && m < DAY.muscle) { fat -= STEP.fat; f += STEP.fat; m += STEP.muscle; const up = Math.min(STEP.stamina, 100 - stamina); stamina += up; s += up; } }
  return days;
}
export interface Job { bar: string; from: number; to: number; icon: string; do: string; tip: string }
/** What to do for each bar that is not where it should be, the slow one last. */
export function plan(b: Body, w: Want): Job[] {
  const out: Job[] = [], { fat, muscle, stamina } = w;
  if (fat && b.fat > fat[1]) { const d = b.fat - fat[1], days = treadmillDays(d, b.stamina); out.push({ bar: 'Fat', from: b.fat, to: fat[1], icon: 'run', do: `Treadmill or bike, ${n(days, 'day')} at the gym`, tip: `Or run for ${Math.ceil(d / RUN_FAT)} minutes on the street. That has no limit.` }); }
  if (muscle && b.muscle > muscle[1]) out.push({ bar: 'Muscle', from: b.muscle, to: muscle[1], icon: 'clock', do: 'Don’t eat', tip: 'After two days without food the fat goes, and when that is gone, the muscle. Swimming makes it faster.' });
  if (fat && b.fat < fat[0]) { const m = Math.ceil((fat[0] - b.fat) / BIG_MEAL), sits = Math.ceil(m / (SICK - 1)); out.push({ bar: 'Fat', from: b.fat, to: fat[0], icon: 'fruit', do: `Eat ${n(m, 'big meal')}`, tip: sits > 1 ? `In ${sits} parts, with three hours of game time between them. Meal ${SICK} makes CJ sick, and all of it is lost.` : 'Any big menu at Burger Shot, Cluckin’ Bell or the pizza place. Salad does nothing.' }); }
  if (stamina && b.stamina < stamina[0]) { const d = stamina[0] - b.stamina; out.push({ bar: 'Stamina', from: b.stamina, to: stamina[0], icon: 'bmx', do: `Treadmill or bike, ${n(Math.ceil(d / DAY.stamina), 'day')} at the gym`, tip: `Or swim for ${Math.ceil(d / 2)} minutes. That has no limit.` }); }
  if (muscle && b.muscle < muscle[0]) { const d = muscle[0] - b.muscle; out.push({ bar: 'Muscle', from: b.muscle, to: muscle[0], icon: 'dumbbell', do: `Weights, ${n(Math.ceil(d / DAY.muscle), 'day')} at the gym`, tip: 'Take the smallest dumbbell, 20 pounds. By mistake it gives the same muscle every time, the others give less and less.' }); }
  return out;
}
/** How many of your gang follow you: from this much respect on. */
export const CREW: readonly (readonly [respect: number, men: number])[] = [[1, 2], [6, 3], [16, 4], [33, 5], [54, 6], [80, 7]];
