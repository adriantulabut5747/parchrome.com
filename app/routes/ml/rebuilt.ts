// Which Mobile Legends addresses React draws: the lobby, its tool pages (routes/ml/tool.tsx), the items (items.tsx), the emblems (emblems.tsx), the skins (skins.tsx), the battle spells and the heroes' pages (hero.tsx).

export const ML = '/mobile-legends', ML_SPELLS = ML + '/battle-spells'; // spells.tsx: it brings its own data
export const ML_PAGES = ['hero-stats', 'tier-list', 'counter-picks', 'draft-helper', 'heroes', 'm8', 'rank-tracker', 'strategy-planner', 'win-rate-calculator', 'star-calculator', 'hero-roulette', 'tier-list-maker', 'name-maker', 'codes', 'map', 'ranks'].map(p => `${ML}/${p}`);

export function isRebuiltMl(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '').replace(/(.)\/$/, '$1');
  return p === ML || p === ML_SPELLS || p === ML + '/items' || p === ML + '/emblems' || p === ML + '/skins' || ML_PAGES.includes(p) || /^\/mobile-legends\/heroes\/[a-z0-9-]+$/.test(p);
}
