import type { Config } from '@react-router/dev/config';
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
    paths: () => pages.map(p => p.path),
    concurrency: 8,
  },
} satisfies Config;
