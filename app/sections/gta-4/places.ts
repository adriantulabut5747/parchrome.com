// The GTA IV map: its kinds and its pins. The places in places.json come from the game's own scripts (0x52617665/GTAIVMissionScripts);
// the words for the 200 pigeons are Wes Hampson's, from pigeon-locator (MIT, see places.LICENSE.txt), and all 200 stand where the script puts them.
// The rest takes its words from the lists the other pages use, so a tick on the map is a tick there too.
import type { MapKind, MapPin, MapSheet } from '~/sections/aaa';
import { CARS, JUMPS, slug, STRANGERS, WANTED } from './lists';
import RAW from './places.json';

type XY = number[];
const icon = (n: string) => `/aaa/gta-5/icons/${n}.svg`, at = ([x, y]: XY) => ({ x, y }), by = (o: object, id: string) => at((o as Record<string, XY>)[id]);
export const SHEETS: MapSheet[] = [{ id: 'city', name: 'Liberty City', src: '/aaa/gta-4/map/city.webp', small: '/aaa/gta-4/map/city-s.webp', w: 2800, h: 1780, credit: 'Rockstar Games, from pigeon-locator', href: 'https://github.com/whampson/pigeon-locator', sea: '#5f7e92' }];

export const KINDS: MapKind[] = [
  { id: 'pigeon', icon: icon('pigeon'), name: 'Pigeons', on: true, color: '#5b7fb0', d: 'M4 9c2-4 6-5 9-3l6-1-3 4c1 6-3 9-8 9H4l3-3C5 14 4 12 4 9Z', about: 'All 200 count for 100%. They glow red. Shoot each one, and stand back: a second pigeon that dies in the same blink may not count.' },
  { id: 'jump', icon: icon('stunt-jumps'), name: 'Stunt jumps', color: '#d0342c', d: 'M2 20h15V10ZM14 3h7v7l-2.4-2.4-4.2 4.2-2-2 4.2-4.2Z', about: 'All 50 count for 100%. The pin is where you leave the ground. Take a fast motorcycle, and land on your wheels.' },
  { id: 'car', icon: icon('rare-cars'), name: 'Stevie’s cars', color: '#2f6fd0', d: 'm5 11 2-5h10l2 5h1v7h-3v-2H7v2H4v-7ZM8 8l-1 3h10l-1-3Z', about: 'Each one stands there only while Stevie asks for it. He sends one text after the other.' },
  { id: 'wanted', icon: icon('gunman'), name: 'Most Wanted', color: '#8c2f45', d: 'M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM3 21a9 8 0 0 1 18 0Z', about: 'Pick them on the computer of a police car, after Crime and Punishment. They only show up then.' },
  { id: 'stranger', icon: icon('people'), name: 'Strangers', color: '#3f6b2e', d: 'M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM3 21a9 8 0 0 1 18 0Z', about: 'A blue person on your radar. 17 of them count for 100%.' },
  { id: 'gun', icon: icon('guns'), name: 'Free weapons', color: '#a5672a', d: 'M3 7h17v4h-7l-1 3H9l-2 6H3l2-7H3Z', about: 'They lie there for free and come back after a while.' },
  { id: 'armor', icon: icon('shield'), name: 'Body armor', color: '#3c5a99', d: 'M12 2l9 3v7c0 6-4 9-9 11-5-2-9-5-9-11V5Z', about: 'Free armor. It comes back after a while.' },
  { id: 'aid', icon: icon('heart'), name: 'First aid', color: '#a8322f', d: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z', about: 'A first aid kit on a wall or on the ground. It fills your health.' },
];

const around = (a: string) => `Around ${a}. The pin is the exact place.`;
export const PINS: MapPin[] = [
  ...(RAW.pigeon as [number, number, string, string][]).map(([x, y, a, how], i): MapPin => ({ id: `pg-${i + 1}`, kind: 'pigeon', x, y, name: `${i + 1}. ${a}`, how, area: i < 51 ? 'Broker and Dukes' : i < 73 ? 'Bohan' : i < 144 ? 'Algonquin' : 'Alderney' })),
  ...JUMPS.map(([a, from, land], i): MapPin => ({ id: `j-${i + 1}`, kind: 'jump', ...at(RAW.jump[i]), name: `${i + 1}. ${a}`, how: `${from}. Land here: ${land}.` })),
  ...CARS.map((c): MapPin => ({ id: c.id, kind: 'car', ...by(RAW.car, c.id.slice(4)), name: c.name, how: `${c.at}.`, gets: '$' + c.pay.toLocaleString('en-US'), more: ['A photo of the place', '/gta-4/cars'] })),
  ...WANTED.flatMap(([, rows]) => rows.map(([name, how]): MapPin => ({ id: 'w-' + slug(name), kind: 'wanted', ...by(RAW.wanted, 'w-' + slug(name)), name, how: `${how}.` }))),
  ...STRANGERS.map((s): MapPin => ({ id: s.id, kind: 'stranger', ...by(RAW.stranger, s.id), name: s.name, how: `${s.at}. ${s.does}`, gets: s.pay, needs: `${s.from}${s.when ? '. ' + s.when : ''}`, more: ['All strangers', '/gta-4/missions#strangers'] })),
  ...(RAW.gun as [number, number, string, string][]).map(([x, y, name, a], i): MapPin => ({ id: `gun-${i + 1}`, kind: 'gun', x, y, name, how: around(a) })),
  ...(['armor', 'aid'] as const).flatMap(k => (RAW[k] as [number, number, string][]).map(([x, y, a], i): MapPin => ({ id: `${k}-${i + 1}`, kind: k, x, y, name: k === 'armor' ? 'Body armor' : 'First aid', how: around(a) }))),
];
