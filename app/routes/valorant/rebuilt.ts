// Which Valorant addresses React draws itself so far. Everything else still
// comes from routes/page.tsx (the old markup) and loads as a page.

/** Single pages, drawn by routes/valorant/tool.tsx. */
export const VALORANT_TOOLS = ['/valorant/sensitivity', '/valorant/ranks'];

/** The old pages whose stylesheets the Valorant layout loads (once, for all its tabs). */
export const VALORANT_STYLES = ['/valorant/agents', '/valorant/maps', ...VALORANT_TOOLS];

export function isRebuiltValorant(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/(.)\/$/, '$1');
  return /^\/valorant\/(agents|maps)(\/[a-z0-9-]+)?$/.test(p) || VALORANT_TOOLS.includes(p);
}
