// Which Tekken addresses React draws: Discover, the tools, Tekken 8's fighters (/tekken/fighters/<id>) and Tekken 7's (/tekken/7/<id>).

export const TEKKEN = '/tekken';
/** Every tool page, in the order of the menu. Each needs its component in tool.tsx, its row in game-nav.json and its entry in legacy/added.json. */
export const TEKKEN_PAGES = ['fighters', 'frame-data', 'ranks', 'stages', 'glossary', 'combo-maker', 'notation', 'punish-finder', 'combos', 'frame-quiz', 'electric-trainer', 'random', 'matchup', 'win-rates', 'player', 'leaderboards', 'tier-list'];

export function isRebuiltTekken(pathname: string): boolean {
  const page = pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '').replace(/(.)\/$/, '$1');
  return page === TEKKEN || TEKKEN_PAGES.includes(page.slice(TEKKEN.length + 1)) || /^\/tekken\/(fighters|7)\/[a-z0-9-]+$/.test(page);
}
