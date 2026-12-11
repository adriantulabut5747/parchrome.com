import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  // Every page of today's site (see app/legacy/pages.json). Rebuilt sections
  // get their own routes above these.
  index('routes/page.tsx', { id: 'home' }),
  route('*', 'routes/page.tsx', { id: 'page' }),
] satisfies RouteConfig;
