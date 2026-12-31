// Hits to Kill: what one hit does, and how many a boss takes. The games' own rules and numbers, read out of them by Albert's two
// calculators (see BOSS_SOURCES). Every hit is rounded on its own; one that ends in a half goes to the even number.
import type { Which } from './data';

export type Part = readonly [name: string, health: number | readonly number[], bodies: number];
/** Health as it stands in the world, in Godhome (Attuned, then Ascended and Radiant) and black-threaded in Act 3. `mods` = what each needle's damage is multiplied by. `each` = the parts are separate fights. */
export interface Foe { hp: readonly Part[]; at?: readonly Part[]; asra?: readonly Part[]; late?: readonly Part[]; mods?: readonly number[]; each?: boolean }
export interface Setup { level: number; crest: string; on: readonly string[] }
/** Another way to hurt it: the damage of every hit one use lands. */
export interface Way { id: string; name: string; hits: readonly number[]; about?: string }

export const BASE = [5, 9, 13, 17, 21];
export const NAILS: Record<Which, readonly string[]> = { hk: ['Old Nail', 'Sharpened Nail', 'Channelled Nail', 'Coiled Nail', 'Pure Nail'], ss: ['Needle', 'Sharpened Needle', 'Shining Needle', 'Hivesteel Needle', 'Pale Steel Needle'] };
/** Crest: seconds between two slashes, then its Needle Strike: the damage of a hit with each needle, and how many hits. */
export const CRESTS: Record<string, readonly [name: string, every: number, strike: readonly number[], times: number]> = {
  hunter: ['Hunter', 0.41, [7, 13, 18, 24, 29], 2], reaper: ['Reaper', 0.5, [12, 22, 32, 42, 52], 1], wanderer: ['Wanderer', 0.3, [3, 5, 7, 9, 12], 5], beast: ['Beast', 0.39, [12, 22, 32, 42, 52], 1],
  witch: ['Witch', 0.45, [4, 6, 9, 12, 15], 4], architect: ['Architect', 0.45, [3, 5, 8, 10, 13], 5], shaman: ['Shaman', 0.5, [12, 21, 30, 39, 48], 1], seafarer: ['Seafarer', 0.45, [3, 5, 7, 9, 12], 6],
};
type Skill = readonly (readonly [damage: readonly number[], times: number])[];
const SKILLS: readonly (readonly [id: string, name: string, hits: Skill])[] = [
  ['ss-silkspear', 'Silkspear', [[[15, 27, 39, 51, 63], 1]]], ['ss-thread-storm', 'Thread Storm', [[[4, 7, 10, 13, 16], 4], [[1, 2, 3, 4, 5], 1]]], ['ss-cross-stitch', 'Cross Stitch', [[[4, 7, 10, 13, 16], 4]]],
  ['ss-sharpdart', 'Sharpdart', [[[14, 25, 36, 47, 58], 1], [[1, 2, 3, 4, 5], 3]]], ['ss-rune-rage', 'Rune Rage', [[[10, 19, 27, 36, 44], 1]]], ['ss-pale-nails', 'Pale Nails', [[[5, 9, 13, 17, 21], 3]]],
];

const even = (x: number) => { const y = +x.toFixed(6); return Math.abs((y % 1) - 0.5) < 1e-6 ? 2 * Math.round(y / 2) : Math.round(y); };
const times = (n: number, d: number) => Array<number>(n).fill(d);
export const sum = (hits: readonly number[]) => hits.reduce((s, d) => s + d, 0);
const plus = (s: Setup, list: Record<string, number>) => 1 + s.on.reduce((n, id) => n + (list[id] ?? 0), 0);
const needle = (s: Setup) => plus(s, { 'ss-tool-flintslate': 0.5, 'ss-tool-barbed-bracelet': 0.25, ...(s.crest === 'hunter' ? { focus: 0.3, 'focus-2': 0.5 } : s.crest === 'beast' ? { rage: 0.25 } : {}) });

/** The damage of every hit in one swing. */
export function swing(w: Which, s: Setup, mod = 1): number[] {
  const base = BASE[s.level];
  if (w === 'hk') { const nail = even(base * (s.on.includes('charm-25') ? 1.5 : 1)); return [s.on.includes('charm-6') ? even(nail * 1.75) : nail]; }
  return (s.crest === 'architect' ? [0.9, 0.1, 0.1] : [1]).map(part => even(base * part * mod * needle(s))); // its drill splits the slash in three
}
/** Seconds between two swings. */
export const pace = (w: Which, s: Setup) => (w === 'hk' ? (s.on.includes('charm-32') ? 0.28 : 0.41) : s.crest === 'beast' && s.on.includes('rage') ? 0.32 : CRESTS[s.crest][1]);

export function ways(w: Which, s: Setup, mod = 1): Way[] {
  const has = (id: string) => s.on.includes(id);
  if (w === 'ss') {
    const [, , strike, n] = CRESTS[s.crest], m = mod * needle(s), silk = mod * plus(s, { 'ss-tool-volt-filament': 0.25 }) + (s.crest === 'shaman' ? mod * 0.4 : 0);
    return [{ id: 'ss-strike', name: 'Needle Strike', hits: times(n, even(strike[s.level] * m)) }, ...SKILLS.map(([id, name, hits]) => ({ id, name, hits: hits.flatMap(([d, k]) => times(k, even(d[s.level] * silk))) }))];
  }
  const base = BASE[s.level], fury = has('charm-6') ? 1.75 : 1, art = (x: number) => even(base * x * fury), sh = has('charm-19'), fl = has('charm-11');
  const beam = even(even(base * (has('charm-25') ? 1.5 : 1)) * 0.5);
  return [
    ...(has('charm-35') ? [{ id: 'charm-35', name: 'The beam from afar', hits: [fury > 1 ? even(beam * 1.5) : beam] }] : []),
    { id: 'great-slash', name: 'Great Slash or Dash Slash', hits: [art(2.5)] }, { id: 'cyclone', name: 'Cyclone Slash', hits: times(3, art(1.25)), about: '3 hits land' },
    { id: 'spirit', name: 'Vengeful Spirit', hits: fl ? times(9, sh ? 5 : 4) : [sh ? 20 : 15], about: fl ? 'All 9 flukes land' : undefined }, { id: 'soul', name: 'Shade Soul', hits: fl ? times(16, sh ? 5 : 4) : [sh ? 40 : 30], about: fl ? 'All 16 flukes land' : undefined },
    { id: 'dive', name: 'Desolate Dive', hits: [sh ? 53 : 35] }, { id: 'dark', name: 'Descending Dark', hits: [sh ? 88 : 60] },
    { id: 'wraiths', name: 'Howling Wraiths', hits: times(3, sh ? 20 : 13), about: 'All 3 hits land' }, { id: 'shriek', name: 'Abyss Shriek', hits: times(4, sh ? 30 : 20), about: 'All 4 hits land' },
  ];
}

export const health = ([, hp]: Part, level: number) => (typeof hp === 'number' ? hp : hp[level]);
/** How many times it takes, with every body and every bar on its own: what is left over at the end of one doesn't carry on to the next. */
export const uses = (parts: readonly Part[], level: number, damage: number) => parts.reduce((n, p) => n + p[2] * Math.ceil(health(p, level) / damage), 0);
