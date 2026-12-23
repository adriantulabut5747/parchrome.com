// Which Mobile Legends addresses React draws: the lobby and its tool pages (routes/ml/tool.tsx).

export const ML = '/mobile-legends';
export const ML_PAGES = ['hero-stats', 'tier-list', 'counter-picks', 'draft-helper', 'hero-builds', 'm8'].map(p => `${ML}/${p}`);

export function isRebuiltMl(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '').replace(/(.)\/$/, '$1');
  return p === ML || ML_PAGES.includes(p);
}
