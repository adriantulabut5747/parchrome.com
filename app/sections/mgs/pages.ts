// Which game each page is for, so a lobby and the lists show only that game's: `only` in game-nav.json. Pages without it are for both.
import { gameNav } from '~/shell/nav';
import { MG } from './core';

const live = () => (gameNav[MG]?.groups ?? []).flatMap(g => g.pages).filter(p => p.link && !p.soon);
/** The pages of the other game: what <ToolIndex skip> leaves out. */
export const notFor = (w: string) => live().filter(p => p.only && p.only !== w).map(p => p.link!);
/** A page that is built: a pin or a card links only to those. */
export const isTool = (href: string) => live().some(p => p.link === href.split(/[?#]/)[0]);
