// The map's sheets, kinds and pins. The rooms, doors and places come from open randomizer data (see MAP_SOURCES), and
// the picture is our own drawing of how those rooms join up.
import type { MapKind, MapPin, MapSheet, Source } from '~/sections/aaa';
import type { Which } from './data';
import hk from './map-hk.json';

interface Row { id: string; kind: string; sheet?: string; x: number; y: number; name: string; area: string; how: string; gets?: string; needs?: string }
const rows = (list: Row[]): MapPin[] => list.map(({ area, how, ...p }) => ({ ...p, how: `${area}. ${how}`, also: area }));
const P = '/aaa/hollow-knight/map/', credit = 'Our own drawing of how the rooms join. Rooms and doors from open randomizer data.';

export const SHEETS: Record<Which, MapSheet[]> = {
  hk: [
    { id: 'hk', name: 'Hallownest', src: `${P}hallownest.webp`, small: `${P}hallownest-s.webp`, w: 4096, h: 2986, credit, sea: '#0d0e11' },
    { id: 'wp', name: 'White Palace', src: `${P}white-palace.webp`, small: `${P}white-palace-s.webp`, w: 2048, h: 1517, credit, sea: '#0d0e11' },
  ],
  ss: [],
};
export const PINS: Record<Which, MapPin[]> = { hk: rows(hk as Row[]), ss: [] };

const BENCH = 'M3 9h18v3H3zM5 13h3v6H5zM16 13h3v6h-3zM4 5h16v2.5H4z', SHOP = 'M4 4h16l2 6a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2zM4 14h16v7h-6v-5h-4v5H4z';
const MASK = 'M12 2c5 0 8 3 8 8 0 6-4 9-8 12-4-3-8-6-8-12 0-5 3-8 8-8zM7 9c0 3 1 5 4 5 0-3-1-5-4-5zM17 9c-3 0-4 2-4 5 3 0 4-2 4-5z', SKULL = 'M12 2a9 9 0 0 1 6 15.7V21H6v-3.3A9 9 0 0 1 12 2zM8 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM16 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4z';
const MAP = 'M3 5l6-2v16l-6 2zM10 3l4 2v16l-4-2zM15 5l6-2v16l-6 2z', KEY = 'M8 7a5 5 0 1 0 4.6 7H15v3h3v-3h3v-4h-8.4A5 5 0 0 0 8 7zM8 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z';
const STAR = 'M12 2l3 7 7 .600-5.3 4.7L18.3 22 12 17.8 5.7 22l1.6-7.7L2 9.6 9 9z', SPOOL = 'M5 3h14v3h-2v12h2v3H5v-3h2V6H5z';

export const KINDS: Record<Which, MapKind[]> = {
  hk: [
    { id: 'bench', name: 'Benches', d: BENCH, color: '#5b6474', on: true, about: 'Rest here to heal, save, change charms and update your map.' },
    { id: 'stag', name: 'Stag stations', d: 'M11 22v-7C6 15 3 12 3 6V3h2.5v3c0 1 .2 2 .7 2.8L8 7V3h2.5v5l-2 2.6c.9.6 2 1 3.5 1s2.6-.400 3.5-1l-2-2.6V3H16v4l1.8 1.8c.5-.8.7-1.8.7-2.8V3H21v3c0 6-3 9-8 9v7z', color: '#9a5b2a', on: true, about: 'Fast travel. Open each one from its own side first.' },
    { id: 'boss', name: 'Bosses', d: SKULL, color: '#b3262b', on: true },
    { id: 'ability', name: 'Abilities and spells', d: 'M13 2L4 14h6l-1 8 9-12h-6z', color: '#2d74c4', on: true, about: 'These open the paths you could not take before.' },
    { id: 'grub', name: 'Grubs', d: 'M12 3c4 0 6 3 6 6 0 2-1 3-1 5 1 5-2 7-5 7s-6-2-5-7c0-2-1-3-1-5 0-3 2-6 6-6zM9.5 8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zM14.5 8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z', color: '#3f8f3a', about: 'All 46. Bring them home to the Grubfather in the Forgotten Crossroads.' },
    { id: 'charm', name: 'Charms', d: 'M12 2l8 5v10l-8 5-8-5V7zM12 7.5L8 10v4l4 2.5 4-2.5v-4z', color: '#8a4fc0', about: 'All 40, with both halves of Kingsoul.' },
    { id: 'mask', name: 'Mask shards', d: MASK, color: '#7d8796', about: 'Four make one more mask of health. There are 16.' },
    { id: 'vessel', name: 'Vessel fragments', d: 'M8 2h8v3l-1 2c4 2 6 5 6 8 0 4-4 7-9 7s-9-3-9-7c0-3 2-6 6-8L8 5z', color: '#2a8a96', about: 'Three make one more soul vessel. There are 9.' },
    { id: 'ore', name: 'Pale ore', d: 'M12 2l6 6-2 13H8L6 8z', color: '#6f7f9c', about: 'The Nailsmith needs it for a stronger nail. There are 6.' },
    { id: 'notch', name: 'Charm notches', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z', color: '#a2467f' },
    { id: 'root', name: 'Whispering roots', d: 'M11 2h2v5l4-3 1 2-5 4v3l6-1 .500 2-6.5 2v6h-2v-6l-6.5-2L5 12l6 1v-3L6 6l1-2 4 3z', color: '#b07a14', about: 'Hit one with the Dream Nail, then catch every orb.' },
    { id: 'dreamer', name: 'Dreamers', d: STAR, color: '#c4567a' },
    { id: 'key', name: 'Keys and quest items', d: KEY, color: '#a8821a' },
    { id: 'cornifer', name: 'Map maker', d: MAP, color: '#38786a', about: 'Cornifer sells you the map of each area.' },
    { id: 'shop', name: 'Shops and people', d: SHOP, color: '#c25a1f' },
  ],
  ss: [],
};

export const MAP_SOURCES: Source[] = [
  ['Hollow Knight Randomizer: rooms, doors and places (LGPL-2.1)', 'https://github.com/homothetyhk/RandomizerMod'], ['ItemChanger: where each item stands (LGPL-2.1)', 'https://github.com/homothetyhk/HollowKnight.ItemChanger'],
  ['Team Cherry: Hollow Knight', 'https://www.teamcherry.com.au/hollow-knight'],
];
