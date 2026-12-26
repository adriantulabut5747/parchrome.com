// Which Clash Royale addresses React draws itself: every page of the game.

export const CR = '/clash-royale';

/** The single pages under the lobby, drawn by routes/cr/tool.tsx. */
export const CR_PAGES = ['decks', 'cards', 'deck-builder', 'leaderboard', 'deck-check', 'deck-roulette', 'elixir-trainer'].map(p => `${CR}/${p}`);

/** The old pages whose stylesheets the Clash Royale layout loads (once, for all its tabs). */
export const CR_STYLES = [CR + '/', ...CR_PAGES];

export function isRebuiltCr(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '').replace(/(.)\/$/, '$1');
  return p === CR || CR_PAGES.includes(p);
}
