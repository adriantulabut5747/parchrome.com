// The facts of the GTA 5 lobby. Checked on CHECKED against the pages named beside them.
import type { Dare, Photo, SpecVersion, Stop, Store } from '~/sections/aaa';

export const GTA = 'gta-5';
export const CHECKED = '2026-12-25';
const ic = (n: string) => `/aaa/gta-5/icons/${n}.svg`, ach = (n: string) => `/aaa/gta-5/ach/${n}.webp`;
export const ROCKSTAR = { name: 'Rockstar Games', href: 'https://www.rockstargames.com/gta-v' };

export const FACTS = [
  ['Made by', 'Rockstar North', ic('people')], ['Published by', 'Rockstar Games', ic('office')], ['Engine', 'RAGE', ic('speed')], ['Age rating', 'Mature 17+ (ESRB)', ic('mistakes')], ['You play as', 'Michael, Franklin and Trevor', ic('gunman')], ['Copies sold', 'More than 230 million', ic('cash')],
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
export const SPEC_ICONS = { System: ic('windows'), Processor: ic('cpu'), Memory: ic('ram'), 'Graphics card': ic('gpu'), Storage: ic('ssd') };
export const STORES: Store[] = [
  { name: 'Steam', href: 'https://store.steampowered.com/app/3240220/Grand_Theft_Auto_V_Enhanced/', note: 'PC, both versions' }, { name: 'Epic Games', href: 'https://store.epicgames.com/p/grand-theft-auto-v', note: 'PC, both versions' }, { name: 'Rockstar Games', href: 'https://www.rockstargames.com/gta-v', note: 'PC, both versions' },
  { name: 'PlayStation', href: 'https://store.playstation.com/concept/201930', note: 'PS5 and PS4' }, { name: 'Xbox', href: 'https://www.xbox.com/games/store/Grand-Theft-Auto-V/9NXMBTB02ZSF', note: 'Xbox Series X|S' },
];
/** Steam's own numbers for GTA V Legacy, read on Dec 22, 2026. */
export const STOPS: Stop[] = [
  { name: 'Multi-Disciplined', img: ach('multi'), pct: 11.1, what: 'A gold medal in six hobbies. Few know that one of each is enough.', href: '/gta-5/tools/missions#hobbies' }, { name: 'Stick Up Kid', img: ach('stickup'), pct: 11.6, what: 'Rob all 20 stores in GTA Online. Most lose count.', href: '/gta-5/map?kind=store' }, { name: 'Show Off', img: ach('showoff'), pct: 14.6, what: 'Land all 50 stunt jumps.', href: '/gta-5/guides/stunt-jumps' },
  { name: 'Red Mist', img: ach('redmist'), pct: 14.9, what: 'Finish Trevor’s five rampages.', href: '/gta-5/tools/missions#gold-ram1' }, { name: 'Trading Pure Alpha', img: ach('alpha'), pct: 20.8, what: 'Sell one stock with a profit.', href: '/gta-5/tools/stocks' },
];
export const TIPS = [
  ['Follow the story first', 'Until you have all three characters. After that everything else is easier.', ic('missions')], ['Use the special ability', 'Each of the three has his own, and it fills up again fast. Don’t save it for the end.', ic('power')], ['Wait with Lester’s targets', 'Do the first, then leave the other four for after the story. They make you rich.', ic('stocks')],
  ['Stop for people who need help', 'Two of them join your heist crew and are better than most you can hire.', ic('people')], ['Quicksave on your phone', 'Before a jump, a purchase or anything you may regret.', ic('save-files')], ['Pay for a good driver', 'And a good hacker. A cheap crew costs you more in the end.', ic('driver')],
] as const;
export const DARES: Dare[] = [
  { name: 'Honest citizen', img: ic('police'), hard: 'Hard', rules: 'Outside missions you stop at red lights, pay for everything and never hit anyone. One star and the day starts again.' }, { name: 'Pistol only', img: ic('guns'), hard: 'Hard', rules: 'Finish the next five missions with nothing but the first pistol. What a mission puts in your hand is fine.' }, { name: 'The postman', img: ic('bmx'), hard: 'Easy', rules: 'Cross the map from the airport to Paleto Bay on a bicycle, without a car or a train.' }, { name: 'First person', img: ic('eye'), hard: 'Medium', rules: 'Play a whole evening in first person, the driving too.' },
  { name: 'No map', img: ic('map'), hard: 'Medium', rules: 'Turn the small map off in the settings. Find your way with street signs and the towers.' }, { name: 'One car', img: ic('sports'), hard: 'Medium', rules: 'Pick any car on the street. It is your only car until it burns.' }, { name: 'Photo hunt', img: ic('camera'), hard: 'Easy', rules: 'Take a phone picture of a deer, a shark, a jet, a train and the sunrise from Mount Chiliad.' }, { name: 'Five stars, five minutes', img: ic('star-plus'), hard: 'Hard', rules: 'Get five stars and stay alive for five minutes, without cheats and without going inside.' },
];

const photo = (id: string, alt: string): Photo => ({ src: `/aaa/gta-5/photos/${id}.webp`, small: `/aaa/gta-5/photos/${id}-s.webp`, alt });
export const PHOTOS = [
  photo('skyline', 'Los Santos at dusk, from the river'), photo('trevor', 'Trevor walks away from a burning trailer in Sandy Shores'), photo('getaway', 'A police chase in the rain downtown'), photo('vinewood', 'The city seen from behind the Vinewood sign'), photo('deer', 'Deer in the hills'),
  photo('michael-car', 'A getaway through a back alley'), photo('plane', 'The three of them watch a jet that came down in a field'), photo('alamo', 'The coast road at sunrise'), photo('night-traffic', 'Night traffic near the casino'),
];
