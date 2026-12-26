// Everything there is to do and to own, in one list: the 100% checklist shows it by hand, the save check ticks it from a save.
// The ids are the ones the map, the quests and the item list tick, so a tick in one place is a tick in all of them.
import type { SaveGroup, SaveItem } from '~/sections/aaa';
import { CUPS, LEGENDS, type Cup } from './cups';
import BOOKS from './data/books.json';
import MOVES from './data/gestures.json';
import RAW from './data/pins.json';
import { cover, GEAR, type Gear, type Kind } from './gear';
import { mustIds, QUESTS } from './questList';
import { at } from './pic';

interface Pin { id: string; kind: string; name: string; how: string; gets?: string }
interface Book { id: string; n: string; w: string; g?: string; to?: string }
const PINS = RAW as unknown as Pin[], BOOK = BOOKS.rows as Book[], OWN = new Map(GEAR.map(g => [g.id, g]));
const pin = (id: string) => '/elden-ring/map?pin=' + id, quest = (id: string) => '/elden-ring/tools/quests#' + id;

const pins = (kind: string): SaveItem[] => PINS.filter(p => p.kind === kind).map(p => ({ id: p.id, name: p.name, how: p.how, href: pin(p.id) }));
const own = (g: { id: string; n: string; w: string; g?: string; to?: string }, open: boolean): SaveItem =>
  ({ id: g.id, name: g.n, how: cover(g.w, open) + '.', href: g.g ? pin(g.g) : g.to ? quest(g.to) : '/elden-ring/tools/items?q=' + encodeURIComponent(g.n) });
const gear = (kind: Kind, open: boolean) => GEAR.filter(g => g.kind === kind).map(g => own(g, open));
const some = (ids: string[], open: boolean) => ids.map(id => own(OWN.get(id) as Gear, open));
const books = (start: string, open: boolean) => BOOK.filter(b => b.id.startsWith(start)).map(b => own(b, open));
/** The last step that has to be done stands for the quest. */
export const questEnd = (q: (typeof QUESTS)[number]) => mustIds(q).at(-1)!;
const PAINTINGS: SaveItem[] = PINS.filter(p => /^z.*-p$/.test(p.id)).map(p => {
  const wall = PINS.find(x => x.id === p.id.slice(0, -2))!, name = wall.name.replace('Painting: ', '');
  return { id: p.id, name, how: `The painting: ${wall.how} The painter: ${p.how} You get: ${p.gets}.`, href: pin(p.id) };
});
const POUCHES: SaveItem[] = [
  { id: 'pouch-1', name: 'Talisman Pouch from Enia', how: 'Bring two Great Runes to Enia at Roundtable Hold.', href: '/elden-ring/tools/areas#great' },
  { id: 'pouch-2', name: 'Talisman Pouch from Margit', how: 'Beat Margit, the Fell Omen on the way to Stormveil Castle.', href: pin('b10000850') },
  { id: 'pouch-3', name: 'Talisman Pouch from the golden shade of Godfrey', how: 'Beat him in Leyndell.', href: pin('b11000850') },
];
/** The gestures you don't start with. O Mother is learned at the pin of its own puzzle, and the two from a pre-order have no place. */
const GESTURES: SaveItem[] = (MOVES as unknown as [string, string, string | null, number, number, string, string][]).flatMap(([id, , sheet, , , name, how]) => {
  const mother = PINS.find(p => p.id === 'zmother')!, row = { id, name, how: how + '.', href: sheet ? pin(id) : '/elden-ring/guides/co-op' };
  return id === 'e-two-fingers' ? [{ id: mother.id, name: 'O Mother', how: mother.how, href: pin(mother.id) }, row] : [row];
});
const HIDDEN = new Set(['xstars', 'xlord', 'xflame']);
/** An ending's name stays covered until spoilers are on. */
export const cupName = (x: Cup, open: boolean) => (open || !HIDDEN.has(x.id) ? x.name : `An ending (${[...HIDDEN].indexOf(x.id) + 1} of 3)`);
export const cupHow = (x: Cup, open: boolean) => (open || !HIDDEN.has(x.id) ? x.how : 'Spoilers are hidden. The page about the endings says how to get it.');
export const cupHref = (x: Cup, open: boolean) => (open || !HIDDEN.has(x.id) ? x.href : '/elden-ring/tools/endings');

