// The guides, in the order the hub shows them. A guide's title and line live here only.
import type { GuideCard } from '~/sections/aaa';

export type Entry = readonly [slug: string, title: string, sub: string, pic: string];
/** Read these first. */
export const START: readonly Entry[] = [
  ['first-hours', 'Your first five hours', 'Where to go first, and what to pick up on the way', 'erdtree'],
  ['common-mistakes', 'Twelve mistakes new players make', 'Each one with the easy fix', 'black-knight'],
  ['hidden-mechanics', 'What the game never tells you', 'Stance, sneak hits, rain, and other hidden rules', 'ant-cave'],
  ['levels', 'Where your levels should go', 'Every stat, and the runes for the level you want', 'rider'],
];
/** Where players stop, by the share of Steam players who got past it. */
export const HARD: readonly Entry[] = [
  ['margit', 'How to beat Margit', 'The first wall. 3 in 10 players never get past it', 'stormveil'],
  ['godrick', 'How to beat Godrick', 'The lord of Stormveil and his dragon arm', 'godrick'],
  ['radahn', 'How to beat Starscourge Radahn', 'Open the festival, ride, and call everyone', 'sunset-duel'],
  ['fire-giant', 'How to beat the Fire Giant', 'The ankle first, then the hands', 'giant'],
  ['godskin-duo', 'How to beat the Godskin Duo', 'Two fighters, one health bar', 'feast-hall'],
  ['maliketh', 'How to beat Maliketh', 'The black blade that eats your health', 'raya-lucaria'],
  ['malenia', 'How to beat Malenia', 'The hardest fight in the main game', 'duel'],
  ['placidusax', 'How to find and beat Placidusax', 'A dragon most players never see', 'leap'],
  ['blessings', 'Scadutree Blessings', 'The levels of the expansion, and how many for each boss', 'castle'],
  ['messmer', 'How to beat Messmer', 'Fire, spears and snakes', 'forge'],
  ['bayle', 'How to beat Bayle', 'The dragon on top of the mountain', 'black-sun'],
  ['last-dlc-boss', 'The last boss of the expansion', 'The fight that stops most players', 'horned'],
];
/** What makes a character stronger. */
export const GROW: readonly Entry[] = [
  ['farming', 'The best places to farm runes', 'Early, middle and late', 'carriage'],
  ['flasks', 'Flasks and the Wondrous Physick', 'More drinks, stronger drinks, and the best mix', 'jars'],
  ['spirit-ashes', 'Spirits that fight for you', 'How to call them, and the best eight', 'fire-spirit'],
  ['great-runes', 'Great Runes and Rune Arcs', 'What each rune gives, and where to light it', 'grace-menu'],
];
export const MORE: readonly Entry[] = [
  ['status-effects', 'Bleed, frost, rot and the rest', 'What each one does, and the cure', 'perfumer'],
  ['co-op', 'Play with a friend', 'The game’s own signs, who you can meet, and the co-op mod', 'troll'],
  ['hidden-places', 'Six hidden places', 'Whole areas you can miss, and the way in', 'crystal-cave'],
  ['missables', 'Everything you can miss', 'What to do before each point of no return', 'melina'],
  ['coming-back', 'Coming back to Elden Ring', 'The story so far, your buttons, and where to pick up', 'sun-leap'],
  ['dlc-start', 'Start Shadow of the Erdtree', 'What opens it, and what to do first', 'wanderer'],
  ['tarnished-pack', 'Everything in the Tarnished Pack', 'Each new weapon, armor set and look for Torrent', 'gravebirds'],
  ['new-game-plus', 'New Game Plus', 'What you keep, what you lose, and when to start it', 'volcano-manor'],
  ['fastest-100', 'The fastest way to 100%', 'All 42 achievements in one playthrough', 'nights-cavalry'],
];
/** Each guide's own game icon in the banner, and the picture beside its short answer. A number is an item's picture, a word is one in public/aaa/elden-ring/nav/. */
export const SIGNS: Record<string, readonly [banner: string, lead: number | string]> = { 'first-hours': ['church', 3900], 'common-mistakes': ['stake', 'grace'], 'hidden-mechanics': ['hidden-rules', 65], levels: ['levels', 18000], margit: ['stormveil', 597], godrick: ['godrick', 104], radahn: ['radahn', 5], 'fire-giant': ['fire-giant', 65], 'godskin-duo': ['godskin-duo', 69], maliketh: ['maliketh', 94], malenia: ['malenia', 71], placidusax: ['placidusax', 18520], blessings: ['blessings', 'church'], messmer: ['messmer', 'fragment'], bayle: ['bayle', 3802], 'last-dlc-boss': ['last-boss', 'fragment'], farming: ['farming', 'palace'], flasks: ['flasks', 408], 'spirit-ashes': ['spirit-ashes', 117], 'status-effects': ['status', 68], 'great-runes': ['tower', 3078], 'co-op': ['co-op', 'flag'], 'hidden-places': ['hidden-places', 'portal'], missables: ['missables', 'forge'], 'coming-back': ['hold', 'grace'], 'dlc-start': ['dlc-start', 168], 'tarnished-pack': ['tarnished-pack', 3900], 'new-game-plus': ['new-game-plus', 'stone'], 'fastest-100': ['fastest-100', 'missables'] };
/** The fights with a guide of their own, by the boss's pin. */
export const BEAT: Record<string, string> = { b10000850: 'margit', b10000800: 'godrick', b1252380800: 'radahn', b1052520800: 'fire-giant', b13000850: 'godskin-duo', b13000800: 'maliketh', b15000800: 'malenia', b13000830: 'placidusax', b21010800: 'messmer', b2054390800: 'bayle', b20010800: 'last-dlc-boss' };
export const GUIDES = [...START, ...HARD, ...GROW, ...MORE];
export const find = (slug: string) => GUIDES.find(g => g[0] === slug)!;
export const card = ([slug, title, sub, pic]: Entry): GuideCard => ({ href: '/elden-ring/guides/' + slug, title, sub, img: `/aaa/elden-ring/photos/${pic}-s.webp` });
