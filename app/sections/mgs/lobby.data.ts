// The facts of both lobbies. Each one was read on two pages or more on CHECKED; the pages are in SOURCES.
import type { Dare, FactsProps, HeroProps, SpecVersion, Store } from '~/sections/aaa';
import { src, type Which } from './core';
import { at } from './signs';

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
      strip: [['95', 'Metacritic, Xbox One'], ['50', 'missions'], ['157', 'Side Ops'], ['Sept 2015', 'first released']],
    },
    facts: {
      items: [['Made by', 'Kojima Productions', at('people')], ['Published by', 'Konami', at('house')], ['Director', 'Hideo Kojima', at('film')], ['Engine', 'Fox Engine', at('fix')], ['Age rating', 'Mature 17+ (ESRB), 18 (PEGI)', at('mistakes')], ['You play as', 'Venom Snake, in 1984', '/aaa/metal-gear/faces/venom.webp']],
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
      strip: [['2 million+', 'copies sold'], ['85', 'Metacritic, PS5'], ['64 + 64', 'frogs and ducks'], ['Aug 2025', 'first released']],
    },
    facts: {
      items: [['Made by', 'Konami, with Virtuos', at('people')], ['Published by', 'Konami', at('house')], ['Engine', 'Unreal Engine 5', at('fix')], ['Age rating', 'Mature 17+ (ESRB), 18 (PEGI)', at('mistakes')], ['Copies sold', 'More than 2 million', at('cash')], ['You play as', 'Naked Snake, in 1964', '/aaa/metal-gear/faces/snake.webp']],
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

/** Short tips over the first hour, without spoilers. The guide Before you start has all of them. */
export const START: Record<Which, readonly [title: string, text: string, icon: string][]> = {
  v: [
    ['Play Ground Zeroes first', 'The short opening chapter. If the upload still works for you, soldiers and outfits come along.', 'helipad'],
    ['Look before you go in', 'Hold still on a hill and mark every guard with the binoculars. The marks stay, also after you die.', 'binos'],
    ['Sleep, don’t shoot', 'A sleeping guard goes home with a balloon and works for you. A dead one is worth nothing.', 'mk22'],
    ['Side Op 1 before anything else', 'The Russian interpreter. Without him you can’t understand what a guard tells you.', 'side-ops'],
    ['R&D comes first', 'Build that platform out before the others. Nearly every new weapon waits for it.', 'wrench'],
    ['Forget the S rank', 'It is far easier later, with better gear. On the first run just finish.', 's-rank'],
  ],
  delta: [
    ['Pick New Style and Normal', 'New Style plays like a game of today, and you can change it later. The difficulty stays for the whole run.', 'styles'],
    ['Watch the number', 'The percentage beside your health says how well you blend in. Lie down, keep still and it climbs.', 'camo'],
    ['Walk', 'Running is loud. Move slowly when a guard is close.', 'run'],
    ['Eat, and treat every wound', 'Food fills STAMINA, and that heals you. An open wound keeps your health bar short.', 'food'],
    ['Put bosses to sleep', 'Empty their STAMINA with the Mk22 instead of shooting them, and each one leaves you an outfit.', 'bosses'],
    ['Shoot the first frog you hear', 'There is one in nearly every area, and the first five are gone after the first mission.', 'frog'],
  ],
};

/** New ways to play it again. Our own ideas, so there is no prize for them. */
export const DARES: Record<Which, readonly Dare[]> = {
  v: [
    { name: 'Only what you find', img: at('bag'), hard: 'Hard', rules: 'Land with no guns at all. Everything you use has to come from a guard or a crate.' },
    { name: 'Box man', img: at('box'), hard: 'Medium', rules: 'Clear one outpost without ever standing up outside your cardboard box.' },
    { name: 'No binoculars', img: at('binos'), hard: 'Medium', rules: 'Mark nobody for a whole mission. Use your eyes and ears.' },
    { name: 'The whole post, asleep', img: at('balloon'), hard: 'Medium', rules: 'Send home every guard of one guard post before anyone wakes up.' },
    { name: 'Water only', img: at('water'), hard: 'Hard', rules: 'Take the Water Pistol and nothing else that shoots. Radios and cameras hate it.' },
    { name: 'On four legs', img: at('horse'), hard: 'Easy', rules: 'Never sit in the helicopter for an evening. D-Horse, trucks and the box have to do.' },
  ],
  delta: [
    { name: 'One outfit', img: at('jacket'), hard: 'Medium', rules: 'Pick one camo at the start and never change it, not even on the mountain.' },
    { name: 'Hands only', img: at('hand'), hard: 'Hard', rules: 'No gun between two bosses. CQC, knocking and patience.' },
    { name: 'Hunter', img: at('snake'), hard: 'Easy', rules: 'Eat only what you caught yourself. No Calorie Mates, no noodles.' },
    { name: 'Like in 2004', img: at('styles'), hard: 'Medium', rules: 'Legacy Style from start to end, with the old camera and the old buttons.' },
    { name: 'A frog in every area', img: at('frog'), hard: 'Medium', rules: 'You may not leave an area before its Kerotan and its GA-KO are hit.' },
    { name: 'Nobody saw you', img: at('no-alert'), hard: 'Hard', rules: 'One chapter with no alert. If somebody calls it in, load your save.' },
  ],
};
