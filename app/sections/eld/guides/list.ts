// The guides with a page of their own, and the eleven boss fights inside the Bosses page. A guide's title and line live here only.
import type { GuideCard } from '~/sections/aaa';

export type Entry = readonly [slug: string, title: string, sub: string, pic: string];
export const GUIDES: readonly Entry[] = [
  ['levels', 'Level calculator', 'Every stat, and the runes for the level you want', 'rider'],
  ['blessings', 'Scadutree Blessings', 'The levels of the expansion, and how many for each boss', 'castle'],
  ['flasks', 'Flasks and the Wondrous Physick', 'More drinks, stronger drinks, and the best mix', 'jars'],
  ['spirit-ashes', 'Spirits that fight for you', 'How to call them, and the best eight', 'fire-spirit'],
  ['great-runes', 'Great Runes and Rune Arcs', 'What each rune gives, and where to light it', 'grace-menu'],
  ['status-effects', 'Bleed, frost, rot and the rest', 'What each one does, and the cure', 'perfumer'],
  ['co-op', 'Play with a friend', 'The game’s own signs, who you can meet, and the co-op mod', 'troll'],
  ['missables', 'Everything you can miss', 'What to do before each point of no return', 'melina'],
  ['tarnished-pack', 'Everything in the Tarnished Pack', 'Each new weapon, armor set and look for Torrent', 'gravebirds'],
];
/** Each guide's own game icon in the banner, and the picture beside its short answer. A number is an item's picture, a word is one in public/aaa/elden-ring/nav/. */
export const SIGNS: Record<string, readonly [banner: string, lead: number | string]> = { levels: ['levels', 18000], margit: ['stormveil', 597], godrick: ['godrick', 104], radahn: ['radahn', 5], 'fire-giant': ['fire-giant', 65], 'godskin-duo': ['godskin-duo', 69], maliketh: ['maliketh', 94], malenia: ['malenia', 71], placidusax: ['placidusax', 18520], blessings: ['blessings', 'church'], messmer: ['messmer', 'fragment'], bayle: ['bayle', 3802], 'last-dlc-boss': ['last-boss', 'fragment'], flasks: ['flasks', 408], 'spirit-ashes': ['spirit-ashes', 117], 'status-effects': ['status', 68], 'great-runes': ['tower', 3078], 'co-op': ['co-op', 'flag'], missables: ['missables', 'forge'], 'tarnished-pack': ['tarnished-pack', 3900], };
/** The eleven fights most players get stuck on, in the order you meet them. */
export const FIGHTS: Record<string, string> = { margit: 'Margit', godrick: 'Godrick', radahn: 'Starscourge Radahn', 'fire-giant': 'Fire Giant', 'godskin-duo': 'Godskin Duo', maliketh: 'Maliketh', malenia: 'Malenia', placidusax: 'Placidusax', messmer: 'Messmer', bayle: 'Bayle', 'last-dlc-boss': 'The last boss of the expansion' };
/** The fights told move by move on the Bosses page, by the boss's pin. */
export const BEAT: Record<string, string> = { b10000850: 'margit', b10000800: 'godrick', b1252380800: 'radahn', b1052520800: 'fire-giant', b13000850: 'godskin-duo', b13000800: 'maliketh', b15000800: 'malenia', b13000830: 'placidusax', b21010800: 'messmer', b2054390800: 'bayle', b20010800: 'last-dlc-boss' };
export const find = (slug: string) => GUIDES.find(g => g[0] === slug)!;
export const card = ([slug, title, sub, pic]: Entry): GuideCard => ({ href: '/elden-ring/guides/' + slug, title, sub, img: `/aaa/elden-ring/photos/${pic}-s.webp` });
