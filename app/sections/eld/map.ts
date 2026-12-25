// The Elden Ring map: its three pictures, its kinds and its pins. The places in data/pins.json come from the game's own
// tables and were matched with a second map; the ids carry the game's own event flag, so the save check ticks the same pins.
import { createElement } from 'react';
import { Hush, type MapKind, type MapPin, type MapSheet } from '~/sections/aaa';
import BOOKS from './data/books.json';
import GEAR from './data/gearpins.json';
import { BEAT } from './guides/list';
import RAW from './data/pins.json';
import { FROM } from './data';

const sheet = (id: string, name: string, file: string, w: number, h: number, sea: string): MapSheet =>
  ({ id, name, src: `/aaa/elden-ring/map/${file}.webp`, small: `/aaa/elden-ring/map/${file}-s.webp`, w, h, credit: FROM.name, href: FROM.href, sea });
export const SHEETS: MapSheet[] = [
  sheet('lands', 'Lands Between', 'lands-between', 4001, 4096, '#8b8671'),
  sheet('under', 'Underground', 'underground', 3740, 4096, '#000000'),
  sheet('shadow', 'Land of Shadow', 'land-of-shadow', 3373, 4096, '#33322c'),
];

export const KINDS: MapKind[] = [
  { id: 'grace', name: 'Sites of Grace', on: true, color: '#b98a2e', d: 'M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-6 1-10zM5 19h14v2H5z',
    about: 'Rest, level up and fast travel. All 414, each with the level and weapon that suit the area.' },
  { id: 'map', name: 'Map pieces', on: true, color: '#8a6b4a', d: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z',
    about: 'Each one draws a part of the map in full. Most lie at a stone pillar beside the road, and the empty map already shows that pillar.' },
  { id: 'seed', name: 'Golden Seeds', on: true, color: '#7a8f2e', d: 'M11 21v-7C6 14 4 11 4 6c5 0 8 2 8 7 0-6 3-9 8-9 0 6-3 10-7 10v7z',
    about: '45 in all: 43 places here give 44, and the last one is a gift you can pick when you make your character. 30 of them give you all 14 flask charges.' },
  { id: 'tear', name: 'Sacred Tears', on: true, color: '#3f8fb0', d: 'M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z',
    about: 'All 12. Each one makes every sip of your flasks stronger.' },
  { id: 'boss', name: 'Bosses', color: '#b23a3a', d: 'M12 3a8 8 0 0 0-8 8c0 3 1.5 5 3.5 6.2V20h9v-2.8C18.5 16 20 14 20 11a8 8 0 0 0-8-8zM9 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm6 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z',
    about: 'All 207 bosses with a health bar, with what they drop.' },
  { id: 'rune', name: 'Great Runes', color: '#8a4fb0', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z',
    about: 'Beat the boss for the rune, then light it up in its Divine Tower. The pins stand at the towers.' },
  { id: 'stone', name: 'Memory Stones', color: '#4f62b8', d: 'M12 2l7 8-7 12-7-12z', about: 'All 8. Each one gives you one more slot for spells.' },
  { id: 'key', name: 'Keys, bells and whetblades', color: '#a3752c', d: 'M8 5a5 5 0 1 1-1 9.900V17h3v3H4v-5.200A5 5 0 0 1 8 5zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 8.500h9V12h-2.500v2.500h-3V12H13z',
    about: 'What opens the big lifts and gates, what lets you change a weapon, and the bells that make the shop at Roundtable Hold sell upgrade stones.' },
  { id: 'legend', name: 'Legendary items', color: '#c46a1f', d: 'M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z',
    about: '9 weapons and 8 talismans. Each set gives you an achievement.' },
  { id: 'wall', name: 'Fake walls', color: '#5b5048', d: 'M3 5h8v4H3zM13 5h8v4h-8zM3 10.5h4v4H3zM9 10.5h6v4H9zM17 10.5h4v4h-4zM3 16h8v4H3zM13 16h8v4h-8z',
    about: 'Hit or roll into these walls and they fade away.' },
  { id: 'puzzle', name: 'Puzzles', color: '#9a5a8c', d: 'M10 4a2 2 0 1 1 4 0v2h4v4h2a2 2 0 1 1 0 4h-2v6h-5v-2a1.8 1.8 0 1 0-3.6 0v2H4v-5h2a2 2 0 1 0 0-4H4V6h6z',
    about: 'Every ghost turtle, fire, seal and painting, each with its painter, and what copies a Remembrance.' },
  { id: 'merchant', name: 'Merchants', color: '#2f8a6b', d: 'M9 3h6l-1.5 3.5C18 8.5 20 12 20 15.5 20 19 17 21 12 21s-8-2-8-5.5C4 12 6 8.5 10.5 6.5z',
    about: 'Who sells what, and where they sit.' },
  { id: 'people', name: 'Quest characters', color: '#6a7280', d: 'M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c0-5 3.5-8 8-8s8 3 8 8z',
    about: 'Where you meet each one for the first time.' },
  { id: 'frag', name: 'Scadutree Fragments', on: true, color: '#c04f7a', d: 'M12 2l3 7-2 1 4 5-3 .5L16 22h-3l-1-5-1 5H8l2-6.5-3-.5 4-5-2-1z',
    about: 'All 50, on 46 pins because four places give two. They make you hit harder and take less damage in the Land of Shadow, and nowhere else.' },
  { id: 'ash', name: 'Revered Spirit Ashes', on: true, color: '#4a7f93', d: 'M12 3a7 7 0 0 0-7 7v11l2.5-2 2.3 2L12 19l2.2 2 2.3-2 2.5 2V10a7 7 0 0 0-7-7z',
    about: 'All 25, on 23 pins because two places give two. They make your spirits and Torrent stronger in the Land of Shadow.' },
  { id: 'crystal', name: 'Crystal Tears', color: '#3c8f86', d: 'M12 2l5 5v8l-5 7-5-7V7z', about: 'What you mix in the Flask of Wondrous Physick. These 20 lie at a place of their own. Bosses drop the other 17, so look at their pins.' },
  { id: 'book', name: 'Cookbooks and scrolls', color: '#94603a', d: 'M4 4h7a2 2 0 0 1 1 1 2 2 0 0 1 1-1h7v15h-7l-1 1-1-1H4z', about: 'The ones you pick up yourself. Merchants sell the rest, so look at their pins.' },
  // The gear with a place of its own. What a boss, a merchant or a quest gives stands at that pin instead, and in the item list.
  { id: 'weapon', name: 'Weapons and shields', color: '#7d828c', d: 'M20 3c.6 8-4.5 14-12.5 15.5L5 21l-2-2 2.500-2.500C13 15 17 10 20 3z', about: 'The ones you pick up at a place of their own. The item list has the rest.' },
  { id: 'talisman', name: 'Talismans', color: '#a8842f', d: 'M12 2a3 3 0 0 1 2.600 4.500A8 8 0 1 1 9.400 6.500 3 3 0 0 1 12 2zm0 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', about: 'The ones you pick up at a place of their own. The item list has all 154.' },
  { id: 'warash', name: 'Ashes of War', color: '#5f7d8c', d: 'M12 2c5 4 8 7 8 12a8 8 0 0 1-16 0c0-3 1.500-5 3.500-7 0 3 1 4.500 2.500 5C9.500 8 10 5 12 2z', about: 'The ones in chests and on the beetles that roll about.' },
  { id: 'spirit', name: 'Spirit Ashes', color: '#6f7fae', d: 'M12 3a5 5 0 0 0-5 5v3l-3 3 3 1v6h10v-6l3-1-3-3V8a5 5 0 0 0-5-5z', about: 'The ones you pick up at a place of their own. The item list has all 84.' },
  { id: 'spell', name: 'Spells', color: '#5876b0', d: 'm12 2 2.500 7.500L22 12l-7.500 2.500L12 22l-2.500-7.500L2 12l7.500-2.500z', about: 'The sorceries and incantations with a place of their own. Merchants, teachers and bosses give the rest.' },
];

