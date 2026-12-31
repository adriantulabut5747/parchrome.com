// The list of pages Google reads (/sitemap.xml), written after every build from the pages that were built, so a new page is
// on it by itself. Left out: a page that asks not to be found (robots "noindex") or names another address as its own (canonical).
export const SITE = 'https://parchrome.netlify.app'; // the real site, also in a build for the test site; public/robots.txt names it too

/** `htmlOf(path)`: the built page, or undefined when it wasn't built. */
export function sitemap(paths, htmlOf) {
  const shown = paths.filter(p => {
    const html = htmlOf(p);
    if (!html || /<meta name="robots" content="[^"]*noindex/.test(html)) return false;
    const own = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    return !own || own === SITE + p;
  });
  const urls = [...new Set(shown)].sort().map(p => `  <url><loc>${SITE}${p}</loc></url>\n`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('')}</urlset>\n`;
}
