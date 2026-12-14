import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';
import { CODM_PAGES } from './routes/codm/rebuilt';
import { CR_PAGES } from './routes/cr/rebuilt';
import { MC_PAGES } from './routes/mc/rebuilt';
import { GI_PAGES } from './routes/gi/rebuilt';
import { VALORANT_TOOLS } from './routes/valorant/rebuilt';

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
  layout('routes/cr/layout.tsx', [
    route('clash-royale', 'routes/cr/tool.tsx', { id: 'cr-lobby' }),
    ...CR_PAGES.map(p => route(p.slice(1), 'routes/cr/tool.tsx', { id: 'cr' + p.slice('/clash-royale'.length).replace(/\//g, '-') })),
  ]),
  layout('routes/mc/layout.tsx', [
    route('minecraft', 'routes/mc/tool.tsx', { id: 'mc-lobby' }),
    ...MC_PAGES.map(p => route(p.slice(1), 'routes/mc/tool.tsx', { id: 'mc' + p.slice('/minecraft'.length).replace(/\//g, '-') })),
  ]),
  layout('routes/gi/layout.tsx', [
    route('genshin-impact', 'routes/gi/tool.tsx', { id: 'gi-lobby' }),
    ...GI_PAGES.map(p => route(p.slice(1), 'routes/gi/tool.tsx', { id: 'gi' + p.slice('/genshin-impact'.length).replace(/\//g, '-') })),
    route('genshin-impact/characters/:slug', 'routes/gi/character.tsx', { id: 'gi-character' }),
  ]),
  // Every other page of today's site (see app/legacy/pages.json): the old
  // markup inside the new shared layout, until its section is rebuilt.
  index('routes/page.tsx', { id: 'home' }),
  route('*', 'routes/page.tsx', { id: 'page' }),
] satisfies RouteConfig;
