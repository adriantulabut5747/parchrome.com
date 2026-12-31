// The site search: every page, tool and live article, found by the start of
// any of its words ("lay" finds Layouts, "ai" doesn't find Repair).
// Same index and ranking as 11layout.js today.

import searchJson from '~/data/search.json';
import articlesJson from '~/data/articles.json';
import { gameNav } from './nav';
import { AC, AC_GAMES } from '~/sections/ac/pages';
import { GTA_GAMES } from '~/sections/gta/pages';
import { HZ, HZ_GAMES } from '~/sections/hz/pages';

export interface SearchItem {
  name: string;
  tags: string;
  link: string;
  icon: string;
  article: boolean;
  hay: string[];
}

interface SearchGroup {
  name: string;
  icon: string;
  game?: string;
  gameNav?: string;
  pages: Array<{ name: string; tags?: string; link: string; k?: string }>;
}

const searchData = searchJson as unknown as { suggest?: string[]; groups: SearchGroup[] };
const articleData = articlesJson as unknown as {
  articles?: Array<{ id: string; game: string; title: string; status: string; category?: string; dek?: string }>;
};

export const searchWords = (t: string) => t.toLowerCase().split(/[^a-z0-9★+]+/).filter(Boolean);

export const searchSuggest: string[] = searchData.suggest || [];

let index: SearchItem[] | null = null;

/** Built on first use, not at page load. */
export function searchIndex(): SearchItem[] {
  if (index) return index;
  const items: SearchItem[] = [];
  const add = (p: { name: string; tags?: string; link: string; k?: string }, g: { name: string; icon: string }, article = false) =>
    items.push({
      name: p.name, tags: p.tags || '', link: p.link, icon: g.icon, article,
      hay: searchWords([p.name, p.tags, g.name, p.k].join(' ')),
    });
  for (const g of searchData.groups) {
    g.pages.forEach(p => add(p, g));
    if (!g.gameNav) continue;
    const listed = new Set(g.pages.map(p => p.link));
    for (const x of gameNav[g.gameNav]?.groups || []) {
      for (const p of x.pages || []) {
        if (!p.soon && p.link && !p.link.startsWith('/articles/') && !listed.has(p.link)) add({ name: p.name, tags: p.desc || '', link: p.link }, g);
      }
    }
  }
  const ac = searchData.groups.find(g => g.name === "Assassin's Creed")!;
  for (const g of AC_GAMES) for (const p of g.pages) add({ name: `${g.name} ${p.name}`, tags: p.sub, link: `/${AC}/${g.id}/${p.slug}`, k: 'ac assassins ' + (p.k || '') }, ac);
  for (const g of GTA_GAMES) { const own = searchData.groups.find(x => x.game === g.id)!; for (const p of g.pages) add({ name: `${g.name} ${p.name}`, tags: p.sub, link: `/${g.id}/${p.slug}`, k: `${g.id} ${g.id.replace(/-/g, '')} ${p.k || ''}` }, own); } // people type "gta 4", "gta4" and "gtasa"
  const hz = searchData.groups.find(g => g.game === HZ)!;
  for (const g of HZ_GAMES) for (const p of g.pages) add({ name: `${g.name} ${p.name}`, tags: p.sub, link: `/${HZ}/${g.id}/${p.slug}`, k: 'horizon aloy ' + (p.k || '') }, hz);
  for (const a of (articleData.articles || []).filter(a => a.status === 'live')) {
    const g = searchData.groups.find(x => x.game === a.game) || { name: 'Articles', icon: '/icons/articles.svg' };
    add({
      name: a.title,
      tags: [a.category, (a.dek || '').replace(/\.$/, '')].filter(Boolean).join(' · '),
      link: '/articles/' + a.game + '/' + a.id,
      k: 'article guide',
    }, g, true);
  }
  return (index = items);
}

/** Every word must start some word of the item; items whose name holds the whole query come first. */
export function runSearch(query: string): SearchItem[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const words = searchWords(q);
  const hits = searchIndex().filter(it => words.every(w => it.hay.some(h => h.startsWith(w))));
  // Array.sort is stable, so ties keep index order, as today.
  return hits.sort((a, b) => Number(b.name.toLowerCase().includes(q)) - Number(a.name.toLowerCase().includes(q)));
}
