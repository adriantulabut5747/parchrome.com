// node --test tests/codm.test.mjs : the CODM lobby's season line and pictures, and the gun builds, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { findGuns, GUNS, SLOTS, TYPES } from '../app/sections/codm/builds.ts';
import { asText, BR, KITS, MP, rows } from '../app/sections/codm/loadoutData.ts';
import { current, date, daysLeft, EVENTS, LAST, reached, SEASON, videoName, when } from '../app/sections/codm/timeline.ts';

const days = [...EVENTS.map(e => e.at), SEASON.end];
test('season line: on each dot on its day, between dots in between, never past the last', () => {
  assert.ok(days.every((d, i) => !i || d > days[i - 1]));
  days.forEach((d, i) => assert.equal(reached(days, d), i));
  assert.equal(reached(days, days[0] - 1), 0);
  assert.equal(reached(days, (days[1] + days[2]) / 2), 1.5);
  assert.equal(reached(days, SEASON.end + 9e9), days.length - 1);
});
test('days: today, tomorrow, then the date; no clock yet = the date', () => {
  const d = EVENTS[2].at;
  assert.deepEqual([when(d, d - 1), when(d, d), when(d, d + 864e5), when(d, null)], ['Tomorrow', 'Today', 'December 24', 'December 24']);
  assert.equal(date(SEASON.end, 'short'), 'Jan 14');
});
test('season: hidden once the live clock names another one, or long after the estimated end', () => {
  assert.equal(current(11, SEASON.end + 9e9), true);
  assert.equal(current(12, SEASON.start), false);
  assert.equal(current(null, SEASON.end), true);
  assert.equal(current(null, SEASON.end + 15 * 864e5), false);
});
test('video names lose the channel’s prefix', () => {
  assert.equal(videoName('Call of Duty®: Mobile - Season 11: Winter Wasteland Official Trailer'), 'Season 11 Winter Wasteland Official Trailer');
  assert.equal(videoName('Okey dokey'), 'Okey dokey');
});
test('pictures: every one the lobby names is there', () => {
  const art = fs.readdirSync(new URL('../app/sections/codm/art', import.meta.url)).map(f => f.replace('.webp', ''));
  for (const e of [...EVENTS, LAST]) assert.ok(art.includes(e.pic), e.pic);
  const src = fs.readFileSync(new URL('../app/sections/codm/Lobby.tsx', import.meta.url), 'utf8');
  const used = [...src.matchAll(/pic\('([\w-]+)'\)|pic: '([\w-]+)'/g)].map(m => m[1] || m[2]);
  assert.ok(used.length > 6);
  for (const p of used) assert.ok(art.includes(p), p);
});
test('builds: every code names exactly the slots in its list, five parts at most, one entry a gun', () => {
  assert.equal(new Set(GUNS.map(g => g.name)).size, GUNS.length);
  for (const g of GUNS) {
    assert.ok(TYPES.some(([k]) => k === g.type), g.name);
    assert.ok(g.multiplayer || g.battleroyale, g.name);
    for (const b of [g.multiplayer, g.battleroyale]) {
      if (!b) continue;
      const slots = SLOTS.flatMap((s, i) => (b.parts[s] ? [i + 1] : []));
      assert.equal(slots.length, Object.keys(b.parts).length, g.name);
      assert.ok(slots.length >= 4 && slots.length <= 5, g.name);
      if (b.code) assert.match(b.code, new RegExp(`^${g.name}-${slots.map(n => n + '[A-Z]').join('')}$`));
    }
  }
});
test('builds: the search ignores dashes and spaces, and finds parts and creators', () => {
  const names = (...a) => findGuns(...a).map(g => g.name);
  assert.deepEqual(names('multiplayer', '', 'USS-9'), ['USS 9']);
  assert.deepEqual(names('multiplayer', '', 'tundra'), ['LW3-Tundra']);
  assert.ok(names('multiplayer', '', 'monolithic').includes('Fennec'));
  assert.ok(names('multiplayer', 'smg', 'iferg').every(n => GUNS.find(g => g.name === n).type === 'smg'));
  assert.deepEqual(names('battleroyale', 'pistol', ''), []);
});
test('loadouts: five parts a build, split three and two around the gun, a video for each, one address a loadout', () => {
  const guns = JSON.parse(fs.readFileSync(new URL('../public/codm-weapons.json', import.meta.url), 'utf8')).guns.map(g => g.name);
  for (const list of [MP, BR]) {
    assert.equal(new Set(list.map(l => l.id)).size, list.length);
    // a range's heading is drawn where the range changes, so a range must not come back further down
    assert.equal(new Set(list.map(l => l.range)).size, list.filter((l, i) => l.range !== list[i - 1]?.range).length);
    for (const l of list) {
      assert.ok(KITS[l.range], l.id);
      assert.equal(!!(l.second && l.perk && l.role), list === BR, l.id);
      for (const g of [l, l.second].filter(Boolean)) {
        assert.ok(guns.includes(g.gun) || g.gun === 'Signal 50', g.gun); // the wiki has no Signal 50 yet
        for (const b of g.builds) {
          assert.equal(Object.keys(b.parts).length, 5, g.gun);
          const [top, under] = rows(b.parts);
          assert.deepEqual([top.length, under.length].sort(), [2, 3], g.gun);
          assert.deepEqual([...top, ...under].sort(), Object.keys(b.parts).sort());
          assert.match(b.video, /^[\w-]{11}$/);
          for (const part of Object.values(b.parts)) assert.ok(asText(g, b).includes(part), part);
        }
      }
    }
  }
});
test('days left: whole days, then one, then the last, then nothing', () => {
  const D = 864e5;
  assert.deepEqual([21.9 * D, 2 * D, 1.5 * D, D, 1, 0, -D].map(daysLeft), ['21 days left', '2 days left', '1 day left', 'Last day', 'Last day', '', '']);
});
test('all tools: a card for every tool in the menu, and every picture it names is there', () => {
  const src = fs.readFileSync(new URL('../app/sections/codm/Tools.tsx', import.meta.url), 'utf8');
  const nav = JSON.parse(fs.readFileSync(new URL('../app/data/game-nav.json', import.meta.url), 'utf8'))['call-of-duty-mobile'];
  const menu = nav.groups.find(g => g.name === 'Tools');
  for (const p of menu.pages.filter(p => p.link !== menu.link)) assert.match(src, new RegExp(`<Card (big )?to=(\\{\`|")${p.link.split('/').pop()}\\b`), p.name);
  const used = [...src.matchAll(/'((?:gun|site|s11)-[\w-]+)'/g)].map(m => m[1]);
  assert.ok(used.length >= 9);
  for (const p of used) assert.ok(fs.existsSync(new URL(`../app/sections/codm/art/${p}.webp`, import.meta.url)), p);
});
