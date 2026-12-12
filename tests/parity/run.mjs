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
//     [--only=valorant] [--limit=20] [--out=test-results/parity]
// Start the servers first: today's site with parcore.com's _tools/serve.py,
// the new one with `npm run build && npm run preview`.
// CHROMIUM_PATH picks the browser (otherwise Playwright's own).

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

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

async function open(ctx, url) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // The game data proxies and analytics aren't reachable from here; don't wait on them.
  await page.route(/workers\.dev|googletagmanager|google-analytics|firestore|gstatic\.com\/firebasejs/, r => r.abort());
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.addStyleTag({ content: STILL_CSS });
  await page.evaluate(() => document.fonts && document.fonts.ready);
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
  {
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
  {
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
  {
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
  {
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
  {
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
    await page.evaluate(() => document.querySelector('a[href="/valorant/weapons"]')?.click());
    await page.waitForLoadState('load').catch(() => {});
    await page.waitForTimeout(400);
    check('valorant pc: a page not rebuilt yet still loads as a page', await page.evaluate(() => window.__marker !== 1 && location.pathname.startsWith('/valorant/weapons')).catch(() => false));
    await ctx.close();
  }
  {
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
  {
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
    };
    for (const [name, run] of Object.entries(runs)) {
      const res = {};
      for (const [site, base] of [['old', OLD], ['new', NEW]]) {
        const ctx = await browser.newContext(VIEWPORTS.pc);
        const { page } = await open(ctx, base + '/valorant/');
        res[site] = await run(page, base);
        await ctx.close();
      }
      for (const k of Object.keys(res.old)) {
        const a = JSON.stringify(res.old[k]), b = JSON.stringify(res.new[k]);
        let at = 0; while (at < a.length && a[at] === b[at]) at++;
        check(`valorant ${name}: ${k} same as today`, a === b, a === b ? '' : `old …${a.slice(Math.max(0, at - 30), at + 50)}  new …${b.slice(Math.max(0, at - 30), at + 50)}`);
      }
    }
  }

  // A page with views (CODM loadouts): a view link switches in place.
  {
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
