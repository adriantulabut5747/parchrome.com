// The games the menus list: the featured ones, and the Triple A games that have pages here (their link is the home of a
// section in game-nav.json). A Triple A game without pages stays a "Soon" row.
import sidebarJson from '~/data/sidebar.json';
import { gameNav } from './nav';
import { normalizePage } from './paths';
import type { SeriesGame } from './series';

export interface SideGame { name: string; link: string; icon: string; /** The addresses it is on for, where they are not all under its link. */ activePrefix?: string | string[]; activeOn?: string[]; card?: { name?: string; tile?: string } }
const side = sidebarJson as unknown as { games: SideGame[]; tripleA: (Omit<SideGame, 'link'> & { link?: string })[] };
const homes = new Set(Object.values(gameNav).map(g => normalizePage(g.home)));

export const FEATURED = side.games;
export const TRIPLE_A = side.tripleA.filter((g): g is SideGame => !!g.link && homes.has(normalizePage(g.link)))
  .map(g => ({ ...g, name: g.card?.name || g.name.replace(/^#\s*/, ''), activePrefix: g.activePrefix ?? g.link }));
export const ALL_GAMES: SideGame[] = [...FEATURED, ...TRIPLE_A];

/** Each game's wide picture: strips/<the game's folder>.webp, or <folder>-<game>.webp for one of a series. */
const STRIPS = import.meta.glob<string>('./strips/*.webp', { eager: true, query: '?url', import: 'default' });
export const strip = (link: string, of?: SeriesGame) => { const name = `./strips/${link.replaceAll('/', '')}`; return STRIPS[`${name}-${of?.id}.webp`] ?? STRIPS[name + '.webp']; };
