// A build for a sub-path (BASE_PATH=/parchrome.com/, the GitHub Pages test site) has to put that path in
// front of every root address in today's markup and styles: src="/icons/...", href="/coc", url(/images/...).
// A build for the site's own domain (BASE_PATH unset) changes nothing.
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
const esc = BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// an attribute or url() whose address starts with one "/" and not already with the base
const ATTR = new RegExp(`((?:src|href|srcset|poster|action|data-src)=\\\\?["'])/(?!/|${esc.slice(1)}/)`, 'g');
const URL_ = new RegExp(`(url\\(\\s*\\\\?["']?)/(?!/|${esc.slice(1)}/)`, 'g');

export function rebase(text: string): string {
  if (!BASE || !text) return text;
  return text.replace(ATTR, `$1${BASE}/`).replace(URL_, `$1${BASE}/`);
}
