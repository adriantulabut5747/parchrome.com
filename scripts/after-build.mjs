// After the build: today's addresses have no trailing slash (/valorant/agents),
// but the build writes each page as a folder (valorant/agents/index.html).
// Moving it to valorant/agents.html lets static hosts (GitHub Pages, Netlify)
// serve the address as it is, without a redirect to /valorant/agents/.
// The folder is removed when nothing else is in it.
import fs from 'node:fs';
import path from 'node:path';
import config from '../react-router.config.ts';
import { sitemap } from './sitemap.mjs';
import { dropRoute } from './trim-data.mjs';

const client = path.resolve('build/client');
const paths = await config.prerender.paths(); // the same list the build was made from

// A build for a sub-path (BASE_PATH=/parchrome.com/ for GitHub Pages) writes its pages under
// build/client/parchrome.com/ and the app shell for unknown addresses as build/client/index.html.
// The host serves build/client at that sub-path, so the pages move up beside the static files.
const sub = (process.env.BASE_PATH || '/').replace(/^\/+|\/+$/g, '');
const nested = sub && path.join(client, sub);
if (nested && fs.existsSync(nested)) {
  const shell = path.join(client, 'index.html');
  if (fs.existsSync(shell)) fs.renameSync(shell, path.join(client, '__spa-fallback.html'));
  const merge = (from, to) => {
    for (const name of fs.readdirSync(from)) {
      const a = path.join(from, name), b = path.join(to, name);
      if (fs.statSync(a).isDirectory() && fs.existsSync(b) && fs.statSync(b).isDirectory()) merge(a, b);
      else fs.renameSync(a, b); // a built page wins over a static file of the same name
    }
    fs.rmSync(from, { recursive: true, force: true });
  };
  merge(nested, client);
  // today's stylesheets (copied from public/, not Vite's own assets/) point at root addresses: url(/images/...),
  // and so do pages whose address skipped withBase: src="/icons/...". root.tsx mends those only after a first failed request.
  const base = '/' + sub;
  const root = `/(?!/|${sub.replace(/[.]/g, '\\.')}/)`;
  const rootUrl = new RegExp(`(url\\(\\s*(?:["']|&#x27;|&quot;)?)${root}`, 'g');
  const rootAttr = new RegExp(`(\\s(?:src|href|srcset|poster)=")${root}`, 'gi');
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const f = path.join(d, e.name);
    if (e.isDirectory()) return e.name === 'assets' && d === client ? null : walk(f);
    if (/\.(css|html)$/.test(e.name)) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(rootUrl, `$1${base}/`).replace(rootAttr, `$1${base}/`));
  });
  walk(client);
  // GitHub Pages skips files and folders that start with "_" unless Jekyll is off
  fs.writeFileSync(path.join(client, '.nojekyll'), '');
}
// What a click downloads: the page without its section's styles. The player and clan pages keep theirs, because an address
// with a tag in it (/coc/player/LL9PUCG8V, routes/notfound.tsx) opens them from outside the section.
const coc = path.join(client, 'coc');
if (fs.existsSync(coc)) for (const f of fs.readdirSync(coc, { recursive: true })) {
  if (!f.endsWith('.data') || /^(player|clan)\b/.test(f)) continue;
  const file = path.join(coc, f);
  fs.writeFileSync(file, dropRoute(fs.readFileSync(file, 'utf8'), 'tabs-coc'));
}
let n = 0;
for (const p of paths) {
  if (p.endsWith('/')) continue;
  const from = path.join(client, p, 'index.html');
  if (!fs.existsSync(from)) continue;
  fs.renameSync(from, path.join(client, p + '.html'));
  const dir = path.dirname(from);
  if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
  n++;
}
// /articles/ and the lobbies fetch /articles.json. public/ holds a copy that isn't committed, so the list always comes from app/data.
fs.copyFileSync('app/data/articles.json', path.join(client, 'articles.json'));
// The list of pages for Google, in place of the old one from public/.
fs.writeFileSync(path.join(client, 'sitemap.xml'), sitemap(paths, p => {
  const file = path.join(client, p.endsWith('/') ? p + 'index.html' : p + '.html');
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : undefined;
}));
// Not-found page for static hosts: the app shell shows its own message.
const fallback = path.join(client, '__spa-fallback.html');
if (fs.existsSync(fallback)) fs.copyFileSync(fallback, path.join(client, '404.html'));
console.log(`after-build: ${n} pages written as <address>.html, 404.html added`);
