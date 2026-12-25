// The GTA 5 map: its kinds and its pins. The places themselves are in places.json, taken from the game's own files and
// matched with a second map; `at` there is the second of the kind's video.
import type { MapKind, MapPin, MapSheet } from '~/sections/aaa';
import { CLIPS, STOPS } from './clips';
import RAW from './places.json';

export const SHEETS: MapSheet[] = [
  { id: 'satellite', name: 'Satellite', src: '/aaa/gta-5/map/satellite.webp', small: '/aaa/gta-5/map/satellite-s.webp', w: 3159, h: 4096, credit: 'Rockstar Games', href: 'https://www.rockstargames.com/gta-v', sea: '#143d6b' },
  { id: 'road', name: 'Streets', as: 'satellite', src: '/aaa/gta-5/map/road.webp', small: '/aaa/gta-5/map/road-s.webp', w: 3159, h: 4096, credit: 'Rockstar Games', href: 'https://www.rockstargames.com/gta-v', sea: '#1862ad' },
];

const icon = (n: string) => `/aaa/gta-5/icons/${n}.svg`;
type Kind = MapKind & { gets?: string; needs?: string; clip?: [id: string, title: string, by?: string] };
const NEW = 'The PS4, PS5, Xbox One, Xbox Series or PC version.';
export const KINDS: Kind[] = [
  { id: 'part', icon: icon('part'), look: CLIPS.parts, name: 'Spaceship parts', on: true, color: '#6d4dff', d: 'M12 5a5 5 0 0 0-5 4.6C4 10.3 2 11.6 2 13c0 2.2 4.5 4 10 4s10-1.8 10-4c0-1.4-2-2.7-5-3.4A5 5 0 0 0 12 5Z',
    about: 'All 50 count for 100%. Bring them to Omega and he gives you the Space Docker.', gets: 'All 50 give you the Space Docker car and the achievement From Beyond the Stars.', needs: 'Franklin has to meet Omega first, in the mission Far Out. It opens after the story mission Fame or Shame.', clip: ['MDCAHknkqk0', 'All spaceship parts'] },
  { id: 'scrap', icon: icon('scrap'), look: CLIPS.scraps, name: 'Letter scraps', on: true, color: '#a5672a', d: 'M5 3h10l4 4v14H5ZM8 10v2h8v-2ZM8 14v2h8v-2Z',
    about: 'All 50 count for 100%. Together they are one letter that solves an old murder.', gets: 'All 50 open the mission A Starlet in Vinewood and the achievement A Mystery, Solved.', needs: 'The story mission Repossession. All three can pick them up.', clip: ['WUV0ZDQjyrU', 'All letter scraps'] },
  { id: 'jump', icon: icon('stunt-jumps'), look: CLIPS.jumps, name: 'Stunt jumps', color: '#d0342c', d: 'M2 20h15V10ZM14 3h7v7l-2.4-2.4-4.2 4.2-2-2 4.2-4.2Z',
    about: 'You need 25 for 100% and all 50 for the achievement Show Off. Land on your wheels inside the landing zone.', gets: '25 count for 100%, all 50 give you the achievement Show Off.', needs: 'A fast car or a motorbike.', clip: ['YWzBHdXeIq0', 'All stunt jumps'] },
  { id: 'mosaic', icon: icon('mosaic'), look: CLIPS.mosaics, name: 'Monkey mosaics', color: '#b5479b', d: 'M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM13 13h7v7h-7Z',
    about: 'Take a photo of each one with your phone. They are not needed for 100%.', gets: 'All 50 put monkey clothes in the wardrobe of Trevor.', needs: NEW + ' Lamar texts Franklin about them after the mission Repossession.' },
  { id: 'peyote', icon: icon('peyote'), look: CLIPS.peyote, name: 'Peyote plants', color: '#3b8f3e', d: 'M10 21v-6H8a4 4 0 0 1-4-4V8h3v3a1 1 0 0 0 1 1h2V5a2 2 0 0 1 4 0v9h2a1 1 0 0 0 1-1v-3h3v3a4 4 0 0 1-4 4h-2v4Z',
    about: 'Eat one and you play as an animal. Hold right on the D-pad to wake up. They are not needed for 100%.', needs: NEW },
  { id: 'golden', icon: icon('golden'), look: CLIPS.golden, name: 'Golden peyotes', color: '#c79200', d: 'm12 2 3 6.6 7 .8-5.2 4.8 1.4 7L12 17.6l-6.2 3.6 1.4-7L2 9.4l7-.8Z',
    about: 'One for each day of the week, only after 100%, all 27 normal plants and the mission The Last One. Eat them in order from Sunday to Saturday.' },
  { id: 'cash', icon: icon('bag'), look: CLIPS.cases, name: 'Hidden money', color: '#0f8f78', d: 'M8 6V3h8v3h5v6h-7v-2h-4v2H3V6ZM10 6h4V5h-4ZM3 14h7v2h4v-2h7v6H3Z',
    about: 'Cases with money, most of them on the sea floor. In the first version they came back when you changed character. An update put an end to that, so each one pays once.' },
  { id: 'car', icon: icon('rare-cars'), name: 'Rare vehicles', color: '#2f6fd0', d: 'm5 11 2-5h10l2 5h1v7h-3v-2H7v2H4v-7ZM8 8l-1 3h10l-1-3Z', about: 'Vehicles that stand at a fixed place, or that you can’t buy anywhere.' },
  { id: 'mystery', icon: icon('murder-mystery'), look: CLIPS.murder, name: 'Murder Mystery', color: '#8c2f45', d: 'M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM10 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM15 17l2-2 5 5-2 2Z',
    about: 'A side story for Michael that the game never tells you about. Do them in this order.', needs: 'Michael.' },
  { id: 'egg', icon: icon('secrets'), name: 'Secrets', color: '#5b6372', d: 'M12 2c4 0 7 6 7 11a7 7 0 0 1-14 0C5 8 8 2 12 2Z', about: 'The strange things people talk about, and how to see them yourself.' },
  { id: 'stranger', icon: icon('people'), name: 'Strangers and Freaks', color: '#3f6b2e', d: 'M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM3 21a9 8 0 0 1 18 0Z',
    about: 'The side missions with a question mark or a letter on the map. 20 of them count for 100%, all for Franklin. The names of the two random events are here too, because you need them for the heists.' },
  { id: 'event', icon: icon('mistakes'), look: CLIPS.random, name: 'Random events', color: '#b07a12', d: 'M12 2 22 21H2ZM11 9v6h2V9ZM11 17v2h2v-2Z',
    about: 'Things that happen when you pass by: a red or blue dot on the small map. 14 of them count for 100%. If nothing happens, drive away and come back later.' },
  { id: 'epcar', icon: icon('epsilon'), name: 'Epsilon cars', color: '#2f8fae', d: 'm5 11 2-5h10l2 5h1v7h-3v-2H7v2H4v-7ZM12 1l1 2h2l-1.5 1.5.5 2L12 5.5 10 6.500l.5-2L9 3h2ZM8 8l-1 3h10l-1-3Z',
    about: 'The five cars Michael has to steal for the Epsilon Program. Any car of the same model works too.', needs: 'Michael, in the mission Assuming the Truth.' },
  { id: 'rampage', icon: icon('rampages'), look: CLIPS.rampages, name: 'Rampages', color: '#e0561f', d: 'M12 2c5 0 8.5 3.4 8.5 8 0 2.7-1.2 4.8-3.5 6.2V20H7v-3.8C4.7 14.8 3.5 12.7 3.5 10 3.5 5.4 7 2 12 2ZM8.5 8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM15.5 8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
    about: 'Five killing sprees for Trevor, one after the other. All five give the achievement Red Mist. They are not needed for 100%.', gets: 'All five give you the achievement Red Mist.' },
  { id: 'store', icon: icon('stores'), name: 'Stores to rob', color: '#a8322f', d: 'M4 4h16l2 6h-2v10H4V10H2ZM7 12v5h5v-5ZM14 12v8h4v-8Z',
    about: 'The 19 stores you can rob in the story. You need one of them for 100%. GTA Online has a 20th in Sandy Shores.', gets: 'A few hundred dollars, and a little more from a second register.', needs: 'A gun. Leaving with the money gives you two stars.' },
  { id: 'bridge', icon: icon('bridge'), look: CLIPS.bridges, name: 'Under the bridge', color: '#4a7d9c', d: 'M2 8h20v3h-2v8h-3v-4a5 5 0 0 0-10 0v4H4v-8H2Z',
    about: 'You need 25 for 100%, and all 50 for the achievement Close Shave. The Buzzard is the easiest helicopter for it, its blades are short.', gets: '25 count for 100%, all 50 are half of the achievement Close Shave.', needs: 'A plane or a helicopter.', clip: ['7EitUby6EC4', 'All bridges'] },
  { id: 'knife', icon: icon('knife'), look: CLIPS.knife, name: 'Knife flights', color: '#3c5a99', d: 'M11 2h2l1 7 8 4v2l-8-2-.5 5 2.5 2v2l-4-1-4 1v-2l2.5-2L10 13l-8 2v-2l8-4Z',
    about: 'You need 8 for 100%, and all 15 for the achievement Close Shave.', gets: '8 count for 100%, all 15 are half of the achievement Close Shave.', needs: 'A small plane, like the Stunt Plane.', clip: ['_sSwCoecn0I', 'All knife flights'] },
  { id: 'waste', icon: icon('barrel'), look: CLIPS.waste, name: 'Nuclear waste', color: '#7f9410', d: 'm12 3 10 18H2Zm-1 6v6h2V9Zm0 8v2h2v-2Z',
    about: 'Barrels on the sea floor. The last one pays $250,000 on top.', gets: '$23,000 for each barrel, and $250,000 more for all 30.', needs: 'The Sonar Collections Dock ($250,000). You can buy it after The Merryweather Heist.', clip: ['s_acxxr7ZdM', 'All nuclear waste'] },
  { id: 'tract', icon: icon('tract'), look: CLIPS.tracts, name: 'Epsilon tracts', color: '#1c8fc0', d: 'M6 4h12v4h-8v2h6v4h-6v2h8v4H6Z',
    about: 'Ten papers of the Epsilon Program. They are not needed for 100%.', gets: 'A riddle for the next one. There is no prize for all ten.', needs: 'Michael, after the last Epsilon mission.', clip: ['gnuPvliV8T8', 'All Epsilon tracts', 'MrVuule'] },
];

