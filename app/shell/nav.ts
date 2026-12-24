// The navigation model for one page: what the desktop strip, hover menus,
// phone bottom bar, More sheet and breadcrumb show. Pure functions of the
// nav data and the current address, so the same answer comes out at build
// time (prerendered HTML) and in the browser.
//
// Ported from 11layout.js "HUB NAV — SHARED" (initHubNav, buildGroups,
// buildCrumbs) with the same rules, so every section looks as it does today.

import articlesJson from '~/data/articles.json';
import gameNavJson from '~/data/game-nav.json';
import { normalizePage, underPrefix } from './paths';

export interface NavPage {
  name: string;
  link?: string;
  icon?: string; // SVG markup (starts with "<") or a picture path
  activeIcon?: string;
  img?: string;
  activePrefix?: string;
  activeOn?: string[];
  noActive?: boolean;
  bottomNav?: boolean;
  soon?: boolean;
  sub?: string;
  desc?: string;
  tab?: string;
}

export interface NavGroup {
  name: string;
  link?: string;
  icon?: string;
  img?: string;
  cols?: number;
  pages: NavPage[];
}

export interface NavSection {
  name: string;
  short?: string;
  home: string;
  groups?: NavGroup[];
  pages?: NavPage[];
  more?: NavPage[];
}

/**
 * Every game's articles are the last group of its menu, straight from articles.json (Adrian, Dec 23 2026: "do the same
 * on all games"): their titles, no pictures, under the Articles icon of the list of games. No articles, no group.
 */
const withArticles = (key: string, section: NavSection): NavSection => {
  const pages = articlesJson.articles.filter(a => a.game === key && (a.status === 'live' || a.status === 'soon'))
    .map(a => ({ name: a.title, link: `/articles/${key}/${a.id}`, sub: a.category, soon: a.status === 'soon' }));
  return pages.length ? { ...section, groups: [...(section.groups || []), { name: 'Articles', img: '/icons/articles.svg', pages }] } : section;
};

// Clash of Clans has its own lists (coc-nav-data.json): only its articles are here.
const sections = { coc: { name: 'Clash of Clans', home: '/coc/', groups: [] }, ...gameNavJson } as unknown as Record<string, NavSection>;
export const gameNav = Object.fromEntries(Object.entries(sections).map(([key, s]) => [key, withArticles(key, s)]));

/** One link in the strip, the bottom bar or a simple More sheet. */
export interface HubItem {
  name: string;
  href: string | null; // null = coming soon (no link)
  active: boolean;
  svg: string | null; // inner SVG markup
  img: string | null;
  menuKey: string | null; // desktop hover menu this link opens
}

export interface MenuRow {
  name: string;
  sub?: string;
  href: string;
  on: boolean;
  soon: boolean;
  svg?: string;
  icon?: string;
}

export interface Menu {
  key: string; // "gn-0"
  label: string;
  cols: number;
  rows: MenuRow[];
}

export interface SheetTile {
  name: string;
  href: string | null;
  active: boolean;
  svg?: string;
  icon?: string;
}

export interface SheetSection {
  id: string; // "gn-sec-0"
  name: string;
  active: boolean;
  img?: string;
  svg?: string;
  tiles: SheetTile[];
}

export type MoreSheet =
  | { kind: 'rows'; items: HubItem[] }
  | { kind: 'groups'; sections: SheetSection[]; count: string };

export interface Crumbs {
  home: { name: string; short?: string; href: string };
  mid?: { name: string; href: string | null };
  here: { name: string; href: string };
}

export interface SectionNav {
  hub: HubItem[];
  bottom: HubItem[];
  menus: Menu[];
  sheet: MoreSheet;
  crumbs: Crumbs | null;
}

const isSvg = (icon?: string) => !!icon && icon.charAt(0) === '<';

function itemActive(item: NavPage, current: string): boolean {
  if (item.soon || item.noActive || !item.link) return false;
  return (
    (item.link.charAt(0) !== '#' && normalizePage(item.link) === current) ||
    (item.activeOn || []).some(l => normalizePage(l) === current) ||
    underPrefix(current, item.activePrefix)
  );
}

function hubItem(item: NavPage, current: string, menuKey: string | null = null): HubItem {
  const active = itemActive(item, current);
  return {
    name: item.name,
    href: item.soon ? null : item.link || null,
    active,
    svg: item.img ? null : (active && item.activeIcon) || item.icon || '',
    img: item.img || null,
    menuKey,
  };
}

/**
 * search: the address's query string ("?type=smg"). A row whose link has a
 * query is a view of a page, lit only while the address carries the same values.
 */
export function buildSectionNav(gameKey: string, current: string, search = ''): SectionNav | null {
  const game = gameNav[gameKey];
  if (!game) return null;
  return game.groups ? buildGroups(game, current, search) : buildPages(game, current);
}

