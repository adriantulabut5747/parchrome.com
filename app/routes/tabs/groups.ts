// The pages that are tabs of one shared layout but still show their old page body, by section:
// the layout stays on screen and moving between a section's pages is a tab switch (TabPage.tsx).
// Read from app/legacy/pages.json.

export const TAB_GROUPS: Record<string, string[]> = {
  coc: ["/coc/", "/coc/clan/", "/coc/player/", "/coc/tools/", "/coc/tools/army-maker", "/coc/tools/damage-calculator", "/coc/tools/equipment", "/coc/tools/leaderboards", "/coc/tools/legend-tracker", "/coc/tools/player-tracker", "/coc/tools/slang", "/coc/tools/tier-list", "/coc/tools/walls", "/coc/tools/war-planner", "/coc/town-hall-10/army", "/coc/town-hall-10/layouts", "/coc/town-hall-11/army", "/coc/town-hall-11/layouts", "/coc/town-hall-12/army", "/coc/town-hall-12/layouts", "/coc/town-hall-13/army", "/coc/town-hall-13/layouts", "/coc/town-hall-14/army", "/coc/town-hall-14/layouts", "/coc/town-hall-15/army", "/coc/town-hall-15/layouts", "/coc/town-hall-16/army", "/coc/town-hall-16/layouts", "/coc/town-hall-17/army", "/coc/town-hall-17/layouts", "/coc/town-hall-18/army", "/coc/town-hall-18/layouts", "/coc/town-hall-19/army", "/coc/town-hall-19/layouts", "/coc/town-hall-8/army", "/coc/town-hall-8/layouts", "/coc/town-hall-9/army", "/coc/town-hall-9/layouts"],
  about: ["/about/", "/about/contact", "/about/dmca", "/about/privacy", "/about/support", "/about/terms"],
  articles: ["/articles/", "/articles/coc/", "/articles/coc/base-building", "/articles/coc/best-layouts", "/articles/coc/best-pets", "/articles/coc/clan-games", "/articles/coc/crafted-defenses-season-4", "/articles/coc/equipment-tier-list", "/articles/coc/farming", "/articles/coc/hammer-jam", "/articles/coc/meteorite-builder-skin", "/articles/coc/rushing-meta", "/articles/coc/sixth-builder", "/articles/coc/troop-tier-list", "/articles/coc/upgrade-order", "/articles/minecraft/3x3-piston-door", "/articles/minecraft/first-hardcore-world", "/articles/minecraft/returning-player", "/articles/valorant/economy", "/articles/valorant/ranked", "/articles/valorant/first-agent", "/articles/mobile-legends/gold-lane", "/articles/mobile-legends/exp-lane", "/articles/mobile-legends/mid-lane", "/articles/mobile-legends/jungle", "/articles/mobile-legends/roam", "/articles/call-of-duty-mobile/diamond-camo", "/articles/genshin-impact/resin"],
  home: ["/"],
};

const norm = (p: string) => p.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
const GROUP_OF = new Map(Object.entries(TAB_GROUPS).flatMap(([g, ps]) => ps.map(p => [norm(p), g] as const)));

/** Which section an address is a tab of, if any. */
export const tabGroup = (pathname: string) => GROUP_OF.get(norm(pathname));
