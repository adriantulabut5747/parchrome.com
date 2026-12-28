// The map's sheets, kinds and pins. The rooms, doors and places come from open randomizer data (see MAP_SOURCES), and
// the picture is our own drawing of how those rooms join up.
import type { MapKind, MapPin, MapSheet, Source } from '~/sections/aaa';
import type { Which } from './data';
import { pinArt } from './more';
import hk from './map-hk.json';
import ss from './map-ss.json';

interface Row { id: string; kind: string; sheet?: string; x: number; y: number; name: string; area: string; how: string; gets?: string; needs?: string }
const art = (id: string) => `/aaa/hollow-knight/art/${id}.webp`;
const rows = (list: Row[]): MapPin[] => list.map(({ area, how, ...p }) => ({ ...p, shot: p.id, pic: pinArt(p) && art(pinArt(p)!), gets: /^The (charm|tool) /.test(p.gets ?? '') && p.gets!.includes(p.name) ? undefined : p.gets, // its name says it already
   how: `${area}. ${how}`, also: area }));
const P = '/aaa/hollow-knight/map/', credit = 'Our own drawing of how the rooms join. Rooms and doors from open randomizer data.';

export const SHEETS: Record<Which, MapSheet[]> = {
  hk: [
    { id: 'hk', name: 'Hallownest', src: `${P}hallownest.webp`, small: `${P}hallownest-s.webp`, w: 4096, h: 2986, credit, sea: '#0d0e11' },
    { id: 'wp', name: 'White Palace', src: `${P}white-palace.webp`, small: `${P}white-palace-s.webp`, w: 2048, h: 1517, credit, sea: '#0d0e11' },
  ],
  ss: [
    { id: 'ss', name: 'Pharloom', src: `${P}pharloom.webp`, small: `${P}pharloom-s.webp`, w: 3072, h: 3959, credit, sea: '#0d0e11' },
    { id: 'ss-sea', name: 'Sea of Sorrow', src: `${P}sea-of-sorrow.webp`, small: `${P}sea-of-sorrow-s.webp`, w: 3072, h: 2363, credit, sea: '#0d0e11' },
  ],
};
export const PINS: Record<Which, MapPin[]> = { hk: rows(hk as Row[]), ss: rows(ss as Row[]) };

/** Which part of Silksong a place belongs to. */
export const act = (p: MapPin) => { const n = String(p.needs ?? ''), sea = p.sheet === 'ss-sea'; return sea ? 'Sea of Sorrow' : /Act 3/.test(n) || /Act 3/.test(String(p.how)) ? 'Act 3' : /Act 2/.test(n) ? 'Act 2' : 'Act 1'; };
/** Names the last part of Silksong gives away: shut until spoilers are on. */
export const late = (p: MapPin) => p.id.startsWith('ss-') && (act(p) === 'Act 3' || p.id === 'ss-boss-plasmidia' || p.id === 'ss-boss-silk');

const BENCH = 'M3 9h18v3H3zM5 13h3v6H5zM16 13h3v6h-3zM4 5h16v2.5H4z', SHOP = 'M4 4h16l2 6a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2zM4 14h16v7h-6v-5h-4v5H4z';
const MASK = 'M12 2c5 0 8 3 8 8 0 6-4 9-8 12-4-3-8-6-8-12 0-5 3-8 8-8zM7 9c0 3 1 5 4 5 0-3-1-5-4-5zM17 9c-3 0-4 2-4 5 3 0 4-2 4-5z', SKULL = 'M12 2a9 9 0 0 1 6 15.7V21H6v-3.3A9 9 0 0 1 12 2zM8 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM16 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4z';
const MAP = 'M3 5l6-2v16l-6 2zM10 3l4 2v16l-4-2zM15 5l6-2v16l-6 2z', KEY = 'M8 7a5 5 0 1 0 4.6 7H15v3h3v-3h3v-4h-8.4A5 5 0 0 0 8 7zM8 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z';
const STAR = 'M12 2l3 7 7 .600-5.3 4.7L18.3 22 12 17.8 5.7 22l1.6-7.7L2 9.6 9 9z', SPOOL = 'M5 3h14v3h-2v12h2v3H5v-3h2V6H5z';

