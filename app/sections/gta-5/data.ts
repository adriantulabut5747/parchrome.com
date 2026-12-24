// The facts of the GTA 5 lobby. Checked on CHECKED against the pages named beside them.
import type { Photo, SpecVersion, Store } from '~/sections/aaa';

export const GTA = 'gta-5';
export const CHECKED = '2026-12-24';
export const ROCKSTAR = { name: 'Rockstar Games', href: 'https://www.rockstargames.com/gta-v' };

export const FACTS = [
  ['Made by', 'Rockstar North'], ['Published by', 'Rockstar Games'], ['Engine', 'RAGE'], ['Age rating', 'Mature 17+ (ESRB)'], ['You play as', 'Michael, Franklin and Trevor'], ['Copies sold', 'More than 230 million'],
] as const;
export const RELEASES = [
  { date: '2013-09-17', on: 'PS3 and Xbox 360' }, { date: '2014-11-18', on: 'PS4 and Xbox One', what: 'Adds first person' }, { date: '2015-04-14', on: 'PC', what: 'Now called GTA V Legacy' },
  { date: '2022-03-15', on: 'PS5 and Xbox Series X|S' }, { date: '2025-03-04', on: 'PC, GTA V Enhanced', what: 'Free for owners of the PC version' },
];
export const SCORES = [{ score: 97, on: 'PS4' }, { score: 96, on: 'PC' }];

export const SPECS: SpecVersion[] = [
  { name: 'Enhanced', min: { System: 'Windows 10', Processor: 'Intel Core i7-4770 or AMD FX-9590', Memory: '8 GB', 'Graphics card': 'NVIDIA GTX 1630 or AMD RX 6400 (4 GB)', Storage: '105 GB, SSD needed' },
    rec: { System: 'Windows 11', Processor: 'Intel Core i5-9600K or AMD Ryzen 5 3600', Memory: '16 GB', 'Graphics card': 'NVIDIA RTX 3060 or AMD RX 6600 XT (8 GB)', Storage: '105 GB, SSD with DirectStorage' } },
  { name: 'Legacy', min: { System: 'Windows 10, 64-bit', Processor: 'Intel Core 2 Quad Q6600 or AMD Phenom 9850', Memory: '4 GB', 'Graphics card': 'NVIDIA 9800 GT or AMD HD 4870 (1 GB)', Storage: '125 GB' },
    rec: { System: 'Windows 10, 64-bit', Processor: 'Intel Core i5-3470 or AMD FX-8350', Memory: '8 GB', 'Graphics card': 'NVIDIA GTX 660 or AMD HD 7870 (2 GB)', Storage: '125 GB' } },
];
export const STORES: Store[] = [
  { name: 'Steam', href: 'https://store.steampowered.com/app/3240220/Grand_Theft_Auto_V_Enhanced/', note: 'PC' },
  { name: 'Rockstar Games', href: 'https://www.rockstargames.com/gta-v', note: 'PC and consoles' },
];

const photo = (id: string, alt: string): Photo => ({ src: `/aaa/gta-5/photos/${id}.webp`, small: `/aaa/gta-5/photos/${id}-s.webp`, alt });
export const PHOTOS = [
  photo('skyline', 'Los Santos at dusk, from the river'), photo('trevor', 'Trevor walks away from a burning trailer in Sandy Shores'), photo('getaway', 'A police chase in the rain downtown'), photo('vinewood', 'The city seen from behind the Vinewood sign'), photo('deer', 'Deer in the hills'),
  photo('michael-car', 'A getaway through a back alley'), photo('plane', 'The three of them watch a jet that came down in a field'), photo('alamo', 'The coast road at sunrise'), photo('night-traffic', 'Night traffic near the casino'),
];