export const groups = (open: boolean): SaveGroup[] => [
  { id: 'bosses', name: 'Bosses', icon: at('skull'), sub: 'Every fight with a health bar at the bottom.', items: pins('boss') },
  { id: 'quests', name: 'Quests', icon: at('quests'), sub: 'Every character’s story, from start to end.', items: QUESTS.map(q => ({ id: questEnd(q), name: q.n, how: q.w, href: quest(q.id) })) },
  { id: 'graces', name: 'Sites of Grace', icon: at('grace'), items: pins('grace') },
  { id: 'maps', name: 'Map pieces', icon: at('map'), items: pins('map') },
  { id: 'seeds', name: 'Golden Seeds', icon: at('seed'), sub: '43 places give 44. The last one is a gift you can pick when you make your character.', items: pins('seed') },
  { id: 'tears', name: 'Sacred Tears', icon: at('tear'), items: pins('tear') },
  { id: 'stones', name: 'Memory Stones', icon: at('memory'), items: pins('stone') },
  { id: 'pouches', name: 'Talisman Pouches', icon: at(554), items: POUCHES },
  { id: 'runes', name: 'Great Runes', icon: at('tower'), sub: 'Done once the rune is lit up in its tower.', items: pins('rune') },
  { id: 'fragments', name: 'Scadutree Fragments', icon: at('fragment'), sub: '46 places give all 50.', items: pins('frag') },
  { id: 'revered', name: 'Revered Spirit Ashes', icon: at('revered'), sub: '23 places give all 25.', items: pins('ash') },
  { id: 'paintings', name: 'Paintings', icon: at(3066), sub: 'Done once you have found the painter.', items: PAINTINGS },
  { id: 'talismans', name: 'Talismans', icon: at('talisman'), items: gear('talisman', open) },
  { id: 'cookbooks', name: 'Cookbooks', icon: at('book'), items: books('ob-', open) },
  { id: 'keys', name: 'Keys, bells and whetblades', icon: at('key'), items: pins('key') },
  { id: 'crystals', name: 'Crystal Tears', icon: at('crystal'), items: books('oc-', open) },
  { id: 'scrolls', name: 'Scrolls and prayerbooks', icon: at(315), sub: 'Each one lets a teacher sell more spells.', items: books('os-', open) },
  { id: 'gestures', name: 'Gestures', icon: at('gesture'), sub: 'The 12 you start with are not in this list.', items: GESTURES },
  { id: 'arms', name: 'Legendary weapons', icon: at(10609), items: some(LEGENDS.arms, open) },
  { id: 'charms', name: 'Legendary talismans', icon: at('legend'), items: some(LEGENDS.charms, open) },
  { id: 'ashes', name: 'Legendary Spirit Ashes', icon: at('spirit-ashes'), items: some(LEGENDS.ashes, open) },
  { id: 'magic', name: 'Legendary spells', icon: at(6012), items: some(LEGENDS.magic, open) },
  { id: 'weapons', name: 'Weapons and shields', icon: at('weapon'), items: gear('weapon', open) },
  { id: 'armor', name: 'Armor sets', icon: at('classes'), sub: 'Done once you have every piece.', items: gear('armor', open) },
  { id: 'wars', name: 'Ashes of War', icon: at('war-ash'), items: gear('ash', open) },
  { id: 'spirits', name: 'Spirit Ashes', icon: at('spirit'), items: gear('spirit', open) },
  { id: 'spells', name: 'Spells', icon: at(6000), items: gear('spell', open) },
];
export const cups = (open: boolean): SaveGroup => ({
  id: 'cups', name: 'Achievements', icon: at('erdtree'), items: CUPS.map(x => ({ id: x.id, name: cupName(x, open), how: cupHow(x, open) + (x.miss && (open || !HIDDEN.has(x.id)) ? ' ' + x.miss : ''), href: cupHref(x, open) })),
});
/** What the board counts first: these are the ones people ask about. */
export const BOARD = ['graces', 'maps', 'bosses', 'quests', 'weapons', 'armor', 'talismans', 'cookbooks', 'spells', 'wars', 'spirits'] as const;
