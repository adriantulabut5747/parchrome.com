// node tests/mc-java-pages.mjs [address] : uses Minecraft's lobby and Resources pages the way a visitor does (search, filters,
// Copy, Random, links to one card, the windows, a list that doesn't load). Needs a running site (npm run dev, or
// npm run preview) and Chrome (CHROMIUM_PATH). Their rules alone: tests/mc-java.test.mjs.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:5173';
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const PC = { viewport: { width: 1440, height: 900 } }, PHONE = { viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true };
async function open(page, size, broken) {
  const c = await b.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'], ...size });
  await c.route(u => u.origin !== new URL(base).origin && !/fonts\.g/.test(u.hostname), r => r.abort());
  if (broken) await c.route(/\/mc-\w+\.json|\/(worlds|packs|shaders|modpacks|datapacks|seeds|commands)(-[\w-]+\.js|\.json)/, r => r.abort()); // built, and on the dev server
  const p = await c.newPage();
  p.setDefaultTimeout(10000);
  p.on('pageerror', e => { throw new Error(page + ': ' + e.message); });
  await p.goto(base + (page.startsWith('/') ? page : '/minecraft/java/' + page), { waitUntil: 'load', timeout: 45000 });
  await p.waitForSelector(broken ? '.mr-none' : '.mr-card:not(.is-wait), .mr-row');
  return p;
}
const copied = p => p.evaluate(() => navigator.clipboard.readText());
const inView = (p, sel) => p.waitForFunction(s => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && r.top >= 0 && r.top < innerHeight && r.left >= 0 && r.right <= innerWidth + 1; }, sel);

const runs = {
  async worlds() {
    const p = await open('worlds', PC), cards = p.locator('.mr-card');
    const all = await cards.count();
    assert.ok(all > 30, 'every world shows at once');
    assert.ok(new Set(await p.locator('.mr-site').allTextContents()).size > 3, 'each card says its site');
    assert.equal(await p.locator('.mr-by').count(), all - 1); // and who made it, but for our own
    for (const key of (await p.locator('.mr-tags button').all()).slice(1)) { await key.click(); const n = await cards.count(); assert.ok(n > 0 && n < all, await key.textContent()); }
    await p.fill('.mr-search input', 'zzqq');
    await p.click('.mr-none .mr-key'); // Show all worlds: the search and the filter both go
    assert.equal(await cards.count(), all);
    await p.click('.mr-paste .mr-key');
    assert.equal(await copied(p), '%APPDATA%\\.minecraft\\saves');
  },
  async link() { const p = await open('worlds#world-30', PC); await inView(p, '#world-30.is-marked'); },
  async seeds() {
    const p = await open('seeds', PHONE);
    await p.click('.is-big .mr-key.is-red');
    assert.match(await copied(p), /^-?\d+$/);
    await p.click('.mr-find .mr-key');
    await inView(p, '.mr-card.is-marked');
    assert.equal(new URL(p.url()).hash, '#' + await p.getAttribute('.is-marked', 'id'));
    await p.click('.is-marked .mr-pic');
    await p.waitForSelector('#pal-lightbox.open');
    await p.keyboard.press('Escape');
    await p.waitForSelector('#pal-lightbox:not(.open)', { state: 'attached' });
  },
  async packs() { // all of them at once; on a phone the last filter comes on screen when picked
    const p = await open('resource-packs', PHONE);
    assert.ok(await p.locator('.mr-card').count() > 90);
    await p.locator('.mr-tags button').last().click();
    assert.equal(await p.locator('.mr-group').count(), 1);
    await inView(p, '.mr-tags [aria-pressed="true"]');
  },
  async commands() {
    const p = await open('commands', PHONE), win = p.locator('dialog.mc-cmd[open]'), name = p.locator('.mr-cmd').nth(1), url = p.url();
    for (const [how, shut] of [['Escape', () => p.keyboard.press('Escape')], ['Back', () => p.goBack()], ['a tap outside', () => p.mouse.click(4, 4)]]) {
      await name.click(); await win.waitFor();
      await p.waitForTimeout(100);
      await shut(); await win.waitFor({ state: 'detached' });
      assert.equal(p.url(), url, how);
    }
    await p.locator('.mr-row .mr-key').first().click();
    assert.match(await copied(p), /^\/give @p (minecraft:)?diamond_sword/);
  },
  async lobby() {
    const p = await open('/minecraft/', PC), big = p.locator('.mlw-cap > b'), row = p.locator('.mlw-list a');
    assert.equal(await row.count(), 10);
    assert.equal(await p.locator('.mlp li').count(), 18);
    assert.equal(await p.locator('.mlp .mlf-site, .mlw-list .mlf-site').count(), 28, 'every world and pack says its site');
    await row.nth(5).hover();
    assert.equal(await big.textContent(), await row.nth(5).locator('b').textContent(), 'the pointed-at world is the large one');
    assert.equal(await p.locator('.mlw-view').getAttribute('href'), await row.nth(5).getAttribute('href'));
    const news = p.locator('dialog.mc-news[open]'), url = p.url();
    for (const shut of [() => p.keyboard.press('Escape'), () => p.goBack()]) {
      await p.locator('.mls-notes').click(); await news.waitFor();
      await p.waitForTimeout(100);
      await shut(); await news.waitFor({ state: 'detached' });
      assert.equal(p.url(), url);
    }
  },
  ...Object.fromEntries(['worlds', 'seeds', 'resource-packs', 'mods', 'shaders', 'commands', 'data-packs'].map(page => ['broken ' + page, async () => {
    const p = await open(page, PC, true);
    assert.match(await p.locator('.mr-none').first().textContent(), /did not load/);
  }])),
};
let failed = 0;
const list = Object.entries(runs);
await Promise.all([0, 1, 2].map(async () => { // three at a time
  for (let next; (next = list.shift());) await next[1]().then(() => console.log('ok   ' + next[0]), e => { failed++; console.log('FAIL ' + next[0] + ': ' + e.message.split('\n').slice(0, 3).join(' ')); });
}));
console.log(failed ? failed + ' failed' : 'all good');
await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]);
process.exit(failed ? 1 : 0);