export const KINDS: Record<Which, MapKind[]> = {
  hk: [
    { id: 'bench', name: 'Benches', d: BENCH, color: '#5b6474', on: true, about: 'Rest here to heal, save, change charms and update your map.' },
    { id: 'stag', name: 'Stag stations', d: 'M11 22v-7C6 15 3 12 3 6V3h2.5v3c0 1 .2 2 .7 2.8L8 7V3h2.5v5l-2 2.6c.9.6 2 1 3.5 1s2.6-.400 3.5-1l-2-2.6V3H16v4l1.8 1.8c.5-.8.7-1.8.7-2.8V3H21v3c0 6-3 9-8 9v7z', color: '#9a5b2a', on: true, about: 'Fast travel. Open each one from its own side first.' },
    { id: 'boss', icon: art('boss-hornet-1'), name: 'Bosses', d: SKULL, color: '#b3262b', on: true },
    { id: 'ability', icon: art('heart'), name: 'Abilities and spells', d: 'M13 2L4 14h6l-1 8 9-12h-6z', color: '#2d74c4', on: true, about: 'These open the paths you could not take before.' },
    { id: 'grub', icon: art('item-grub'), name: 'Grubs', d: 'M12 3c4 0 6 3 6 6 0 2-1 3-1 5 1 5-2 7-5 7s-6-2-5-7c0-2-1-3-1-5 0-3 2-6 6-6zM9.5 8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zM14.5 8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z', color: '#3f8f3a', about: 'All 46. Bring them home to the Grubfather in the Forgotten Crossroads.' },
    { id: 'charm', icon: art('charm-2'), name: 'Charms', d: 'M12 2l8 5v10l-8 5-8-5V7zM12 7.5L8 10v4l4 2.5 4-2.5v-4z', color: '#8a4fc0', about: 'All 40, with both halves of Kingsoul.' },
    { id: 'mask', icon: art('item-mask-shard'), name: 'Mask shards', d: MASK, color: '#7d8796', about: 'Four make one more mask of health. There are 16.' },
    { id: 'vessel', icon: art('item-vessel-fragment'), name: 'Vessel fragments', d: 'M8 2h8v3l-1 2c4 2 6 5 6 8 0 4-4 7-9 7s-9-3-9-7c0-3 2-6 6-8L8 5z', color: '#2a8a96', about: 'Three make one more soul vessel. There are 9.' },
    { id: 'ore', icon: art('item-pale-ore'), name: 'Pale ore', d: 'M12 2l6 6-2 13H8L6 8z', color: '#6f7f9c', about: 'The Nailsmith needs it for a stronger nail. There are 6.' },
    { id: 'notch', icon: art('item-charm-notch'), name: 'Charm notches', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z', color: '#a2467f' },
    { id: 'root', name: 'Whispering roots', d: 'M11 2h2v5l4-3 1 2-5 4v3l6-1 .500 2-6.5 2v6h-2v-6l-6.5-2L5 12l6 1v-3L6 6l1-2 4 3z', color: '#b07a14', about: 'Hit one with the Dream Nail, then catch every orb.' },
    { id: 'dreamer', icon: art('monomon'), name: 'Dreamers', d: STAR, color: '#c4567a' },
    { id: 'key', icon: art('item-simple-key'), name: 'Keys and quest items', d: KEY, color: '#a8821a' },
    { id: 'cornifer', icon: art('item-map-and-quill'), name: 'Map maker', d: MAP, color: '#38786a', about: 'Cornifer sells you the map of each area.' },
    { id: 'shop', name: 'Shops and people', d: SHOP, color: '#c25a1f' },
  ],
  ss: [
    { id: 'bench', name: 'Benches', d: BENCH, color: '#5b6474', on: true, about: 'Rest here to heal, save, refill your tools and change your crest.' },
    { id: 'stag', name: 'Bellways', d: 'M12 2a2 2 0 0 1 2 2c3 1 5 4 5 8v4l2 3H3l2-3v-4c0-4 2-7 5-8a2 2 0 0 1 2-2zM9 20h6a3 3 0 0 1-6 0z', color: '#9a6a1f', on: true, about: 'Fast travel on the Bell Beast.' },
    { id: 'tube', name: 'Ventrica stations', d: 'M7 2h10v3h-1v14h1v3H7v-3h1V5H7zM10.5 7v10h3V7z', color: '#6d7a35', about: 'Fast travel inside the Citadel.' },
    { id: 'boss', icon: art('ss-boss-bell-beast'), name: 'Bosses', d: SKULL, color: '#b3262b', on: true },
    { id: 'ability', icon: art('ss-dash'), name: 'Abilities and silk skills', d: 'M13 2L4 14h6l-1 8 9-12h-6z', color: '#2d74c4', on: true, about: 'These open the paths you could not take before.' },
    { id: 'crest', icon: art('crest-hunter'), name: 'Crests', d: 'M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5zM12 7l-1.5 3.5L7 12l3.5 1.5L12 17l1.5-3.5L17 12l-3.5-1.5z', color: '#a2467f', about: 'Each one changes how you fight and heal.' },
    { id: 'tool', icon: art('ss-tool-compass'), name: 'Tools', d: 'M20 7a5 5 0 0 1-7 5.6L6.5 20 4 17.5l7.4-6.5A5 5 0 0 1 17 4l-3 3 3 3z', color: '#8a4fc0' },
    { id: 'flea', icon: art('item-ss-lost-flea'), name: 'Lost fleas', d: 'M12 4c5 0 8 3 8 7s-3 7-6 7v3h-2v-3h-1v3H9v-3c-3-1-5-4-5-7 0-4 3-7 8-7zM15 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z', color: '#c25a1f', about: 'All 30. Bring them home to the Flea Caravan.' },
    { id: 'mask', icon: art('item-ss-mask-shard'), name: 'Mask shards', d: MASK, color: '#7d8796', about: 'Four make one more mask of health. There are 20.' },
    { id: 'spool', icon: art('item-ss-spool-fragment'), name: 'Spool fragments', d: SPOOL, color: '#2a8a96', about: 'Two make your silk spool longer. There are 18.' },
    { id: 'locket', icon: art('item-ss-memory-locket'), name: 'Memory Lockets', d: 'M12 21C6 17 3 13 3 9a4.5 4.5 0 0 1 9-1.5A4.5 4.5 0 0 1 21 9c0 4-3 8-9 12z', color: '#c4567a', about: 'Each one opens a tool slot on a crest.' },
    { id: 'craft', icon: art('item-ss-craftmetal'), name: 'Craftmetal', d: 'M7 6h10l4 11H3z', color: '#6f7f9c', about: 'New tools are made of it.' },
    { id: 'oil', icon: art('item-ss-pale-oil'), name: 'Pale Oil', d: 'M12 2c4 6 6 9 6 13a6 6 0 0 1-12 0c0-4 2-7 6-13z', color: '#5f8f8a', about: 'Pinmaster Plinney needs it for a stronger needle. There are 3.' },
    { id: 'key', icon: art('item-ss-simple-key'), name: 'Keys', d: KEY, color: '#a8821a' },
    { id: 'map', icon: art('item-ss-map'), name: 'Maps', d: MAP, color: '#38786a', about: 'Shakra sells most of them. A few lie around or come from a machine.' },
    { id: 'shop', name: 'Shops and people', d: SHOP, color: '#a3502a' },
    { id: 'wish', icon: art('quest-wayfarer'), name: 'Wishes', d: STAR, color: '#3f8f3a', about: 'Where you take each wish, and what you get for it.' },
  ],
};

export const MAP_SOURCES: Source[] = [
  ['Hollow Knight Randomizer: rooms, doors and places (LGPL-2.1)', 'https://github.com/homothetyhk/RandomizerMod'], ['ItemChanger: where each item stands (LGPL-2.1)', 'https://github.com/homothetyhk/HollowKnight.ItemChanger'],
  ['Silksong randomizer: rooms and doors, by Moriko (MIT)', 'https://github.com/BatatVideoGames/silksong-archipelago-randomizer'], ['Silksong randomizer logic, with the Sea of Sorrow rooms', 'https://github.com/zerounit-dev/silksong-rando-ap-logic'],
  ['Silksong Completionist, by Br3zzly and Sai Kishore Komanduri (MIT)', 'https://github.com/br3zzly/silksong-completionist'],
  ['Team Cherry: Hollow Knight', 'https://www.teamcherry.com.au/hollow-knight'],
];
