// Every page the site builds: the old site's pages (pages.json, written by scripts/import-old-site.mjs,
// never edited by hand) plus the pages that are new in React (added.json). A new page borrows the
// layout settings of an old page in its section ("from": top bar, sidebar, stylesheets), with its own
// address, title and description, and no old body; a guide also names the article scripts it runs.
import added from './added.json';
import pages from './pages.json';
import type { LegacyPage } from './types';

const old = pages as LegacyPage[];

export const ALL_PAGES: LegacyPage[] = [
  ...old,
  ...added.map(({ from, ...own }) => {
    const base = old.find(p => p.path === from);
    if (!base) throw new Error(`added.json: ${own.path} borrows from ${from}, which is not in pages.json`);
    return { ...base, scripts: [], jsonLd: [], contentFile: null, extrasFile: null, ...own } as LegacyPage;
  }),
];
