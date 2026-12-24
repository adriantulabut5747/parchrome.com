// Everything that stands on the map, when it comes and when it is back. Used by the map page, and by the planner for its turrets.
// Times: patch 2.2.38 (December 2026). Turtle, Lord, buffs, Cyclone Eye and turret times agree on several sites; the crab, the
// Lithowanderer and the small camps come from mlbbhub.com/map alone. Check them again with every big patch.
import { PITS, turn, TURRETS, type Pt } from './plan';

/** A spot of the picture that can be painted over with the bare ground: middle and half size, in the picture's pixels (ART in view.ts). */
export type Patch = [x: number, y: number, a: number, b: number];
export type Tone = 'gold' | 'purple' | 'orange' | 'camp' | 'wind' | 'tower';
export interface Thing { k: string; name: string; tone: Tone; pic: number; first: number; back: number; until?: number; gives: string; at: { p: Pt; patch?: Patch; foe?: boolean }[] }
const NEVER = Infinity;
/** pic is its place in art/map/things.webp. */
export const THINGS: Thing[] = [
  { k: 'turtle', name: 'Turtle', tone: 'gold', pic: 0, first: 120, back: 120, until: 480, gives: 'Gold, EXP and a shield for the team. Top or bottom pit.', at: [{ p: PITS[0] }] },
  { k: 'lord', name: 'Lord', tone: 'gold', pic: 1, first: 480, back: 180, gives: 'Breaks turrets with your minions. Stronger from 18:00.', at: [{ p: PITS[0] }] },
  { k: 'litho', name: 'Lithowanderer', tone: 'gold', pic: 2, first: 48, back: 120, gives: 'Gives mana, then shows enemies who cross the river.', at: [{ p: [69.5, 39.9], patch: [1999, 1047, 30, 35] }] },
  { k: 'crab', name: 'Scavenger Crab', tone: 'gold', pic: 3, first: 42, back: 45, until: 480, gives: 'EXP on the EXP side, gold on the Gold side, until 8:00.', at: [{ p: [16.9, 76.4], patch: [1152, 710, 40, 35] }, { p: [83, 23.7], patch: [2266, 1230, 48, 38] }] },
  { k: 'eye', name: 'Cyclone Eye', tone: 'wind', pic: 4, first: 40, back: 45, gives: 'Stand in it for a second to fly over the wall.', at: [[21.5, 56], [43.6, 80.6], [78.5, 44.2], [56, 19.9]].map(p => ({ p: p as Pt })) },
  { k: 'purple', name: 'Purple Buff', tone: 'purple', pic: 5, first: 25, back: 90, gives: 'Faster skills that cost less mana, for 75 seconds.', at: [{ p: [25.6, 47.2], patch: [1260, 951, 87, 89] }, { p: [74.4, 52.1], patch: [2064, 903, 90, 71], foe: true }] },
  { k: 'orange', name: 'Orange Buff', tone: 'orange', pic: 6, first: 25, back: 90, gives: 'Extra damage and a slow on every hit, for 75 seconds.', at: [{ p: [47.3, 20], patch: [1614, 1282, 90, 63] }, { p: [53.4, 80.4], patch: [1704, 654, 72, 60], foe: true }] },
  { k: 'golem', name: 'Lava Golem', tone: 'camp', pic: 7, first: 25, back: 70, gives: 'Gold, EXP and a little HP. The toughest small camp.', at: [{ p: [51.7, 27.7], patch: [1698, 1188, 48, 40] }, { p: [48, 72.9], patch: [1626, 726, 53, 40], foe: true }] },
  { k: 'lizard', name: 'Horned Lizard', tone: 'camp', pic: 8, first: 25, back: 70, gives: 'Gold, EXP and a little HP. Next to the purple buff.', at: [{ p: [15.3, 58.2], patch: [1102, 876, 53, 38] }, { p: [84.6, 42.9], patch: [2247, 1014, 50, 38], foe: true }] },
  { k: 'beetle', name: 'Fire Beetle', tone: 'camp', pic: 9, first: 25, back: 70, gives: 'Gold, EXP and a little HP. Next to the orange buff.', at: [{ p: [63.3, 15.7], patch: [1919, 1332, 38, 38] }, { p: [36.7, 84.7], patch: [1460, 638, 29, 23], foe: true }] },
];
/** Turrets never come back. until is when their early protection ends. */
export const TOWERS = [
  { k: '1', name: 'Outer Turret', pic: 10, until: 300, gives: 'The first one on each lane. A shield takes part of the damage early on.' },
  { k: '2', name: 'Inner Turret', pic: 11, until: 480, gives: 'Harder to break when the outer one has only just fallen.' },
  { k: '3', name: 'Base Turret', pic: 12, until: 720, gives: 'When it falls, stronger minions come down that lane.' },
];
export const BASE = { name: 'Base', pic: 13, gives: 'Break it and you win. It repairs itself, so finish the job.', at: [[11.7, 11], [88.3, 89]] as Pt[] };
export const MINIONS = { first: 10, every: 30, gives: 'A wave leaves both bases every 30 seconds, from 0:10. They walk faster from 12:00.' };

