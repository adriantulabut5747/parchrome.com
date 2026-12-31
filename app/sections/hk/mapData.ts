// The map's sheets, kinds and pins. The pictures are the games' own maps, the ones on the pause screen, put together by scripts/hk-map.py,
// which also places the pins and prints the names. The game has no map of the White Palace, so that one is our own plan.
// The ways to walk come from open randomizer data (see MAP_SOURCES).
import type { MapKind, MapPin, MapSheet, RoomSet, Source } from '~/sections/aaa';
import type { Which } from './data';
import { pinArt } from './more';
import hk from './map-hk.json';
import ss from './map-ss.json';

interface Row { id: string; kind: string; sheet?: string; x: number; y: number; name: string; area: string; how: string; gets?: string; needs?: string }
const art = (id: string) => `/aaa/hollow-knight/art/${id}.webp`;
const rows = (list: Row[]): MapPin[] => list.map(({ area, how, ...p }) => ({ ...p, shot: p.id, more: p.kind === 'boss' ? ['How to beat it', `/hollow-knight/tools/bosses?game=${p.id.startsWith('ss-') ? 'silksong' : 'hollow-knight'}#${p.id}`] : undefined, pic: pinArt(p) && art(pinArt(p)!), gets: /^The (charm|tool) /.test(p.gets ?? '') && p.gets!.includes(p.name) ? undefined : p.gets, // its name says it already
   how: `${area}. ${how}`, also: area }));
const P = '/aaa/hollow-knight/map/', credit = 'The game’s own map. Art by Team Cherry, read from the game’s files by Albert’s calculators (betorzdev).';
type Names = NonNullable<MapSheet['names']>;
const HK: Names = [['Forgotten Crossroads', 0.473, 0.314], ['Royal Waterways', 0.605, 0.669], ['Howling Cliffs', 0.263, 0.165], ['Kingdom’s Edge', 0.857, 0.624], ['Greenpath', 0.197, 0.318], ['Fog Canyon', 0.3, 0.428], ['Fungal Wastes', 0.394, 0.538], ['Queen’s Gardens', 0.135, 0.468], ['Deepnest', 0.222, 0.691], ['Dirtmouth', 0.397, 0.215], ['Resting Grounds', 0.734, 0.334], ['Crystal Peak', 0.664, 0.195], ['Ancient Basin', 0.59, 0.86], ['City of Tears', 0.643, 0.538], ['Ancestral Mound', 0.435, 0.303, 1], ['Isma’s Grove', 0.736, 0.68, 1], ['Junk Pit', 0.469, 0.687, 1], ['Joni’s Repose', 0.286, 0.173, 1], ['Cast-Off Shell', 0.973, 0.599, 1], ['Lake of Unn', 0.084, 0.27, 1], ['Stone Sanctuary', 0.325, 0.369, 1], ['Teacher’s Archives', 0.325, 0.435, 1], ['Overgrown Mound', 0.219, 0.435, 1], ['Queen’s Station', 0.321, 0.508, 1], ['Mantis Village', 0.404, 0.589, 1], ['Distant Village', 0.029, 0.697, 1], ['Failed Tramway', 0.197, 0.616, 1], ['King’s Pass', 0.342, 0.219, 1], ['Blue Lake', 0.639, 0.357, 1], ['Spirits’ Glade', 0.795, 0.277, 1], ['Crystallised Mound', 0.718, 0.294, 1], ['Hallownest’s Crown', 0.716, 0.052, 1], ['Palace Grounds', 0.654, 0.782, 1], ['The Abyss', 0.586, 0.893, 1], ['Soul Sanctum', 0.612, 0.488, 1], ['Watcher’s Spire', 0.658, 0.512, 1], ['King’s Station', 0.748, 0.604, 1], ['Tower of Love', 0.797, 0.566, 1], ['Pleasure House', 0.717, 0.495, 1], ['The Hive', 0.832, 0.718, 1]];
const SS: Names = [['The Abyss', 0.503, 0.930], ['Hunter’s March', 0.581, 0.666], ['Putrified Ducts', 0.833, 0.236], ['Memorium', 0.586, 0.198], ['Bellhart', 0.437, 0.650], ['Blasted Steps', 0.156, 0.497], ['The Marrow', 0.343, 0.705], ['Bone Bottom', 0.194, 0.687], ['Verdania', 0.889, 0.541], ['Cogwork Core', 0.508, 0.224], ['Sands of Karak', 0.153, 0.397], ['The Cradle', 0.514, 0.096], ['Wormways', 0.13, 0.665], ['Deep Docks', 0.56, 0.812], ['Sinner’s Road', 0.677, 0.495], ['Greymoor', 0.645, 0.557], ['High Halls', 0.447, 0.183], ['Whispering Vaults', 0.627, 0.281], ['Mount Fay', 0.145, 0.217], ['Pharloom Bay', 0.922, 0.365], ['Shellwood', 0.329, 0.577], ['The Slab', 0.265, 0.267], ['Choral Chambers', 0.444, 0.3], ['Grand Gate', 0.323, 0.453], ['Bilewater', 0.762, 0.379], ['Underworks', 0.525, 0.412], ['Whiteward', 0.483, 0.364], ['Weavenest Atla', 0.256, 0.792], ['Far Fields', 0.735, 0.715], ['Wisp Thicket', 0.495, 0.494]];
const SEA: Names = [['Pharloom Bay', 0.299, 0.088], ['Gamorga', 0.739, 0.044], ['Drowned Depths', 0.344, 0.349], ['Scourer’s Fort', 0.815, 0.35], ['Saltbreak Manor', 0.155, 0.633], ['The Dauntilus', 0.434, 0.649], ['Sharpshoal Reef', 0.779, 0.669], ['Clambite Cove', 0.183, 0.805], ['The Salty Shell', 0.405, 0.832], ['Twin Isles', 0.614, 0.828], ['The Pillars', 0.839, 0.813]];

