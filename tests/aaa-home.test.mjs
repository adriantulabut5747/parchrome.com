// The lobbies of the Triple A games: the gallery's sums, full last rows, and that every picture, tool and guide they name is there.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { around, fullRows, spot, wall } from '../app/sections/aaa/slide.ts';

const json = f => JSON.parse(readFileSync(new URL('../' + f, import.meta.url), 'utf8')), here = f => existsSync(new URL('../public/aaa/home/' + f, import.meta.url));
const NAV = json('app/data/game-nav.json');
const GAMES = [['gta-5', 'gta-5'], ['eld', 'elden-ring'], ['got', 'ghost-of-tsushima'], ['hk', 'hollow-knight'], ['mgs', 'metal-gear']].flatMap(([dir, key]) => json(`app/sections/${dir}/home.json`).map(g => ({ ...g, nav: key })));

test('the gallery goes the short way round and two pictures never touch', () => {
  assert.deepEqual([around(9, 10), around(-9, 10), around(3, 10), around(0, 8)], [-1, 1, 3, 0]);
  const W = 1000, edge = (o, side) => { const s = spot(o); return s.w * W + s.px + side * s.scale * W / 2; };
  for (let o = -2; o <= 1; o += 0.05) assert.ok(Math.abs(edge(o + 1, -1) - edge(o, 1) - 18) < 0.01, 'gap at ' + o.toFixed(2));
});

test('a row of cards always ends full', () => {
  for (let n = 1; n <= 30; n++) for (const first of [true, false])
    for (const [, cols, span] of fullRows('.x', n, 236, 12, first).matchAll(/--cols: (\d+); --span: (\d+)/g)) assert.equal((n - 1 + +span) % +cols, 0, `${n} cards in ${cols}`);
});

test('the wall of achievements ends full, and its wide ones fit in the first row', () => {
  for (let n = 1; n <= 90; n++) for (const [, cols, wide] of wall('.x', n, 118, 10).matchAll(/--cols: (\d+);.*?-n \+ (\d+)/g)) assert.ok((n + +wide) % +cols === 0 && wide * 2 <= +cols, `${n} in ${cols}, ${wide} wide`);
});

test('every picture, clip and icon of a lobby exists', () => {
  assert.equal(GAMES.length, 8);
  for (const g of GAMES) {
    const files = ['cover', 'calm', 'cups', 'side', 'tex', 'em', ...(g.map ? ['map'] : []), ...g.clips.map((_, i) => 't' + (i + 1)).concat(g.photos.map((_, i) => String(i + 1))).flatMap(f => [f, f + '-m', f + '-s'])];
    for (const f of files) assert.ok(here(`${g.key}/${f}.webp`), `${g.key}/${f}.webp`);
    assert.ok(here(g.key + '/calm.mp4'));
    assert.ok(g.clips.length + g.photos.length >= 8, g.key + ': eight pictures for the row in the banner');
    for (const c of g.clips) assert.match(c[2], /^[\w-]{11}$/);
    for (const [name, share, x, y, s] of g.cups) assert.ok(share > 0 && share <= 100 && x + s <= g.sheet[0] && y + s <= g.sheet[1], `${g.key}: ${name}`);
    assert.deepEqual(g.cups.map(c => c[1]), g.cups.map(c => c[1]).sort((a, b) => a - b), g.key + ': rarest first');
    for (const [k, v] of Object.entries(g.specs)) assert.equal(v.length, 2, g.key + ' ' + k);
    if (!g.map) continue;
    const tools = NAV[g.nav].groups.find(x => x.name === 'Tools').pages.map(p => p.name);
    for (const name of Object.keys(g.icons)) assert.ok(tools.includes(name), `${g.key}: no tool "${name}" in the menu`);
  }
});

test('every Hollow Knight guide has its photo', () => {
  const text = readFileSync(new URL('../app/sections/hk/guide-texts.tsx', import.meta.url), 'utf8');
  for (const [, id, , only] of text.matchAll(/^ {2}\{ id: '([\w-]+)'(, only: '(\w+)')?/gm)) for (const g of only ? [only] : ['hk', 'ss']) assert.ok(here(`${g}/g/${id}.webp`), `${g}/g/${id}`);
});
