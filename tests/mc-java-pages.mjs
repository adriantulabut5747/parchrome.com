// node tests/mc-java-pages.mjs [address] [name] : uses Minecraft's lobby and Resources pages the way a visitor does (search, filters,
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
  await p.waitForSelector(broken ? '.mr-none' : '.mr-card:not(.is-wait), .mr-row, .mlc-name', { timeout: 40000 });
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
    const p = await open('/minecraft/', PC), tool = p.locator('.mlt-t h3'), slot = p.locator('.mlt-slots a');
    const tools = await slot.count();
    assert.equal(await p.locator('#toolsT').textContent(), tools + ' free tools.');
    assert.equal(new Set(await slot.locator('img').evaluateAll(l => l.map(x => x.src))).size, tools, 'every tool has its own picture');
    await slot.nth(3).hover();
    assert.equal(await tool.textContent(), await slot.nth(3).getAttribute('aria-label'), 'the pointed-at tool is on the screen');
    await p.waitForFunction(() => /firework/.test([...document.querySelectorAll('.mlt-scene')].at(-1).src));
    await slot.nth(5).focus(); await p.keyboard.press('Tab');
    assert.equal(await tool.textContent(), await slot.nth(6).getAttribute('aria-label'), 'and so is the one Tab moves to');

    await p.locator('#crafting').scrollIntoViewIfNeeded();
    const item = p.locator('.mlk-pick button'), cells = p.locator('.mlk-grid span'), filled = p.locator('.mlk-grid img');
    await item.first().waitFor();
    for (const [name, pieces] of [['Beacon', 9], ['Shield', 7], ['Spyglass', 3]]) { // a small recipe keeps its places on the grid
      await p.locator(`.mlk-pick button[aria-label="${name}"]`).click();
      assert.equal(await p.locator('.mlk-pick h3').textContent(), name);
      assert.equal(await filled.count(), pieces, name);
    }
    assert.deepEqual(await cells.evaluateAll(l => l.map(x => x.childElementCount)), [0, 1, 0, 0, 1, 0, 0, 1, 0], 'the spyglass stands in the middle column');
    assert.equal(await item.count(), 20);

    assert.equal(await p.locator('.mlp .mlp-top, .mlp li').count(), 18);
    assert.equal(await p.locator('.mlw li').count(), 10);
    assert.equal((await p.locator('.mlp .mlf, .mlw .mlf').allTextContents()).filter(x => /on ./i.test(x)).length, 28, 'every world and pack says its site');
    assert.ok(await p.locator('.mla a').count() >= 2);
    // the banner's title once kept the whole page redrawing from off the screen, and it lagged: down here nothing moves
    await p.locator('#worlds').evaluate(e => e.scrollIntoView());
    await p.waitForFunction(() => !document.getAnimations().some(a => a.playState === 'running'), null, { timeout: 8000 });

    await p.locator('.mlc .mch-copy').nth(2).click();
    assert.match(await copied(p), /^\/summon horse /);
    const url = p.url(), whole = p.locator('dialog.mc-cmd[open]'), news = p.locator('dialog.mc-news[open]');
    for (const [key, win] of [[p.locator('.mlc-name').first(), whole], [p.locator('.mls-notes'), news]]) {
      for (const shut of [() => p.keyboard.press('Escape'), () => p.goBack()]) {
        await key.click(); await win.waitFor();
        await p.waitForTimeout(100);
        await shut(); await win.waitFor({ state: 'detached' });
        assert.equal(p.url(), url);
      }
    }
    const href = await slot.nth(9).getAttribute('href');
    await slot.nth(9).click(); // a click opens the tool
    await p.waitForURL('**' + href);
  },
  async 'lobby on a phone'() { // a finger can't point: the first tap shows the tool, the next one opens it
    const p = await open('/minecraft/', PHONE), slot = p.locator('.mlt-slots a').nth(1), url = p.url();
    await slot.scrollIntoViewIfNeeded();
    await slot.tap();
    assert.equal(await p.locator('.mlt-t h3').textContent(), await slot.getAttribute('aria-label'));
    await p.waitForTimeout(400);
    assert.equal(p.url(), url, 'the first tap stays here');
    await slot.tap();
    await p.waitForURL(/\/minecraft\/tools\/potion/);
  },
  ...Object.fromEntries(['worlds', 'seeds', 'resource-packs', 'mods', 'shaders', 'commands', 'data-packs'].map(page => ['broken ' + page, async () => {
    const p = await open(page, PC, true);
    assert.match(await p.locator('.mr-none').first().textContent(), /did not load/);
  }])),
};
let failed = 0;
const list = Object.entries(runs).filter(([k]) => !process.argv[3] || k.startsWith(process.argv[3]));
await Promise.all([0, 1, 2].map(async () => { // three at a time
  for (let next; (next = list.shift());) await next[1]().then(() => console.log('ok   ' + next[0]), e => { failed++; console.log('FAIL ' + next[0] + ': ' + e.message.split('\n').slice(0, 3).join(' ')); });
}));
console.log(failed ? failed + ' failed' : 'all good');
await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]);
process.exit(failed ? 1 : 0);
