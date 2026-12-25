// The facts of the lobby. Each one was checked in two places on CHECKED (core.tsx); the sources are listed on the page.
import type { SpecVersion, Stop, Store } from '~/sections/aaa';
import { HOME } from '../core';

export const FACTS = [
  ['Made by', 'Sucker Punch Productions'], ['PC version by', 'Nixxes Software'], ['Published by', 'Sony Interactive Entertainment'],
  ['You play as', 'Jin Sakai, a samurai of Tsushima'], ['Set in', 'Tsushima and Iki, Japan, 1274'], ['Copies sold', 'More than 13 million (Sept 2024)'],
  ['Award', 'Best Art Direction and Players’ Voice, The Game Awards 2020'],
] as const;
export const RELEASES = [
  { date: '2020-07-17', on: 'PS4' },
  { date: '2021-08-20', on: 'PS4 and PS5, Director’s Cut', what: 'Adds Iki Island' },
  { date: '2024-05-16', on: 'PC, Director’s Cut', what: 'Steam and Epic, by Nixxes' },
];
export const SCORES = [{ score: 83, on: 'PS4' }, { score: 87, on: 'PS5' }, { score: 89, on: 'PC' }];

export const SPECS: SpecVersion[] = [{
  name: 'PC',
  min: { System: 'Windows 10, 64-bit', Processor: 'Intel Core i3-7100 or AMD Ryzen 3 1200', Memory: '8 GB', 'Graphics card': 'NVIDIA GTX 960 (4 GB) or AMD RX 5500 XT', Storage: '75 GB, an SSD is better', 'Aims for': '720p at 30 fps, Very Low' },
  rec: { System: 'Windows 10, 64-bit', Processor: 'Intel Core i5-8600 or AMD Ryzen 5 3600', Memory: '16 GB', 'Graphics card': 'NVIDIA RTX 2060 or AMD RX 5600 XT', Storage: '75 GB on an SSD', 'Aims for': '1080p at 60 fps, Medium' },
  note: 'Higher up: an RTX 3070 or RX 6800 for 1440p at 60 fps (High), and an RTX 4080 or RX 7900 XT for 4K at 60 fps (Very High), both with an i5-11400 or Ryzen 5 5600 and 16 GB.',
}];

/** What needs a PlayStation account on PC, and what never did. */
export const PSN = [
  ['Story and Iki Island', 'No account needed. The whole single-player game runs without one.', 'no'],
  ['Legends, the online co-op', 'Needs a PlayStation account. Since Patch 8 (Oct 27, 2025) it is a free add-on of its own.', 'yes'],
  ['Trophies, friends, the overlay', 'Only when you sign in. Leaving it off changes nothing in the story.', 'opt'],
] as const;

export const STORES: Store[] = [
  { name: 'PlayStation Store', href: 'https://store.playstation.com/en-us/concept/235227', note: 'PS5 and PS4, Director’s Cut' },
  { name: 'Steam', href: 'https://store.steampowered.com/app/2215430/', note: 'PC, Director’s Cut' },
  { name: 'Epic Games Store', href: 'https://store.epicgames.com/p/ghost-of-tsushima', note: 'PC, Director’s Cut' },
];

/** Steam's own share of players with each achievement (global stats page, read Dec 14 2026). The lowest ones show where people stop. */
export const STOPS: Stop[] = [
  { name: 'Win every duel', pct: 19.8, what: 'Twenty-five duels, some hidden in tales you can walk past.', href: HOME + '/tools/duels', link: 'Every duel' },
  { name: 'Finish Iki Island', pct: 21.4, what: 'Beating the Eagle and freeing the island. Tougher fights than Tsushima.', href: HOME + '/guides/iki-island', link: 'Iki guide' },
  { name: 'Free all of Tsushima', pct: 21.9, what: 'Every occupied area on the map, most of them in the north.', href: HOME + '/map', link: 'Open the map' },
  { name: 'The Hidden Cove tournament', pct: 23.8, what: 'Iki’s wooden-sword duels, where one hit can end a round.', href: HOME + '/tools/duels#hidden-cove', link: 'How to win' },
  { name: 'Every Mythic Tale', pct: 26.1, what: 'Seven legends on Tsushima, each a riddle drawn on a scroll.', href: HOME + '/tools/mythic-tales', link: 'Solved' },
  { name: 'Max out your sword', pct: 34.1, what: 'The top katana levels ask for gold, the rarest thing you can carry.', href: HOME + '/tools/upgrades', link: 'The costs' },
];
