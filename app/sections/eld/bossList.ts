// Every boss with a health bar, by area, and what the remembrances trade for.
// data/bosses.json is written by our build script from the game's own tables; the advice is ours.
import RAW from './data/bosses.json';

export interface Kind { watch: string; win: string; /** Weak to. */ weak?: string[]; /** Builds up fast. */ fast?: string[]; /** Resists. */ res?: string[]; /** Does nothing. */ no?: string[] }
export interface Boss { id: string; n: string; k: string; at: string; how: string; gets?: string; /** Shown while spoilers are hidden. */ veil?: string }
export interface Area { n: string; dlc?: number; list: Boss[] }
export interface Thing { n: string; i: number; k: string }
export interface Rem { id: string; n: string; i: number; b: string; veil?: string; dlc?: number; two: Thing[] }
export const { kinds: KINDS, areas: AREAS, rem: REMS } = RAW as unknown as { kinds: Record<string, Kind>; areas: Area[]; rem: Rem[] };
export const BOSSES = AREAS.flatMap(a => a.list);

/** The bosses nobody gets around on the way to an ending: eight in the main game, three in the expansion. */
export const MUST = new Set(['b11000850', 'b11000800', 'b1052520800', 'b13000850', 'b13000800', 'b11050850', 'b11050800', 'b19000800', 'b21010800', 'b2044450800', 'b20010800']);
/** Any two of these open the capital: each holds a Great Rune you can win before it. */
export const RUNES = new Set(['b10000800', 'b14000800', 'b1252380800', 'b16000800', 'b12050800']);

const HITS = ['Slash', 'Strike', 'Pierce', 'Magic', 'Fire', 'Lightning', 'Holy'];
/** With no weakness, what to hit it with: the kinds it doesn't resist. Empty when it has one, or when nothing is known. */
export const bestHits = (k: Kind) => (k.weak || !k.res ? [] : HITS.filter(h => !k.res!.includes(h)));
/** It has no weakness and resists every kind. */
export const noWeak = (k: Kind) => !k.weak && HITS.every(h => k.res?.includes(h));
