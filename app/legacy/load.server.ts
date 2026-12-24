// Build-time only: reads a page's old markup from .legacy/ (written by
// scripts/import-old-site.mjs). Never shipped to the browser.
import fs from 'node:fs';
import path from 'node:path';
import { ALL_PAGES as pages } from './allPages';
import { rebase } from './rebase';
import type { LegacyPage, LegacyPageData } from './types';

const dir = path.resolve('.legacy');
const byPath = new Map(pages.map(p => [p.path, p]));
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
const fixesFor = (page: LegacyPage, ext: 'css' | 'patch.json') => {
  const file = path.join(fixesDir, page.key.replace(/\//g, '__') + '.' + ext);
  if (!fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, 'utf8');
  return ext === 'css' ? rebase(text) : text;
};

/** A page's own bar markup. An article borrows the phone bar and More sheet of a game that ships its own (Clash of Clans). */
const partsOf = (page: LegacyPage): LegacyPageData['parts'] => {
  const lobby = page.inGame?.bottom?.off ? findPage(`/${page.inGame.gameNav}/`) : undefined;
  return Object.assign({}, ...[lobby, page].map(p => JSON.parse(read('content', p?.partsFile ?? null) || '{}')));
};

export function loadPage(page: LegacyPage): LegacyPageData {
  const inlineCss: Record<string, string> = {};
  for (const s of page.styles) if ('inline' in s) inlineCss[s.inline] = read('css', s.inline);
  const inlineJs: Record<string, string> = {};
  for (const s of page.scripts) if ('inline' in s) inlineJs[s.inline] = read('js', s.inline);
  // <key>.patch.json: exact text swaps in the page's own inline files, { "index.0.js": [[from, to], ...] }.
  // A swap whose text is no longer there stops the build, so a re-import can't drop a fix quietly.
  const patch = fixesFor(page, 'patch.json');
  if (patch) {
    for (const [file, swaps] of Object.entries(JSON.parse(patch) as Record<string, [string, string][]>)) {
      const into = file.endsWith('.css') ? inlineCss : inlineJs;
      if (into[file] == null) throw new Error(`fixes: ${page.key} has no inline file ${file}`);
      for (const [from, to] of swaps) {
        if (!into[file].includes(from)) throw new Error(`fixes: ${file} no longer has: ${from.slice(0, 80)}`);
        into[file] = into[file].replace(from, to);
      }
    }
  }
  const css = fixesFor(page, 'css');
  const name = 'fixes.' + page.key.replace(/\//g, '__') + '.css';
  if (css) { page = { ...page, styles: [...page.styles, { inline: name }] }; inlineCss[name] = css; }
  return {
    page,
    parts: partsOf(page),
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
  return { page, parts: partsOf(page) };
}

/**
 * Every stylesheet the old pages under a folder used, once each, in the
 * order they first appear, with their inline styles. A rebuilt game loads
 * these once for all its tabs.
 */
import { sheetId } from './LegacyStyles';

type SectionStyles = { styles: LegacyPage['styles']; inlineCss: Record<string, string>; byPage: Record<string, string[]> };
const collected = new Map<string, SectionStyles>();
export function sectionStyles(...prefixes: string[]): SectionStyles {
  if (import.meta.env.DEV) return collectStyles(prefixes); // fresh each time, so an edited fix shows
  // Once per section in a build: 0.6 s for every Clash of Clans page ran into React Router's 10 s limit per page.
  const key = prefixes.join();
  if (!collected.has(key)) collected.set(key, collectStyles(prefixes));
  return collected.get(key)!;
}

function collectStyles(prefixes: string[]): SectionStyles {
  const seen = new Set<string>();
  const styles: LegacyPage['styles'] = [];
  const inlineCss: Record<string, string> = {};
  const byPage: Record<string, string[]> = {}; // page address -> the ids (sheetId) of the sheets it uses
  const keyOf = (s: LegacyPage['styles'][number]) => ('href' in s ? s.href : 'inline:' + (s.inline.startsWith('fixes.') ? s.inline : read('css', s.inline)));
  for (const p of pages) {
    // a prefix ending in / is that one page (the lobby), any other also takes the pages under it
    if (!prefixes.some(x => (x.endsWith('/') ? p.path === x : p.path.startsWith(x)))) continue;
    const mine: string[] = (byPage[p.path] = []);
    // A sheet new to the list goes right after the sheet before it on its own
    // page, so every page keeps its own order (later sheets win in CSS).
    let after = -1;
    // The page's own fixes (app/legacy/fixes/<key>.css) come last, as loadPage adds them.
    const fix = fixesFor(p, 'css');
    const fixName = 'fixes.' + p.key.replace(/\//g, '__') + '.css';
    const list: LegacyPage['styles'] = fix ? [...p.styles, { inline: fixName }] : p.styles;
    for (const s of list) {
      const key = keyOf(s);
      if (seen.has(key)) {
        after = styles.findIndex(x => keyOf(x) === key);
        mine.push(sheetId(styles[after]));
        continue;
      }
      seen.add(key);
      if ('inline' in s) inlineCss[s.inline] = s.inline === fixName ? fix! : read('css', s.inline);
      styles.splice(after + 1, 0, s);
      after += 1;
      mine.push(sheetId(s));
    }
  }
  return { styles, inlineCss, byPage };
}