/** Each turret's own patch, in the order of TURRETS: outer, inner and base of EXP, Mid and Gold, then theirs. */
const TOWER_PATCH: Patch[] = [[926, 691, 83, 74], [902, 884, 89, 79], [858, 1174, 98, 87], [1465, 1000, 92, 82], [1280, 1118, 96, 86], [1120, 1253, 100, 89], [2156, 1459, 107, 95], [1597, 1468, 107, 95], [1227, 1446, 106, 95],
  [2496, 1172, 98, 87], [2413, 944, 91, 81], [2324, 691, 83, 74], [1826, 830, 87, 78], [1975, 730, 84, 75], [2083, 636, 81, 72], [1283, 512, 77, 69], [1693, 506, 77, 68], [1966, 516, 77, 69]];
export const towerPatch = (id: string) => TOWER_PATCH[TURRETS.findIndex(x => x.id === id)];

// ---------- the match clock ----------
export const END = 1800;
/** The moments the clock stops at. */
export const MOMENTS: { t: number; name: string; short?: string; pic?: number; say: string }[] = [
  { t: 10, name: 'Minions', say: 'The first wave leaves both bases. A new one follows every 30 seconds.' },
  { t: 25, name: 'Jungle', pic: 5, say: 'Every camp is up. The Jungler clears all five to reach level 4.' },
  { t: 48, name: 'River', pic: 2, say: 'The Cyclone Eyes, both crabs and the Lithowanderer are here. Mid and Roam go first.' },
  { t: 120, name: 'Turtle', pic: 0, say: 'The Turtle is in the pit. Be there 15 seconds early.' },
  { t: 300, name: 'Outer turrets', short: 'Turrets', pic: 10, say: 'The shields on the outer turrets are gone. Now they fall fast.' },
  { t: 480, name: 'Lord', pic: 1, say: 'The Lord takes the pit. No more Turtle and no more crabs.' },
  { t: 720, name: 'Base turrets', short: 'Base', pic: 12, say: 'The base turrets lose their protection and minions walk faster.' },
  { t: 1080, name: 'Evolved Lord', short: 'Evolved', pic: 1, say: 'The Lord is far stronger and comes back after 2:30. One lost fight can end it.' },
];
export const moment = (t: number) => MOMENTS.findLastIndex(m => m.t <= t);

/** What was killed and when, by "turtle-0" (the thing and which one of them). */
export type Taken = Record<string, number>;
/** When one of them is here from, at time t: a time that has passed means it is up now, NEVER that it won't come again. */
export function comes(x: Thing, n: number, t: number, taken: Taken): number {
  const at = taken[`${x.k}-${n}`], turtle = taken['turtle-0'];
  let from = x.first;
  if (x.k === 'lord' && turtle > 360 && turtle < 480) from = turtle + 120; // a late Turtle holds the first Lord back
  if (at !== undefined && at <= t && at >= from) from = at + (x.k === 'lord' && at >= 1080 ? 150 : x.back);
  return x.until && (t >= x.until || from >= x.until) ? NEVER : from;
}

/** The camps and river creatures that aren't on the map at time t, when nobody has taken any. */
export const away = (t: number) => THINGS.flatMap(x => (comes(x, 0, t, {}) > t ? x.at.flatMap((o, n) => (o.patch ? [{ id: `${x.k}-${n}`, patch: o.patch }] : [])) : []));

// ---------- minions ----------
const EXP: Pt[] = [[9, 16], [6.6, 27], [6.4, 74], [9.5, 87], [12, 89.5]], MID: Pt[] = [[16, 16], [50, 50]], GOLD: Pt[] = EXP.map(([x, y]) => [y, x]);
/** Each lane from a base to where the waves meet: yours, and theirs turned half a circle. */
export const ROADS = [EXP, MID, GOLD].flatMap(r => [{ p: r, foe: false }, { p: r.map(turn), foe: true }]);
/** The waves on a road at time t: how far each has walked, and how long it has been fighting in the middle. */
export function waves(t: number, long: number): { d: number; fight: number }[] {
  const out: { d: number; fight: number }[] = [];
  for (let k = Math.floor((t - MINIONS.first) / MINIONS.every); k >= 0 && out.length < 3; k--) {
    const from = MINIONS.first + k * MINIONS.every, d = (t - from) * (from >= 720 ? 4.8 : 3.4);
    if (d > long + 34) break;
    out.push({ d: Math.min(d, long), fight: Math.max(0, d - long) / 34 });
  }
  return out;
}
