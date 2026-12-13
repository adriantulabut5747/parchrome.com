#!/usr/bin/env node
// Parity tester: opens every page on today's site and on the new build, at a
// phone size (390x844, touch) and a PC size (1440x900), and checks they match.
//
//   look      screenshots both and counts differing pixels, split into the
//             shared layout (bars, sidebar, sheet) and the page body
//   markup    compares the shared parts' markup element by element
//   gestures  runs the gestures on the new build (pull to refresh, sheet drag,
//             Back closing things, bar hiding, hover menus, "/" search)
//
// Usage:
//   OLD=http://127.0.0.1:8765 NEW=http://127.0.0.1:4173 node tests/parity/run.mjs [look|markup|gestures|all]
//     [--only=valorant] [--limit=20] [--out=test-results/parity] [--runs=weapons,ranks]
// Start the servers first: today's site with parcore.com's _tools/serve.py,
// the new one with `npm run build && npm run preview`.
// CHROMIUM_PATH picks the browser (otherwise Playwright's own).

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { mcRuns } from './mc-runs.mjs';

const args = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => {
  const [k, v] = a.slice(2).split('=');
  return [k, v ?? true];
}));
const mode = process.argv.slice(2).find(a => !a.startsWith('--')) || 'all';
const OLD = process.env.OLD || 'http://127.0.0.1:8765';
const NEW = process.env.NEW || 'http://127.0.0.1:4173';
const OUT = path.resolve(args.out || 'test-results/parity');
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = {
  phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 },
  pc: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
};

let pages = JSON.parse(fs.readFileSync('app/legacy/pages.json', 'utf8')).filter(p => p.topBar);
if (args.only) pages = pages.filter(p => p.key.startsWith(args.only) || p.gameNav === args.only);
if (args.limit) pages = pages.slice(0, Number(args.limit));

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
});

// Stills the page so two loads can be compared: no animations, no caret,
// no smooth scrolling, and the loader is gone.
const STILL_CSS = `*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important;caret-color:transparent!important;scroll-behavior:auto!important}#page-loader{display:none!important}`;

const CORS = { 'access-control-allow-origin': '*' };
const DAY = 864e5, ago = d => new Date(Date.now() - d * DAY).toISOString();
const MC_MANIFEST = { latest: { release: '26.3', snapshot: '26w49a' }, versions: [
  { id: '26w49a', type: 'snapshot', releaseTime: ago(2.5) }, { id: '26.3', type: 'release', releaseTime: ago(40.5) },
  { id: '26.2', type: 'release', releaseTime: ago(130.5) }, { id: '26.1', type: 'release', releaseTime: ago(220.5) },
  { id: '1.21.11', type: 'release', releaseTime: ago(330.5) }, { id: '1.21.10', type: 'release', releaseTime: ago(400.5) },
  { id: '1.20', type: 'release', releaseTime: ago(900.5) }, { id: '1.19', type: 'release', releaseTime: ago(1260.5) }] };
const MC_NEWS = { entries: [1, 2, 3, 4, 5, 6].map(i => ({ id: 'n' + i, title: 'Minecraft Java Edition 26.' + i, tag: 'Java', category: 'Minecraft: Java Edition',
  date: ago(i * 9).slice(0, 10), text: 'Patch notes ' + i, readMoreLink: 'https://www.minecraft.net/en-us/article/n' + i,
  newsPageImage: { url: '/minecrafticons/mc-java-banner.jpg', title: '' }, playPageImage: { url: '/minecrafticons/mc-java-banner.jpg', title: '' },
  newsType: ['Java'], cardBorder: false })) };

// playerdb.co (Skin Lookup) isn't reachable from here either: a few made-up accounts. A cape for jeb_
// and Dinnerbone, slim arms for Dream, no account for anything else, and no answer for "Offline".
const MC_PLAYERS = { notch: ['Notch', '069a79f4-44e9-4726-a5be-fca90e38aaf5', 0, 0], jeb_: ['jeb_', '853c80ef-3c37-49fd-aa49-938b674adae6', 1, 0],
  dinnerbone: ['Dinnerbone', '61699b2e-d327-4a01-9f1e-0ea8c3f06bc6', 1, 0], technoblade: ['Technoblade', 'b876ec32-e396-476b-a115-8438d83c67d4', 0, 0],
  dream: ['Dream', 'ec70bcaf-702f-4bb8-b48d-276fa52a780c', 0, 1] };
const playerdb = r => {
  const n = decodeURIComponent(r.request().url().split('/').pop()).toLowerCase(), p = MC_PLAYERS[n];
  if (n === 'offline') return r.abort();
  if (!p) return r.fulfill({ status: 400, contentType: 'application/json', headers: CORS, body: JSON.stringify({ success: false, code: 'minecraft.invalid_username', data: {} }) });
  const tex = { textures: { SKIN: { url: 'http://textures.minecraft.net/texture/s' + n, ...(p[3] ? { metadata: { model: 'slim' } } : {}) } } };
  return r.fulfill({ status: 200, contentType: 'application/json', headers: CORS, body: JSON.stringify({ success: true, data: { player: {
    username: p[0], id: p[1], raw_id: p[1].replace(/-/g, ''), skin_texture: 'http://textures.minecraft.net/texture/s' + n,
    cape_texture: p[2] ? 'http://textures.minecraft.net/texture/c' + n : null,
    properties: [{ name: 'textures', value: Buffer.from(JSON.stringify(tex)).toString('base64') }] } } }) });
};

// Modrinth (the packs, shaders, mods and data packs pages) isn't reachable from here: made-up top lists.
// Every third resource pack is a language pack, which the page leaves out; shaders carry a PC tier.
const MR_CATS = { resourcepack: i => (i % 3 === 2 ? ['locale'] : ['16x', 'vanilla-like', 'decoration']), shader: i => [['potato', 'low', 'medium', 'high', 'screenshot'][i % 5], 'iris', 'realistic'],
  mod: i => ['fabric', i % 2 ? 'forge' : 'quilt', 'optimization'], modpack: i => ['fabric', 'adventure'], datapack: i => [['worldgen', 'mobs', 'magic', 'utility'][i % 4]] };
const modrinth = r => {
  const url = new URL(r.request().url());
  if (url.pathname.endsWith('/projects')) {
    const ids = JSON.parse(url.searchParams.get('ids') || '[]');
    return r.fulfill({ status: 200, contentType: 'application/json', headers: CORS, body: JSON.stringify(ids.map((slug, i) => ({
      slug, downloads: 4321000 - i * 98765, categories: [['potato', 'low', 'medium', 'high'][i % 4]], additional_categories: ['screenshot'] }))) });
  }
  const type = /project_type:(\w+)/.exec(url.searchParams.get('facets') || '')[1], index = url.searchParams.get('index');
  const hits = Array.from({ length: +url.searchParams.get('limit') }, (_, i) => ({ slug: type + '-' + index + '-' + i, title: type + ' ' + index + ' ' + (i + 1),
    description: 'About ' + type + ' ' + (i + 1), author: 'maker' + i, icon_url: '', downloads: Math.round(9e7 / (i + 1)), follows: Math.round(4e5 / (i + 2)),
    date_modified: ago(i * 37 + 0.5), categories: MR_CATS[type](i), display_categories: MR_CATS[type](i + 1) }));
  return r.fulfill({ status: 200, contentType: 'application/json', headers: CORS, body: JSON.stringify({ hits }) });
};

// Genshin pages count down to wish and reset times: both sites get the same frozen clock.
const GI_TIME = Math.floor(Date.now() / 60000) * 60000 + 17000;

