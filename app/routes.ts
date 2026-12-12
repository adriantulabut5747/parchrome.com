import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  // Rebuilt sections: React draws these pages from their data.
  layout('routes/valorant/layout.tsx', [
    route('valorant/agents', 'routes/valorant/agents.tsx'),
    route('valorant/agents/:slug', 'routes/valorant/agent.tsx'),
  ]),
  // Every other page of today's site (see app/legacy/pages.json): the old
  // markup inside the new shared layout, until its section is rebuilt.
  index('routes/page.tsx', { id: 'home' }),
  route('*', 'routes/page.tsx', { id: 'page' }),
] satisfies RouteConfig;