/** Each area's name in the area's own colour on the game's map. */
const TINT: Record<string, string> = { 'Forgotten Crossroads': '#a9c4e0', 'Royal Waterways': '#92dcd8', 'Howling Cliffs': '#c9ced8', 'Kingdom’s Edge': '#e6cfa2', 'Greenpath': '#a5dd97', 'Fog Canyon': '#eeaee0', 'Fungal Wastes': '#d6dd8f', 'Queen’s Gardens': '#8fdc9f', 'Deepnest': '#9db4ec', 'Dirtmouth': '#d5dbe8', 'Resting Grounds': '#efc094', 'Crystal Peak': '#e7a6ee', 'Ancient Basin': '#b9bcc6', 'City of Tears': '#9aa4f5', 'The Abyss': '#b9bcc6', 'Hunter’s March': '#f2ab95', 'Putrified Ducts': '#9fcbe6', 'Memorium': '#e6cf9f', 'Bellhart': '#efc68f', 'Blasted Steps': '#eebf96', 'The Marrow': '#e3a79b', 'Bone Bottom': '#b0dd96', 'Verdania': '#97dfb0', 'Cogwork Core': '#e6d49b', 'Sands of Karak': '#efa3b3', 'The Cradle': '#a9aff0', 'Wormways': '#e6c397', 'Deep Docks': '#f5bd84', 'Sinner’s Road': '#ecb296', 'Greymoor': '#97dcd9', 'High Halls': '#efbc92', 'Whispering Vaults': '#f5bf84', 'Mount Fay': '#9db9f0', 'Pharloom Bay': '#8ed0f3', 'Shellwood': '#d3dd93', 'The Slab': '#a6c0ec', 'Choral Chambers': '#e9dc97', 'Grand Gate': '#e6cf9b', 'Bilewater': '#e6e08c', 'Underworks': '#cfc3b4', 'Whiteward': '#dfe3ea', 'Weavenest Atla': '#a9aff0', 'Far Fields': '#d5df8e', 'Wisp Thicket': '#97dfa9' };
const tinted = (list: Names): Names => list.map(([n, x, y, small]) => [n, x, y, small, small ? undefined : TINT[n]] as const);

