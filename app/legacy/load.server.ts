// Build-time only: reads a page's old markup from .legacy/ (written by
// scripts/import-old-site.mjs). Never shipped to the browser.
import fs from 'node:fs';
import path from 'node:path';
import pages from './pages.json';
import type { LegacyPage, LegacyPageData } from './types';

const dir = path.resolve('.legacy');
const byPath = new Map((pages as LegacyPage[]).map(p => [p.path, p]));
const read = (folder: string, file: string | null) => (file ? fs.readFileSync(path.join(dir, folder, file), 'utf8') : '');

export function findPage(pathname: string): LegacyPage | undefined {
  return byPath.get(pathname) || byPath.get(pathname.endsWith('/') ? pathname.slice(0, -1) : pathname + '/');
}

export function loadPage(page: LegacyPage): LegacyPageData {
  const inlineCss: Record<string, string> = {};
  for (const s of page.styles) if ('inline' in s) inlineCss[s.inline] = read('css', s.inline);
  const inlineJs: Record<string, string> = {};
  for (const s of page.scripts) if ('inline' in s) inlineJs[s.inline] = read('js', s.inline);
  return {
    page,
    parts: JSON.parse(read('content', page.partsFile) || '{}'),
    content: read('content', page.contentFile),
    extras: read('content', page.extrasFile),
    inlineCss,
    inlineJs,
  };
}

/** The shared layout's settings for an address, without the old page body. */
export function loadShell(pathname: string): Pick<LegacyPageData, 'page' | 'parts'> | null {
  const page = findPage(pathname);
  if (!page) return null;
  return { page, parts: JSON.parse(read('content', page.partsFile) || '{}') };
}

/**
 * Every stylesheet the old pages under a folder used, once each, in the
 * order they first appear, with their inline styles. A rebuilt game loads
 * these once for all its tabs.
 */
export function sectionStyles(...prefixes: string[]): { styles: LegacyPage['styles']; inlineCss: Record<string, string> } {
  const seen = new Set<string>();
  const styles: LegacyPage['styles'] = [];
  const inlineCss: Record<string, string> = {};
  for (const p of pages as LegacyPage[]) {
    if (!prefixes.some(x => p.path.startsWith(x))) continue;
    for (const s of p.styles) {
      if ('href' in s) {
        if (seen.has(s.href)) continue;
        seen.add(s.href);
        styles.push(s);
      } else {
        const css = read('css', s.inline);
        if (seen.has('inline:' + css)) continue; // the same inline block on every page
        seen.add('inline:' + css);
        inlineCss[s.inline] = css;
        styles.push(s);
      }
    }
  }
  return { styles, inlineCss };
}
