import type { Config } from '@react-router/dev/config';
import added from './app/legacy/added.json' with { type: 'json' };
import pages from './app/legacy/pages.json' with { type: 'json' };

// A static site: every page is built to its own HTML file at build time
// (good for search engines and a fast first paint), then React takes over
// in the browser. No server runs. Addresses not in the list get the app
// shell and show the not-found page.
export default {
  appDirectory: 'app',
  ssr: false,
  // GitHub Pages serves the repo under /parchrome.com/; set BASE_PATH for that build.
  basename: process.env.BASE_PATH || '/',
  prerender: {
    paths: () => [...pages, ...added].map(p => p.path), // old pages + new React pages (app/legacy/allPages.ts)
    concurrency: 8,
  },
} satisfies Config;