// Words between two ¦ marks tell part of the story, so the Spoiler switch covers them.
const hush = (s: string) => s.split('¦').map((w, i) => (i % 2 ? createElement(Hush, { key: i, children: w }) : w));
const gear = (GEAR as [id: string, kind: string, sheet: string, x: number, y: number, name: string, how: string, pic: number][])
  .map(([id, kind, sheet, x, y, name, how]): MapPin => ({ id, kind: kind === 'ash' ? 'warash' : kind, sheet, x, y, name, how: how + '.', more: ['What it needs', '/elden-ring/tools/items?q=' + encodeURIComponent(name)] }));
const books = (BOOKS.pins as [id: string, kind: string, sheet: string, x: number, y: number, name: string, how: string, pic: number][]).map(([id, kind, sheet, x, y, name, how]): MapPin => ({ id, kind, sheet, x, y, name, how: how + '.' }));
const beat = (p: MapPin): MapPin => (BEAT[p.id] ? { ...p, more: ['The whole fight, move by move', '/elden-ring/guides/' + BEAT[p.id]] } : p);
export const PINS = [...(RAW as MapPin[]).map(p => beat(typeof p.gets === 'string' && p.gets.includes('¦') ? { ...p, gets: hush(p.gets) } : p)), ...gear, ...books];
