// Which game each tool and guide is for, so a lobby and the lists show only that game's. Pages that aren't here are for both.
import { gameNav } from '~/shell/nav';
import { HOME, MG, type Which } from './core';

const T = HOME + '/tools/';
const ONE: Record<string, Which> = {
  [T + 'bosses']: 'delta', [T + 'radio']: 'delta', [T + 'camo']: 'delta', [T + 'food']: 'delta', [T + 'styles']: 'delta',
  [T + 's-rank']: 'v', [T + 'unlocks']: 'v', [T + 'gear']: 'v',
};
const rows = (group: string) => (gameNav[MG]?.groups ?? []).find(g => g.name === group)?.pages.filter(p => p.link && !p.soon) ?? [];
/** The tools of the other game: what <ToolIndex skip> leaves out. */
export const notFor = (w: Which) => rows('Tools').map(p => p.link!).filter(l => ONE[l] && ONE[l] !== w);
export const hasTools = () => rows('Tools').length > 0;
/** The banner's two keys: only pages that are built. */
export const heroKeys = () => [...(hasTools() ? [['Browse tools', T] as const] : []), ...((gameNav[MG]?.groups ?? []).some(g => g.name === 'Map') ? [['Open the map', HOME + '/map'] as const] : [['About the game', '#facts'] as const])];
/** A tool page that is built: a pin or a card links only to those. */
export const isTool = (href: string) => !href.startsWith(T) || rows('Tools').some(p => p.link === href.split(/[?#]/)[0]);
export const isLive = (href: string) => rows('Guides').some(p => p.link === href);
