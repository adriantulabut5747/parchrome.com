// The San Andreas map: its kinds and its pins. places.json holds what the game itself has: [number in the game's own order, part of the
// list, name, x, y, height, 1 when the zone is only the nearest one]. Snapshots, horseshoes and oysters: Flentric/SA.MapCollectibles (from
// main.scm). Tags and jumps: Sparrow38/SA-Navigator-DE (read out of the running game). Zone names: the game's own, as in multitheftauto/mtasa-blue.
import type { MapKind, MapPin, MapSheet } from '~/sections/aaa';
import RAW from './places.json';

const icon = (n: string) => `/aaa/gta-5/icons/${n}.svg`;
export const SHEETS: MapSheet[] = [{ id: 'state', name: 'San Andreas', src: '/aaa/gta-san-andreas/map/state.webp', small: '/aaa/gta-san-andreas/map/state-s.webp', w: 4096, h: 4096, credit: 'Rockstar Games, taken by Patrick', href: 'https://github.com/gptrk0/mtasa-map-images', sea: '#284a4a' }];

export const KINDS: MapKind[] = [
  { id: 'tag', icon: icon('spray'), name: 'Tags', on: true, color: '#3b8f3e', d: 'M9 2h5v3h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h1Z', about: 'All 100 are in Los Santos and count for 100%. Spray over each one. The can lies in CJ’s room in the Johnson House. All 100 put an AK-47, a Tec-9, a sawn-off shotgun and Molotovs in the kitchen.' },
  { id: 'snap', icon: icon('camera'), name: 'Snapshots', on: true, color: '#2f6fd0', d: 'M8 5l1.5-2h5L16 5h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM12 8.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z', about: 'All 50 are in San Fierro and count for 100%. Look through a camera and take a photo of the small spinning icon, also from far away. From midnight to 5 AM each one glows pink. All 50 give $100,000 and guns at the Doherty garage.' },
  { id: 'shoe', icon: icon('horseshoe'), name: 'Horseshoes', on: true, color: '#c79200', d: 'M5 3h4v2H8c-1 3-1 6-.5 9 .7 3 2 4 4.5 4s3.8-1 4.5-4c.5-3 .5-6-.5-9h-1V3h4c2 5 2 9 1 13-1 4-4 6-8 6s-7-2-8-6C3 12 3 8 5 3Z', about: 'All 50 are in Las Venturas and count for 100%. Walk into them. Each one makes you win a little more often in a casino. All 50 give $100,000 and guns at the Four Dragons Casino.' },
  { id: 'oyster', icon: icon('oyster'), name: 'Oysters', on: true, color: '#0f8f78', d: 'M12 4c6 0 10 5 10 9 0 2-1 3-2 3l-8 4-8-4c-1 0-2-1-2-3 0-4 4-9 10-9ZM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z', about: 'All 50 lie under water, in the sea, in lakes and in pools. They count for 100%. After the last one CJ never runs out of breath, and the girlfriends stop looking at his weight.' },
  { id: 'jump', icon: icon('stunt-jumps'), name: 'Stunt jumps', color: '#d0342c', d: 'M2 20h15V10ZM14 3h7v7l-2.4-2.4-4.2 4.2-2-2 4.2-4.2Z', about: 'All 70. They don’t count for 100%. The pin is where you take off. The camera turns slow when you hit one.' },
  { id: 'place', icon: icon('house'), name: 'Schools and gyms', color: '#5b6372', d: 'M12 3 2 11h3v10h5v-6h4v6h5V11h3Z', about: 'The four schools, the three gyms, and the ship that buys cars.' },
  { id: 'myth', icon: icon('ghost'), name: 'Strange places', color: '#6d4dff', d: 'M12 2c5 0 8 4 8 9v11l-3-2-2.5 2-2.5-2-2.5 2L7 20l-3 2V11c0-5 3-9 8-9Z', about: 'From the Myths page: where to see them.' },
];

