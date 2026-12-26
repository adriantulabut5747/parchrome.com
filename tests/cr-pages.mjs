// node tests/cr-pages.mjs [address] : clicks through every Clash Royale page. Needs a running site (npm run dev) and Chrome (CHROMIUM_PATH).
// The Leaderboard also runs on 1,000 made-up players: the ratings, the clans and the page keys only show from 100 up.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:5173', json = p => JSON.parse(readFileSync(new URL('../public/' + p, import.meta.url), 'utf8'));
const cards = json('cr-cards.json').cards, decks = json('cr-decks.json').decks, id = n => cards.find(c => c.name === n).id;
const thousand = { updated: '2026-12-20T06:00:00Z', players: Array.from({ length: 1000 }, (_, i) => ({ rank: i + 1, tag: '#T' + i, name: 'Player ' + (i + 1), elo: Math.round(3300 - 26 * Math.log(i + 1) ** 1.35), clan: 'Clan ' + (i * 7) % 60, clanTag: '#C' + (i * 7) % 60, deck: decks[i % 56].cards, tower: 159000000, games: 20, wins: 9 + (i % 7), form: 'WWLWLWWLLW', climb: (i % 90) - 30, span: 20, seen: '2026-12-19T12:00:00Z' })) };

const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const runs = {
  async lobby(p) {
    assert.equal(await p.locator('.ry-wks li').count(), 5);
    await p.waitForSelector('.ry-map li');
    assert.ok(await p.locator('.ry-map li').count() > 20);
    await p.fill('.ry-find input', 'pekka');
    assert.match(await p.locator('.ry-hits li').first().innerText(), /P\.E\.K\.K\.A/);
    // Hall of Fame: the best win rate first, then the most matches
    const hall = p.locator('#hall-of-fame'), rows = () => hall.locator('.ry-rw-w b').allInnerTexts().then(t => t.map(parseFloat));
    const top = [...decks].sort((a, b) => b.games - a.games).slice(0, 30), best = Math.max(...top.map(d => d.winRate)), wr = await rows();
    assert.equal(wr[0], best); assert.deepEqual(wr, [...wr].sort((a, b) => b - a));
    await hall.locator('button:has-text("Matches")').click();
    assert.equal((await rows())[0], top[0].winRate);
    assert.match(await hall.locator('.ry-more, .ry-key').first().getAttribute('href'), /decks$/);
    // the live files win when they are newer
    await p.route('https://raw.githubusercontent.com/**/cr-decks.json', r => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, json: { updated: new Date(Date.now() - 2 * 36e5 - 6e4).toISOString(), battles: 9, games: 18, decks: decks.slice(0, 3) } }));
    await p.reload({ waitUntil: 'load' });
    await p.waitForFunction(() => document.querySelectorAll('#hall-of-fame .ry-rw > li').length === 3);
    assert.match(await hall.locator('.ry-sub').innerText(), /updated 2\shours\sago\.$/);
  },
  async cards(p) {
    assert.equal(await p.locator('.yc-t').count(), cards.length);
    await p.click('.rd-styles button:nth-child(4)');
    assert.match(p.url(), /type=spell/);
    assert.equal(await p.locator('.yc-t').count(), cards.filter(c => c.type === 'spell').length);
    await p.fill('.rd-find input', 'goblin barrel');
    assert.equal(await p.locator('.yc-t').count(), 1);
    await p.click('button.yc-t');
    assert.match(p.url(), new RegExp('card=' + id('Goblin Barrel')));
    assert.equal(await p.locator('#ycName').innerText(), 'Goblin Barrel');
    await p.goBack();
    await p.waitForFunction(() => !document.querySelector('.yc-p').open && !location.search.includes('card='));
    await p.goto(base + '/clash-royale/cards?card=' + id('Knight'), { waitUntil: 'load' });
    await p.waitForSelector('.yc-p[open]');
    await p.keyboard.press('ArrowRight');
    await p.waitForFunction(() => document.querySelector('#ycName').textContent !== 'Knight');
  },
  async 'deck-builder'(p) {
    for (const n of ['Knight', 'Skeletons', 'Cannon', 'Musketeer', 'Hog Rider', 'Fireball', 'The Log', 'Ice Spirit', 'Zap']) await p.click(`.yp button[title="${n}"]`);
    assert.equal(await p.locator('.yb-hand button').count(), 8);
    assert.match(await p.locator('.yb-deck header p').innerText(), /full/);
    await p.click('.yb-hand button[title="Knight"]');
    await p.click('.yb-card .ry-tabs button:has-text("Evolution")');
    assert.match(p.url(), new RegExp(`deck=${id('Knight')},.*slots=1,0`));
    await p.click('.yb-card > .ry-key');
    assert.equal(await p.locator('.yb-hand button').count(), 7);
    await p.click('.yb-like li button');
    assert.equal(await p.locator('.yb-hand button').count(), 8);
    const at = p.url();
    await p.goto(at, { waitUntil: 'load' });
    await p.waitForSelector('.yb-hand button');
    assert.equal(p.url(), at);
  },
  async 'deck-check'(p) {
    await p.fill('.yt-paste input', 'hello');
    assert.equal(await p.locator('.yt-bad').count(), 1);
    await p.fill('.yt-paste input', `https://link.clashroyale.com/en/?clashroyale://copyDeck?deck=${decks[0].cards.map(c => c[0]).join(';')}&slots=${decks[0].cards.map(c => c[1] || 0).join(';')}&tt=159000000&l=Royals`);
    assert.equal(await p.locator('#ytRes').innerText(), 'Nothing is missing');
    await p.click('.yb-deck header .ry-key');
    await p.click('.yt-res li button');
    assert.equal(await p.locator('.yb-hand button').count(), 1);
    assert.equal(await p.locator('.yt-res .is-ok').count() > 0, true);
  },
  async 'deck-roulette'(p) {
    await p.click('.yt-styles button:nth-child(5)');
    await p.click('.yt-keys .ry-key--red');
    await p.waitForSelector('.yt-reels .is-done', { timeout: 6000 });
    const names = await p.locator('.yt-reels a').evaluateAll(a => a.map(x => x.getAttribute('aria-label')));
    assert.ok(names.length === 8 && names.some(n => /X-Bow|Mortar/.test(n)), names.join());
  },
  async 'elixir-trainer'(p) {
    const name = () => p.locator('.yt-ask h2').innerText(), cost = n => cards.find(c => c.name === n).elixir, one = await name();
    await p.keyboard.press(String(cost(one)));
    await p.waitForFunction(n => document.querySelector('.yt-ask h2').textContent !== n, one);
    const two = await name();
    await p.click(`.yt-pad button:nth-child(${cost(two) === 9 ? 1 : cost(two) + 1})`);
    assert.match(await p.locator('.yt-ask > p').innerText(), new RegExp('costs ' + cost(two)));
    await p.reload({ waitUntil: 'load' });
    await p.waitForSelector('.yt-wall .is-on');
    assert.equal(await p.locator('.yt-wall .is-on').count(), 1);
  },
  async leaderboard(p) {
    await p.route('**/cr-top.json*', r => r.fulfill({ json: thousand }));
    await p.reload({ waitUntil: 'load' });
    await p.waitForSelector('.yl-clans');
    assert.equal(await p.locator('.rd-row').count(), 50);
    await p.click('.yl-pages .yl-pg:has-text("2")');
    assert.equal(await p.locator('.rd-tile b').first().innerText(), '51');
    await p.click('.yl-clans button');
    assert.match(p.url(), /clan=C/);
    await p.click('.yl-chips .rd-reset');
    await p.click('.yl-plot button:not(:disabled)');
    assert.match(p.url(), /elo=/);
    await p.click('.yl-chips .rd-reset');
    await p.fill('.rd-find input', 'player 777');
    await p.waitForFunction(() => document.querySelectorAll('.rd-row').length === 1);
    await p.click('.rd-tog');
    assert.match(p.url(), /player=T776/);
    await p.goto(base + '/clash-royale/leaderboard?player=T500', { waitUntil: 'load' });
    await p.waitForSelector('[data-tag="T500"].is-open');
  },
};
let bad = 0;
await Promise.all(Object.entries(runs).map(async ([name, run]) => {
  const c = await b.newContext({ serviceWorkers: 'block', viewport: { width: 1440, height: 900 } }), p = await c.newPage(), wrong = [];
  p.setDefaultTimeout(15000);
  await p.route('https://raw.githubusercontent.com/**', r => r.abort()); // the numbers in public/ are the ones compared here
  p.on('pageerror', e => wrong.push(e.message.slice(0, 200)));
  try {
    await p.goto(`${base}/clash-royale/${name === 'lobby' ? '' : name}`, { waitUntil: 'load', timeout: 45000 });
    await p.waitForSelector('.ry img[src*="/cards/"]', { state: 'attached' }).catch(() => {});
    await p.waitForTimeout(1200);
    await run(p);
  } catch (e) { wrong.push(e.message.split('\n').slice(0, 4).join(' ')); }
  if (wrong.length) bad++;
  console.log(wrong.length ? 'BAD ' : 'ok  ', name, wrong.join(' | '));
  await c.close();
}));
await b.close();
process.exit(bad ? 1 : 0);
