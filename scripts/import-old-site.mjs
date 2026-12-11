#!/usr/bin/env node
// Reads today's site (the parcore.com repo's site/ folder) and brings what
// the new app needs for now:
//
//   app/data/*.json       the shared nav data (sidebar, game nav, search,
//                         footer, articles). Committed: the shell imports it.
//   app/legacy/pages.json one entry per page: its address, title, which
//                         shared parts it shows, and what is page-specific.
//                         Committed: it drives the routes and the tester.
//   .legacy/              each page's body and inline styles (not committed,
//                         rebuilt by this script).
//   public/               pictures, stylesheets and data files at the same
//                         addresses as today (not committed, 390 MB).
//
// Usage: node scripts/import-old-site.mjs ../parcore.com/site
//
// This is a bridge for the first phases: every page shows inside the new
// shared layout while its own body is still the old markup. Each section
// stops using it once it is rebuilt.

import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const oldSite = path.resolve(process.argv[2] || '../adriantulabut5747/parcore.com/site');
const appRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
if (!fs.existsSync(path.join(oldSite, '11layout.js'))) {
  console.error(`No old site at ${oldSite} (expected 11layout.js there).`);
  process.exit(1);
}

const out = {
  data: path.join(appRoot, 'app/data'),
  manifest: path.join(appRoot, 'app/legacy/pages.json'),
  legacy: path.join(appRoot, '.legacy'),
  public: path.join(appRoot, 'public'),
};

// ---------- 1. Shared nav data ----------
const DATA_FILES = {
  'sidebar.json': 'sidebar.json',
  'game-nav.json': 'game-nav.json',
  'search.json': 'search.json',
  '11footer.json': 'footer.json',
  'articles.json': 'articles.json',
};
fs.mkdirSync(out.data, { recursive: true });
for (const [from, to] of Object.entries(DATA_FILES)) {
  fs.copyFileSync(path.join(oldSite, from), path.join(out.data, to));
}

// ---------- 2. Static files at their old addresses ----------
// Everything except pages, scripts and the host's own config files.
const SKIP_EXT = new Set(['.html', '.js', '.mjs']);
const SKIP_NAMES = new Set(['_redirects', '_headers', 'netlify.toml']);
function copyStatic(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const from = path.join(dir, entry.name);
    const rel = path.relative(oldSite, from);
    if (entry.name.startsWith('.') || rel.startsWith('admin')) continue;
    if (entry.isDirectory()) { copyStatic(from); continue; }
    if (SKIP_EXT.has(path.extname(entry.name)) || SKIP_NAMES.has(entry.name)) continue;
    const to = path.join(out.public, rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    const a = fs.statSync(from);
    const b = fs.existsSync(to) && fs.statSync(to);
    if (!b || b.size !== a.size || b.mtimeMs < a.mtimeMs) fs.copyFileSync(from, to);
  }
}
copyStatic(oldSite);

// ---------- 3. Pages ----------
function listPages(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // admin is private; picture folders hold saved web pages, not site pages
      if (!['admin', 'minecrafticons', 'clashofclans', 'images', 'icons'].includes(entry.name) && !entry.name.startsWith('.')) listPages(p, found);
    } else if (entry.name.endsWith('.html')) found.push(p);
  }
  return found;
}

// File -> address, the way the host serves it today: folder/index.html is
// "/folder/", folder/page.html is "/folder/page".
function addressOf(rel) {
  const noExt = rel.replace(/\\/g, '/').replace(/\.html$/, '');
  if (noExt === 'index') return '/';
  if (noExt.endsWith('/index')) return '/' + noExt.slice(0, -'index'.length);
  return '/' + noExt;
}

const html = n => (n ? n.innerHTML.trim() : '');
const SHELL_IDS = new Set(['page-loader', 'secondary-top-bar', 'moreOverlay', 'bottomNav', 'search-overlay', 'sidebar-overlay', 'help-popup']);
const SHELL_CLASSES = ['top-bar', 'main', 'secondary-top-bar', 'more-overlay', 'bn-bar'];

function stripScripts(root) {
  root.querySelectorAll('script, noscript').forEach(n => n.remove());
}

const pages = [];
fs.rmSync(out.legacy, { recursive: true, force: true });
fs.mkdirSync(path.join(out.legacy, 'content'), { recursive: true });
fs.mkdirSync(path.join(out.legacy, 'css'), { recursive: true });