export const SHEETS: Record<Which, MapSheet[]> = {
  hk: [
    { id: 'hk', name: 'Hallownest', look: 'Drawn map', src: `${P}hallownest.webp`, small: `${P}hallownest-s.webp`, w: 4096, h: 2715, credit, sea: '#000', names: tinted(HK) },
    { id: 'wp', name: 'White Palace', look: 'Drawn map', src: `${P}white-palace.webp`, small: `${P}white-palace-s.webp`, w: 2048, h: 1517, credit: 'Our own plan: the game has no map of the White Palace. Rooms and doors from open randomizer data.', sea: '#0d0e11' },
  ],
  ss: [
    { id: 'ss', name: 'Pharloom', src: `${P}pharloom.webp`, small: `${P}pharloom-s.webp`, w: 4096, h: 2940, credit, sea: '#000', names: tinted(SS) },
    { id: 'ss-sea', name: 'Sea of Sorrow', src: `${P}sea-of-sorrow.webp`, small: `${P}sea-of-sorrow-s.webp`, w: 2924, h: 2986, credit, sea: '#000', names: tinted(SEA) },
  ],
};
/** The other look of both Hollow Knight maps: every room as the game draws it, at one scale, door to door. scripts/hk-rooms/pack.py writes the two JSON files and prints w, h and from. */
const real = { look: 'Real rooms', credit: 'Rooms put together from the game’s own files. Art by Team Cherry.', sea: '#000' }, dir = '/aaa/hollow-knight/rooms';
const rooms = (m: { default: unknown }) => m.default as RoomSet;
export const REAL: MapSheet[] = [
  { ...real, id: 'hk-real', as: 'hk', name: 'Hallownest', src: `${P}real-hallownest.webp`, small: `${P}real-hallownest-s.webp`, w: 4096, h: 2517, from: [0.9753, 0.0189, 1.0427, -0.0718], tiles: { dir, load: () => import('./rooms-hk.json').then(rooms) } },
  { ...real, id: 'wp-real', as: 'wp', name: 'White Palace', src: `${P}real-palace.webp`, small: `${P}real-palace-s.webp`, w: 4096, h: 5015, tiles: { dir, load: () => import('./rooms-wp.json').then(rooms) } },
];
export const PINS: Record<Which, MapPin[]> = { hk: rows(hk as Row[]), ss: rows(ss as Row[]) };

/** Which part of Silksong a place belongs to. */
export const act = (p: MapPin) => { const n = String(p.needs ?? ''), sea = p.sheet === 'ss-sea'; return sea ? 'Sea of Sorrow' : /Act 3/.test(n) ? 'Act 3' : /Act 2/.test(n) ? 'Act 2' : 'Act 1'; };
/** Names the last part of Silksong gives away: shut until spoilers are on. */
export const late = (p: MapPin) => p.id.startsWith('ss-') && (act(p) === 'Act 3' || p.id === 'ss-boss-plasmidia' || p.id === 'ss-boss-silk');

const BENCH = 'M3 9h18v3H3zM5 13h3v6H5zM16 13h3v6h-3zM4 5h16v2.5H4z', SHOP = 'M4 4h16l2 6a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2zM4 14h16v7h-6v-5h-4v5H4z';
const MASK = 'M12 2c5 0 8 3 8 8 0 6-4 9-8 12-4-3-8-6-8-12 0-5 3-8 8-8zM7 9c0 3 1 5 4 5 0-3-1-5-4-5zM17 9c-3 0-4 2-4 5 3 0 4-2 4-5z', SKULL = 'M12 2a9 9 0 0 1 6 15.7V21H6v-3.3A9 9 0 0 1 12 2zM8 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM16 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4z';
const MAP = 'M3 5l6-2v16l-6 2zM10 3l4 2v16l-4-2zM15 5l6-2v16l-6 2z', KEY = 'M8 7a5 5 0 1 0 4.6 7H15v3h3v-3h3v-4h-8.4A5 5 0 0 0 8 7zM8 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z';
const STAR = 'M12 2l3 7 7 .600-5.3 4.7L18.3 22 12 17.8 5.7 22l1.6-7.7L2 9.6 9 9z', SPOOL = 'M5 3h14v3h-2v12h2v3H5v-3h2V6H5z';

