// Which Genshin Impact addresses React draws itself. Pages join this list as they're rebuilt;
// the rest still come from phase 1 (the old page inside the new layout).
import slugs from '../../data/genshin/character-slugs.json';

export const GI = '/genshin-impact';

/** The single pages under the lobby, drawn by routes/gi/tool.tsx. */
export const GI_PAGES = [
  'database',
  'events',
  'tools',
  'codes',
  'glossary',
  'banners',
  'abyss',
  'all-events',
  'timers',
  'reactions',
  'artifacts',
  'farm',
  'characters',
  'nations',
  'reruns',
  'artifact-scorer',
  'weapons',
  'tier-list',
  'birthdays',
  'achievements',
  'enemies',
  'wish-simulator',
  'player',
].map(p => `${GI}/${p}`);

/** The character pages (routes/gi/character.tsx), one per slug. */
export const GI_CHARACTERS: string[] = slugs;

/** The old pages whose stylesheets the Genshin layout loads (once, for all its tabs). */
export const GI_STYLES = [GI + '/', ...GI_PAGES, `${GI}/characters/${slugs[0]}`];

export function isRebuiltGi(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '').replace(/(.)\/$/, '$1');
  return p === GI || GI_PAGES.includes(p) || (p.startsWith(GI + '/characters/') && GI_CHARACTERS.includes(p.slice(GI.length + 12)));
}
