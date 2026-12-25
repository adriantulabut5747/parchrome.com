// The facts of the Elden Ring lobby. Each one was read in two places on CHECKED (the pages are in SOURCES).
import type { Photo, Source, SpecVersion, Store } from '~/sections/aaa';
import { at } from './pic';

export const ELD = 'elden-ring';
export const CHECKED = '2026-12-25';
/** A breastplate on a 24 grid: the map's armor pins, and an item with no picture of its own. */
export const PLATE = 'M8 3 4 5l1 6 2 1v9h10v-9l2-1 1-6-4-2c-.5 2-2 3-4 3S8.5 5 8 3z';
export const FROM = { name: 'FromSoftware and Bandai Namco', href: 'https://en.bandainamcoent.eu/elden-ring/elden-ring' };

export const FACTS = [
  ['Made by', 'FromSoftware', at('forge')], ['Published by', 'Bandai Namco', at('flag')], ['Directed by', 'Hidetaka Miyazaki', at('hold')], ['World written with', 'George R. R. Martin', at('guides')],
  ['Copies sold', 'More than 30 million', at(162)], ['Age rating', 'Mature 17+ (ESRB)', at('skull')], ['The Game Awards 2022', 'Game of the Year', at('erdtree')],
] as const;
export const RELEASES = [
  { date: '2022-02-25', on: 'PS5, PS4, Xbox Series X|S, Xbox One and PC' },
  { date: '2024-06-20', on: 'Shadow of the Erdtree', what: 'The expansion: a second map, the Land of Shadow' },
  { date: '2026-08-28', on: 'Tarnished Edition, Switch 2', what: 'The game and the expansion, with two new classes. The other platforms get the new parts as the Tarnished Pack' },
];
export const SCORES = [{ score: 96, on: 'PS5' }, { score: 94, on: 'PC' }];

export const SPECS: SpecVersion[] = [
  { name: 'PC', min: { System: 'Windows 10', Processor: 'Intel Core i5-8400 or AMD Ryzen 3 3300X', Memory: '12 GB', 'Graphics card': 'NVIDIA GTX 1060 (3 GB) or AMD RX 580 (4 GB)', Storage: '60 GB, 80 GB with the expansion' },
    rec: { System: 'Windows 10 or 11', Processor: 'Intel Core i7-8700K or AMD Ryzen 5 3600X', Memory: '16 GB', 'Graphics card': 'NVIDIA GTX 1070 (8 GB) or AMD RX Vega 56 (8 GB)', Storage: '60 GB, 80 GB with the expansion' } },
];
export const STORES: Store[] = [
  { name: 'Steam', href: 'https://store.steampowered.com/app/1245620/ELDEN_RING/', note: 'PC' },
  { name: 'PlayStation', href: 'https://www.playstation.com/games/elden-ring/', note: 'PS5 and PS4' },
  { name: 'Xbox', href: 'https://www.xbox.com/games/elden-ring', note: 'Series X|S and Xbox One' },
  { name: 'Nintendo', href: 'https://store.nintendo.com/en-gb/elden-ring-tarnished-edition-Dee2q9j7dwkxvk7mb', note: 'Switch 2, Tarnished Edition' },
  { name: 'Bandai Namco', href: 'https://en.bandainamcoent.eu/elden-ring/elden-ring/shop-now', note: 'Boxed and digital' },
  { name: 'Shadow of the Erdtree', href: 'https://store.steampowered.com/app/2778580/ELDEN_RING_Shadow_of_the_Erdtree/', note: 'The expansion, on Steam' },
];

const photo = (id: string, alt: string): Photo => ({ src: `/aaa/elden-ring/photos/${id}.webp`, small: `/aaa/elden-ring/photos/${id}-s.webp`, alt });
export const PHOTOS = [
  photo('erdtree', 'Limgrave under the Erdtree, with Stormveil Castle on the left'), photo('godrick', 'Godrick the Grafted'), photo('stormveil', 'The walls of Stormveil Castle'),
  photo('sunset-duel', 'A fight on horseback at sunset'), photo('castle', 'A castle in the Land of Shadow, under the Scadutree'), photo('leap', 'Torrent jumps a canyon'),
  photo('crystal-cave', 'A torch in a cave of purple crystal'), photo('gravebirds', 'Bird spirits in a forest of the Land of Shadow'), photo('nights-cavalry', 'A rider in the rain below the Academy of Raya Lucaria'),
];

export const LOBBY_SOURCES: Source[] = [
  ['Bandai Namco: Elden Ring', 'https://en.bandainamcoent.eu/elden-ring/elden-ring'], ['Bandai Namco: Tarnished Edition', 'https://en.bandainamcoent.eu/elden-ring/elden-ring-tarnished-edition'],
  ['Nintendo: Tarnished Edition', 'https://www.nintendo.com/us/whatsnew/rise-with-elden-ring-tarnished-edition-launching-aug-28-on-nintendo-switch-2/'], ['Wikipedia: Elden Ring', 'https://en.wikipedia.org/wiki/Elden_Ring'],
  ['Gematsu: PC system requirements', 'https://www.gematsu.com/2022/02/elden-ring-pc-system-requirements-announced'], ['Windows Central: system requirements', 'https://www.windowscentral.com/elden-ring-system-requirements'],
  ['Steam: achievements', 'https://steamcommunity.com/stats/1245620/achievements'], ['ESRB: Elden Ring', 'https://www.esrb.org/ratings/38263/elden-ring/'], ['Xbox Wire: official pictures', 'https://news.xbox.com/en-us/2021/11/05/take-a-closer-look-elden-ring-now-available-pre-order/'],
];
