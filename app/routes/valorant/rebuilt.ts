// Which Valorant addresses React draws itself so far. Everything else still
// comes from routes/page.tsx (the old markup) and loads as a page.

/** The lobby (/valorant/) and the single pages, drawn by routes/valorant/tool.tsx. */
export const VALORANT_TOOLS = ['/valorant/sensitivity', '/valorant/ranks', '/valorant/weapons', '/valorant/leaderboard', '/valorant/instalock-roulette', '/valorant/crosshairs', '/valorant/crosshair-gallery', '/valorant/chat-art', '/valorant/chat-art-gallery', '/valorant/player'];

/** The old pages whose stylesheets the Valorant layout loads (once, for all its tabs). */
export const VALORANT_STYLES = ['/valorant/', '/valorant/agents', '/valorant/maps', ...VALORANT_TOOLS];

export function isRebuiltValorant(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/(.)\/$/, '$1');
  return p === '/valorant' || /^\/valorant\/(agents|maps)(\/[a-z0-9-]+)?$/.test(p) || VALORANT_TOOLS.includes(p);
}