async function open(ctx, url) {
  const page = await ctx.newPage();
  if (url.includes('/genshin-impact')) await page.clock.setFixedTime(GI_TIME);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // Pages that pick something at random (the crosshair gallery's banner, the chat art teaser)
  // get the same made-up numbers on both sites: the numbers start over each time a data file
  // is read, so the shared bars' own random calls don't shift the page's.
  await page.addInitScript(() => {
    let seed = 42;
    Math.random = () => (seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296;
    // and the same "random" Minecraft seed (Seed Map draws a random world when the address has none)
    const grv = crypto.getRandomValues.bind(crypto);
    crypto.getRandomValues = a => (a instanceof BigInt64Array ? (a.fill(1234567890123n), a) : grv(a));
    const json = Response.prototype.json;
    Response.prototype.json = function () {
      return json.call(this).then(d => { seed = 42; return d; });
    };
  });
  // The game data proxies and analytics aren't reachable from here; don't wait on them.
  await page.route(/workers\.dev|googletagmanager|google-analytics|firestore|gstatic\.com\/firebasejs/, r => r.abort());
  // Mojang's version list and news aren't reachable from here: both sites get the same made-up ones.
  await page.route(/piston-meta\.mojang\.com/, r => r.fulfill({ status: 200, contentType: 'application/json', headers: CORS, body: JSON.stringify(MC_MANIFEST) }));
  await page.route(/launchercontent\.mojang\.com/, r => r.fulfill({ status: 200, contentType: 'application/json', headers: CORS, body: JSON.stringify(MC_NEWS) }));
  await page.route(/mc-heads\.net|textures\.minecraft\.net/, r => r.abort()); // blocked here; both sites fall back to their own pictures
  await page.route(/playerdb\.co/, playerdb);
  await page.route(/api\.modrinth\.com/, modrinth);
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.addStyleTag({ content: STILL_CSS });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  // Genshin pages show a loading skeleton until their data is in.
  await page.waitForFunction(() => !document.body.classList.contains('gk') && !document.body.classList.contains('gk-in'), null, { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(600);
  return { page, errors };
}

const results = [];
const log = (...a) => console.log(...a);

// ---------- look ----------
async function look(p, vpName) {
  const shots = {};
  const boxes = {};
  for (const [site, base] of [['old', OLD], ['new', NEW]]) {
    const ctx = await browser.newContext(VIEWPORTS[vpName]);
    const { page, errors } = await open(ctx, base + p.path);
    shots[site] = PNG.sync.read(await page.screenshot());
    // The page body's box (inside the bars), to split shared-layout pixels from body pixels.
    boxes[site] = await page.evaluate(() => {
      const m = document.querySelector('.coc-main');
      if (!m) return null;
      const r = m.getBoundingClientRect();
      const top = Math.max(r.top, ...['.top-bar', '.secondary-top-bar'].map(s => {
        const e = document.querySelector(s); const b = e && e.getBoundingClientRect();
        return b && b.height && getComputedStyle(e).display !== 'none' ? b.bottom : 0;
      }));
      const bn = document.querySelector('#bottomNav');
      const bb = bn && getComputedStyle(bn).display !== 'none' ? bn.getBoundingClientRect() : null;
      const side = document.querySelector('#sidebar.active');
      const sb = side ? side.getBoundingClientRect() : null;
      return { x: Math.max(r.left, sb && sb.right < innerWidth / 2 ? sb.right : 0), y: top, w: r.right, h: bb && bb.top < innerHeight ? bb.top : innerHeight };
    });
    if (site === 'new') shots.errors = errors;
    await ctx.close();
  }
  const { width, height } = shots.old;
  const diff = new PNG({ width, height });
  if (shots.new.width !== width || shots.new.height !== height) return { body: -1, shell: -1 };
  pixelmatch(shots.old.data, shots.new.data, diff.data, width, height, { threshold: 0.1 });
  const box = boxes.old;
  let shell = 0, body = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 4;
    if (diff.data[i] === 255 && diff.data[i + 1] === 0) { // pixelmatch paints differences red
      if (box && x >= box.x && x < box.w && y >= box.y && y < box.h) body++; else shell++;
    }
  }
  if (shell + body > 0) {
    const name = `${p.key.replace(/\//g, '__')}.${vpName}`;
    fs.writeFileSync(path.join(OUT, name + '.old.png'), PNG.sync.write(shots.old));
    fs.writeFileSync(path.join(OUT, name + '.new.png'), PNG.sync.write(shots.new));
    fs.writeFileSync(path.join(OUT, name + '.diff.png'), PNG.sync.write(diff));
  }
  return { shell, body, errors: shots.errors };
}

// ---------- markup ----------
const SHELL_PARTS = ['.top-bar .hamburger', '.top-bar-title', '#sidebar', '.secondary-left', '#stbHubNavScroll', '#bottomNav', '#moreOverlay .more-list', '#moreOverlay .more-sheet-header', '.pf-footer'];
async function markup(p, vpName) {
  const sig = {};
  for (const [site, base] of [['old', OLD], ['new', NEW]]) {
    const ctx = await browser.newContext(VIEWPORTS[vpName]);
    const { page } = await open(ctx, base + p.path);
    // Today the phone sidebar is filled the first time it opens; open it on both so they compare.
    if (vpName === 'phone' && await page.$('#hamburger')) {
      await page.click('#hamburger');
      await page.waitForTimeout(400);
    }
    sig[site] = await page.evaluate(parts => {
      // One line per element: tag, sorted classes, link, own text.
      const line = el => [el.tagName.toLowerCase(), [...el.classList].filter(c => !/^(is-open|ptr-|bn-hidden)$/.test(c)).sort().join('.'),
        (el.getAttribute('href') || '').replace(/^https?:\/\/[^/]+/, ''),
        [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim()].join('|');
      const out = {};
      for (const sel of parts) {
        const root = document.querySelector(sel);
        out[sel] = root ? [root, ...root.querySelectorAll('*')].filter(e => !['SCRIPT', 'STYLE'].includes(e.tagName)).map(line) : null;
      }
      // Body: tag, id, classes, the attributes that matter and own text, for every element.
      const main = document.querySelector('.coc-main');
      if (main) {
        const STATE = /^(is-open|ptr-|bn-hidden)$/;
        const keep = a => /^(id|href|src|alt|type|role|hidden|disabled|title|for|name|value|width|height|viewBox|d|x|y|cx|cy|r|points)$|^(aria|data)-/.test(a.name) && a.name !== 'class';
        const sigOf = el => [el.tagName.toLowerCase(), [...el.classList].filter(c => !STATE.test(c)).sort().join('.'),
          [...el.attributes].filter(a => keep(a) && !(a.name === 'value' && 'value' in el)).map(a => a.name + '=' + a.value.replace(/^https?:\/\/[^/]+/, '')).sort().join(' '),
          el.getAttribute('style') ? 'style=' + el.style.cssText : '',
          // a field's current value, however it was set
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) ? 'value=' + el.value : '',
          [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').replace(/\s+/g, ' ').trim()].join('|');
        out.body = [...main.querySelectorAll('*')].filter(e => !e.closest('.pf-footer') && !['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(e.tagName)).map(sigOf);
      }
      return out;
    }, SHELL_PARTS);
    await ctx.close();
  }
  const diffs = [];
  // The page body too, element by element (the look check only sees the first screen).
  const a = sig.old.body, b = sig.new.body;
  if (a && b) {
    const n = Math.max(a.length, b.length);
    let shown = 0;
    for (let i = 0; i < n && shown < 5; i++) {
      if (a[i] !== b[i]) { diffs.push(`body #${i}: old "${(a[i] ?? '-').slice(0, 160)}" new "${(b[i] ?? '-').slice(0, 160)}"`); shown++; }
    }
  }
  for (const sel of SHELL_PARTS) {
    const a = sig.old[sel], b = sig.new[sel];
    if (a == null && b == null) continue;
    if (a == null || b == null) { diffs.push(`${sel}: ${a == null ? 'only new' : 'missing in new'}`); continue; }
    const n = Math.max(a.length, b.length);
    for (let i = 0; i < n; i++) {
      if (a[i] !== b[i]) { diffs.push(`${sel} #${i}: old "${a[i] ?? '-'}" new "${b[i] ?? '-'}"`); break; }
    }
  }
  return diffs;
}

// ---------- gestures (new build) ----------
async function gestures() {
  const checks = [];
  const check = (name, ok, note = '') => { checks.push({ name, ok, note }); log(`${ok ? 'PASS' : 'FAIL'}  ${name}${note ? '  (' + note + ')' : ''}`); };
  const touchDrag = async (page, x, y0, y1, steps = 12, sel = null) => {
    await page.evaluate(async ({ x, y0, y1, steps, sel }) => {
      const target = sel ? document.querySelector(sel) : document.elementFromPoint(x, y0);
      const mk = y => new Touch({ identifier: 1, target, clientX: x, clientY: y });
      const fire = (type, y) => target.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: type === 'touchend' ? [] : [mk(y)], changedTouches: [mk(y)] }));
      fire('touchstart', y0);
      for (let i = 1; i <= steps; i++) { fire('touchmove', y0 + (y1 - y0) * i / steps); await new Promise(r => setTimeout(r, 16)); }
      fire('touchend', y1);
    }, { x, y0, y1, steps, sel });
  };

  // Phone
  if (!args.runs) {
    const ctx = await browser.newContext(VIEWPORTS.phone);
    const { page } = await open(ctx, NEW + '/valorant/agents/');
    const historyLen0 = await page.evaluate(() => history.length);

    // Sidebar opens with the hamburger, Back closes it.
    await page.click('#hamburger');
    check('phone: hamburger opens sidebar with backdrop', await page.evaluate(() => document.querySelector('#sidebar').classList.contains('active') && document.querySelector('#sidebar-overlay').classList.contains('active') && document.body.classList.contains('sidebar-open')));
    await page.goBack({ waitUntil: 'commit' }).catch(() => {});
    await page.waitForTimeout(300);
    check('phone: Back closes sidebar and stays on page', await page.evaluate(() => !document.querySelector('#sidebar').classList.contains('active') && location.pathname === '/valorant/agents/'));

    // More sheet: opens, X closes, Back closes, handle drag closes, small drag snaps back.
    await page.click('#bnMoreBtn');
    check('phone: More opens sheet and locks page', await page.evaluate(() => document.querySelector('#moreOverlay').classList.contains('open') && document.documentElement.classList.contains('no-scroll')));
    await page.goBack({ waitUntil: 'commit' }).catch(() => {});
    await page.waitForTimeout(300);
    check('phone: Back closes More sheet', await page.evaluate(() => !document.querySelector('#moreOverlay').classList.contains('open') && location.pathname === '/valorant/agents/'));
    await page.click('#bnMoreBtn');
    await page.waitForTimeout(350);
    const handle = await page.$('.more-sheet-handle');
    const hb = await handle.boundingBox();
    await page.mouse.move(hb.x + hb.width / 2, hb.y + 4);
    await page.mouse.down();
    await page.mouse.move(hb.x + hb.width / 2, hb.y + 40, { steps: 5 });
    await page.waitForTimeout(150); // slow: no flick
    await page.mouse.up();
    await page.waitForTimeout(300);
    check('phone: short handle drag snaps sheet back', await page.evaluate(() => document.querySelector('#moreOverlay').classList.contains('open')));
    await page.mouse.move(hb.x + hb.width / 2, hb.y + 4);
    await page.mouse.down();
    await page.mouse.move(hb.x + hb.width / 2, hb.y + 500, { steps: 10 });
    await page.mouse.up();
    await page.waitForTimeout(400);
    check('phone: long handle drag closes sheet', await page.evaluate(() => !document.querySelector('#moreOverlay').classList.contains('open')));
    await page.click('#bnMoreBtn');
    await page.waitForTimeout(350);
    await touchDrag(page, 195, 500, 800, 12, '.more-list');
    await page.waitForTimeout(400);
    check('phone: pulling the list down from its top closes sheet', await page.evaluate(() => !document.querySelector('#moreOverlay').classList.contains('open')));
    check('phone: closing overlays leaves no extra history steps', await page.evaluate(n => history.length <= n + 4 && !history.state?.pcOverlay, historyLen0), 'history state clean');

    // Search: Back closes it.
    await page.click('#search-btn');
    await page.fill('#search-input', 'jett');
    const rows = await page.$$eval('#search-results .sr-row', r => r.length);
    check('phone: search finds results', rows > 0, rows + ' rows for "jett"');
    await page.goBack({ waitUntil: 'commit' }).catch(() => {});
    await page.waitForTimeout(300);
    check('phone: Back closes search', await page.evaluate(() => getComputedStyle(document.querySelector('#search-overlay')).display === 'none' && !document.body.classList.contains('search-modal-open')));

    // Bottom bar hides after 70 px down, returns after 55 px up.
    await page.evaluate(() => window.scrollTo(0, 400));
    await page.waitForTimeout(200);
    await page.evaluate(() => window.scrollTo(0, 480));
    await page.waitForTimeout(200);
    check('phone: bottom bar hides on scroll down', await page.evaluate(() => document.querySelector('#bottomNav').classList.contains('bn-hidden')));
    await page.evaluate(() => window.scrollTo(0, 400));
    await page.waitForTimeout(200);
    check('phone: bottom bar back on scroll up', await page.evaluate(() => !document.querySelector('#bottomNav').classList.contains('bn-hidden')));

    // Pull to refresh at the top reloads; a short pull doesn't.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.evaluate(() => { window.__marker = 1; });
    await touchDrag(page, 195, 300, 340);
    await page.waitForTimeout(500);
    check('phone: short pull does not reload', await page.evaluate(() => window.__marker === 1));
    const nav = page.waitForEvent('load', { timeout: 5000 }).then(() => true).catch(() => false);
    await touchDrag(page, 195, 300, 420);
    check('phone: pull past 70 px reloads', await nav);
    await ctx.close();
  }

  // PC
  if (!args.runs) {
    const ctx = await browser.newContext(VIEWPORTS.pc);
    const { page } = await open(ctx, NEW + '/valorant/agents/');
    check('pc: sidebar open on load', await page.evaluate(() => document.querySelector('#sidebar').classList.contains('active') && !document.body.classList.contains('sidebar-open')));
    check('pc: breadcrumb shows Valorant › Database › Agents', (await page.$eval('.stb-crumbs', n => n.textContent.replace(/\s+/g, ' ').trim())).includes('Database'));
    await page.hover('.stb-hub-link[data-menu]');
    await page.waitForTimeout(400);
    check('pc: hovering a link opens its menu', await page.evaluate(() => !!document.querySelector('.stb-dd.is-open')));
    await page.mouse.move(700, 600);
    await page.waitForTimeout(500);
    check('pc: leaving closes the menu', await page.evaluate(() => !document.querySelector('.stb-dd.is-open')));
    await page.keyboard.press('/');
    await page.waitForTimeout(200);
    check('pc: "/" opens search', await page.evaluate(() => getComputedStyle(document.querySelector('#search-overlay')).display === 'block'));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    check('pc: Escape closes search', await page.evaluate(() => getComputedStyle(document.querySelector('#search-overlay')).display === 'none'));
    await ctx.close();
  }
  // Clash of Clans: its own bar and sheet, filled by its old scripts.
  if (!args.runs) {
    const ctx = await browser.newContext(VIEWPORTS.phone);
    const { page } = await open(ctx, NEW + '/coc/town-hall-18/layouts');
    await page.waitForTimeout(800);
    check('coc phone: layout grid filled in', await page.evaluate(() => document.querySelectorAll('.coc-main img').length > 10));
    await page.click('#bnMoreBtn');
    await page.waitForTimeout(350);
    check('coc phone: More opens sheet', await page.evaluate(() => document.querySelector('#moreOverlay').classList.contains('open')));
    const tabs = await page.$$('#mxTabArmies');
    if (tabs.length) {
      await page.click('#mxTabArmies');
      check('coc phone: Layouts / Armies switch in the sheet', await page.evaluate(() => document.querySelector('#mxTabArmies').getAttribute('aria-selected') === 'true'));
    }
    await page.goBack({ waitUntil: 'commit' }).catch(() => {});
    await page.waitForTimeout(300);
    check('coc phone: Back closes More sheet', await page.evaluate(() => !document.querySelector('#moreOverlay').classList.contains('open') && location.pathname === '/coc/town-hall-18/layouts'));
    await page.evaluate(() => window.scrollTo(0, 400));
    await page.waitForTimeout(200);
    await page.evaluate(() => window.scrollTo(0, 420));
    await page.waitForTimeout(200);
    check('coc phone: bottom bar hides after a small scroll down', await page.evaluate(() => document.querySelector('#bottomNav').classList.contains('bn-hidden')));
    await ctx.close();
  }
  if (!args.runs) {
    const ctx = await browser.newContext(VIEWPORTS.pc);
    const { page } = await open(ctx, NEW + '/coc/town-hall-18/layouts');
    await page.waitForTimeout(800);
    const link = await page.$('#stbHubNavScroll .stb-hub-link[aria-haspopup], #stbHubNavScroll .stb-hub-link .hub-chev');
    check('coc pc: top-bar menus attached', !!link);
    if (link) {
      await page.hover('#stbHubNavScroll .stb-hub-link:has(.hub-chev)');
      await page.waitForTimeout(400);
      check('coc pc: hovering Layouts opens its menu', await page.evaluate(() => [...document.querySelectorAll('.stb-dd')].some(d => !d.hidden && getComputedStyle(d).display !== 'none')));
    }
    const info = await page.$('#stbInfoBtn');
    check('coc pc: help button there', !!info);
    await ctx.close();
  }

  // Valorant agents, rebuilt in React: the roster's controls give the same
  // results as today's page, and moving between agents is a tab switch.
  if (!args.runs) {
    const probe = async base => {
      const ctx = await browser.newContext(VIEWPORTS.phone);
      const { page } = await open(ctx, base + '/valorant/agents/?role=sentinel');
      await page.waitForTimeout(400);
      const shown = () => page.$$eval('#vaGrid .va-card', c => c.filter(x => !x.hidden).map(x => x.dataset.name).join(','));
      const rows = () => page.$$eval('#vaTable tbody tr', r => r.filter(x => !x.hidden).map(x => x.cells[0].textContent.trim()).join(','));
      const out = { start: await shown() };
      await page.click('#vaTabs [data-role="duelist"]'); await page.waitForTimeout(150);
      out.duelist = [await shown(), await rows(), await page.evaluate(() => location.search)];
      await page.fill('#vaQ', 'e');
      out.search = [await shown(), await rows(), await page.$eval('#vaNone', n => n.hidden)];
      await page.fill('#vaQ', 'zzz');
      out.none = await page.$eval('#vaNone', n => n.hidden);
      await page.fill('#vaQ', '');
      await page.click('#vaTabs [data-role=""]'); await page.waitForTimeout(150);
      await page.click('#vaSort [data-sort="az"]');
      out.az = [await shown(), await page.$$eval('#vaSort [data-sort]', b => b.map(x => x.getAttribute('aria-pressed')).join())];
      await page.click('#vaTable thead button[data-col="3"]');
      out.col3 = await rows();
      await page.click('#vaTable thead button[data-col="3"]');
      out.col3down = [await rows(), await page.$$eval('#vaTable thead th', t => t.map(x => x.getAttribute('aria-sort')).join())];
      await ctx.close();
      return out;
    };
    const [o, n] = [await probe(OLD), await probe(NEW)];
    for (const k of Object.keys(o)) check(`valorant agents: ${k} same as today`, JSON.stringify(o[k]) === JSON.stringify(n[k]), JSON.stringify(n[k]).slice(0, 80));

    const ctx = await browser.newContext(VIEWPORTS.pc);
    const { page } = await open(ctx, NEW + '/valorant/agents/');
    await page.evaluate(() => { window.__marker = 1; document.querySelector('.coc-main').scrollTop = 900; });
    await page.click('#vaGrid .va-card[data-name="jett"]');
    await page.waitForFunction(() => location.pathname === '/valorant/agents/jett', null, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(300);
    check('valorant pc: agent card opens without a page load', await page.evaluate(() => window.__marker === 1 && location.pathname === '/valorant/agents/jett' && document.querySelector('.cb-title')?.textContent === 'Jett'));
    check('valorant pc: title, body class and nav follow', await page.evaluate(() => document.title.startsWith('Jett') && document.body.classList.contains('va-agent')), await page.title());
    check('valorant pc: new tab starts at the top', await page.evaluate(() => document.querySelector('.coc-main').scrollTop === 0));
    check('valorant pc: release rail centred on the agent', await page.evaluate(() => {
      const r = document.getElementById('vaRail'); const c = r.querySelector('[aria-current="page"]');
      return Math.abs(r.scrollLeft - Math.max(0, Math.min(r.scrollWidth - r.clientWidth, c.offsetLeft - r.clientWidth / 2 + c.offsetWidth / 2))) < 2;
    }));
    await page.click('.va-step--next');
    await page.waitForTimeout(400);
    const nextName = await page.$eval('.cb-title', n => n.textContent);
    check('valorant pc: next agent opens in place', await page.evaluate(() => window.__marker === 1), nextName);
    await page.goBack();
    await page.waitForTimeout(400);
    check('valorant pc: Back returns to the last agent in place', await page.evaluate(() => window.__marker === 1 && location.pathname === '/valorant/agents/jett'));
    await page.click('.va-tray a[href$="/valorant/agents/"]');
    await page.waitForTimeout(400);
    check('valorant pc: All agents opens the roster in place', await page.evaluate(() => window.__marker === 1 && !!document.getElementById('vaGrid')));
    await page.evaluate(() => document.querySelector('a[href="/clash-royale/"]')?.click());
    await page.waitForLoadState('load').catch(() => {});
    await page.waitForTimeout(400);
    check("valorant pc: another game's page loads as a page", await page.evaluate(() => window.__marker !== 1 && location.pathname.startsWith('/clash-royale')).catch(() => false));
    await ctx.close();
  }
  if (!args.runs) {
    const ctx = await browser.newContext(VIEWPORTS.phone);
    const { page } = await open(ctx, NEW + '/valorant/agents/jett');
    const h0 = await page.evaluate(() => { window.__marker = 1; return history.length; });
    await page.click('#bnMoreBtn');
    await page.waitForTimeout(350);
    const link = await page.$('#moreOverlay a[href="/valorant/agents/"]');
    if (link) {
      await link.click();
      await page.waitForTimeout(800);
      check('valorant phone: a More sheet link closes the sheet and switches in place', await page.evaluate(() => window.__marker === 1 && location.pathname === '/valorant/agents/' && !document.querySelector('#moreOverlay').classList.contains('open')));
      check('valorant phone: no overlay step left in history', await page.evaluate(n => history.length === n + 1 && !history.state?.pcOverlay, h0));
      await page.goBack();
      await page.waitForTimeout(400);
      check('valorant phone: Back goes to the agent, not the sheet', await page.evaluate(() => location.pathname === '/valorant/agents/jett' && !document.querySelector('#moreOverlay').classList.contains('open')));
    } else check('valorant phone: More sheet links to the roster', false);
    await ctx.close();
  }

  // Valorant maps, rebuilt in React: the mode tray and the callout lighting
  // behave as today, and maps open in place.
  if (!args.runs) {
    const probe = async base => {
      const ctx = await browser.newContext(VIEWPORTS.pc);
      const { page } = await open(ctx, base + '/valorant/maps/?mode=tdm');
      await page.waitForTimeout(400);
      const state = () => page.evaluate(() => [location.search,
        [...document.querySelectorAll('#vmTabs [data-mode]')].map(t => t.getAttribute('aria-selected')).join(),
        [...document.querySelectorAll('section[data-mode]')].map(x => x.hidden).join()].join(' | '));
      const out = { start: await state() };
      await page.click('#vmTabs [data-mode="other"]'); await page.waitForTimeout(150);
      out.other = await state();
      await page.click('#vmTabs [data-mode=""]'); await page.waitForTimeout(150);
      out.all = await state();
      out.cards = await page.$$eval('.vm-card', c => c.map(x => x.getAttribute('href')).join());
      await page.goto(base + '/valorant/maps/ascent', { waitUntil: 'load' });
      await page.waitForTimeout(400);
      const lit = () => page.$$eval('#vmCallouts .is-on', e => e.map(x => x.tagName + ':' + x.dataset.c).sort().join());
      const btns = await page.$$('#vmCallouts button[data-c]');
      await btns[0].hover();
      out.hover = await lit();
      await page.mouse.move(5, 5);
      out.leave = await lit();
      await btns[1].click();
      await page.mouse.move(5, 5);
      await page.evaluate(() => document.activeElement.blur());
      out.kept = await lit();
      await btns[2].hover();
      out.hoverOther = await lit();
      await page.mouse.move(5, 5);
      out.backToKept = await lit();
      await btns[1].click();
      await page.evaluate(() => document.activeElement.blur());
      await page.mouse.move(5, 5);
      out.unkept = await lit();
      await ctx.close();
      return out;
    };
    const [o, n] = [await probe(OLD), await probe(NEW)];
    for (const k of Object.keys(o)) check(`valorant maps: ${k} same as today`, JSON.stringify(o[k]) === JSON.stringify(n[k]), String(n[k]).slice(0, 80));

    const ctx = await browser.newContext(VIEWPORTS.phone);
    const { page } = await open(ctx, NEW + '/valorant/maps/');
    await page.evaluate(() => { window.__marker = 1; });
    await page.click('.vm-card[href$="/valorant/maps/bind"]');
    await page.waitForTimeout(500);
    check('valorant phone: map card opens without a page load', await page.evaluate(() => window.__marker === 1 && location.pathname === '/valorant/maps/bind' && document.querySelector('.cb-title')?.textContent === 'Bind'));
    check('valorant phone: map tray centred on the map', await page.evaluate(() => {
      const h = document.querySelector('.cb-tabs > [aria-current="page"]'); const n = h.parentElement;
      return Math.abs(n.scrollLeft - Math.max(0, Math.min(n.scrollWidth - n.clientWidth, h.offsetLeft - (n.clientWidth - h.offsetWidth) / 2))) < 2;
    }));
    await page.click('.cb-tabs a[href$="/valorant/maps/haven"]');
    await page.waitForTimeout(500);
    check('valorant phone: tray tab switches map in place', await page.evaluate(() => window.__marker === 1 && document.querySelector('.cb-title')?.textContent === 'Haven'));
    await page.evaluate(() => document.querySelector('a[href="/valorant/agents/"]')?.click());
    await page.waitForTimeout(600);
    check('valorant phone: maps to agents stays in place (same game)', await page.evaluate(() => window.__marker === 1 && location.pathname === '/valorant/agents/' && !!document.getElementById('vaGrid')));
    await ctx.close();
  }

  // Valorant tools, rebuilt in React: the same inputs give the same page as today.
  {
    const sig = page => page.evaluate(() => [...document.querySelectorAll('.coc-main *')].filter(e => !e.closest('.pf-footer') && !['SCRIPT', 'STYLE'].includes(e.tagName))
      .map(e => (['INPUT'].includes(e.tagName) ? e.value + '/' + (e.max || '') : '') + (e.getAttribute('aria-pressed') || '') + (e.getAttribute('d') || '') +
        [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim()).join('\n'));
    // classes, styles and states count here too (a picked gun carries its colour, a marked row its class)
    const fullSig = page => page.evaluate(() => [...document.querySelectorAll('.coc-main *')].filter(e => !e.closest('.pf-footer') && !['SCRIPT', 'STYLE'].includes(e.tagName))
      .map(e => [e.tagName, e.getAttribute('class') || '', e.style?.cssText || '', e.hasAttribute('hidden') ? 'h' : '', e.disabled ? 'd' : '', e.checked ? 'c' : '', e.open ? 'o' : '',
        e.tagName === 'INPUT' ? e.value : '', e.getAttribute('aria-pressed') || '', e.getAttribute('aria-sort') || '', ['x1', 'd', 'stroke', 'width', 'transform', 'aria-checked', 'aria-selected', 'data-show'].map(a => e.getAttribute(a) || '').join(','),
        [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim()].join('|')).join('\n'));
    // what a canvas shows, as a short fingerprint of its picture
    const pix = (page, sel) => page.evaluate(s => [...document.querySelectorAll(s)].map(c => {
      const u = c.toDataURL();
      let h = 0;
      for (let i = 0; i < u.length; i++) h = (Math.imul(h, 31) + u.charCodeAt(i)) | 0;
      return c.width + 'x' + c.height + ':' + h;
    }).join(' '), sel);
    // CODM: a frozen clock and a made-up ggseason page (season `num`, from Dec 10 to an estimated Jan 7).
    const codmSetup = async (page, num, again) => {
      if (!again) await page.clock.setFixedTime(new Date('2026-12-12T04:00:00Z'));
      const ev = { '@type': 'Event', name: `CoD Mobile Season ${num}: Test Season`, startDate: '2026-12-10T00:00:00Z',
        description: `Season ${num} Ends Est. Jan 7. A new map, two guns and a winter mode.`,
        additionalProperty: [{ name: 'estimatedEndDate', value: '2027-01-07T00:00:00Z' }], location: { url: 'https://www.callofduty.com/blog/test-season' } };
      await page.route(/ggseason\.com/, r => r.fulfill({ status: 200, contentType: 'text/html', headers: { 'access-control-allow-origin': '*' },
        body: `<html><head><script type="application/ld+json">${JSON.stringify(ev)}</script></head><body></body></html>` }));
    };
    // Clash Royale: a frozen clock, a fixed dice and no Firebase (gstatic can't be reached from here anyway).
    const crSetup = async page => {
      await page.clock.setFixedTime(new Date('2026-12-12T04:00:00Z'));
      await page.addInitScript(() => { Math.random = () => 0.37; });
      await page.route(/gstatic\.com|firebaseio|googleapis/, r => r.abort());
    };
    const runs = {
      sensitivity: async (page, base) => {
        const out = {};
        await page.goto(base + '/valorant/sensitivity?from=fortnite&sens=6.5&dpi=1600', { waitUntil: 'load' });
        await page.waitForTimeout(400);
        out.fromAddress = await sig(page);
        await page.fill('#snSens', '9'); await page.waitForTimeout(100);
        out.typed = await sig(page);
        await page.click('#snQuick [data-turn="360"]'); await page.waitForTimeout(100);
        out.turn360 = await sig(page);
        await page.click('#snGames [data-id="r6"]'); await page.waitForTimeout(400);
        out.r6 = [await sig(page), await page.evaluate(() => location.search)];
        await page.fill('#snDpi', '20'); await page.waitForTimeout(100);
        out.badDpi = await sig(page);
        // as a drag would: the native setter, then the input event
        await page.$eval('#snMove', el => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '33'); el.dispatchEvent(new Event('input', { bubbles: true })); });
        await page.fill('#snDpi', '400'); await page.waitForTimeout(100);
        out.slider = await sig(page);
        return out;
      },
      ranks: async (page, base) => {
        const out = {};
        await page.goto(base + '/valorant/ranks?r=immortal', { waitUntil: 'load' });
        await page.waitForTimeout(400);
        out.fromAddress = await sig(page);
        await page.click('#vrTabs [data-r="diamond"]'); await page.waitForTimeout(150);
        out.diamond = [await sig(page), await page.evaluate(() => location.search)];
        await page.selectOption('#vrA', '20'); await page.selectOption('#vrB', '25'); await page.waitForTimeout(100);
        out.noParty = await sig(page);
        await page.selectOption('#vrA', '24'); await page.selectOption('#vrB', '26'); await page.waitForTimeout(100);
        out.duo = await sig(page);
        await page.click('#vrRegions [data-region="eu"]'); await page.waitForTimeout(400);
        await page.click('#vrTabs [data-r="radiant"]'); await page.waitForTimeout(150);
        out.euRadiant = await sig(page);
        return out;
      },
      weapons: async (page, base) => {
        const full = () => fullSig(page);
        const out = {};
        const at = () => page.evaluate(() => location.search);
        await page.goto(base + '/valorant/weapons?m=30&hit=head&arm=25&vs=vandal,guardian,classic', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.fromAddress = [await full(), await at()];
        await page.fill('#vwQ', 'sh'); await page.waitForTimeout(150);
        out.search = await full();
        await page.fill('#vwQ', 'zzz'); await page.waitForTimeout(150);
        out.none = await full();
        await page.fill('#vwQ', ''); await page.waitForTimeout(150);
        await page.click('[data-sort="cost"]'); await page.waitForTimeout(100);
        await page.click('[data-sort="cost"]'); await page.waitForTimeout(100);
        out.sortCost = await full();
        await page.click('[data-sort="ttk"]'); await page.waitForTimeout(100);
        await page.$eval('#vwM', el => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '42'); el.dispatchEvent(new Event('input', { bubbles: true })); });
        await page.waitForTimeout(150);
        out.range = [await full(), await at()];
        await page.click('#vwArm [data-arm="0"]'); await page.click('#vwHit [data-hit="leg"]'); await page.waitForTimeout(150);
        out.segs = [await full(), await at()];
        await page.click('#vwRows tr[data-id="vandal"] input'); await page.waitForTimeout(100);
        await page.click('#vwRows tr[data-id="sheriff"] input'); await page.waitForTimeout(100);
        out.picks = [await full(), await at()];
        await page.click('#vwLegend [data-drop="guardian"]'); await page.waitForTimeout(150);
        out.drop = [await full(), await at()];
        const box = await page.$('#vwChart svg').then(el => el.boundingBox());
        await page.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2); await page.waitForTimeout(150);
        out.hover = await full();
        await page.mouse.move(box.x + box.width / 2, box.y - 60); await page.waitForTimeout(150);
        out.leave = await full();
        await page.click('#vwShop [data-open="operator"]'); await page.waitForTimeout(400);
        out.panel = [await full(), await at()];
        await page.click('#vwBands [data-band="1"]').catch(() => {}); await page.click('#vwZones [data-zone="head"]'); await page.waitForTimeout(100);
        out.panelZone = await full();
        await page.click('#vwVs'); await page.waitForTimeout(150);
        out.panelVs = [await full(), await at()];
        await page.click('.vw-x'); await page.waitForTimeout(300);
        out.closed = [await full(), await at()];
        await page.goto(base + '/valorant/weapons?w=spectre&type=rifle', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.panelFromAddress = [await full(), await at()];
        await page.keyboard.press('Escape'); await page.waitForTimeout(300);
        out.escape = [await full(), await at()];
        return out;
      },
      leaderboard: async (page, base) => {
        // The Worker can't be reached from here, so both sites get the same made-up board:
        // 1,234 players, Radiant from 600 RR, a hidden player at #2, a wait in line on Korea.
        const TIER = r => (r <= 50 ? 27 : r <= 300 ? 26 : r <= 700 ? 25 : 24);
        const player = r => ({ rank: r, name: r === 2 ? '' : 'P' + r, tag: r === 2 ? '' : 'TAG', card: r % 3 ? '9fb348bc-41a0-91ad-8a3e-818035c4e561' : '', tier: TIER(r), rr: Math.max(0, 1300 - r), wins: 400 - (r % 97) });
        const board = (from, to) => ({
          total: 1234, updated_at: '2026-12-12T03:04:00Z',
          thresholds: [[27, 1, 600], [26, 51, 300], [25, 301, 150], [24, 701, 0]].map(([id, start_index, threshold]) => ({ tier: { id }, start_index, threshold })),
          players: Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => player(from + i)),
        });
        let krWaits = 0;
        await page.route(/parchrome-valorant\..*workers\.dev/, route => {
          const q = new URL(route.request().url()).searchParams;
          const json = (body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
          if (q.get('type') === 'ticket') {
            if (q.get('done')) return json({ ok: true });
            if (q.get('cost') && page.url().includes('region=kr') && krWaits++ === 0) return json({ state: 'wait', id: 't1', place: 3, line: 5, wait: 40 });
            return json({ state: 'go', id: 't' + Date.now() });
          }
          if (q.get('name')) return q.get('name') === 'P142' ? json({ players: [player(142)] }) : json({ errors: [{ message: 'notFound' }] }, 404);
          const n = +q.get('page');
          return json(board((n - 1) * 100 + 1, Math.min(n * 100, 1234)));
        });
        const full = () => fullSig(page);
        const scroll = () => page.evaluate(() => Math.round(document.querySelector('.coc-main').scrollTop));
        // card art: a tiny picture for both, so how far ahead the browser loads lazy pictures doesn't matter
        const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
        await page.route(/media\.valorant-api\.com\/playercards\//, route => route.fulfill({ status: 200, contentType: 'image/png', body: PNG }));
        const out = {};
        const at = () => page.evaluate(() => location.search);
        await page.goto(base + '/valorant/leaderboard?rank=250', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        // (where it scrolls to here isn't compared: today's page sometimes loses the scroll to the marked row
        // while it is still loading, and lands near the top; the new one always centres it)
        out.marked = [await full(), await at()];
        await page.click('#lbdRegions [data-region="eu"]'); await page.waitForTimeout(600);
        out.europe = [await full(), await at()];
        await page.click('#lbdPager [aria-label="Next page"]'); await page.waitForTimeout(1200);
        out.next = [await full(), await at(), await scroll()];
        await page.click('#lbdTiers .lbd-tier[data-place="301"]'); await page.waitForTimeout(1200);
        out.tier = [await full(), await at(), await scroll()];
        await page.fill('#lbdPlace', '9999'); await page.click('#lbdJump button'); await page.waitForTimeout(200);
        out.badPlace = await full();
        await page.fill('#lbdPlace', '1234'); await page.click('#lbdJump button'); await page.waitForTimeout(1200);
        out.lastPlace = [await full(), await at()];
        await page.fill('#lbdName', 'ab'); await page.click('#lbdFind button'); await page.waitForTimeout(200);
        out.badName = await full();
        await page.fill('#lbdName', 'P142'); await page.fill('#lbdTag', '#TAG'); await page.click('#lbdFind button'); await page.waitForTimeout(1200);
        out.found = [await full(), await at()];
        await page.fill('#lbdName', 'Nobody'); await page.click('#lbdFind button'); await page.waitForTimeout(600);
        out.notFound = await full();
        await page.goto(base + '/valorant/leaderboard?region=kr&page=2', { waitUntil: 'load' });
        await page.waitForTimeout(900);
        out.inLine = [await scroll(), await full()];
        await page.waitForTimeout(4500);
        out.afterLine = [await full(), await at()];
        await page.unroute(/parchrome-valorant\..*workers\.dev/);
        await page.unroute(/media\.valorant-api\.com\/playercards\//);
        return out;
      },
      roulette: async (page, base) => {
        // The wheel draws with crypto.getRandomValues: both sites get the same made-up numbers
        // (only the wheel's own one-number draws), and reduced motion keeps each spin short.
        await page.addInitScript(() => {
          let seed = 12345;
          // The spin's click sounds also draw a number, as many times as the frames allow, so a draw made
          // inside an animation frame gets a fixed number and leaves the sequence alone.
          let inFrame = false;
          const raf = window.requestAnimationFrame.bind(window);
          window.requestAnimationFrame = cb => raf(t => { inFrame = true; try { cb(t); } finally { inFrame = false; } });
          const real = crypto.getRandomValues.bind(crypto);
          crypto.getRandomValues = a => {
            if (!(a instanceof Uint32Array) || a.length !== 1) return real(a);
            if (inFrame) { a[0] = 7; return a; }
            seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
            a[0] = seed;
            return a;
          };
        });
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const full = () => fullSig(page);
        const out = {};
        const at = () => page.evaluate(() => location.search);
        await page.goto(base + '/valorant/instalock-roulette', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.start = [await full(), await at()];
        await page.click('#rlHub'); await page.waitForTimeout(1500);
        out.oneSpin = [await full(), await at()];
        await page.click('#rlChal'); await page.click('#rlRoll [data-team="1"]'); await page.waitForTimeout(100);
        out.teamOn = await full();
        await page.click('#rlHub'); await page.waitForTimeout(7500);
        out.teamSpin = [await full(), await at()];
        await page.click('#rlReChal'); await page.waitForTimeout(1200);
        out.newChal = [await full(), await at()];
        await page.click('#rlModes [data-mode="w"]'); await page.waitForTimeout(200);
        out.weapons = [await full(), await at()];
        await page.$eval('#rlCost', el => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '2000'); el.dispatchEvent(new Event('input', { bubbles: true })); });
        await page.waitForTimeout(150);
        out.cost = await full();
        await page.click('#rlPool .rl-item[data-id="ghost"]'); await page.click('#rlPool .rl-gname[data-g="SMGs"]').catch(() => {}); await page.waitForTimeout(150);
        out.poolPicks = await full();
        await page.click('#rlPool .rl-only'); await page.waitForTimeout(150);
        out.onlyThese = await full();
        await page.click('#rlAll'); await page.waitForTimeout(150);
        out.allBack = await full();
        await page.click('#rlRoll [data-team="0"]'); await page.click('#rlHub'); await page.waitForTimeout(2000);
        out.gunSpin = [await full(), await at()];
        await page.click('#rlHist li:nth-child(2) a'); await page.waitForTimeout(800);
        out.fromHistory = [await full(), await at()];
        await page.goto(base + '/valorant/instalock-roulette?mode=w&r=vandal&c=tap', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.fromLink = [await full(), await at()];
        await page.click('#rlHistClear'); await page.waitForTimeout(150);
        out.cleared = await full();
        return out;
      },
      lobby: async (page, base) => {
        // The lobby's live parts come from hosts this sandbox can't reach, so both sites get the same
        // made-up answers, and the same frozen clock for the act countdown.
        await page.clock.setFixedTime(new Date('2026-12-12T04:00:00Z'));
        const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
        const RSS = '<?xml version="1.0"?><rss><channel>' + [1, 2, 3, 4, 5].map(i => `<item><title>Story ${i}</title><link>https://www.vlr.gg/${400000 + i}/story-${i}</link><pubDate>Thu, 1${i} Dec 2026 0${i}:00:00 GMT</pubDate>${i % 2 ? `<enclosure url="https://owcdn.net/img/${i}.png"/>` : ''}</item>`).join('') + '</channel></rss>';
        await page.route(/parchrome-valorant\..*workers\.dev/, route => {
          const q = new URL(route.request().url()).searchParams;
          const json = body => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
          const t = q.get('type');
          if (t === 'queue') return json({ data: [{ mode_id: 'competitive', maps: ['Ascent', 'Bind', 'Haven', 'Lotus', 'Sunset', 'Pearl', 'Split', 'Icebox'].map((name, i) => ({ enabled: i < 7, map: { name } })) }, { mode_id: 'unrated', maps: [] }] });
          if (t === 'leaderboard') return json({ total: 1234, thresholds: [[27, 1, 600], [26, 51, 300], [25, 301, 150], [24, 701, 0]].map(([id, start_index, threshold]) => ({ tier: { id }, start_index, threshold })), players: [1, 2, 3, 4].map(r => ({ rank: r, name: r === 2 ? '' : 'P' + r, tag: r === 2 ? '' : 'TAG', card: r === 1 ? '9fb348bc-41a0-91ad-8a3e-818035c4e561' : '', tier: 27, rr: 1300 - r, wins: 400 - r })) });
          if (t === 'news') return route.fulfill({ status: 200, contentType: 'application/rss+xml', body: RSS });
          if (t === 'og') return json({ img: 'https://owcdn.net/img/og.png' });
          return route.abort();
        });
        await page.route(/vlr\.orlandomm\.net/, route => {
          const on = route.request().url().includes('ongoing');
          route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ data: (on ? [1, 2] : [3, 4, 5, 6]).map(i => ({ id: String(2000 + i), name: 'Event ' + i, status: on ? 'ongoing' : 'upcoming', dates: 'Dec 1' + i + ' Dec 2' + i, prizepool: i % 2 ? '$' + i * 100000 : 'TBD', img: 'https://owcdn.net/img/e' + i + '.png' })) }) });
        });
        await page.route(/media\.valorant-api\.com|owcdn\.net/, route => route.fulfill({ status: 200, contentType: 'image/png', body: PNG }));
        const full = () => fullSig(page);
        const out = {};
        await page.goto(base + '/valorant/', { waitUntil: 'load' });
        await page.waitForTimeout(2000);
        out.start = await full();
        await page.click('#vlNext'); await page.waitForTimeout(300);
        out.next = await full();
        await page.click('#vlNext'); await page.click('#vlPrev'); await page.click('#vlPrev'); await page.waitForTimeout(300);
        out.prevWrap = await full();
        await page.focus('#vlNext'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300);
        out.arrowKey = await full();
        // the role, shop and scene tabs only show on phones; this run is on a computer, so click them in code
        const tap = sel => page.$eval(sel, el => el.click());
        await tap('#vlRoleTabs [data-role="Sentinel"]'); await page.waitForTimeout(150);
        out.role = await full();
        await tap('#vlShopTabs .vl-tab:nth-child(3)'); await page.waitForTimeout(150);
        out.shop = await full();
        await tap('#vlSceneTabs [data-p="news"]'); await page.waitForTimeout(150);
        out.news = await full();
        await page.fill('#vlName', 'ab'); await page.click('#vlFind .lb-search-btn'); await page.waitForTimeout(150);
        out.badId = await full();
        await page.fill('#vlName', 'Some Player'); await page.fill('#vlTag', '#NA1');
        await Promise.all([page.waitForURL(/player/, { timeout: 8000 }).catch(() => {}), page.click('#vlFind .lb-search-btn')]);
        out.search = await page.evaluate(() => location.pathname + location.search);
        return out;
      },
      player: async (page, base) => {
        // HenrikDev through the Worker can't be reached from here, so both sites get the same made-up player:
        // 50 recent games (rounds + kills), RR history, acts and older one-line games, on a frozen clock.
        const NOW = Date.parse('2026-12-12T04:00:00Z');
        await page.clock.setFixedTime(new Date(NOW));
        const AG = ['9f0d8ba9-4140-b941-57d3-a7ad57c6b417', '707eab51-4836-f488-046a-cda6bf494859', '8e253930-4c05-31dd-1b6c-968525494517', 'eb93336a-449b-9c1b-0a54-a891f7921d69', '117ed9e3-49f3-6512-3ccf-0cada7e3823b', '320b2a48-4d9b-a075-30f1-1f93a9b638fa', '00000000-unknown-agent'];
        const MAPS = ['Ascent', 'Bind', 'Haven', 'Lotus', 'Sunset', 'Atlantis'];
        const GUN = [['9c82e19d-4575-0200-1a81-3eacf00cf872', 'Vandal'], ['ee8e8d15-496b-07ac-e5f6-8fae5d4c7b1a', 'Phantom'], ['a03b24d3-4319-996d-0f8c-94bbfba1dfc7', 'Operator'], ['29a0cfab-485b-f5d5-779a-b59f85e204a8', 'Classic']];
        const QUEUE = i => (i % 7 === 3 ? 'Deathmatch' : i % 3 ? 'Competitive' : 'Unrated');
        const match = i => {
          const dm = QUEUE(i) === 'Deathmatch';
          const players = Array.from({ length: 10 }, (_, p) => ({
            puuid: p ? 'p' + p : 'me', name: p ? (p === 3 ? 'x' : 'Mate' + p) : 'Some Player', tag: p ? 'TAG' + p : 'NA1', team_id: p < 5 ? 'Red' : 'Blue',
            party_id: p === 0 || (p === 1 && i % 2) || (p === 2 && i % 5 === 0) ? 'pA' : 'solo' + p, agent: { id: AG[(i + p) % AG.length], name: 'Agent' + ((i + p) % AG.length) }, tier: { id: 12 + ((i + p) % 10) },
            stats: { score: 3000 + i * 37 + p * 113, kills: 10 + ((i * 3 + p) % 15), deaths: 8 + ((i + p * 2) % 12), assists: (i + p) % 9, headshots: 5 + (i % 7), bodyshots: 20 + (p % 5), legshots: 2 + (i % 3), damage: { dealt: 2500 + i * 11 + p * 50, received: 2300 + i * 7 } },
            ability_casts: { grenade: 10 + (i % 4), ability1: 12, ability2: 8 + (p % 3), ultimate: 2 },
          }));
          const rounds = dm ? [] : Array.from({ length: 19 + (i % 6) }, (_, r) => ({
            id: r, winning_team: (r + i) % 3 ? 'Red' : 'Blue', winning_team_role: r < 12 ? 'Attacker' : 'Defender', result: ['Elimination', 'Defuse', 'Detonate', 'Eliminated'][(r + i) % 4],
            plant: (r + i) % 4 === 2 ? { site: 'B', round_time_in_ms: 61000 + r * 1000 } : null, defuse: (r + i) % 4 === 1 ? { round_time_in_ms: 90000 } : null,
            stats: [{ player: { puuid: 'me' }, economy: { weapon: r % 12 < 2 ? { id: GUN[3][0], name: GUN[3][1], type: 'Weapon' } : { id: GUN[r % 3][0], name: GUN[r % 3][1], type: 'Weapon' }, armor: { name: r % 12 < 2 ? '' : r % 5 ? 'Heavy Shields' : 'Light Shields' }, loadout_value: r % 12 < 2 ? 800 : 3900 + (r % 3) * 100 } }],
          }));
          const kills = rounds.flatMap((r, ri) => Array.from({ length: 3 + ((ri + i) % 4) }, (_, k) => {
            const killer = (ri + k + i) % 10, victim = (killer + 5 + k) % 10;
            return { round: ri, time_in_round_in_ms: 5000 + k * 7000 + ri * 13, killer: { puuid: killer ? 'p' + killer : 'me', team: killer < 5 ? 'Red' : 'Blue' }, victim: { puuid: victim ? 'p' + victim : 'me' },
              assistants: k % 2 ? [{ puuid: 'me' }] : [], weapon: k === 3 ? { type: 'Ability' } : { id: GUN[(k + ri) % 4][0], name: GUN[(k + ri) % 4][1], type: 'Weapon' }, distance: 3 + ((k * 7 + ri * 3 + i) % 45) };
          }));
          const teams = dm ? players.map((p, n) => ({ team_id: p.puuid, won: n === (i % 10), placement: ((n + 10 - (i % 10)) % 10) + 1 }))
            : [{ team_id: 'Red', won: i % 4 !== 1 && i % 9 !== 4, rounds: { won: 13, lost: 6 + (i % 6) } }, { team_id: 'Blue', won: i % 4 === 1, rounds: { won: 6 + (i % 6), lost: 13 } }];
          if (dm) players.forEach(p => (p.team_id = p.puuid));
          return { metadata: { match_id: 'm' + i, started_at: new Date(NOW - (i + 1) * 3 * 3600e3).toISOString(), map: { name: MAPS[i % MAPS.length] }, queue: { id: QUEUE(i).toLowerCase(), name: QUEUE(i) }, game_length_in_ms: 2000000 + i * 9000 }, players, teams, rounds, kills };
        };
        const ALL = Array.from({ length: 50 }, (_, i) => match(i));
        const stored = Array.from({ length: 16 }, (_, j) => {
          const i = 45 + j; // the first five are also recent games
          return { meta: { id: 'm' + i, started_at: new Date(NOW - (i + 1) * 3 * 3600e3).toISOString(), map: { name: MAPS[(i + 1) % MAPS.length] }, mode: j % 4 ? 'Competitive' : 'Team Deathmatch' },
            stats: { team: 'Red', character: { id: AG[(j * 3) % AG.length] }, kills: 15 + j, deaths: 12, assists: 4, score: 4500, shots: { head: 9, body: 30, leg: 3 }, damage: { made: 3100, received: 2900 }, tier: 14 + (j % 5) },
            teams: { red: j % 3 ? 13 : 9, blue: j % 3 ? 8 : 13 } };
        });
        const rr = Array.from({ length: 24 }, (_, j) => ({ match_id: 'm' + (j * 2), date: new Date(NOW - (j * 2 + 1) * 3 * 3600e3).toISOString(), elo: 1300 + ((j * 37) % 260), last_change: j % 3 ? 18 - j : -15, rr: (j * 37) % 100, tier: { id: 15 + (j % 4), name: 'Tier ' + (15 + (j % 4)) }, map: { name: MAPS[j % MAPS.length] }, was_derank_protected: j === 5 }));
        let mode = 'ok';
        await page.route(/parchrome-valorant\..*workers\.dev/, route => {
          const q = new URL(route.request().url()).searchParams;
          const json = (body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
          switch (q.get('type')) {
            case 'ticket': return json(q.get('done') ? { ok: true } : { state: 'go', id: 't1' });
            case 'account': return mode === 'missing' ? json({ errors: [{ message: 'nope' }] }, 404) : json({ data: { name: 'Some Player', tag: 'NA1', puuid: 'me', region: 'na', account_level: 120, last_update_raw: NOW / 1000 - 5400, card: { id: '9fb348bc-41a0-91ad-8a3e-818035c4e561', small: 'https://media.valorant-api.com/playercards/9fb348bc-41a0-91ad-8a3e-818035c4e561/smallart.png', wide: 'https://media.valorant-api.com/playercards/9fb348bc-41a0-91ad-8a3e-818035c4e561/wideart.png' } } });
            case 'mmr3': return json({ data: { current: { tier: { id: 17 }, rr: 45, last_change: 18, elo: 1445, leaderboard_placement: null }, peak: { tier: { id: 19 }, season: { short: 'e9a3' } }, seasonal: [{ season: { short: 'e11a6' }, games: 30, wins: 17, end_tier: { id: 17 }, act_wins: [{ id: 17 }, { id: 16 }] }, { season: { short: 'e11a5' }, games: 40, wins: 22, end_tier: { id: 16 }, act_wins: [{ id: 16 }], leaderboard_placement: { rank: 4321 } }, { season: { short: 'e8a1' }, games: 0, wins: 0, end_tier: { id: 0 }, act_wins: [] }] } });
            case 'rr': return json({ data: { history: rr.slice(0, 20) } });
            case 'rrstored': return json({ data: rr.slice(15) });
            case 'matches': { const st = +q.get('start'); return json({ data: ALL.slice(st, st + 10) }); }
            case 'stored': return json({ data: stored });
            default: return route.abort();
          }
        });
        const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
        await page.route(/media\.valorant-api\.com/, route => route.fulfill({ status: 200, contentType: 'image/png', body: PNG }));
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.pathname + location.search);
        const out = {};
        await page.evaluate(() => localStorage.setItem('vl-recent', JSON.stringify([{ n: 'Old Friend', t: 'EUW', card: '' }, { n: 'x', t: 'bad!' }])));
        await page.goto(base + '/valorant/player/?id=some%20player-na1', { waitUntil: 'load' });
        await page.waitForSelector('#vpRoot[data-state="ok"]', { timeout: 15000 }).catch(() => {});
        await page.waitForTimeout(800);
        out.start = [await full(), await at(), await page.title()];
        await page.focus('.vp-chart'); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(150);
        out.chartKeys = await full();
        await page.click('#vpTabs [data-tab="matches"]'); await page.waitForTimeout(150);
        out.matches = [await full(), await at()];
        await page.click('#vpModes [data-mode="unrated"]'); await page.waitForTimeout(150);
        out.unrated = [await full(), await at()];
        await page.click('#vpMatchList .vp-row'); await page.waitForTimeout(300);
        out.opened = [await full(), await at()];
        await page.click('#vpDlg .vp-rd[data-i="4"]'); await page.waitForTimeout(150);
        out.round5 = await full();
        await page.click('#vpDlg [data-close]'); await page.waitForTimeout(200);
        out.closed = [await full(), await at()];
        for (const t of ['acts', 'agents', 'maps', 'weapons']) {
          await page.click(`#vpTabs [data-tab="${t}"]`); await page.waitForTimeout(150);
          out[t] = [await full(), await at()];
        }
        await page.goto(base + '/valorant/player/?id=Some%20Player-NA1&tab=overview&m=m7', { waitUntil: 'load' });
        await page.waitForSelector('#vpRoot[data-state="ok"]', { timeout: 15000 }).catch(() => {});
        await page.waitForTimeout(800);
        out.fromAddress = [await full(), await at()];
        await page.keyboard.press('Escape'); await page.waitForTimeout(200);
        out.escape = [await full(), await at()];
        await page.fill('#vpName', 'a'); await page.click('.vp-form .lb-search-btn'); await page.waitForTimeout(150);
        out.badFind = await full();
        mode = 'missing';
        await page.goto(base + '/valorant/player/?id=Nobody-XYZ', { waitUntil: 'load' });
        await page.waitForTimeout(2500);
        out.missing = [await full(), await page.title()];
        await page.goto(base + '/valorant/player/', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.empty = [await full(), await page.title()];
        return out;
      },
      crosshairs: async (page, base) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const look = () => pix(page, '#xhCanvas,#cbIco');
        const out = {};
        await page.goto(base + '/valorant/crosshairs', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.start = [await full(), await at(), await look()];
        await page.goto(base + '/valorant/crosshairs?c=0;s;1;P;c;5;h;0;0l;4;0o;2;0a;1;0f;0;1b;0;A;c;1;S;s;0.6;t;FF00AAFF', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.fromAddress = [await full(), await at(), await look()];
        await page.click('#xhTabs [data-tab="1"]'); await page.waitForTimeout(100);
        out.inner = await full();
        await page.fill('#xr-0l', '9'); await page.waitForTimeout(400);
        out.range = [await full(), await at(), await look()];
        await page.fill('.xh-num[data-k="0o"]', '7'); await page.waitForTimeout(400);
        out.number = [await full(), await at()];
        await page.click('.xh-tog[data-k="0g"]'); await page.waitForTimeout(400);
        out.split = [await full(), await at()];
        await page.click('#xhTabs [data-tab="0"]'); await page.click('[data-color="4"]'); await page.waitForTimeout(400);
        out.swatch = [await full(), await at(), await look()];
        await page.fill('#xhHex', 'ff8800'); await page.waitForTimeout(400);
        out.hex = [await full(), await at(), await look()];
        await page.click('.xh-tog[data-k="d"]'); await page.waitForTimeout(400);
        out.dot = [await full(), await at()];
        await page.click('[data-zoom="8"]'); await page.click('[data-test="spray"]'); await page.waitForTimeout(200);
        out.spray = [await full(), await look()];
        await page.click('[data-zoom="1"]'); await page.click('[data-test="still"]'); await page.waitForTimeout(200);
        out.still = [await full(), await look()];
        await page.click('#xhBgTabs [data-group="map"]'); await page.waitForTimeout(100);
        out.maps = await full();
        await page.click('[data-bg="ascent"]'); await page.waitForTimeout(1200);
        out.bg = [await full(), await look(), await page.evaluate(() => localStorage.getItem('vl-xh-bg'))];
        await page.click('#xhBgTabs [data-group="tex"]'); await page.click('[data-bg="flat-light"]'); await page.waitForTimeout(300);
        out.light = [await full(), await look()];
        await page.fill('#xhPaste', 'hello'); await page.click('#xhImport button'); await page.waitForTimeout(200);
        out.badPaste = await full();
        await page.fill('#xhPaste', '0;P;c;7;d;1;0b;0;1b;0'); await page.click('#xhImport button'); await page.waitForTimeout(400);
        out.goodPaste = [await full(), await at(), await look()];
        await page.fill('#xhName', 'Mine'); await page.click('#xhSaveForm button'); await page.waitForTimeout(300);
        await page.click('[data-test="walk"]'); await page.click('[data-test="still"]');
        await page.fill('#xhName', ''); await page.click('#xhSaveForm button'); await page.waitForTimeout(300);
        out.saved = [await full(), await page.evaluate(() => localStorage.getItem('vl-xh-saved')), await pix(page, '#xhSaved canvas')];
        await page.click('#xhStarters .xh-key[data-load="6"]'); await page.waitForTimeout(400);
        out.starter = [await full(), await at(), await look()];
        await page.click('#xhSaved .xh-key--x[data-del="0"]'); await page.waitForTimeout(200);
        out.deleted = [await full(), await page.evaluate(() => localStorage.getItem('vl-xh-saved'))];
        await page.click('#xhReset'); await page.waitForTimeout(400);
        out.reset = [await full(), await at(), await look()];
        await page.goto(base + '/valorant/crosshairs', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.again = [await full(), await at(), await look()];
        return out;
      },
      crosshairGallery: async (page, base) => {
        const full = () => fullSig(page);
        const out = {};
        await page.goto(base + '/valorant/crosshair-gallery', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.start = [await full(), await pix(page, '#cbIco')];
        await page.click('#xgCats [data-cat="Dot"]'); await page.waitForTimeout(200);
        out.cat = await full();
        await page.fill('#xgQ', 'hot'); await page.waitForTimeout(200);
        out.find = await full();
        await page.fill('#xgQ', 'zzzz'); await page.waitForTimeout(200);
        out.none = await full();
        return out;
      },
      chatArt: async (page, base) => {
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const look = () => pix(page, '#caCanvas,#caPreview,#cbIco');
        const cell = async (x, y) => {
          const b = await page.locator('#caCanvas').boundingBox();
          const w = await page.evaluate(() => +document.getElementById('cbW').textContent);
          const rows = await page.evaluate(() => +document.getElementById('caRows').textContent);
          return [b.x + ((x + 0.5) / w) * b.width, b.y + ((y + 0.5) / rows) * b.height];
        };
        const out = {};
        await page.goto(base + '/valorant/chat-art', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.start = [await full(), await at(), await look()];
        await page.click('[data-brush="1"]');
        let [x, y] = await cell(1, 1);
        await page.mouse.move(x, y); await page.mouse.down();
        [x, y] = await cell(9, 4);
        await page.mouse.move(x, y, { steps: 4 }); await page.mouse.up(); await page.waitForTimeout(400);
        out.drawn = [await full(), await at(), await look()];
        await page.click('[data-tool="fill"]'); await page.click('[data-brush="2"]');
        [x, y] = await cell(20, 0);
        await page.mouse.click(x, y); await page.waitForTimeout(400);
        out.filled = [await full(), await at(), await look()];
        await page.click('[data-tool="erase"]'); await page.click('[data-brush="4"]'); await page.waitForTimeout(100);
        out.brushAfterErase = await full();
        await page.click('#caBg [data-bg="1"]'); await page.waitForTimeout(400);
        out.bg = [await full(), await at(), await look()];
        await page.fill('#caW', '31'); await page.press('#caW', 'Tab'); await page.waitForTimeout(400);
        out.width = [await full(), await at(), await look()];
        await page.click('#caRowsMore'); await page.click('#caRowsMore'); await page.click('#caRowsLess'); await page.waitForTimeout(400);
        out.rows = [await full(), await at()];
        await page.click('#caUndo'); await page.waitForTimeout(400);
        out.undo = [await full(), await at(), await look()];
        await page.click('#caCanvas', { position: { x: 2, y: 2 }, trial: true });
        await page.keyboard.press('Control+z'); await page.waitForTimeout(400);
        out.ctrlZ = [await full(), await at()];
        await page.click('#caClear'); await page.waitForTimeout(400);
        out.cleared = [await full(), await at(), await look()];
        await page.click('#caTabs [data-tab="text"]');
        await page.click('#caSize [data-size="1"]');
        await page.fill('#caTextIn', 'hello world test parchrome'); await page.click('#caText button'); await page.waitForTimeout(400);
        out.banner = [await full(), await at(), await look()];
        await page.fill('#caTextIn', '***'); await page.click('#caText button'); await page.waitForTimeout(200);
        out.badBanner = await full();
        await page.click('#caTabs [data-tab="pic"]'); await page.click('#caShades [data-shades="2"]'); await page.click('#caInvert'); await page.waitForTimeout(100);
        out.picTab = await full();
        await page.fill('#caName', 'Mine'); await page.click('#caSaveForm button'); await page.waitForTimeout(300);
        await page.click('#caSaveForm button'); await page.waitForTimeout(300);
        out.saved = [await full(), await page.evaluate(() => localStorage.getItem('vl-chatart-saved')), await pix(page, '#caSaved canvas')];
        await page.click('#caSaved [data-load="1"]'); await page.waitForTimeout(400);
        out.loaded = [await full(), await at(), await look()];
        await page.click('#caSaved [data-del="0"]'); await page.waitForTimeout(200);
        out.deleted = [await full(), await page.evaluate(() => localStorage.getItem('vl-chatart-saved'))];
        await page.click('#caTeaser [data-edit="2"]'); await page.waitForTimeout(400);
        out.teaserEdit = [await full(), await at(), await look(), await pix(page, '#caTeaser canvas')];
        await page.goto(base + '/valorant/chat-art?a=20d.a40d20b40', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.fromAddress = [await full(), await at(), await look()];
        return out;
      },
      chatArtGallery: async (page, base) => {
        const full = () => fullSig(page);
        const out = {};
        await page.goto(base + '/valorant/chat-art-gallery', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.start = [await full(), await pix(page, '#cbIco,#cgGrid canvas')];
        await page.click('#cgCats [data-cat="Faces"]'); await page.waitForTimeout(200);
        out.cat = [await full(), await pix(page, '#cgGrid canvas')];
        await page.fill('#cgQ', 'gg'); await page.waitForTimeout(200);
        out.find = await full();
        await page.fill('#cgQ', 'zzzz'); await page.waitForTimeout(200);
        out.none = await full();
        return out;
      },
      // ---- Call of Duty: Mobile ----
      // ggseason (the live season) can't be reached from here: both sites get the same made-up season page.
      codmLobby: async (page, base) => {
        await codmSetup(page, 10);
        const full = () => fullSig(page);
        const tap = sel => page.$eval(sel, el => el.click());
        const out = {};
        await page.goto(base + '/call-of-duty-mobile/', { waitUntil: 'load' });
        await page.waitForTimeout(2000);
        out.start = await full();
        await tap('#clClassTabs [data-cls="smg"]'); await page.waitForTimeout(150);
        out.smg = await full();
        await tap('#clRack .cl-gun:nth-child(3)'); await page.waitForTimeout(150);
        out.thirdGun = await full();
        if (await page.$('#clSpot [data-mode="br"]')) { await tap('#clSpot [data-mode="br"]'); await page.waitForTimeout(150); }
        out.brDamage = await full();
        await page.focus('#clClassTabs [data-cls="smg"]'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150);
        out.arrowKey = await full();
        await tap('#clRange [data-m="35"]'); await tap('#clHit [data-hit="head"]'); await page.waitForTimeout(150);
        out.ladder = await full();
        await tap('#clClasses [data-go="sg"]'); await page.waitForTimeout(600);
        out.arsenalTile = await full();
        await tap('#clWhatTabs [data-g="2"]'); await page.waitForTimeout(150);
        out.seasonTab = await full();
        return out;
      },
      codmLobbyNewSeason: async (page, base) => {
        // the game is on a newer season than codm-season.json: the box points at the official post instead
        await codmSetup(page, 11);
        await page.goto(base + '/call-of-duty-mobile/', { waitUntil: 'load' });
        await page.waitForTimeout(2000);
        return { start: await fullSig(page) };
      },
      codmLoadouts: async (page, base) => {
        await codmSetup(page, 10);
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const out = {};
        await page.goto(base + '/call-of-duty-mobile/loadouts?mode=br', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.fromAddress = [await full(), await at()];
        await page.click('#codmEmpty button'); await page.waitForTimeout(150);
        out.mp = [await full(), await at()];
        await page.click('#codmPills [data-type="snd"]'); await page.waitForTimeout(150);
        out.chip = await full();
        await page.click('#codmPills [data-type="all"]');
        await page.fill('#codmSearch', 'r'); await page.waitForTimeout(150);
        out.search = await full();
        await page.click('#codmSortBtn'); await page.waitForTimeout(100);
        out.sortOpen = await full();
        await page.click('#codmSortMenu [data-value="type"]'); await page.waitForTimeout(150);
        out.sortType = await full();
        await page.fill('#codmSearch', 'zzz'); await page.waitForTimeout(150);
        out.none = await full();
        await page.click('#codmSearchClear'); await page.waitForTimeout(150);
        out.cleared = await full();
        await page.click('#codmViews [data-view="br"]'); await page.waitForTimeout(150);
        out.br = [await full(), await at()];
        return out;
      },
      codmAttachments: async (page, base) => {
        await codmSetup(page, 10);
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const box = () => page.evaluate(() => [document.getElementById('pal-lightbox')?.className, (document.getElementById('pal-lb-img')?.getAttribute('src') || '').replace(/^https?:\/\/[^/]+/, '')]);
        const out = {};
        await page.goto(base + '/call-of-duty-mobile/attachments?type=smg&mode=battleroyale', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.fromAddress = [await full(), await at()];
        await page.click('#codmPills [data-type="all"]'); await page.waitForTimeout(150);
        out.all = [await full(), await at()];
        await page.click('#codmModePills [data-mode="multiplayer"]'); await page.waitForTimeout(150);
        out.mp = [await full(), await at()];
        await page.click('#codmViewMoreBtn'); await page.waitForTimeout(150);
        out.more = await full();
        await page.click('#codmPills [data-type="favorites"]'); await page.waitForTimeout(150);
        out.favorites = [await full(), await at()];
        await page.click('#codmPills [data-type="all"]');
        await page.fill('#codmSearch', 'ak'); await page.waitForTimeout(150);
        out.search = await full();
        await page.fill('#codmSearch', '');
        await page.click('#codmSortBtn'); await page.click('#codmSortMenu [data-value="alpha"]'); await page.waitForTimeout(150);
        out.alpha = await full();
        await page.click('#codmGrid img.zoomable'); await page.waitForTimeout(200);
        out.zoom = await box();
        await page.keyboard.press('Escape'); await page.waitForTimeout(300);
        out.unzoom = [await box(), await at()];
        await page.goto(base + '/call-of-duty-mobile/attachments?q=Tundra', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.searchLink = await full();
        return out;
      },
      codmBots: async (page, base) => {
        await codmSetup(page, 10);
        const full = () => fullSig(page);
        const out = {};
        await page.goto(base + '/call-of-duty-mobile/bot-checker?name=ExampleBot_01', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.fromAddress = [await full(), await page.evaluate(() => location.search)];
        await page.fill('#bcName', 'sample bot 2'); await page.waitForTimeout(400);
        out.typed = [await full(), await page.evaluate(() => location.search)];
        await page.fill('#bcName', 'Nobody Here'); await page.press('#bcName', 'Enter'); await page.waitForTimeout(400);
        out.miss = [await full(), await page.evaluate(() => location.search)];
        await page.fill('#bcName', ''); await page.waitForTimeout(400);
        out.empty = [await full(), await page.evaluate(() => location.search)];
        return out;
      },
      codmColors: async (page, base) => {
        await codmSetup(page, 10);
        const full = () => fullSig(page);
        const out = {};
        await page.goto(base + '/call-of-duty-mobile/color-codes?format=caret', { waitUntil: 'load' });
        await page.waitForTimeout(800);
        out.fromAddress = [await full(), await page.evaluate(() => location.search)];
        await page.click('#ccFormats [data-format="tag"]'); await page.waitForTimeout(150);
        out.tag = [await full(), await page.evaluate(() => location.search)];
        await page.click('#ccSwatches .cc-sw:nth-child(4)'); await page.waitForTimeout(150);
        out.swatch = await full();
        await page.fill('#ccName', 'Ghost 141'); await page.waitForTimeout(150);
        out.name = await full();
        await page.$eval('#ccPick', el => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '#12ab34'); el.dispatchEvent(new Event('input', { bubbles: true })); }); await page.waitForTimeout(150);
        out.picker = await full();
        await page.click('#ccFormats [data-format="hex"]'); await page.waitForTimeout(150);
        out.hex = [await full(), await page.evaluate(() => location.search)];
        return out;
      },
      codmGunStats: async (page, base) => {
        await codmSetup(page, 10);
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const out = {};
        await page.goto(base + '/call-of-duty-mobile/gun-stats?type=sm&m=20&hit=head&vs=ak117,qq9', { waitUntil: 'load' });
        await page.waitForTimeout(1000);
        out.fromAddress = [await full(), await at()];
        await page.click('#gsTypes [data-type="ar"]'); await page.waitForTimeout(150);
        out.type = [await full(), await at()];
        await page.click('[data-sort="rpm"]'); await page.click('[data-sort="rpm"]'); await page.waitForTimeout(150);
        out.sort = await full();
        await page.fill('#gsQ', 'm'); await page.waitForTimeout(150);
        out.search = await full();
        await page.fill('#gsQ', '');
        await page.$eval('#gsM', el => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '33'); el.dispatchEvent(new Event('input', { bubbles: true })); });
        await page.waitForTimeout(150);
        out.range = [await full(), await at()];
        await page.click('[data-hit="chest"]'); await page.waitForTimeout(150);
        await page.click('#gsRows tr[data-id]:nth-child(5) input'); await page.waitForTimeout(150);
        out.pick = [await full(), await at()];
        await page.click('#gsLegend [data-drop]'); await page.waitForTimeout(150);
        out.drop = [await full(), await at()];
        const chart = await page.$('#gsChart svg').then(el => el && el.boundingBox());
        if (chart) { await page.mouse.move(chart.x + chart.width * 0.5, chart.y + chart.height / 2); await page.waitForTimeout(150); }
        out.hover = await full();
        return out;
      },
      // ---- Clash Royale ----
      // a frozen clock (the Golden Knight's "2 weeks ago" lines), a loaded dice (Steal the crown deals #5, #6, #5) and no Firebase on either site
      crLobby: async (page, base) => {
        await crSetup(page);
        const full = () => fullSig(page);
        const tap = sel => page.$eval(sel, el => el.click());
        const out = {};
        await page.goto(base + '/clash-royale/', { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.start = await full();
        await tap('#crhSteal'); await page.waitForTimeout(700);
        out.steal = await full();
        await tap('#crhSteal'); await page.waitForTimeout(700);
        out.stealAgain = await full();
        await tap('#crwSort [data-sort="wr"]'); await page.waitForTimeout(200);
        out.wallWr = [await full(), await page.evaluate(() => location.search)];
        await tap('#crwMore'); await page.waitForTimeout(200);
        out.wallAll = await full();
        await tap('#crwMore'); await page.waitForTimeout(400);
        out.wallFewer = await full();
        await tap('#crwSort [data-sort="elixir"]'); await page.waitForTimeout(200);
        out.wallElixir = [await full(), await page.evaluate(() => location.search)];
        return out;
      },
      crDecks: async (page, base) => {
        await crSetup(page);
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const tap = sel => page.$eval(sel, el => el.click());
        const out = {};
        await page.goto(base + '/clash-royale/decks?sort=wr&q=hog', { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.fromAddress = [await full(), await at()];
        await page.goto(base + '/clash-royale/decks', { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.start = await full();
        await tap('#crdList .crd-deck:nth-child(1) [data-act="stats"]'); await page.waitForTimeout(200);
        out.stats = await full();
        await tap('#crdList .crd-deck:nth-child(2) [data-act="share"]'); await page.waitForTimeout(200);
        out.share = await full();
        await page.keyboard.press('Escape'); await page.waitForTimeout(150);
        out.shareShut = await full();
        await tap('#crdMore'); await page.waitForTimeout(200);
        out.more = await full();
        await tap('#crdList .crd-deck:nth-child(2) [data-act="card"]'); await page.waitForTimeout(400);
        out.cardClick = [await full(), await at()];
        await tap('#crdReset'); await page.waitForTimeout(200);
        await tap('#crdSort [data-sort="elixir"]'); await page.waitForTimeout(150);
        await tap('#crdStyles [data-style="cycle"]'); await page.waitForTimeout(150);
        out.sortStyle = [await full(), await at()];
        await tap('#crdPickGrid .crd-pc:nth-child(2)'); await page.waitForTimeout(150);
        out.with = [await full(), await at()];
        await tap('#crdPickGrid .crd-pc:nth-child(2)'); await page.waitForTimeout(150);
        out.without = [await full(), await at()];
        await page.fill('#crdQ', 'zzzz'); await page.waitForTimeout(400);
        out.none = [await full(), await at()];
        await tap('#crdReset'); await page.waitForTimeout(200);
        out.reset = [await full(), await at()];
        return out;
      },
      crCards: async (page, base) => {
        await crSetup(page);
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const tap = sel => page.$eval(sel, el => el.click());
        const out = {};
        await page.goto(base + '/clash-royale/cards', { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.start = await full();
        const first = await page.$eval('#crcGrid .crc-c', el => el.dataset.card);
        await tap('#crcFBtn'); await page.waitForTimeout(150);
        await tap('#crcRarity .crd-st:nth-child(3)'); await page.waitForTimeout(150);
        out.rarity = [await full(), await at()];
        await tap('#crcType .crd-st:nth-child(2)'); await page.waitForTimeout(150);
        out.type = [await full(), await at()];
        await tap('#crcSort .crd-st:nth-child(2)'); await page.waitForTimeout(150);
        out.sort = [await full(), await at()];
        await tap('[data-view="table"]'); await page.waitForTimeout(200);
        out.table = [await full(), await at()];
        await tap('[data-view="grid"]'); await page.waitForTimeout(200);
        await tap('#crcReset'); await page.waitForTimeout(200);
        out.reset = [await full(), await at()];
        await page.$$eval('#crcGrid .crc-c', els => els[4].click()); await page.waitForTimeout(500);
        out.panel = [await full(), await at()];
        // the arrow keys first: the old page loses its focus on the first redraw, so after that its keys do nothing (fixed here)
        await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300);
        out.arrow = [await full(), await at()];
        await tap('#crcDlg [data-act="prev"]'); await page.waitForTimeout(300);
        await tap('#crcDlg [data-act="next"]'); await page.waitForTimeout(300);
        out.next = [await full(), await at()];
        if (await page.$('#crcDlg [data-act="form"]:nth-child(2)')) { await tap('#crcDlg [data-act="form"]:nth-child(2)'); await page.waitForTimeout(200); }
        out.form = await full();
        await tap('#crcDlg [data-act="close"]'); await page.waitForTimeout(400);
        out.closed = [await full(), await at()];
        await page.goto(base + '/clash-royale/cards?card=' + first, { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.deepLink = [await full(), await at()];
        return out;
      },
      crBuilder: async (page, base) => {
        await crSetup(page);
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const tap = sel => page.$eval(sel, el => el.click());
        const out = {};
        await page.goto(base + '/clash-royale/deck-builder', { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.start = await full();
        for (let n = 1; n <= 8; n++) { await tap(`#crbGrid .crb-pc:nth-child(${n})`); await page.waitForTimeout(120); }
        out.eight = [await full(), await at()];
        await tap('#crbGrid .crb-pc:nth-child(9)'); await page.waitForTimeout(200);
        out.ninth = await full();
        await tap('#crbTowers .crb-tower:nth-child(2)'); await page.waitForTimeout(150);
        out.tower = [await full(), await at()];
        await page.click('#crbHand .crd-card'); await page.waitForTimeout(200);
        out.pop = await full();
        await page.keyboard.press('Escape'); await page.waitForTimeout(150);
        out.popShut = await full();
        await page.click('#crbHand .crd-card'); await page.waitForTimeout(200);
        await tap('#crbPop [data-slot="out"]'); await page.waitForTimeout(200);
        out.takenOut = [await full(), await at()];
        await page.fill('#crbFind', 'hog'); await page.waitForTimeout(200);
        out.find = await full();
        await page.fill('#crbFind', '');
        await tap('#crbType .crd-st:nth-child(2)'); await page.waitForTimeout(150);
        out.type = await full();
        await tap('.crb-row'); await page.waitForTimeout(300);
        out.load = [await full(), await at()];
        const deck = await at();
        await tap('#crbClear'); await page.waitForTimeout(200);
        out.clear = [await full(), await at()];
        await page.goto(base + '/clash-royale/deck-builder' + deck, { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.fromAddress = [await full(), await at()];
        return out;
      },
      crBoard: async (page, base) => {
        await crSetup(page);
        const full = () => fullSig(page);
        const at = () => page.evaluate(() => location.search);
        const tap = sel => page.$eval(sel, el => el.click());
        const out = {};
        await page.goto(base + '/clash-royale/leaderboard', { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.start = [await full(), await at()];
        await page.fill('#clbQ', 'rise'); await page.waitForTimeout(400);
        out.search = [await full(), await at()];
        await page.fill('#clbQ', 'ujg'); await page.waitForTimeout(400);
        out.tag = [await full(), await at()];
        await page.fill('#clbQ', ''); await page.waitForTimeout(400);
        await tap('#clbFBtn'); await page.waitForTimeout(150);
        out.filters = await full();
        await tap('#clbPick .crd-pc:nth-child(1)'); await page.waitForTimeout(150);
        await tap('#clbPick .crd-pc:nth-child(9)'); await page.waitForTimeout(150);
        out.pick = [await full(), await at()];
        await tap('#clbReset'); await page.waitForTimeout(150);
        out.reset = [await full(), await at()];
        await tap('#clbList .clb-row:nth-child(3) .clb-hit'); await page.waitForTimeout(200);
        out.drawer = [await full(), await at()];
        await tap('#clbList .clb-row:nth-child(10) .clb-hit'); await page.waitForTimeout(200);
        out.noClan = [await full(), await at()];
        await tap('#clbList .clb-row:nth-child(10) .clb-hit'); await page.waitForTimeout(200);
        out.shut = [await full(), await at()];
        await tap('#clbList .clb-row:nth-child(1) .clb-clanl'); await page.waitForTimeout(300);
        out.clan = [await full(), await at()];
        await tap('#clbChips [data-drop="clan"]'); await page.waitForTimeout(200);
        out.clanOff = [await full(), await at()];
        if (await page.$('.clb-twins')) { await tap('.clb-twins'); await page.waitForTimeout(300); }
        out.twins = [await full(), await at()];
        await page.goto(base + '/clash-royale/leaderboard?player=v2lr8gp9c&q=zzz', { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.deepLink = [await full(), await at()];
        await page.goto(base + '/clash-royale/leaderboard?sort=climb&page=3&elo=3200-3260', { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        out.badAddress = [await full(), await at()];
        return out;
      },
      codmSeason: async (page, base) => {
        await codmSetup(page, 10);
        const out = {};
        await page.goto(base + '/call-of-duty-mobile/season', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.season10 = await fullSig(page);
        await page.unroute(/ggseason\.com/);
        await codmSetup(page, 11, true);
        await page.goto(base + '/call-of-duty-mobile/season', { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        out.season11 = await fullSig(page);
        return out;
      },
      ...mcRuns({ fullSig, pix }),
    };
    // --runs=weapons,ranks runs only those (and none of the other gestures)
    for (const [name, run] of Object.entries(runs).filter(([n]) => !args.runs || args.runs.split(',').includes(n))) {
      const res = {};
      for (const [site, base] of [['old', OLD], ['new', NEW]]) {
        const ctx = await browser.newContext(VIEWPORTS.pc);
        const { page } = await open(ctx, base + '/valorant/');
        res[site] = await run(page, base);
        await ctx.close();
      }
      // PARITY_DUMP=1 keeps what each site showed, to read when a check needs a closer look
      if (process.env.PARITY_DUMP) fs.writeFileSync(path.join(OUT, `gesture-${name}.json`), JSON.stringify(res, null, 1));
      for (const k of Object.keys(res.old)) {
        const a = JSON.stringify(res.old[k]), b = JSON.stringify(res.new[k]);
        let at = 0; while (at < a.length && a[at] === b[at]) at++;
        check(`${name.startsWith('codm') ? 'codm' : name.startsWith('cr') ? 'cr' : name.startsWith('mc') ? 'mc' : 'valorant'} ${name}: ${k} same as today`, a === b, a === b ? '' : `old …${a.slice(Math.max(0, at - 30), at + 50)}  new …${b.slice(Math.max(0, at - 30), at + 50)}`);
      }
    }
  }

  // A page with views (CODM loadouts): a view link switches in place.
  if (!args.runs) {
    const ctx = await browser.newContext(VIEWPORTS.pc);
    const { page } = await open(ctx, NEW + '/call-of-duty-mobile/loadouts');
    await page.waitForTimeout(800);
    await page.evaluate(() => { window.__marker = 1; });
    const has = await page.evaluate(() => typeof window.pcView === 'function');
    check('codm pc: page defines its view switch', has);
    const href = await page.evaluate(() => document.querySelector('.stb-dd a[href*="?"]')?.getAttribute('href') || '');
    if (has && href) {
      await page.evaluate(h => document.querySelector(`.stb-dd a[href="${h}"]`).click(), href);
      await page.waitForTimeout(300);
      check('codm pc: view link switches without reloading', await page.evaluate(h => window.__marker === 1 && (location.pathname + location.search) === h, href), href);
    }
    await ctx.close();
  }
  return checks;
}

// ---------- run ----------
const summary = { look: [], markup: [], gestures: [] };
if (mode === 'look' || mode === 'markup' || mode === 'all') {
  let i = 0;
  for (const p of pages) {
    i++;
    for (const vp of Object.keys(VIEWPORTS)) {
      try {
        if (mode !== 'markup') {
          const r = await look(p, vp);
          summary.look.push({ page: p.path, vp, ...r });
          log(`[${i}/${pages.length}] look ${vp.padEnd(5)} ${p.path}  layout ${r.shell}px  body ${r.body}px${r.errors?.length ? '  errors ' + r.errors.length : ''}`);
        }
        if (mode !== 'look') {
          const d = await markup(p, vp);
          summary.markup.push({ page: p.path, vp, diffs: d });
          if (d.length) log(`[${i}/${pages.length}] markup ${vp} ${p.path}\n   ` + d.join('\n   '));
        }
      } catch (e) {
        log(`[${i}/${pages.length}] ${vp} ${p.path} failed: ${e.message.split('\n')[0]}`);
        summary.look.push({ page: p.path, vp, failed: e.message.split('\n')[0] });
      }
    }
  }
}
if (mode === 'gestures' || mode === 'all') summary.gestures = await gestures();
await browser.close();

fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(summary, null, 1));
const layoutBad = summary.look.filter(r => r.shell > 0).length;
const markupBad = summary.markup.filter(r => r.diffs.length).length;
const gestureBad = summary.gestures.filter(c => !c.ok).length;
log(`\nDone. Layout pixel differences on ${layoutBad} of ${summary.look.length} views; markup differences on ${markupBad} of ${summary.markup.length}; gestures failing ${gestureBad} of ${summary.gestures.length}. Details: ${OUT}`);
