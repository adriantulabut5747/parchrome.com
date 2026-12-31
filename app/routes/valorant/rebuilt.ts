// Which Valorant addresses React draws itself: the lobby and the tools (agents and maps have
// their own routes).

/** The lobby (/valorant/) and the single pages, drawn by routes/valorant/tool.tsx. */
export const VALORANT_TOOLS = ['/valorant/sensitivity', '/valorant/ranks', '/valorant/weapons', '/valorant/leaderboard', '/valorant/instalock-roulette', '/valorant/crosshairs', '/valorant/crosshair-gallery', '/valorant/aim-lab', '/valorant/chat-art', '/valorant/chat-art-gallery', '/valorant/player', '/valorant/economy', '/valorant/quiz', '/valorant/skins', '/valorant/teams', '/valorant/lineups', '/valorant/lineup-builder'];

/** The old pages whose stylesheets the Valorant layout loads (once, for all its tabs). */
export const VALORANT_STYLES = ['/valorant/', '/valorant/agents', '/valorant/maps', ...VALORANT_TOOLS];

export function isRebuiltValorant(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/(.)\/$/, '$1');
  return p === '/valorant' || /^\/valorant\/(agents|maps)(\/[a-z0-9-]+)?$/.test(p) || VALORANT_TOOLS.includes(p);
}
