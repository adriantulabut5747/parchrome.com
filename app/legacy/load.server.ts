// Build-time only: reads a page's old markup from .legacy/ (written by
// scripts/import-old-site.mjs). Never shipped to the browser.
import fs from 'node:fs';
import path from 'node:path';
import pages from './pages.json';
import { rebase } from './rebase';
import type { LegacyPage, LegacyPageData } from './types';

const dir = path.resolve('.legacy');
const byPath = new Map((pages as LegacyPage[]).map(p => [p.path, p]));
// js is left as it is (old scripts fetch through the shim in root.tsx); markup and styles get the base path
const read = (folder: string, file: string | null) => {
  const text = file ? fs.readFileSync(path.join(dir, folder, file), 'utf8') : '';
  return folder === 'js' ? text : rebase(text);
};

export function findPage(pathname: string): LegacyPage | undefined {
  return byPath.get(pathname) || byPath.get(pathname.endsWith('/') ? pathname.slice(0, -1) : pathname + '/');
}

// Our own fixes to an old page, kept in app/legacy/fixes/<key>.css and loaded after its styles.
const fixesDir = path.resolve('app/legacy/fixes');
const fixesFor = (page: LegacyPage) => {
  const file = path.join(fixesDir, page.key.replace(/\//g, '__') + '.css');
  return fs.existsSync(file) ? rebase(fs.readFileSync(file, 'utf8')) : null;
};

export function loadPage(page: LegacyPage): LegacyPageData {
  const inlineCss: Record<string, string> = {};
  for (const s of page.styles) if ('inline' in s) inlineCss[s.inline] = read('css', s.inline);
  const fixes = fixesFor(page);
  if (fixes) {
    page = { ...page, styles: [...page.styles, { inline: 'fixes.' + page.key + '.css' }] };
    inlineCss['fixes.' + page.key + '.css'] = fixes;
  }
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
import { sheetId } from './LegacyStyles';

export function sectionStyles(...prefixes: string[]): { styles: LegacyPage['styles']; inlineCss: Record<string, string>; byPage: Record<string, string[]> } {
  const seen = new Set<string>();
  const styles: LegacyPage['styles'] = [];
  const inlineCss: Record<string, string> = {};
  const byPage: Record<string, string[]> = {}; // page address -> the ids (sheetId) of the sheets it uses
  const keyOf = (s: LegacyPage['styles'][number]) => ('href' in s ? s.href : 'inline:' + read('css', s.inline));
  for (const p of pages as LegacyPage[]) {
    // a prefix ending in / is that one page (the lobby), any other also takes the pages under it
    if (!prefixes.some(x => (x.endsWith('/') ? p.path === x : p.path.startsWith(x)))) continue;
    const mine: string[] = (byPage[p.path] = []);
    // A sheet new to the list goes right after the sheet before it on its own
    // page, so every page keeps its own order (later sheets win in CSS).
    let after = -1;
    for (const s of p.styles) {
      const key = keyOf(s);
      if (seen.has(key)) {
        after = styles.findIndex(x => keyOf(x) === key);
        mine.push(sheetId(styles[after]));
        continue;
      }
      seen.add(key);
      if ('inline' in s) inlineCss[s.inline] = read('css', s.inline);
      styles.splice(after + 1, 0, s);
      after += 1;
      mine.push(sheetId(s));
    }
  }
  return { styles, inlineCss, byPage };
}