for (const file of listPages(oldSite).sort()) {
  const rel = path.relative(oldSite, file);
  const source = fs.readFileSync(file, 'utf8');
  // Forwarding pages (old addresses that send you on) stay as redirects.
  if (/http-equiv=["']refresh["']/i.test(source)) continue;
  if (rel === '404.html') continue; // the app has its own not-found page

  const { document } = new JSDOM(source).window;
  const body = document.body;
  const key = rel.replace(/\\/g, '/').replace(/\.html$/, '');
  const parts = {}; // page-specific markup kept out of the committed list
  const address = addressOf(rel);

  // Stylesheets and inline styles, in page order (head first, then body).
  const styles = [];
  let inlineCount = 0;
  document.querySelectorAll('link[rel="stylesheet"], style').forEach(n => {
    if (n.tagName === 'LINK') {
      const href = n.getAttribute('href') || '';
      if (/^https?:/.test(href)) styles.push({ href });
      else styles.push({ href: href.split('?')[0] });
    } else {
      const css = n.textContent.trim();
      if (!css) return;
      const name = `${key.replace(/\//g, '__')}.${inlineCount++}.css`;
      fs.writeFileSync(path.join(out.legacy, 'css', name), css);
      styles.push({ inline: name });
    }
  });

  const meta = [];
  document.querySelectorAll('head meta[property], head meta[name]').forEach(m => {
    const name = m.getAttribute('name');
    if (name === 'viewport' || name === 'description' || name === 'theme-color') return;
    meta.push(name ? { name, content: m.getAttribute('content') || '' } : { property: m.getAttribute('property'), content: m.getAttribute('content') || '' });
  });
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null;

  // ---- Shared parts this page shows ----
  const topBar = document.querySelector('.top-bar');
  const bar = document.querySelector('.secondary-top-bar');
  const sidebar = document.querySelector('#sidebar');
  const bottom = document.querySelector('#bottomNav');
  const more = document.querySelector('#moreOverlay');
  const footer = document.querySelector('.pf-footer');
  const loader = document.querySelector('#page-loader');
  const main = document.querySelector('.coc-main');

  let secondary = null;
  if (bar) {
    const left = bar.querySelector('.secondary-left');
    const hub = bar.querySelector('.stb-hub-nav');
    const extras = [...bar.children].filter(c => !c.matches('.secondary-left, .stb-divider, .stb-hub-nav, .stb-search-wrap'));
    extras.forEach(stripScripts);
    parts.hubHtml = hub && hub.dataset.hubNav === 'off' ? html(hub) : '';
    parts.barExtrasHtml = extras.map(e => e.outerHTML).join('\n');
    secondary = {
      className: bar.className,
      leftClass: left ? left.className : 'secondary-left',
      leftHtml: html(left),
      hasCrumbs: !!(left && left.querySelector('.stb-crumbs')),
      hasDivider: !!bar.querySelector('.stb-divider'),
      hub: hub ? { off: hub.dataset.hubNav === 'off', label: hub.getAttribute('aria-label') || '' } : null,
    };
  }

  let sidebarInfo = null;
  if (sidebar) {
    const header = sidebar.querySelector('.triple-a-header');
    sidebarInfo = { tripleHeaderHtml: header && !header.id ? html(header) : '' };
  }

  let bottomInfo = null;
  if (bottom) {
    const off = bottom.dataset.hubNav === 'off';
    bottomInfo = { off };
    parts.bottomHtml = off ? html(bottom) : '';
  }

  let moreInfo = null;
  if (more) {
    const header = more.querySelector('.more-sheet-header');
    const list = more.querySelector('.more-list');
    const selfBuilt = !body.dataset.gameNav; // CoC builds its own sheet today
    if (list && selfBuilt) stripScripts(list);
    parts.moreListHtml = selfBuilt ? html(list) : '';
    moreInfo = {
      headerClass: header ? header.className : 'more-sheet-header',
      headerHtml: html(header),
      listClass: list ? list.className : 'more-list',
      selfBuilt,
    };
  }

  // ---- Page body ----
  let contentFile = null;
  if (main) {
    const copy = main.cloneNode(true);
    copy.querySelectorAll('.pf-footer').forEach(n => n.remove());
    stripScripts(copy);
    contentFile = `${key.replace(/\//g, '__')}.html`;
    fs.writeFileSync(path.join(out.legacy, 'content', contentFile), copy.innerHTML.trim());
  }
  // Body-level extras that aren't the shared layout (lightboxes, modals, icon sprites).
  const extras = [...body.children].filter(c =>
    c.tagName !== 'SCRIPT' && c.tagName !== 'NOSCRIPT' && c.tagName !== 'STYLE' && c.tagName !== 'META' && c.tagName !== 'LINK' &&
    !SHELL_IDS.has(c.id) && !SHELL_CLASSES.some(k => c.classList.contains(k)));
  extras.forEach(stripScripts);
  let extrasFile = null;
  if (extras.length) {
    extrasFile = `${key.replace(/\//g, '__')}.extras.html`;
    fs.writeFileSync(path.join(out.legacy, 'content', extrasFile), extras.map(e => e.outerHTML).join('\n'));
  }
  const partsFile = `${key.replace(/\//g, '__')}.parts.json`;
  fs.writeFileSync(path.join(out.legacy, 'content', partsFile), JSON.stringify(parts));
  pages.push({
    key,
    path: address,
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
    themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute('content') || null,
    canonical,
    meta,
    bodyClass: body.className || '',
    gameNav: body.dataset.gameNav || null,
    styles,
    loader: !!loader,
    topBar: !!topBar,
    secondary,
    sidebar: sidebarInfo,
    bottom: bottomInfo,
    more: moreInfo,
    footer: !!footer,
    mainClass: main ? main.className : null,
    contentFile,
    extrasFile,
    partsFile,
  });
}

fs.mkdirSync(path.dirname(out.manifest), { recursive: true });
fs.writeFileSync(out.manifest, JSON.stringify(pages, null, 1) + '\n');
console.log(`Imported ${pages.length} pages, nav data and static files from ${oldSite}`);