type Raw = { id: string; x: number; y: number; name: string; how: string; gets?: string; needs?: string; at?: number };
const LOSE: Record<string, MapPin['lose']> = {};
const MORE: Record<string, MapPin['more']> = {};
/** Places with a video of their own. */
const FILM: Record<string, MapPin['video']> = {
  'car-adder': CLIPS.adder, 'car-fib': CLIPS.fib, 'car-ranger': CLIPS.ranger, 'car-tractor': CLIPS.tractor, 'car-dozer': CLIPS.dozer, 'car-tank': CLIPS.tank, 'car-buzzard': CLIPS.buzzard, 'car-docker': CLIPS.docker,
  'egg-zancudo-ufo': CLIPS.ufoZancudo, 'egg-hippy-ufo': CLIPS.ufoSandy, 'egg-chiliad-ufo': CLIPS.ufoChiliad, 'egg-sunken-ufo': CLIPS.ufoSea, 'egg-mural': CLIPS.mural, 'egg-hatch': CLIPS.hatch, 'egg-gordo-ghost': CLIPS.ghost, 'egg-sea-monster': CLIPS.bones,
  'ep-vacca': CLIPS.vacca, 'ep-surano': CLIPS.surano, 'ep-tornado': CLIPS.tornado, 'ep-superd': CLIPS.diamond, 'ep-double1': CLIPS.doublet, 'ep-double2': CLIPS.doublet, 'ep-double3': CLIPS.doublet,
  'rampage-1': CLIPS.rednecks, 'rampage-2': CLIPS.vagos, 'rampage-3': CLIPS.ballas, 'rampage-4': CLIPS.rampages, 'rampage-5': CLIPS.hipsters, ...STOPS,
};
export const PINS: MapPin[] = KINDS.flatMap(k => (RAW as Record<string, Raw[]>)[k.id].map(p => ({
  id: p.id, kind: k.id, x: p.x, y: p.y, name: p.name, how: p.how, gets: p.gets ?? k.gets, needs: p.needs ?? k.needs, lose: LOSE[p.id], more: MORE[p.id],
  video: k.clip && p.at !== undefined ? { id: k.clip[0], at: p.at, by: k.clip[2] ?? 'PowerPyx', title: `${k.clip[1]}: ${p.name}` } : FILM[p.id],
})));
