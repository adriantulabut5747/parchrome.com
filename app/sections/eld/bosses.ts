// Every boss with a health bar, by area, and what the remembrances trade for.
// data/bosses.json is written by our build script from the game's own tables; the advice is ours.
import RAW from './data/bosses.json';

export interface Kind { watch: string; win: string; /** Weak to. */ weak?: string[]; /** Builds up fast. */ fast?: string[]; /** Resists. */ res?: string[]; /** Does nothing. */ no?: string[] }
export interface Boss { id: string; n: string; k: string; at: string; how: string; gets?: string; /** Shown while spoilers are hidden. */ veil?: string }
export interface Area { n: string; lv?: string; dlc?: number; list: Boss[] }
export interface Thing { n: string; i: number; k: string }
export interface Rem { id: string; n: string; i: number; b: string; veil?: string; dlc?: number; two: Thing[] }
export const { kinds: KINDS, areas: AREAS, rem: REMS } = RAW as unknown as { kinds: Record<string, Kind>; areas: Area[]; rem: Rem[] };
export const BOSSES = AREAS.flatMap(a => a.list);
