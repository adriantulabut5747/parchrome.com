// Which Call of Duty: Mobile addresses React draws itself: all eight of
// today's CODM pages. The lobby's links to pages that don't exist yet
// (sensitivity, HUD settings) still load as pages and land on the 404.

export const CODM = '/call-of-duty-mobile';

/** The single pages under the lobby, drawn by routes/codm/tool.tsx. */
export const CODM_PAGES = ['loadouts', 'attachments', 'tools', 'bot-checker', 'color-codes', 'gun-stats', 'season'].map(p => `${CODM}/${p}`);

/** The old pages whose stylesheets the CODM layout loads (once, for all its tabs). */
export const CODM_STYLES = [CODM + '/', ...CODM_PAGES];

export function isRebuiltCodm(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '').replace(/(.)\/$/, '$1');
  return p === CODM || CODM_PAGES.includes(p);
}
