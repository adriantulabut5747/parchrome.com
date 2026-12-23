/** Shared links name a player or clan in the address (/coc/clan/2GYPGPJP9), but a static site has one page for all
 * of them, which also reads ?tag= / ?id= / ?uid=. The address of that page, or null. Netlify does this with
 * _redirects; here routes/notfound.tsx does it on any host. Test: tests/coc.test.mjs. */
export function profileAddress(pathname: string, search = ''): string | null {
  const m = pathname.match(/^(\/coc\/clan|\/coc\/player|\/valorant\/player|\/genshin-impact\/player)\/([^/]+)\/?$/);
  if (!m) return null;
  const key = m[1].startsWith('/coc') ? 'tag' : m[1].startsWith('/valorant') ? 'id' : 'uid';
  const q = new URLSearchParams(search);
  q.set(key, m[2]);
  return m[1] + '/?' + q;
}
