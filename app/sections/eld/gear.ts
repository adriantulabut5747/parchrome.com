// Every weapon, armor set, talisman, Ash of War, Spirit Ash and spell, and where each one is.
// data/gear.json is written by our build script from the game's own tables and a second map; the words are ours.
import RAW from './data/gear.json';

export const STATS = ['Str', 'Dex', 'Int', 'Fai', 'Arc'] as const;
export const STAT_NAMES = ['Strength', 'Dexterity', 'Intelligence', 'Faith', 'Arcane'] as const;
/** Which list an item is in, in the order of the tabs. The letters start its id, on the map and in the save check too. */
export const KIND = { weapon: 'iw', armor: 'iar', talisman: 'it', ash: 'ia', spirit: 'is', spell: 'im' } as const;
export type Kind = keyof typeof KIND;
export interface Gear {
  id: string; kind: Kind; /** Name. */ n: string; /** Picture, 0 when there is none. */ i: number; /** From the expansion. */ x?: 1;
  /** Where to get it. */ w: string; /** Its pin on the map. */ g?: string; /** The quest that gives it. */ to?: string;
  /** Weapon type, or Sorcery / Incantation. */ k?: string; /** The five stats it needs. */ q?: number[];
  /** Weapons: weight, stones (1 normal, 2 somber, 0 none), its skill, what it builds up. */ lb?: number; u?: 0 | 1 | 2; s?: string; e?: string;
  /** Armor: poise, and the pieces when there is more than one. Weight is the whole set's. */ po?: number; pc?: string[];
  /** Talismans, and armor with a bonus: what it does. */ d?: string; /** Ashes of War: what it fits, and the affinity it comes with. */ f?: string[]; a?: string;
  /** Spirits: FP and HP. Spells: FP and slots. */ c?: [number, number];
}
export const slug = (n: string) => n.toLowerCase().replace(/’/g, '').replace(/é/g, 'e').replace(/á/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const GEAR: Gear[] = (Object.keys(KIND) as Kind[]).flatMap(kind => (RAW as unknown as Record<Kind, Gear[]>)[kind].map(r => ({ ...r, kind, id: KIND[kind] + '-' + slug(r.n) })));
export const TYPES = [...new Set(GEAR.flatMap(g => (g.kind === 'weapon' ? g.k! : [])))].sort();
export const BUILDS_UP = ['Bleed', 'Frostbite', 'Poison', 'Scarlet rot', 'Sleep', 'Madness'] as const;
/** "Str 12, Dex 15" */
export const needs = (q?: number[]) => q?.flatMap((v, i) => (v ? `${STATS[i]} ${v}` : [])).join(', ');
/** The last bosses' names stay covered until spoilers are on. */
const LATE = [['Radagon and the Elden Beast', 'the last boss'], ['Radagon of the Golden Order', 'the last boss'], ['Promised Consort Radahn', 'the last boss of the expansion'], ['Sir Gideon Ofnir, the All-Knowing', 'a late boss in the capital']] as const;
export const cover = (s: string, open: boolean) => (open ? s : LATE.reduce((t, [a, b]) => t.replace(a, b), s));