type Raw = [n: number, part: string, name: string, x: number, y: number, z: number, near: number];
const HOW: Record<string, (z: number, at: string) => string> = {
  tag: (_, at) => `On a wall ${at}.`,
  snap: (z, at) => `A camera icon ${at}. It hangs ${z} meters above the sea.`,
  shoe: (z, at) => (z < 5 ? `Below the street ${at}.` : z < 14 ? `At street level ${at}.` : `${z - 11} meters above the street ${at}, on a roof or a ledge.`), // Las Venturas is flat: the street lies at 11
  oyster: (z, at) => (z > 0 ? `At the bottom of a pool or a lake ${at}.` : `${-z} meters under water ${at}.`),
  jump: (_, at) => `Take off here, ${at}. Come with a fast motorcycle.`,
};
const base = (name: string) => name.replace(/ \d+$/, '');
const at = (x: number, y: number) => ({ x: (x + 3000) / 6000, y: (3000 - y) / 6000 }); // the game's meters
const myth = (id: string, name: string, x: number, y: number, how: string): MapPin => ({ id: 'y-' + id, kind: 'myth', ...at(x, y), name, how, more: ['What is true about it', '/gta-san-andreas/myths#y-' + id] });
const place = (id: string, name: string, x: number, y: number, how: string, more?: MapPin['more']): MapPin => ({ id: 'at-' + id, kind: 'place', ...at(x, y), name, how, more });
const PRIZES = ['What it gives', '/gta-san-andreas/cars#rides'] as const, GYM = ['How to train', '/gta-san-andreas/stats'] as const;
export const PINS: MapPin[] = [
  ...Object.entries(RAW as unknown as Record<string, Raw[]>).flatMap(([kind, rows]) => rows.map(([n, area, name, x, y, z, near]): MapPin => ({ id: `${kind}-${n}`, kind, x, y, name, area, how: HOW[kind](z, (near ? 'near ' : 'in ') + base(name)) }))),
  place('driving', 'Driving School', -2026, -100, 'Doherty, San Fierro. 12 lessons.', PRIZES), place('pilot', 'Pilot School', 415, 2534, 'Verdant Meadows, the old airfield. 10 lessons. It belongs to the story.', PRIZES),
  place('boat', 'Boat School', -2187, 2413, 'At the end of the pier in Bayside Marina. 5 lessons.', PRIZES), place('bike', 'Bike School', 1174, 1357, 'Blackfield, Las Venturas. 6 lessons.', PRIZES),
  place('gym-ls', 'Ganton Gym', 2229, -1721, 'Los Santos. You learn boxing here.', GYM), place('gym-sf', 'Cobra Gym', -2270, -156, 'Garcia, San Fierro. You learn kung fu here.', GYM), place('gym-lv', 'Below the Belt Gym', 1968, 2296, 'Redsands East, Las Venturas. You learn kickboxing here.', GYM),
  place('ship', 'The ship that buys cars', -1590, 52, 'The docks of Easter Basin, San Fierro. It wants 30 cars.', ['All 30 cars', '/gta-san-andreas/cars']),
  myth('graffiti', 'Writing that comes at night', 895, -1103, 'Vinewood Cemetery, on the wall behind the mausoleum, from 20:00 to 06:00.'), myth('bridge', 'The sign on the bridge', -2681, 1595, 'On top of this tower of the Gant Bridge. Fly up.'),
  myth('zombies', 'The zombie lab', -1951, 659, 'Zombotech tower. Walk in and read the signs.'), myth('probe', 'The UFO bar', -89, 1378, 'The Lil’ Probe Inn, full of UFO photos.'),
  myth('brujas', 'The ghost town', -390, 2230, 'Las Brujas. Empty houses and a graveyard.'), myth('wheelchair', 'The empty wheelchair', 2101, -105, 'At the end of this pier in Fisher’s Lagoon.'),
  myth('rooms', 'Rooms in the sky', 2229, -1735, 'Ganton Gym. Fly a jetpack through the roof next to the door.'),
];
