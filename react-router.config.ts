import type { Config } from '@react-router/dev/config';
import fs from 'node:fs';

// Read each time, not imported: a running dev server keeps an imported list, so adding a page broke every page until a restart.
const list = (file: string): { path: string }[] => JSON.parse(fs.readFileSync(`app/legacy/${file}.json`, 'utf8'));

// A static site: every page is built to its own HTML file at build time
// (good for search engines and a fast first paint), then React takes over
// in the browser. No server runs. Addresses not in the list get the app
// shell and show the not-found page.
/** Assassin's Creed: each game's own pages.json, and its Resources, Tools and Archive once they hold a page (sections/ac/pages.ts). */
const from = (dir: string, at = dir) => {
  const pages: { slug: string; group: string }[] = JSON.parse(fs.readFileSync(`app/sections/${dir}/pages.json`, 'utf8'));
  return [...new Set(pages.map(p => p.group.toLowerCase() + '/')), ...pages.map(p => p.slug)].map(p => ({ path: `/${at}/${p}` }));
};
const ac = () => ['black-flag', 'shadows', 'mirage', 'valhalla', 'odyssey'].flatMap(g => from('ac/' + g, 'assassins-creed/' + g));
/** GTA IV and San Andreas, the same way (sections/gta/pages.ts). */
const gta = () => ['gta-4', 'gta-san-andreas'].flatMap(g => from(g));
/** Horizon, the same way (sections/hz/pages.ts). */
const hz = () => ['forbidden-west', 'zero-dawn'].flatMap(g => from('hz/' + g, 'horizon/' + g));

export default {
  appDirectory: 'app',
  ssr: false,
  // GitHub Pages serves the repo under /parchrome.com/; set BASE_PATH for that build.
  basename: process.env.BASE_PATH || '/',
  prerender: {
    paths: () => [...list('pages'), ...list('added'), ...ac(), ...gta(), ...hz()].map(p => p.path), // old pages + new React pages (app/legacy/allPages.ts)
    concurrency: 4, // pages share one thread and get 10 seconds each: at 8, a busy computer ran out of time and the build failed
  },
} satisfies Config;
