// Every boss of both games in the order the pages show them: the ones of the story first. Used by the boss guide and by Hits to Kill.
import type { Which } from './data';
import { FREE, MAIN } from './guides';
import { act, late, PINS } from './mapData';

export interface Boss { id: string; name: string; group: string; area: string; where: string; needs?: string; gets?: string; hush?: boolean; free?: boolean }
const DREAMS = new Set('elder-hu xero gorb marmu no-eyes galien markoth failed-champion soul-tyrant lost-kin white-defender grey-prince-zote'.split(' ').map(x => 'boss-' + x));
export const ORDER: Record<Which, readonly string[]> = { hk: ['Story', 'On the way', 'Dreams', 'Colosseum', 'Godhome', 'Small ones'], ss: ['Act 1', 'Act 2', 'Act 3', 'Sea of Sorrow'] };
const SMALL = new Set(['boss-massive-moss-charger', 'boss-vengefly-king', 'boss-soul-warrior', 'boss-soul-warrior-2', 'boss-pale-lurker']);
const lead = (id: string) => MAIN.indexOf(id) + 1 || 99;
const list = (w: Which): Boss[] => [
  ...PINS[w].filter(p => p.kind === 'boss').map(p => { const area = p.also!; return { id: p.id, name: p.name, area, where: String(p.how), needs: p.needs as string, gets: p.gets as string, hush: late(p) || p.id === 'ss-boss-lost-lace',
    group: w === 'ss' ? act(p) : MAIN.includes(p.id) ? 'Story' : DREAMS.has(p.id) ? 'Dreams' : area === 'Colosseum' ? 'Colosseum' : SMALL.has(p.id) ? 'Small ones' : 'On the way' }; }),
  ...FREE.filter(f => f.id.startsWith('ss-') === (w === 'ss')).map(f => ({ ...f, where: `${f.area}. ${f.how}`, free: true })),
].sort((a, b) => ORDER[w].indexOf(a.group) - ORDER[w].indexOf(b.group) || lead(a.id) - lead(b.id));
export const ALL: Record<Which, Boss[]> = { hk: list('hk'), ss: list('ss') };
