// Every page the site builds: the old site's pages (pages.json, written by scripts/import-old-site.mjs,
// never edited by hand) plus the pages that are new in React (added.json). A new page borrows the
// layout settings of an old page in its section ("from": top bar, sidebar, stylesheets), with its own
// address, title and description, and no old body; a guide also names the article scripts it runs.
import added from './added.json';
import pages from './pages.json';
import type { LegacyPage } from './types';

const old = pages as LegacyPage[];

const all: LegacyPage[] = [...old];
const build = ({ from, ...own }: { from: string; path: string }): LegacyPage => {
  const base = all.find(p => p.path === from);
  if (!base) throw new Error(`added.json: ${own.path} borrows from ${from}, which is not in pages.json or above it in added.json`);
  return { ...base, scripts: [], jsonLd: [], contentFile: null, extrasFile: null, ...own } as LegacyPage;
};
for (const p of added) all.push(build(p));

/**
 * An article is in its game's menu too: this is what it wears there (AppShell picks the side). It takes the game's phone
 * bar and More sheet, and its phone trail turns round: "Articles > Valorant > Ranked" is "Valorant > Articles > Ranked".
 */
const inItsGame = (page: LegacyPage): LegacyPage => {
  const game = page.path.match(/^\/articles\/([^/]+)\/[^/]+$/)?.[1];
  if (!game) return page;
  const lobby = all.find(p => p.path === `/${game}/`);
  if (!lobby?.secondary || !page.secondary) throw new Error(`${page.path}: no top bar, or no /${game}/ page to take one from`);
  const { bottom, more } = lobby;
  const icon = lobby.secondary.leftHtml.match(/<img src="([^"]+)"/)![1];
  const leftHtml = page.secondary.leftHtml.replace('/icons/articles.svg', icon)
    .replace(/<a href="\/articles\/">Articles<\/a>(.*?)<a [^>]*>([^<]*)<\/a>/gs, `<a href="/${game}/">$2</a>$1<a>Articles</a>`);
  return {
    ...page,
    scripts: more?.selfBuilt ? [...page.scripts, { src: '/coc-more.js' }] : page.scripts, // fills the Clash of Clans sheet
    inGame: { gameNav: game, bottom, more, secondary: { ...page.secondary, leftHtml } },
  };
};

export const ALL_PAGES: LegacyPage[] = all.map(inItsGame);
