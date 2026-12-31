// The lobbies of the Triple A games: full rows of posters, and that every picture and page they name is there.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { inRow } from '../app/sections/aaa/slide.ts';

const json = f => JSON.parse(readFileSync(new URL('../' + f, import.meta.url), 'utf8')), here = f => existsSync(new URL('../public/aaa/home/' + f, import.meta.url));
const NAV = json('app/data/game-nav.json');
const GAMES = [['gta-5', 'gta-5'], ['eld', 'elden-ring'], ['got', 'ghost-of-tsushima'], ['hk', 'hollow-knight'], ['mgs', 'metal-gear'], ['ac', 'assassins-creed'], ['hz', 'horizon']].flatMap(([dir, key]) => json(`app/sections/${dir}/home.json`).map(g => ({ ...g, nav: key })));

test('every row of posters is full', () => {
  for (let n = 1; n <= 30; n++) for (const most of [1, 2, 3, 4, 7, 8]) {
    let left = n;
    for (let i = 0; i < n;) { const k = inRow(i, n, most); assert.ok(k >= 1 && k <= most, `${n} by ${most}: ${k}`); for (let j = 0; j < k; j++) assert.equal(inRow(i + j, n, most), k, `${n} by ${most}, card ${i + j + 1}`); i += k; left -= k; }
    assert.equal(left, 0);
  }
});

test('every picture and clip of a lobby exists', () => {
  assert.equal(GAMES.length, 17);
  for (const g of GAMES) {
    const files = ['cover', 'calm', 'cups', 'side', 'tex', 'em', ...(g.map ? ['map'] : []), ...(g.atlas ? ['atlas'] : []), ...g.clips.map((_, i) => 't' + (i + 1)).concat(g.photos.map((_, i) => String(i + 1))).flatMap(f => [f, f + '-m', f + '-s'])];
    for (const f of files) assert.ok(here(`${g.key}/${f}.webp`), `${g.key}/${f}.webp`);
    assert.ok(here(g.key + '/calm.mp4'));
    assert.equal((g.clips.length + g.photos.length) % 2, 0, g.key + ': the two columns of the gallery end level');
    for (const c of g.clips) assert.match(c[2], /^[\w-]{11}$/);
    for (const [name, share, x, y, s] of g.cups) assert.ok(share > 0 && share <= 100 && x + s <= g.sheet[0] && y + s <= g.sheet[1], `${g.key}: ${name}`);
    assert.deepEqual(g.cups.map(c => c[1]), g.cups.map(c => c[1]).sort((a, b) => a - b), g.key + ': rarest first');
    for (const [k, v] of Object.entries(g.specs)) assert.equal(v.length, 2, g.key + ' ' + k);
    // the Assassin's Creed games, GTA IV, San Andreas and Horizon list their pages in a file of their own
    const own = g.nav === 'assassins-creed' ? `app/sections/ac/${g.key}/pages.json` : g.nav === 'horizon' ? `app/sections/hz/${g.key}/pages.json` : /^gta-(4|san)/.test(g.key) && `app/sections/${g.key}/pages.json`;
    if (!g.map && !own) continue;
    // a page of one game only says so in `only`, with that game's name in the address
    const only = { ss: 'silksong', mgv: 'v', mgd: 'delta' }[g.key], pages = !own ? NAV[g.nav].groups.filter(x => /Tools|Archive/.test(x.name)).flatMap(x => x.pages).filter(p => p.name !== 'Map' && !p.soon && (!p.only || p.only === only)).map(p => p.link.split('/').pop())
      : json(own).filter(p => /Tools|Archive/.test(p.group) && p.slug !== 'map').map(p => p.slug);
    // some games also have posters for their Resources pages, for the picture cards on that page
    assert.deepEqual(pages.filter(p => !(p in (g.art ?? {}))), [], g.key + ': a poster for each page in the menu');
    for (const [id, x] of Object.entries(g.art ?? {})) assert.ok(x >= 0 && x <= 100 && here(`${g.key}/p/${id}.webp`), `${g.key}/p/${id}.webp`);
  }
});

test('the four main pages stand in the same order in every game that has them', () => {
  for (const k of ['elden-ring', 'gta-5', 'hollow-knight', 'ghost-of-tsushima', 'metal-gear']) {
    assert.deepEqual(NAV[k].groups.map(g => g.name), ['Discover', 'Resources', 'Tools', 'Archive'], k);
    assert.equal(NAV[k].groups[2].pages[0].link, `/${k}/map`, k + ': the map is the first of the tools');
  }
});

test('every address that moved leads to a page we have, on Netlify and everywhere else', () => {
  const moved = json('app/data/moved.json'), have = new Set(json('app/legacy/added.json').map(p => p.path.replace(/\/$/, ''))), rules = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8');
  for (const [from, to] of Object.entries(moved)) {
    assert.ok(!have.has(from), from + ' still has a page'); assert.ok(have.has(to.split(/[?#]/)[0].replace(/\/$/, '')), to);
    assert.ok(rules.includes(`${from}  ${to.replace('#', to.includes('?') ? '&go=' : '?go=')}  301`), from + ' has no line in public/_redirects');
  }
});
