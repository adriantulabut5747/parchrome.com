// Small helpers shared by the Call of Duty: Mobile pages.
import type { CSSProperties } from 'react';
import { withBase } from '~/shell/paths';

/** A picture, file or page address from the site root, with the base path when there is one. */
export const u = (p: string) => withBase(p);

export const pad = (n: number) => String(n).padStart(2, '0');
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** "10.0" -> "10" (the wiki writes some whole numbers with a decimal). */
export const num = (v: number | string) => String(v).replace(/\.0$/, '');
export const DAY = 864e5;

/** A data file from the site, parsed once per visit and shared by every page that reads it (null if it fails). */
export function json<T>(path: string): Promise<T | null> {
  const url = u(path);
  const get = window.pcJSON ? window.pcJSON(url) : fetch(url).then(r => (r.ok ? r.json() : null));
  return (get as Promise<T | null>).catch(() => null);
}

/** Copies text; `done` runs either way, as the old pages did. */
export function copyText(text: string, done?: () => void) {
  const finish = () => done && done();
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(finish, finish);
  else {
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* nothing more to try */ }
    ta.remove();
    finish();
  }
}

/** Puts the page's state in the address without a new history step (a shared link opens on it). */
export function saveQuery(set: Record<string, string | number | null | undefined>) {
  const url = new URL(location.href);
  for (const [k, v] of Object.entries(set)) {
    if (v === '' || v == null) url.searchParams.delete(k);
    else url.searchParams.set(k, String(v));
  }
  history.replaceState(history.state, '', url.pathname + url.search + url.hash);
}

/** Inline CSS variables (--c, --fill...) for style={}. */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