function buildPages(game: NavSection, current: string): SectionNav {
  const pages = game.pages || [];
  const hub = pages.map(p => hubItem(p, current));
  // Same as today: only pages marked bottomNav go in the phone bar.
  const bottom = pages.filter(p => p.bottomNav).map(p => hubItem(p, current));
  const sheet: MoreSheet = { kind: 'rows', items: (game.more || pages).map(p => hubItem(p, current)) };
  const here = pages.find(p => !p.soon && p.link && normalizePage(p.link) === current);
  const crumbs = here && normalizePage(here.link) !== normalizePage(game.home)
    ? { home: { name: game.name, href: game.home }, here: { name: here.name, href: here.link! } }
    : null;
  return { hub, bottom, menus: [], sheet, crumbs };
}

/**
 * A view a page shows when its address doesn't name one (today each page set
 * window.pcViewDefaults): CODM's Loadouts opens on Multiplayer, so its
 * "?mode=mp" row is lit on the plain address too.
 */
const VIEW_DEFAULTS: Record<string, Record<string, string>> = {
  '/call-of-duty-mobile/loadouts': { mode: 'mp' },
};

function buildGroups(game: NavSection, current: string, search: string): SectionNav {
  const groups = game.groups || [];
  const query = new URLSearchParams(search);
  const defaults = VIEW_DEFAULTS[current] || {};
  const isView = (p: NavPage) => !!p.link && p.link.includes('?');
  const viewMatches = (href: string) => {
    const u = new URL(href, 'http://parchrome.local/');
    if (normalizePage(u.pathname) !== current) return false;
    for (const [k, v] of u.searchParams) if ((query.get(k) || defaults[k] || '').toLowerCase() !== v.toLowerCase()) return false;
    return true;
  };
  const here = (p: NavPage) =>
    !p.soon && !p.noActive && !!p.link && (isView(p) ? viewMatches(p.link)
      : normalizePage(p.link) === current || underPrefix(current, p.activePrefix));

  const menuGroups = groups.filter(g => g.pages.length);
  const hrefOf = (g: NavGroup) => g.link || '#gn-sec-' + menuGroups.indexOf(g);
  // A group's own page ("All tools") never shows as a row: the group link goes there.
  const isHub = (g: NavGroup, p: NavPage) => !!g.link && !isView(p) && normalizePage(p.link) === normalizePage(g.link);
  const rows = (g: NavGroup) => g.pages.filter(p => !isHub(g, p));

  const hub = groups.map(g => {
    const key = g.pages.length ? 'gn-' + menuGroups.indexOf(g) : null;
    return hubItem({ name: g.name, link: hrefOf(g), icon: g.icon, img: g.img, activeOn: g.pages.some(here) ? [current] : [] }, current, key);
  });

  const menus: Menu[] = menuGroups.map((g, i) => ({
    key: 'gn-' + i,
    label: g.name,
    cols: g.cols || 1,
    rows: rows(g).map(p => ({
      name: p.name, sub: p.sub, href: p.soon ? '' : p.link || '', on: here(p), soon: !!p.soon,
      ...(isSvg(p.icon) ? { svg: p.icon } : { icon: p.icon }),
    })),
  }));

  const sections: SheetSection[] = menuGroups.map((g, i) => ({
    id: 'gn-sec-' + i,
    name: g.name,
    active: g.pages.some(p => isHub(g, p) && here(p)),
    img: g.img,
    svg: g.img ? undefined : g.icon,
    tiles: rows(g).map(p => ({
      name: p.name, href: p.soon ? null : p.link || null, active: here(p),
      ...(isSvg(p.icon) ? { svg: p.icon } : { icon: p.icon }),
    })),
  }));
  const all = menuGroups.flatMap(rows);
  const count = `${all.filter(p => !p.soon).length} live · ${all.length} pages`;

  // Trail: "Genshin Impact › Events › Banners"; a group's own page is "Genshin Impact › Events".
  let crumbHere: { name: string; href: string } | undefined;
  let mid: { name: string; href: string | null } | undefined;
  for (const g of menuGroups) {
    const page = g.pages.find(here);
    if (!page) continue;
    if (normalizePage(page.link) === normalizePage(g.link)) { crumbHere = { name: g.name, href: g.link! }; }
    else { crumbHere = { name: page.name, href: page.link! }; mid = { name: g.name, href: g.link || null }; }
  }
  const crumbs = crumbHere && normalizePage(crumbHere.href) !== normalizePage(game.home)
    ? { home: { name: game.name, short: game.short, href: game.home }, mid, here: crumbHere }
    : null;

  return { hub, bottom: hub, menus, sheet: { kind: 'groups', sections, count }, crumbs };
}
