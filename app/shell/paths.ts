// Addresses. The nav data writes links from the site root ("/valorant/agents");
// these helpers compare them and add the base path when the site is served
// from a folder (GitHub Pages: /parchrome.com/).

/** The page a link or address means: lower case, no ".html", no "/index", no trailing slash. */
export function normalizePage(url: string | null | undefined): string {
  if (url == null) return '';
  const p = new URL(String(url).trim(), 'http://parchrome.local/').pathname.toLowerCase();
  return p.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
}

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

/** A root link from the data, as the browser should load it here. */
export function withBase(link: string): string {
  if (!BASE || !link.startsWith('/') || link.startsWith('//')) return link;
  return BASE + link;
}

/** The current address without the base path, for matching against the data. */
export function stripBase(pathname: string): string {
  if (BASE && pathname.startsWith(BASE)) return pathname.slice(BASE.length) || '/';
  return pathname;
}

/** True for every page under a folder link ("/articles/" lights up on /articles/coc/x). */
export function underPrefix(current: string, prefix: string | string[] | undefined): boolean {
  return [prefix ?? []].flat().filter(Boolean).map(normalizePage).some(p => current === p || current.startsWith(p + '/'));
}
