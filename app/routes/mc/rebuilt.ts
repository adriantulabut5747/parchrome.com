// Which Minecraft addresses React draws itself. Pages join this list as they're rebuilt;
// the rest still come from phase 1 (the old page inside the new layout).

export const MC = '/minecraft';

/** The rebuilt pages, drawn by routes/mc/tool.tsx. */
export const MC_PAGES = [
  'tools',
  'java',
  'tools/anvil',
  'tools/repair',
  'tools/circle',
  'tools/coordinates',
  'tools/beacon',
  'tools/armor',
  'tools/potion',
  'tools/color-codes',
  'tools/tellraw',
  'tools/book',
  'tools/sign',
  'tools/motd',
  'tools/enchanted-item',
  'tools/firework',
  'tools/banner',
  'tools/skin-editor',
  'tools/skin-lookup',
  'tools/seed-map',
  'tools/mob',
  'tools/recipes',
  'tools/villager',
  'tools/ores',
  'tools/selector',
  'tools/xp',
  'java/commands',
  'java/resource-packs',
  'java/shaders',
  'java/mods',
  'java/data-packs',
  'java/seeds',
  'java/worlds',
  'java/hcpc',
].map(p => `${MC}/${p}`);

/** The old pages whose stylesheets the Minecraft layout loads (once, for all its tabs). */
export const MC_STYLES = [MC + '/', ...MC_PAGES];

export function isRebuiltMc(pathname: string): boolean {
  const p = pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '').replace(/(.)\/$/, '$1');
  return p === MC || MC_PAGES.includes(p);
}
