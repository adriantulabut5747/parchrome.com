// The games the menus list: the featured ones, and the Triple A games that have pages here (their link is the home of a
// section in game-nav.json). A Triple A game without pages stays a "Soon" row.
import sidebarJson from '~/data/sidebar.json';
import { gameNav } from './nav';
import { normalizePage } from './paths';

export interface SideGame { name: string; link: string; icon: string; activePrefix?: string; activeOn?: string[]; card?: { name?: string; tile?: string } }
const side = sidebarJson as unknown as { games: SideGame[]; tripleA: (Omit<SideGame, 'link'> & { link?: string })[] };
const homes = new Set(Object.values(gameNav).map(g => normalizePage(g.home)));

export const FEATURED = side.games;
export const TRIPLE_A = side.tripleA.filter((g): g is SideGame => !!g.link && homes.has(normalizePage(g.link)))
  .map(g => ({ ...g, name: g.card?.name || g.name.replace(/^#\s*/, ''), activePrefix: g.link }));
export const ALL_GAMES: SideGame[] = [...FEATURED, ...TRIPLE_A];