export const KINDS: Record<Which, MapKind[]> = {
  hk: [
    { group: 'Travel', id: 'bench', icon: art('pin-bench'), name: 'Benches', d: BENCH, color: '#5b6474', on: true, about: 'Rest here to heal, save, change charms and update your map.' },
    { group: 'Travel', id: 'stag', icon: art('pin-stag'), name: 'Stag stations', d: 'M11 22v-7C6 15 3 12 3 6V3h2.5v3c0 1 .2 2 .7 2.8L8 7V3h2.5v5l-2 2.6c.9.6 2 1 3.5 1s2.6-.400 3.5-1l-2-2.6V3H16v4l1.8 1.8c.5-.8.7-1.8.7-2.8V3H21v3c0 6-3 9-8 9v7z', color: '#9a5b2a', on: true, about: 'Fast travel. Open each one from its own side first.' },
    { group: 'Travel', id: 'tram', icon: art('pin-tram'), name: 'Trams and lifts', d: 'M4 8h16v9H4zM11 3h2v5h-2z', color: '#6d7a8c', on: true, about: 'Two trams and the two big lifts of the City of Tears.' },
    { group: 'Travel', id: 'spa', icon: art('pin-spa'), name: 'Hot springs', d: 'M4 14h16c0 4-3 6-8 6s-8-2-8-6zM8 4h2v7H8zM14 4h2v7h-2z', color: '#b8657f', about: 'Stand in one to fill up your health and soul.' },
    { group: 'Bosses', id: 'boss', icon: art('boss-hornet-1'), name: 'Bosses', d: SKULL, color: '#b3262b', on: true },
    { group: 'Bosses', id: 'dreamer', icon: art('monomon'), name: 'Dreamers', d: STAR, color: '#c4567a' },
    { group: 'Upgrades', id: 'ability', icon: art('heart'), name: 'Abilities and spells', d: 'M13 2L4 14h6l-1 8 9-12h-6z', color: '#2d74c4', on: true, about: 'These open the paths you could not take before.' },
    { group: 'Upgrades', id: 'charm', icon: art('charm-2'), name: 'Charms', d: 'M12 2l8 5v10l-8 5-8-5V7zM12 7.5L8 10v4l4 2.5 4-2.5v-4z', color: '#8a4fc0', about: 'All 40, with both halves of Kingsoul.' },
    { group: 'Upgrades', id: 'notch', icon: art('item-charm-notch'), name: 'Charm notches', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z', color: '#a2467f' },
    { group: 'Upgrades', id: 'mask', icon: art('item-mask-shard'), name: 'Mask shards', d: MASK, color: '#7d8796', about: 'Four make one more mask of health. There are 16.' },
    { group: 'Upgrades', id: 'vessel', icon: art('item-vessel-fragment'), name: 'Vessel fragments', d: 'M8 2h8v3l-1 2c4 2 6 5 6 8 0 4-4 7-9 7s-9-3-9-7c0-3 2-6 6-8L8 5z', color: '#2a8a96', about: 'Three make one more soul vessel. There are 9.' },
    { group: 'Upgrades', id: 'ore', icon: art('item-pale-ore'), name: 'Pale ore', d: 'M12 2l6 6-2 13H8L6 8z', color: '#6f7f9c', about: 'The Nailsmith needs it for a stronger nail. There are 6.' },
    { group: 'Collectibles', id: 'grub', icon: art('pin-grub'), name: 'Grubs', d: 'M12 3c4 0 6 3 6 6 0 2-1 3-1 5 1 5-2 7-5 7s-6-2-5-7c0-2-1-3-1-5 0-3 2-6 6-6zM9.5 8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zM14.5 8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z', color: '#3f8f3a', about: 'All 46. Bring them home to the Grubfather in the Forgotten Crossroads.' },
    { group: 'Collectibles', id: 'root', icon: art('pin-root'), name: 'Whispering roots', d: 'M11 2h2v5l4-3 1 2-5 4v3l6-1 .500 2-6.5 2v6h-2v-6l-6.5-2L5 12l6 1v-3L6 6l1-2 4 3z', color: '#b07a14', about: 'Hit one with the Dream Nail, then catch every orb.' },
    { group: 'Collectibles', id: 'key', icon: art('item-simple-key'), name: 'Keys and quest items', d: KEY, color: '#a8821a' },
    { group: 'Collectibles', id: 'relic', icon: art('item-wanderers-journal'), name: 'Relics', d: 'M5 3h14v18H5z', color: '#9a7b45', about: 'Sell them to Relic Seeker Lemm in the City of Tears. Two seals, an idol and an egg are not here: they come from the Grubfather and the Seer.' },
    { group: 'People and stories', id: 'shop', icon: art('pin-sly'), name: 'Shops', d: SHOP, color: '#c25a1f' },
    { group: 'People and stories', id: 'person', icon: art('person-quirrel'), name: 'People', d: 'M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM3 21c0-5 4-7 9-7s9 2 9 7z', color: '#5f7fa8', about: 'Some of them move on as your story does. Mister Mushroom has seven places.' },
    { group: 'People and stories', id: 'cornifer', icon: art('item-map-and-quill'), name: 'Map maker', d: MAP, color: '#38786a', about: 'Cornifer sells you the map of each area.' },
    { group: 'People and stories', id: 'lore', name: 'Lore tablets', d: 'M12 2c4 0 6 2 6 6v13H6V8c0-4 2-6 6-6zM9 9v1.8h6V9zM9 13v1.8h6V13z', color: '#4d6f86', about: 'Stones and papers that tell you about the kingdom.' },
  ],
  ss: [
    { group: 'Travel', id: 'bench', name: 'Benches', d: BENCH, color: '#5b6474', on: true, about: 'Rest here to heal, save, refill your tools and change your crest.' },
    { group: 'Travel', id: 'stag', name: 'Bellways', d: 'M12 2a2 2 0 0 1 2 2c3 1 5 4 5 8v4l2 3H3l2-3v-4c0-4 2-7 5-8a2 2 0 0 1 2-2zM9 20h6a3 3 0 0 1-6 0z', color: '#9a6a1f', on: true, about: 'Fast travel on the Bell Beast.' },
    { group: 'Travel', id: 'tube', name: 'Ventrica stations', d: 'M7 2h10v3h-1v14h1v3H7v-3h1V5H7zM10.5 7v10h3V7z', color: '#6d7a35', about: 'Fast travel inside the Citadel.' },
    { group: 'Bosses', id: 'boss', icon: art('ss-boss-bell-beast'), name: 'Bosses', d: SKULL, color: '#b3262b', on: true },
    { group: 'Upgrades', id: 'ability', icon: art('ss-dash'), name: 'Abilities and silk skills', d: 'M13 2L4 14h6l-1 8 9-12h-6z', color: '#2d74c4', on: true, about: 'These open the paths you could not take before.' },
    { group: 'Upgrades', id: 'crest', icon: art('crest-hunter'), name: 'Crests', d: 'M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5zM12 7l-1.5 3.5L7 12l3.5 1.5L12 17l1.5-3.5L17 12l-3.5-1.5z', color: '#a2467f', about: 'Each one changes how you fight and heal.' },
    { group: 'Upgrades', id: 'tool', icon: art('ss-tool-compass'), name: 'Tools', d: 'M20 7a5 5 0 0 1-7 5.6L6.5 20 4 17.5l7.4-6.5A5 5 0 0 1 17 4l-3 3 3 3z', color: '#8a4fc0' },
    { group: 'Upgrades', id: 'mask', icon: art('item-ss-mask-shard'), name: 'Mask shards', d: MASK, color: '#7d8796', about: 'Four make one more mask of health. There are 20.' },
    { group: 'Upgrades', id: 'spool', icon: art('item-ss-spool-fragment'), name: 'Spool fragments', d: SPOOL, color: '#2a8a96', about: 'Two make your silk spool longer. There are 18.' },
    { group: 'Upgrades', id: 'locket', icon: art('item-ss-memory-locket'), name: 'Memory Lockets', d: 'M12 21C6 17 3 13 3 9a4.5 4.5 0 0 1 9-1.5A4.5 4.5 0 0 1 21 9c0 4-3 8-9 12z', color: '#c4567a', about: 'Each one opens a tool slot on a crest.' },
    { group: 'Upgrades', id: 'craft', icon: art('item-ss-craftmetal'), name: 'Craftmetal', d: 'M7 6h10l4 11H3z', color: '#6f7f9c', about: 'New tools are made of it.' },
    { group: 'Upgrades', id: 'oil', icon: art('item-ss-pale-oil'), name: 'Pale Oil', d: 'M12 2c4 6 6 9 6 13a6 6 0 0 1-12 0c0-4 2-7 6-13z', color: '#5f8f8a', about: 'Pinmaster Plinney needs it for a stronger needle. There are 3.' },
    { group: 'Collectibles', id: 'flea', icon: art('item-ss-lost-flea'), name: 'Lost fleas', d: 'M12 4c5 0 8 3 8 7s-3 7-6 7v3h-2v-3h-1v3H9v-3c-3-1-5-4-5-7 0-4 3-7 8-7zM15 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z', color: '#c25a1f', about: 'All 30. Bring them home to the Flea Caravan.' },
    { group: 'Collectibles', id: 'key', icon: art('item-ss-simple-key'), name: 'Keys', d: KEY, color: '#a8821a' },
    { group: 'People and wishes', id: 'map', icon: art('item-ss-map'), name: 'Maps', d: MAP, color: '#38786a', about: 'Shakra sells most of them. A few lie around or come from a machine.' },
    { group: 'People and wishes', id: 'shop', name: 'Shops and people', d: SHOP, color: '#a3502a' },
    { group: 'People and wishes', id: 'wish', icon: art('quest-wayfarer'), name: 'Wishes', d: STAR, color: '#3f8f3a', about: 'Where you take each wish, and what you get for it.' },
  ],
};

export const MAP_SOURCES: Source[] = [
  ['Hallownest Calculator: the map out of the game’s files, by Albert (MIT)', 'https://github.com/betorzdev/hallownest-calculator'], ['Pharloom Calculator: the same for Silksong, by Albert (MIT)', 'https://github.com/betorzdev/pharloom-calculator'],
  ['Hollow Knight Randomizer: rooms, doors and places (LGPL-2.1)', 'https://github.com/homothetyhk/RandomizerMod'], ['ItemChanger: where each item stands (LGPL-2.1)', 'https://github.com/homothetyhk/HollowKnight.ItemChanger'],
  ['Silksong randomizer: rooms and doors, by Moriko (MIT)', 'https://github.com/BatatVideoGames/silksong-archipelago-randomizer'], ['Silksong randomizer logic, with the Sea of Sorrow rooms', 'https://github.com/zerounit-dev/silksong-rando-ap-logic'],
  ['Silksong Completionist, by Br3zzly and Sai Kishore Komanduri (MIT)', 'https://github.com/br3zzly/silksong-completionist'],
  ['Team Cherry: Hollow Knight', 'https://www.teamcherry.com.au/hollow-knight'],
];
