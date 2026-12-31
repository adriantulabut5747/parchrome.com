// Where to Go Next: which places nothing stands in the way of any more. What each place asks is in open.json (scripts/hk-tools.py).
import type { Which } from './data';

/** Every entry of `n` must hold; "claw|wings" = one of them is enough. `also` = something no ability opens: essence, geo, a wish. */
export type Needs = Record<string, { n: readonly string[]; also?: string }>;
type Has = (id: string) => boolean;
export const missing = (n: readonly string[], has: Has) => n.filter(c => !c.split('|').some(has));
/** The same, without what the rest already covers: "claw" makes "claw|wings" needless. */
export const least = (n: readonly string[]) => { const sets = [...new Set(n)].map(c => c.split('|')); return sets.filter(a => !sets.some(b => b !== a && b.length < a.length && b.every(x => a.includes(x)))); };
export const isOpen = (n: readonly string[], has: Has) => missing(n, has).length === 0;

/** What opens the way: a pin's id, its name when that is not the pin's, and its picture. */
export interface Gate { id: string; name?: string; art?: string }
export const GATES: Record<Which, readonly Gate[]> = {
  hk: [
    { id: 'dash' }, { id: 'claw' }, { id: 'heart' }, { id: 'wings' }, { id: 'isma' }, { id: 'shade' }, { id: 'dive' }, { id: 'wraiths' }, { id: 'dream-nail' }, { id: 'dream-nail-2', name: 'Awoken Dream Nail', art: 'dream-nail' },
    { id: 'lantern' }, { id: 'tram' }, { id: 'simple', name: 'Simple Key', art: 'item-simple-key' }, { id: 'shop-key' }, { id: 'elegant' }, { id: 'love' }, { id: 'brand' }, { id: 'charm-40', name: 'Grimmchild' },
    { id: 'dreamer-lurien' }, { id: 'dreamer-monomon' }, { id: 'dreamer-herrah' }, { id: 'cyclone' }, { id: 'dash-slash' }, { id: 'great-slash' },
  ],
  // in the order the story leads you to them, since much of Act 1 is open from the start
  ss: 'ss-silkspear ss-dash ss-drift ss-cling ss-needolin act2 ss-clawline ss-fay act3 ss-soar ss-key-indolent ss-key-heretic ss-key-apostate ss-key-white ss-key-surgeon ss-key-architect'.split(' ').map(id => ({ id })),
};
export const SIMPLE = ['key-sly', 'key-basin', 'key-city', 'key-lurker'];
/** The steps no pin stands for. */
export const STEPS: Needs = {
  'dream-nail-2': { n: ['dream-nail'], also: '1,800 essence' },
  act2: { n: ['ss-cling', 'ss-needolin', 'ss-dash|ss-fay'] }, act3: { n: ['act2', 'ss-clawline', 'ss-fay', 'ss-needolin'] },
};
/** The kinds of places that are worth a trip. Benches, shops and maps are on the big map. */
export const GOALS: Record<Which, readonly string[]> = {
  hk: ['boss', 'ability', 'grub', 'charm', 'mask', 'vessel', 'ore', 'notch', 'root', 'dreamer', 'key'], ss: ['boss', 'ability', 'crest', 'tool', 'flea', 'mask', 'spool', 'locket', 'craft', 'oil', 'key', 'wish'],
};
