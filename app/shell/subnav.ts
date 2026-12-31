// The second desktop bar (PC only, 971px and wider): the page trail on the
// left and every group of the current section as a tab, each opening a panel
// of picture tiles with all of that group's pages. Built from the same nav
// data as the rest of the shell, so the answer is the same at build time
// (prerendered HTML) and in the browser.
//
// Sources: game-nav.json (game sections with groups, About),
// coc-nav-data.json (Clash of Clans), articles.json (articles by game).

import articlesJson from '~/data/articles.json';
import cocJson from '~/data/coc-nav-data.json';
import { ALL_GAMES } from './games';
import { gameNav, type NavGroup, type NavPage, type NavSection } from './nav';
import { normalizePage, underPrefix } from './paths';
import { gameOn, menuOf, seriesLinks, type SeriesGame, type SeriesLink } from './series';


/** A tile's second line without the tile's own name in front ("Glossary: C6R5…" → "C6R5…"). */
function tidySub(sub: string | undefined, name: string): string | undefined {
  if (!sub || !name) return sub;
  const m = sub.match(/^([^:]{1,40}):\s+(.+)$/);
  const pre = m?.[1].trim().toLowerCase(), nm = name.trim().toLowerCase();
  if (!m || !pre || !(nm === pre || nm.startsWith(pre + ' '))) return sub;
  return m[2].charAt(0).toUpperCase() + m[2].slice(1);
}

export interface SubTile {
  name: string;
  sub?: string;
  href: string | null; // null = coming soon
  img?: string; // picture path
  svg?: string; // inner SVG markup (line icon)
  on: boolean; // the page you're on
}

export interface SubTab {
  key: string;
  name: string;
  href: string | null; // null = the tab only opens its panel
  img?: string;
  svg?: string;
  active: boolean;
  soon: boolean;
  /** The panel under the tab; none for a plain link (Lobby, About pages). */
  panel?: { title: string; allHref?: string; allLabel?: string; tiles: SubTile[] };
}

export interface SubStep { name: string; href: string | null }

export interface SubNav {
  /** The section itself, shown on the left of the top bar. */
  id: { name: string; href: string; img?: string; svg?: string };
  /** In a menu of several games, the one that is on (series.ts). */
  game?: SeriesGame;
  /** Every game of that menu, and where its picture leads. */
  series?: SeriesLink[];
  trail: SubStep[];
  tabs: SubTab[];
  label: string; // the tabs' accessible name
}

interface SidebarGame { name: string; icon?: string; link: string; activePrefix?: string | string[]; activeOn?: string[] }
const articles = articlesJson as unknown as {
  games: Record<string, { name: string; link?: string; icon?: string }>;
  articles: { id: string; game: string; category?: string; title: string; image?: string; status?: string }[];
};
interface CocTh { id: string; label: string; layoutHref: string; armyHref: string; navIcon: string; navArmyIcon: string }
interface CocGuide { id: string; name: string; label?: string; href: string; icon?: string; desc?: string; soon?: boolean; activeOn?: string[]; activePrefix?: string[]; crumbText?: string }
const coc = cocJson as unknown as {
  townhalls: CocTh[];
  guides: CocGuide[];
  primaryNav: Record<string, { href: string; label: string; icon?: string }>;
};

const isSvg = (icon?: string) => !!icon && icon.charAt(0) === '<';
// A few nav entries point at pictures on other sites, which can fail to load.
// The second bar uses a local picture for those instead (the phone nav is left as it is).
const LOCAL_PIC: Record<string, string> = {
  '/genshin-impact/nations': '/images/genshin/nav/nations.webp',
};
const picOrSvg = (p: { img?: string; icon?: string; link?: string }) => {
  if (p.link && LOCAL_PIC[p.link] && /^https?:/.test(p.img ?? p.icon ?? '')) return { img: LOCAL_PIC[p.link] };
  return p.img ? { img: p.img } : isSvg(p.icon) ? { svg: p.icon } : p.icon ? { img: p.icon } : {};
};

function sidebarGame(current: string): SidebarGame | undefined {
  return ALL_GAMES.find(g =>
    underPrefix(current, g.activePrefix) || normalizePage(g.link) === current ||
    (g.activeOn || []).some(l => normalizePage(l) === current) ||
    // Genshin lists only its home; every page lives under its link.
    underPrefix(current, g.link));
}

