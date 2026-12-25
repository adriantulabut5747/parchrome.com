import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';
import { CODM_PAGES } from './routes/codm/rebuilt';
import { CR_PAGES } from './routes/cr/rebuilt';
import { MC_PAGES } from './routes/mc/rebuilt';
import { GI_PAGES } from './routes/gi/rebuilt';
import { ML_PAGES } from './routes/ml/rebuilt';
import { VALORANT_TOOLS } from './routes/valorant/rebuilt';
import { TAB_GROUPS } from './routes/tabs/groups';

const tabFile = (p: string) => 'routes/tabs/pages/' + (p === '/' ? 'index' : p.slice(1).replace(/\/$/, '/index').replace(/\//g, '__')) + '.tsx';

export default [
  // Rebuilt sections: React draws these pages from their data.
  layout('routes/valorant/layout.tsx', [
    route('valorant', 'routes/valorant/tool.tsx', { id: 'valorant-lobby' }),
    route('valorant/agents', 'routes/valorant/agents.tsx'),
    route('valorant/agents/:slug', 'routes/valorant/agent.tsx'),
    route('valorant/maps', 'routes/valorant/maps.tsx'),
    route('valorant/maps/:slug', 'routes/valorant/map.tsx'),
    ...VALORANT_TOOLS.map(p => route(p.slice(1), 'routes/valorant/tool.tsx', { id: 'valorant-tool' + p.replace(/\//g, '-') })),
  ]),
  layout('routes/codm/layout.tsx', [
    route('call-of-duty-mobile', 'routes/codm/tool.tsx', { id: 'codm-lobby' }),
    ...CODM_PAGES.map(p => route(p.slice(1), 'routes/codm/tool.tsx', { id: 'codm' + p.slice('/call-of-duty-mobile'.length).replace(/\//g, '-') })),
  ]),
  layout('routes/mgs/layout.tsx', [
    route('metal-gear', 'routes/mgs/lobby.tsx', { id: 'mgs-lobby' }),
  ]),
  layout('routes/cr/layout.tsx', [
    route('clash-royale', 'routes/cr/tool.tsx', { id: 'cr-lobby' }),
    ...CR_PAGES.map(p => route(p.slice(1), 'routes/cr/tool.tsx', { id: 'cr' + p.slice('/clash-royale'.length).replace(/\//g, '-') })),
  ]),
  layout('routes/mc/layout.tsx', [
    route('minecraft', 'routes/mc/tool.tsx', { id: 'mc-lobby' }),
    ...MC_PAGES.map(p => route(p.slice(1), 'routes/mc/tool.tsx', { id: 'mc' + p.slice('/minecraft'.length).replace(/\//g, '-') })),
  ]),
  layout('routes/ml/layout.tsx', [
    route('mobile-legends', 'routes/ml/lobby.tsx', { id: 'ml-lobby' }),
    ...ML_PAGES.map(p => route(p.slice(1), 'routes/ml/tool.tsx', { id: 'ml' + p.slice('/mobile-legends'.length).replace(/\//g, '-') })),
    route('mobile-legends/battle-spells', 'routes/ml/spells.tsx', { id: 'ml-battle-spells' }),
    route('mobile-legends/items', 'routes/ml/items.tsx', { id: 'ml-items' }),
    route('mobile-legends/emblems', 'routes/ml/emblems.tsx', { id: 'ml-emblems' }),
    route('mobile-legends/skins', 'routes/ml/skins.tsx', { id: 'ml-skins' }),
    route('mobile-legends/heroes/:slug', 'routes/ml/hero.tsx', { id: 'ml-hero' }),
  ]),
  layout('routes/tekken/layout.tsx', [
    route('tekken', 'routes/tekken/lobby.tsx', { id: 'tekken-lobby' }),
    route('tekken/fighters/:slug', 'routes/tekken/fighter.tsx'),
  ]),
  layout('routes/gta-5/layout.tsx', [
    route('gta-5', 'routes/gta-5/lobby.tsx', { id: 'gta-5-lobby' }),
    route('gta-5/map', 'routes/gta-5/map.tsx', { id: 'gta-5-map' }),
    route('gta-5/tools', 'routes/gta-5/tools/index.tsx', { id: 'gta-5-tools' }),
    route('gta-5/tools/cheats', 'routes/gta-5/tools/cheats.tsx', { id: 'gta-5-cheats' }),
    route('gta-5/tools/heists', 'routes/gta-5/tools/heists.tsx', { id: 'gta-5-heists' }),
    route('gta-5/tools/stocks', 'routes/gta-5/tools/stocks.tsx', { id: 'gta-5-stocks' }),
    route('gta-5/tools/rare-cars', 'routes/gta-5/tools/rare-cars.tsx', { id: 'gta-5-rare-cars' }),
    route('gta-5/tools/secrets', 'routes/gta-5/tools/secrets.tsx', { id: 'gta-5-secrets' }),
    route('gta-5/tools/murder-mystery', 'routes/gta-5/tools/murder-mystery.tsx', { id: 'gta-5-murder-mystery' }),
    route('gta-5/tools/mods', 'routes/gta-5/tools/mods.tsx', { id: 'gta-5-mods' }),
    route('gta-5/tools/save-check', 'routes/gta-5/tools/save-check.tsx', { id: 'gta-5-save-check' }),
    route('gta-5/tools/can-i-run-it', 'routes/gta-5/tools/can-i-run-it.tsx', { id: 'gta-5-can-i-run-it' }),
    route('gta-5/tools/save-files', 'routes/gta-5/tools/save-files.tsx', { id: 'gta-5-save-files' }),
    route('gta-5/tools/fix', 'routes/gta-5/tools/fix.tsx', { id: 'gta-5-fix' }),
    route('gta-5/tools/items', 'routes/gta-5/tools/items.tsx', { id: 'gta-5-items' }),
    route('gta-5/tools/missions', 'routes/gta-5/tools/missions.tsx', { id: 'gta-5-missions' }),
    route('gta-5/guides', 'routes/gta-5/guides/index.tsx', { id: 'gta-5-guides' }),
    route('gta-5/guides/first-hours', 'routes/gta-5/guides/first-hours.tsx', { id: 'gta-5-g-first-hours' }),
    route('gta-5/guides/tips', 'routes/gta-5/guides/tips.tsx', { id: 'gta-5-g-tips' }),
    route('gta-5/guides/mistakes', 'routes/gta-5/guides/mistakes.tsx', { id: 'gta-5-g-mistakes' }),
    route('gta-5/guides/shortcuts', 'routes/gta-5/guides/shortcuts.tsx', { id: 'gta-5-g-shortcuts' }),
    route('gta-5/guides/money', 'routes/gta-5/guides/money.tsx', { id: 'gta-5-g-money' }),
    route('gta-5/guides/endings', 'routes/gta-5/guides/endings.tsx', { id: 'gta-5-g-endings' }),
    route('gta-5/guides/100-percent', 'routes/gta-5/guides/100-percent.tsx', { id: 'gta-5-g-100-percent' }),
    route('gta-5/guides/collectibles', 'routes/gta-5/guides/collectibles.tsx', { id: 'gta-5-g-collectibles' }),
    route('gta-5/guides/stunt-jumps', 'routes/gta-5/guides/stunt-jumps.tsx', { id: 'gta-5-g-stunt-jumps' }),
    route('gta-5/guides/rampages', 'routes/gta-5/guides/rampages.tsx', { id: 'gta-5-g-rampages' }),
    route('gta-5/guides/stores', 'routes/gta-5/guides/stores.tsx', { id: 'gta-5-g-stores' }),
    route('gta-5/guides/gold-medals', 'routes/gta-5/guides/gold-medals.tsx', { id: 'gta-5-g-gold-medals' }),
    route('gta-5/guides/achievements', 'routes/gta-5/guides/achievements.tsx', { id: 'gta-5-g-achievements' }),
    route('gta-5/guides/epsilon', 'routes/gta-5/guides/epsilon.tsx', { id: 'gta-5-g-epsilon' }),
    route('gta-5/guides/coming-back', 'routes/gta-5/guides/coming-back.tsx', { id: 'gta-5-g-coming-back' }),
  ]),
  layout('routes/eld/layout.tsx', [
    route('elden-ring', 'routes/eld/lobby.tsx', { id: 'elden-ring-lobby' }),
    route('elden-ring/map', 'routes/eld/map.tsx', { id: 'elden-ring-map' }),
    route('elden-ring/tools', 'routes/eld/tools.tsx', { id: 'elden-ring-tools' }),
    route('elden-ring/tools/bosses', 'routes/eld/bosses.tsx', { id: 'elden-ring-tools-bosses' }),
    route('elden-ring/tools/quests', 'routes/eld/quests.tsx', { id: 'elden-ring-tools-quests' }),
    route('elden-ring/tools/puzzles', 'routes/eld/puzzles.tsx', { id: 'elden-ring-tools-puzzles' }),
    route('elden-ring/tools/endings', 'routes/eld/endings.tsx', { id: 'elden-ring-tools-endings' }),
    route('elden-ring/tools/items', 'routes/eld/items.tsx', { id: 'elden-ring-tools-items' }),
    route('elden-ring/tools/weapons', 'routes/eld/weapons.tsx', { id: 'elden-ring-tools-weapons' }),
  ]),
  layout('routes/hk/layout.tsx', [
    route('hollow-knight', 'routes/hk/lobby.tsx', { id: 'hk-lobby' }),
    route('hollow-knight/map', 'routes/hk/map.tsx', { id: 'hk-map' }),
    route('hollow-knight/tools', 'routes/hk/tools.tsx', { id: 'hk-tools' }),
    route('hollow-knight/tools/sea-of-sorrow', 'routes/hk/sea-of-sorrow.tsx', { id: 'hk-sea-of-sorrow' }),
    route('hollow-knight/tools/last-judge', 'routes/hk/last-judge.tsx', { id: 'hk-last-judge' }),
    route('hollow-knight/tools/crests', 'routes/hk/crests.tsx', { id: 'hk-crests' }),
    route('hollow-knight/tools/mods', 'routes/hk/mods.tsx', { id: 'hk-mods' }),
    route('hollow-knight/tools/save-check', 'routes/hk/save-check.tsx', { id: 'hk-save-check' }),
  ]),
  layout('routes/got/layout.tsx', [
    route('ghost-of-tsushima', 'routes/got/lobby.tsx', { id: 'got-lobby' }),
    route('ghost-of-tsushima/map', 'routes/got/map.tsx', { id: 'got-map' }),
    route('ghost-of-tsushima/tools', 'routes/got/tools.tsx', { id: 'got-tools' }),
    route('ghost-of-tsushima/tools/mythic-tales', 'routes/got/tools/mythic-tales.tsx', { id: 'got-tool-mythic-tales' }),
    route('ghost-of-tsushima/tools/shrines', 'routes/got/tools/shrines.tsx', { id: 'got-tool-shrines' }),
    route('ghost-of-tsushima/tools/duels', 'routes/got/tools/duels.tsx', { id: 'got-tool-duels' }),
    route('ghost-of-tsushima/tools/stances', 'routes/got/tools/stances.tsx', { id: 'got-tool-stances' }),
    route('ghost-of-tsushima/tools/armor', 'routes/got/tools/armor.tsx', { id: 'got-tool-armor' }),
    route('ghost-of-tsushima/tools/upgrades', 'routes/got/tools/upgrades.tsx', { id: 'got-tool-upgrades' }),
    route('ghost-of-tsushima/tools/easter-eggs', 'routes/got/tools/easter-eggs.tsx', { id: 'got-tool-easter-eggs' }),
    route('ghost-of-tsushima/tools/legends', 'routes/got/tools/legends.tsx', { id: 'got-tool-legends' }),
    route('ghost-of-tsushima/tools/checklist', 'routes/got/tools/checklist.tsx', { id: 'got-tool-checklist' }),
    route('ghost-of-tsushima/tools/items', 'routes/got/tools/items.tsx', { id: 'got-tool-items' }),
    route('ghost-of-tsushima/tools/fix-my-game', 'routes/got/tools/fix-my-game.tsx', { id: 'got-tool-fix-my-game' }),
    route('ghost-of-tsushima/tools/mods', 'routes/got/tools/mods.tsx', { id: 'got-tool-mods' }),
    route('ghost-of-tsushima/tools/save-check', 'routes/got/tools/save-check.tsx', { id: 'got-tool-save-check' }),
    route('ghost-of-tsushima/tools/save-files', 'routes/got/tools/save-files.tsx', { id: 'got-tool-save-files' }),
    route('ghost-of-tsushima/guides', 'routes/got/guides.tsx', { id: 'got-guides' }),
    route('ghost-of-tsushima/guides/before-you-start', 'routes/got/guides/before-you-start.tsx', { id: 'got-guide-before-you-start' }),
    route('ghost-of-tsushima/guides/first-hours', 'routes/got/guides/first-hours.tsx', { id: 'got-guide-first-hours' }),
    route('ghost-of-tsushima/guides/hidden-tips', 'routes/got/guides/hidden-tips.tsx', { id: 'got-guide-hidden-tips' }),
    route('ghost-of-tsushima/guides/fastest-100', 'routes/got/guides/fastest-100.tsx', { id: 'got-guide-fastest-100' }),
    route('ghost-of-tsushima/guides/lethal', 'routes/got/guides/lethal.tsx', { id: 'got-guide-lethal' }),
    route('ghost-of-tsushima/guides/where-players-stop', 'routes/got/guides/where-players-stop.tsx', { id: 'got-guide-where-players-stop' }),
    route('ghost-of-tsushima/guides/iki-island', 'routes/got/guides/iki-island.tsx', { id: 'got-guide-iki-island' }),
    route('ghost-of-tsushima/guides/common-mistakes', 'routes/got/guides/common-mistakes.tsx', { id: 'got-guide-common-mistakes' }),
    route('ghost-of-tsushima/guides/coming-back', 'routes/got/guides/coming-back.tsx', { id: 'got-guide-coming-back' }),
    route('ghost-of-tsushima/guides/photo-mode', 'routes/got/guides/photo-mode.tsx', { id: 'got-guide-photo-mode' }),
    route('ghost-of-tsushima/guides/new-game-plus', 'routes/got/guides/new-game-plus.tsx', { id: 'got-guide-new-game-plus' }),
    route('ghost-of-tsushima/guides/ghost-weapons', 'routes/got/guides/ghost-weapons.tsx', { id: 'got-guide-ghost-weapons' }),
    route('ghost-of-tsushima/guides/tales-and-allies', 'routes/got/guides/tales-and-allies.tsx', { id: 'got-guide-tales-and-allies' }),
  ]),
  layout('routes/gi/layout.tsx', [
    route('genshin-impact', 'routes/gi/tool.tsx', { id: 'gi-lobby' }),
    ...GI_PAGES.map(p => route(p.slice(1), 'routes/gi/tool.tsx', { id: 'gi' + p.slice('/genshin-impact'.length).replace(/\//g, '-') })),
    route('genshin-impact/characters/:slug', 'routes/gi/character.tsx', { id: 'gi-character' }),
  ]),
  // Clash of Clans, the articles, About and the home page: each section's pages are tabs of
  // its own layout, each page with its own route module (routes/tabs/pages, ~/tabs/TabPage.tsx).
  ...Object.entries(TAB_GROUPS).map(([g, paths]) =>
    layout('routes/tabs/layout.tsx', { id: 'tabs-' + g }, paths.map(p =>
      p === '/' ? index(tabFile(p), { id: 'tab-home' }) : route(p.slice(1), tabFile(p), { id: 'tab' + p.replace(/\/$/, '').replace(/\//g, '-') })))),
  // Any other address: not found.
  route('*', 'routes/notfound.tsx', { id: 'notfound' }),
] satisfies RouteConfig;
