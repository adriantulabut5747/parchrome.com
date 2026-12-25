// The facts of both lobbies. Each one was read on two pages or more on CHECKED; the pages are in SOURCES.
import type { FactsProps, HeroProps, SpecVersion, Store } from '~/sections/aaa';
import { src, type Which } from './core';

interface LobbyData {
  hero: Pick<HeroProps, 'name' | 'red' | 'text' | 'at' | 'strip'>;
  facts: FactsProps; factsSay: string; specs: SpecVersion[]; specsSay: string; stores: Store[]; storesSay: string; photosSay: string;
  sources: ReturnType<typeof src>;
}

export const LOBBY: Record<Which, LobbyData> = {
  v: {
    hero: {
      name: 'Metal Gear', red: 'Solid V', at: '0% 20%',
      text: 'Sneak across Afghanistan and Africa, bring soldiers home by balloon and build your own army at sea. Every base can be taken your way.',
      strip: [['95', 'on Metacritic, Xbox One'], ['50', 'missions'], ['157', 'Side Ops'], ['Sept 2015', 'first released']],
    },
    facts: {
      items: [['Made by', 'Kojima Productions'], ['Published by', 'Konami'], ['Director', 'Hideo Kojima'], ['Engine', 'Fox Engine'], ['Age rating', 'Mature 17+ (ESRB), 18 (PEGI)'], ['You play as', 'Venom Snake, in 1984']],
      releases: [{ date: '2015-09-01', on: 'PS3, PS4, Xbox 360, Xbox One and PC' }, { date: '2016-10-11', on: 'The Definitive Experience', what: 'Adds Ground Zeroes, the extra items and Metal Gear Online' }, { date: '2022-05-31', on: 'Online play ends on PS3 and Xbox 360', what: 'PS4, Xbox One and PC still have it' }],
      scores: [{ score: 95, on: 'Xbox One' }, { score: 93, on: 'PS4' }, { score: 91, on: 'PC' }],
    },
    factsSay: 'The Phantom Pain: who made it, when it came out and what it scored.',
    specsSay: 'Old enough to run well on most PCs.',
    specs: [{ name: 'PC',
      min: { System: 'Windows 7 or 8, 64-bit', Processor: 'Intel Core i5-4460 (3.4 GHz)', Memory: '4 GB', 'Graphics card': 'NVIDIA GTX 650 (2 GB)', Storage: '28 GB' },
      rec: { System: 'Windows 7 or 8, 64-bit', Processor: 'Intel Core i7-4790 (3.6 GHz)', Memory: '8 GB', 'Graphics card': 'NVIDIA GTX 760', Storage: '28 GB' } }],
    storesSay: 'The official stores only. The Definitive Experience is the one with everything in it.',
    stores: [
      { name: 'PlayStation Store', href: 'https://www.playstation.com/en-us/games/metal-gear-solid-v-the-definitive-experience', note: 'PS4: The Definitive Experience' },
      { name: 'Xbox Store', href: 'https://www.xbox.com/en-gb/games/store/metal-gear-solid-v-the-definitive-experience/BW050BMB7FD7', note: 'Xbox One: The Definitive Experience' },
      { name: 'Steam', href: 'https://store.steampowered.com/app/287700/', note: 'PC: The Phantom Pain' },
    ],
    photosSay: 'Konami’s own pictures, from Ground Zeroes, The Phantom Pain and Metal Gear Online.',
    sources: src(
      ['Metacritic: The Phantom Pain on Xbox One', 'https://legacy.prod.metacritic.com/game/xbox-one/metal-gear-solid-v-the-phantom-pain'],
      ['Metacritic: The Phantom Pain on PS4', 'https://legacy.prod.metacritic.com/game/playstation-4/metal-gear-solid-v-the-phantom-pain'],
      ['Metacritic: The Phantom Pain on PC', 'https://legacy.prod.metacritic.com/game/pc/metal-gear-solid-v-the-phantom-pain'],
      ['PlayStation: The Definitive Experience', 'https://www.playstation.com/en-us/games/metal-gear-solid-v-the-definitive-experience'],
      ['NME: online play ends on PS3 and Xbox 360', 'https://www.nme.com/news/metal-gear-solid-v-services-are-ending-on-ps3-and-xbox-360-3034135'],
      ['Siliconera: PC specs', 'https://siliconera.com/metal-gear-solid-v-the-phantom-pain-pc-specs-announced'],
      ['System Requirements Lab: The Phantom Pain', 'https://www.systemrequirementslab.com/requirements/metal-gear-solid-v-the-phantom-pain/12803'],
      ['Game Revolution: the full mission list', 'https://www.gamerevolution.com/guides/68911-metal-gear-solid-v-the-phantom-pain-full-mission-and-episode-list-no-spoilers'],
      ['Gamepressure: Side Ops', 'https://www.gamepressure.com/mgs5thephantompain/side-ops/z69a57'],
      ['Steam: global achievement stats', 'https://steamcommunity.com/stats/287700/achievements'],
    ),
  },
  delta: {
    hero: {
      name: 'Snake Eater', red: 'Delta', at: '22% 30%',
      text: 'The first mission of the man they would call Big Boss, rebuilt for today. Blend into the jungle, eat what you catch and take on the Cobra Unit.',
      strip: [['2 million+', 'copies sold'], ['85', 'on Metacritic, PS5'], ['64 + 64', 'frogs and ducks to find'], ['Aug 2025', 'first released']],
    },
    facts: {
      items: [['Made by', 'Konami, with Virtuos'], ['Published by', 'Konami'], ['Engine', 'Unreal Engine 5'], ['Age rating', 'Mature 17+ (ESRB), 18 (PEGI)'], ['Copies sold', 'More than 2 million'], ['You play as', 'Naked Snake, in 1964']],
      releases: [{ date: '2004-11-17', on: 'The first Snake Eater, on PS2', what: 'The game that Delta rebuilds' }, { date: '2025-08-28', on: 'PS5, Xbox Series X|S and PC' }, { date: '2025-10-30', on: 'Fox Hunt, the online mode', what: 'A free update' }],
      scores: [{ score: 85, on: 'PS5' }, { score: 83, on: 'PC' }, { score: 83, on: 'Xbox Series X' }],
    },
    factsSay: 'Who made it, when it came out and what it scored.',
    specsSay: 'It’s heavy, so check this before you buy.',
    specs: [{ name: 'PC',
      min: { System: 'Windows 10 or 11, 64-bit', Processor: 'Intel Core i5-8600 or AMD Ryzen 5 3600', Memory: '16 GB', 'Graphics card': 'NVIDIA RTX 2060 Super (8 GB)', Storage: '100 GB, SSD advised' },
      rec: { System: 'Windows 10 or 11, 64-bit', Processor: 'Intel Core i7-8700K or AMD Ryzen 5 3600', Memory: '16 GB', 'Graphics card': 'NVIDIA RTX 3080', Storage: '100 GB, SSD advised' } }],
    storesSay: 'The official stores only.',
    stores: [
      { name: 'PlayStation Store', href: 'https://store.playstation.com/en-us/product/JP0101-PPSA15304_00-MGSDELTAMAINGAME', note: 'PS5' },
      { name: 'Xbox Store', href: 'https://www.xbox.com/en-US/games/store/metal-gear-solid-snake-eater/9PJLN214RTKQ', note: 'Xbox Series X|S' },
      { name: 'Steam', href: 'https://store.steampowered.com/app/2417610/', note: 'PC' },
    ],
    photosSay: 'Konami’s own pictures of the game.',
    sources: src(
      ['Gematsu: over two million sold', 'https://www.gematsu.com/2026/03/metal-gear-solid-delta-snake-eater-shipments-and-digital-sales-top-two-million'],
      ['PlayStation Store: Metal Gear Solid Delta', 'https://store.playstation.com/en-us/product/JP0101-PPSA15304_00-MGSDELTAMAINGAME'],
      ['Xbox Store: Metal Gear Solid Delta', 'https://www.xbox.com/en-US/games/store/metal-gear-solid-snake-eater/9PJLN214RTKQ'],
      ['VGC: Virtuos and the remake', 'https://www.videogameschronicle.com/news/the-team-co-developing-the-metal-gear-solid-3-remake-is-opening-a-new-studio'],
      ['TechRadar: PC requirements', 'https://www.techradar.com/gaming/metal-gear-solid-delta-snake-eaters-pc-requirements-confirm-youll-need-a-high-end-graphics-card-to-run-the-game-at-its-best-settings'],
      ['Corsair: PC requirements', 'https://www.corsair.com/explorer/gamer/gaming-pcs/metal-gear-solid-delta-system-requirements-and-recommended-specs/'],
      ['Gematsu: Fox Hunt launches October 30', 'https://www.gematsu.com/2025/09/metal-gear-solid-delta-snake-eater-online-battle-mode-fox-hunt-launches-october-30'],
      ['Steam: global achievement stats', 'https://steamcommunity.com/stats/2417610/achievements'],
    ),
  },
};