/** "Raiden Shogun build, best weapons..." -> "Raiden Shogun": the page's own name from its title. */
export function pageNameFromTitle(title: string): string {
  let t = title.split(' | ')[0];
  t = t.split(/[:,(]/)[0];
  t = t.replace(/\s+(build|guide|valorant guide|valorant|stats|profile)\b.*$/i, '');
  return t.trim();
}

/**
 * page: the page's address (normalized), its title, and its nav key
 * (game-nav.json key, or none for Clash of Clans). search: the query string.
 * on: in a menu of several games, the one it is for.
 */
export function buildSubNav(current: string, gameKey: string | null | undefined, title: string, search = '', on?: SeriesGame): SubNav | null {
  if (current === '/' || current === '') return null;
  if (gameKey === 'coc' || underPrefix(current, '/coc')) return cocSubNav(current, title);
  if (!gameKey) return null;
  if (gameKey.startsWith('articles')) return articlesSubNav(current, title);
  const game = on ? menuOf(gameKey, on) : gameNav[gameKey];
  if (!game) return null;
  return game.groups ? groupsSubNav(gameKey, game, current, title, search, on) : pagesSubNav(gameKey, game, current, title);
}

/** Another game's pages, looked at from elsewhere: built as on its home, with nothing marked as the page you're on. */
export function peekSubNav(link: string): SubNav | null {
  const home = normalizePage(link);
  const key = Object.keys(gameNav).find(k => normalizePage(gameNav[k].home) === home), nav = buildSubNav(home, key, '', '', gameOn(key, home));
  return nav && { ...nav, tabs: nav.tabs.map(t => ({ ...t, active: false })) };
}

function identity(current: string, fallback: { name: string; href: string }) {
  const g = sidebarGame(current);
  return {
    id: g ? { name: g.name, href: g.link, img: g.icon } : { name: fallback.name, href: fallback.href, img: '/icons/parchrome-logo.svg' },
  };
}

// ---------- Game sections with groups (Valorant, CODM, Genshin, Minecraft, Clash Royale)

const VIEW_DEFAULTS: Record<string, Record<string, string>> = {
  '/call-of-duty-mobile/loadouts': { mode: 'mp' },
};

function groupsSubNav(key: string, game: NavSection, current: string, title: string, search: string, on?: SeriesGame): SubNav {
  const query = new URLSearchParams(search);
  const defaults = VIEW_DEFAULTS[current] || {};
  const isView = (p: NavPage) => !!p.link && p.link.includes('?');
  const viewMatches = (href: string) => {
    const u = new URL(href, 'http://parchrome.local/');
    if (normalizePage(u.pathname) !== current) return false;
    for (const [k, v] of u.searchParams) if ((query.get(k) || defaults[k] || '').toLowerCase() !== v.toLowerCase()) return false;
    return true;
  };
  const exact = (p: NavPage) => !p.soon && !p.noActive && !!p.link && (isView(p) ? viewMatches(p.link) : normalizePage(p.link) === current);
  const here = (p: NavPage) => exact(p) || (!p.soon && !isView(p) && !!p.activePrefix && underPrefix(current, p.activePrefix));
  // A view row ("SMGs") is the page you're on; its plain page row then isn't.
  const lit = (g: NavGroup, p: NavPage) => here(p) && !(!isView(p) && g.pages.some(o => o !== p && isView(o) && exact(o)));
  const isHub = (g: NavGroup, p: NavPage) => !!g.link && !isView(p) && normalizePage(p.link) === normalizePage(g.link);

  const tabs: SubTab[] = (game.groups || []).map((g, i) => {
    const active = (!!g.link && normalizePage(g.link) === current && !g.pages.length) || g.pages.some(here) ||
      (!!g.link && normalizePage(g.link) === current);
    const rows = g.pages.filter(p => !isHub(g, p));
    const hub = g.pages.find(p => isHub(g, p));
    return {
      key: key + '-' + i,
      name: g.name,
      href: g.link || null,
      ...picOrSvg(g),
      active,
      soon: false,
      panel: rows.length ? {
        title: g.name,
        allHref: g.link || undefined,
        allLabel: g.link ? (hub?.name && hub.name.toLowerCase() !== g.name.toLowerCase() ? hub.name : 'All ' + g.name.toLowerCase()) : undefined,
        tiles: rows.map(p => ({
          name: p.name, sub: tidySub(p.sub || p.desc, p.name), href: p.soon || !p.link ? null : p.link,
          ...picOrSvg(p), on: lit(g, p),
        })),
      } : undefined,
    };
  });

  // Trail: Game > Group > Page (> the item a page shows, like one character).
  const { id: whole } = identity(normalizePage(game.home), { name: game.name, href: game.home }); // an article's address isn't under its game
  const id = on ? { ...whole, name: on.name, img: on.pic } : whole;
  const trail: SubStep[] = [{ name: id.name, href: game.home }];
  for (const g of game.groups || []) {
    const page = g.pages.find(p => lit(g, p)) || g.pages.find(here);
    const onGroup = !!g.link && normalizePage(g.link) === current;
    if (!page && !onGroup) continue;
    if (normalizePage(g.link) === normalizePage(game.home)) break; // the Lobby: the game alone
    if (page && isHub(g, page) || (!page && onGroup)) { trail.push({ name: g.name, href: g.link! }); break; }
    trail.push({ name: g.name, href: g.link || null });
    trail.push({ name: page!.name, href: page!.link! });
    // Deeper than the row itself (a character, an agent, a map): add the page's own name.
    if (!isView(page!) && normalizePage(page!.link) !== current) {
      const name = pageNameFromTitle(title);
      if (name && name.toLowerCase() !== page!.name.toLowerCase()) trail.push({ name, href: current });
    }
    break;
  }
  // A page the nav doesn't list (Minecraft's HCPC): the game, then the page's own name.
  if (trail.length === 1 && current !== normalizePage(game.home)) trail.push({ name: pageNameFromTitle(title), href: current });
  return { id, game: on, series: on && seriesLinks(key, current), trail, tabs, label: id.name + ' pages' };
}

// ---------- Sections with plain pages (About): each page is a tab

function pagesSubNav(key: string, game: NavSection, current: string, title: string): SubNav {
  const pages = game.pages || [];
  const tabs: SubTab[] = pages.map((p, i) => ({
    key: key + '-' + i,
    name: p.name,
    href: p.soon || !p.link ? null : p.link,
    ...picOrSvg(p),
    active: !p.soon && !!p.link && normalizePage(p.link) === current,
    soon: !!p.soon,
  }));
  const { id } = key === 'about'
    ? { id: { name: game.name, href: game.home, img: '/icons/parchrome-logo.svg' } }
    : identity(current, { name: game.name, href: game.home });
  const trail: SubStep[] = [{ name: id.name, href: game.home }];
  const here = pages.find(p => !p.soon && p.link && normalizePage(p.link) === current);
  if (here && normalizePage(here.link) !== normalizePage(game.home)) trail.push({ name: here.name, href: here.link! });
  else if (!here && current !== normalizePage(game.home)) trail.push({ name: pageNameFromTitle(title), href: current });
  return { id, trail, tabs, label: game.name + ' pages' };
}

// ---------- Clash of Clans (its own nav data)

function cocSubNav(current: string, title: string): SubNav {
  const prim = coc.primaryNav;
  const thNum = (t: CocTh) => t.label.slice(2);
  const guideOn = (g: CocGuide) => !g.soon && (normalizePage(g.href) === current ||
    (g.activeOn || []).some(l => normalizePage(l) === current) ||
    (g.activePrefix || []).some(p => underPrefix(current, p)));
  const layoutOn = (t: CocTh) => normalizePage(t.layoutHref) === current;
  const armyOn = (t: CocTh) => normalizePage(t.armyHref) === current;
  const onTools = normalizePage(prim.guides.href) === current || coc.guides.some(guideOn);

  const tabs: SubTab[] = [
    { key: 'coc-home', name: prim.home.label, href: prim.home.href, img: prim.home.icon, active: normalizePage(prim.home.href) === current, soon: false },
    {
      key: 'coc-layouts', name: prim.layouts.label, href: prim.layouts.href, img: prim.layouts.icon,
      active: coc.townhalls.some(layoutOn), soon: false,
      panel: {
        title: 'Base layouts', tiles: coc.townhalls.map(t => ({
          name: 'Town Hall ' + thNum(t), sub: 'Base layouts', href: t.layoutHref, img: t.navIcon, on: layoutOn(t),
        })),
      },
    },
    {
      key: 'coc-armies', name: prim.armies.label, href: prim.armies.href, img: prim.armies.icon,
      active: coc.townhalls.some(armyOn), soon: false,
      panel: {
        title: 'Army comps', tiles: coc.townhalls.map(t => ({
          name: 'Town Hall ' + thNum(t), sub: 'Army comps', href: t.armyHref, img: t.navArmyIcon, on: armyOn(t),
        })),
      },
    },
    {
      key: 'coc-tools', name: prim.guides.label, href: prim.guides.href, img: prim.guides.icon, active: onTools, soon: false,
      panel: {
        title: 'Tools', allHref: prim.guides.href, allLabel: 'All tools',
        tiles: coc.guides.map(g => ({
          name: g.name || g.label || '', sub: tidySub(g.desc, g.name || g.label || ''), href: g.soon ? null : g.href, img: g.icon,
          on: guideOn(g),
        })),
      },
    },
  ];

  const own = groupsSubNav('coc', gameNav.coc, current, title, ''); // its articles, and an article's trail
  tabs.push(...own.tabs);
  if (!underPrefix(current, '/coc')) return { ...own, tabs };

  const { id } = identity(current, { name: 'Clash of Clans', href: '/coc/' });
  const trail: SubStep[] = [{ name: id.name, href: prim.home.href }];
  const th = coc.townhalls.find(t => layoutOn(t) || armyOn(t));
  if (th) {
    const layouts = layoutOn(th);
    trail.push({ name: layouts ? prim.layouts.label : prim.armies.label, href: layouts ? prim.layouts.href : prim.armies.href });
    trail.push({ name: 'Town Hall ' + thNum(th), href: current });
  } else if (onTools) {
    trail.push({ name: prim.guides.label, href: prim.guides.href });
    const g = coc.guides.find(guideOn);
    if (g) {
      trail.push({ name: g.crumbText || g.name, href: g.href });
      if (normalizePage(g.href) !== current) trail.push({ name: pageNameFromTitle(title), href: current });
    }
  }
  return { id, trail, tabs, label: 'Clash of Clans pages' };
}

// ---------- Articles: one tab per game that has articles

function articlesSubNav(current: string, title: string): SubNav {
  const live = articles.articles.filter(a => a.status === 'live' || a.status === 'soon');
  const gameKeys = Object.keys(articles.games).filter(k => live.some(a => a.game === k));
  const folder = (k: string) => (k === 'coc' ? 'coc' : k);
  const hrefOf = (k: string) => articles.games[k].link || '/articles/?game=' + k;
  const articleHref = (a: { id: string; game: string }) => `/articles/${folder(a.game)}/${a.id}`;
  const onArticle = live.find(a => normalizePage(articleHref(a)) === current);
  const gameHere = onArticle?.game || gameKeys.find(k => underPrefix(current, '/articles/' + folder(k)));

  const tabs: SubTab[] = [
    {
      key: 'art-all', name: 'All articles', href: '/articles/',
      svg: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 9h8M8 13h8M8 17h5"/>',
      active: current === '/articles', soon: false,
    },
    ...gameKeys.map(k => {
      const g = articles.games[k];
      const list = live.filter(a => a.game === k);
      return {
        key: 'art-' + k, name: g.name, href: hrefOf(k), img: g.icon, active: gameHere === k, soon: false,
        panel: {
          title: g.name + ' articles', allHref: hrefOf(k), allLabel: 'All ' + list.length,
          tiles: list.map(a => ({ name: a.title, sub: a.category, href: a.status === 'soon' ? null : articleHref(a), img: a.image, on: a === onArticle })),
        },
      };
    }),
  ];
  const g = gameHere ? articles.games[gameHere] : undefined;
  const trail: SubStep[] = [{ name: 'Articles', href: '/articles/' }];
  if (g) trail.push({ name: g.name, href: hrefOf(gameHere!) });
  if (onArticle) trail.push({ name: onArticle.title, href: current });
  void title;
  return {
    id: { name: 'Articles', href: '/articles/', img: '/icons/articles.svg' },
    trail, tabs, label: 'Articles by game',
  };
}
