// node --test tests/valorant.test.mjs : the Valorant tools' own maths, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { advice, nextCredits } from '../app/sections/valorant/economyRules.ts';
import { fromSearch, near, toSearch } from '../app/sections/valorant/lineup.ts';
import { lineups, onlyMap } from '../scripts/lineup-stamps.mjs';
import { LOOKS, net, placeOf, pose } from '../app/sections/valorant/idle.ts';
import * as aim from '../app/sections/valorant/aimRules.ts';
import { TASKS } from '../app/sections/valorant/aimTasks.ts';
import { makeRound } from '../app/sections/valorant/quizRound.ts';

const json = f => JSON.parse(fs.readFileSync(new URL('../app/data/valorant/' + f, import.meta.url), 'utf8'));

test('economy: income, streak, cap', () => {
  assert.equal(nextCredits({ left: 0, won: true, losses: 2, kills: 2, plant: true }), 3700);
  assert.deepEqual([0, 1, 2, 5].map(losses => nextCredits({ left: 0, won: false, losses })), [1900, 2400, 2900, 2900]);
  assert.equal(nextCredits({ left: 100, won: false, losses: 2, lived: true }), 1100);
  assert.equal(nextCredits({ left: 8000, won: true, losses: 0 }), 9000);
});

test('economy: advice', () => {
  assert.deepEqual(advice(4000, 0), { call: 'full', spare: 100, afterLoss: 5900 });
  assert.deepEqual(advice(2300, 0), { call: 'save', spare: 300, afterLoss: 4200 });
  assert.deepEqual(advice(1900, 0), { call: 'force', spare: 0, afterLoss: 3800 });
});

test('quiz: ten fair questions, with and without the gun list', () => {
  const { agents } = json('agents.json');
  const { maps } = json('maps.json');
  const guns = [300, 450, 500, 2900, 2900, 4700].map((cost, i) => ({ name: 'G' + i, cost, icon: '' }));
  for (let i = 0; i < 300; i++) {
    for (const g of [guns, []]) {
      const round = makeRound(agents, maps, g);
      assert.equal(round.length, 10);
      for (const q of round) {
        assert.equal(q.options.length, 4, q.ask);
        assert.ok(!q.pic?.endsWith('-.webp'), 'a passive has no key, so no picture');
        assert.equal(new Set(q.options).size, 4, q.ask);
        assert.ok(q.options.includes(q.answer), q.ask);
      }
    }
  }
});

test('lineup: a link survives the trip, a broken one is refused', () => {
  const l = { m: 'ascent', a: 'sova', k: 'E', s: [10.5, 20], t: [70, 33.3], n: 'Two bounces & a half charge' };
  const ok = m => m === 'ascent';
  assert.deepEqual(fromSearch(toSearch(l), ok), l);
  for (const bad of ['', '?m=ascent&s=1,2', '?m=nope&s=1,2&t=3,4', '?m=ascent&s=1,200&t=3,4', '?m=ascent&s=,&t=3,4', '?m=ascent&s=a,b&t=3,4']) assert.equal(fromSearch(bad, ok), null, bad);
});

test('lineup: a spot is named after the callout beside it', () => {
  const { callouts } = json('maps.json').maps.find(m => m.slug === 'ascent');
  assert.equal(near(callouts, [48, 20]), 'A Main');
  assert.equal(near(callouts, [0, 100]), '');
});

test('lineup videos: every way creators write their timestamps', () => {
  const read = (agent, map, desc) => lineups(desc, { agent, map, length: 100 });
  // the side in front of each line
  assert.deepEqual(read('sova', 'summit', '0:00 ATT A Site Close\n0:18 DEF B Retake 1\nShock Dart Lineups\n0:40 SHOCK A Post Plant 1'),
    [['A Site Close', 0, 18, 'E', 'A', 'A'], ['B Retake 1', 18, 40, 'E', 'D', 'B'], ['A Post Plant 1', 40, 100, 'Q', 'A', 'A']]);
  // one heading halfway: what comes before it is the other side
  assert.deepEqual(read('fade', 'bind', '0:00 The Best Fade Lineups On Bind\n0:07 A Pocket *Seize*\nDefender Fade Lineups: 0:30\n0:34 Early Mid Info'),
    [['A Pocket Seize', 7, 30, 'Q', 'A', 'A'], ['Early Mid Info', 34, 100, 'E', 'D', 'M']]);
  // ability and side carried down the list, the site is where it lands
  assert.deepEqual(read('kay-o', 'summit', '0:00 Attack\n0:05 ZERO/point: A Lobby to B\n0:31 Tiles to Mid\n0:54 Defense, FLASH/drive: B to A Main'),
    [['A Lobby to B', 5, 31, 'E', 'A', 'B'], ['Tiles to Mid', 31, 54, 'E', 'A', 'M'], ['B to A Main', 54, 100, 'Q', 'D', 'A']]);
  assert.deepEqual(read('brimstone', 'fracture', '0:00 Intro\n0:03 Site A: Prevention of Deactivation - Incendiary 01\n0:20 - B Default from Attacker Side\n0:50 - B Default from Attacker Side\n1:20 THANKS FOR WATCHING'),
    [['A Site Defuse Denial Incendiary 1', 3, 20, 'Q', 'A', 'A'], ['B Default from Attacker Side', 20, 50, 'Q', '', 'B'], ['B Default from Attacker Side (2)', 50, 80, 'Q', '', 'B']]);
  assert.deepEqual(read('veto', 'fracture', 'ATTACK SIDE\n0:00 Flank Trips\nA DEFENSE\n0:20 A Setup 1\n0:40 Attack - B\n1:00 [B Defense]\n1:20 Outtro'),
    [['Flank Trips', 0, 20, '', 'A', ''], ['A Setup 1', 20, 40, '', 'D', 'A'], ['B site', 40, 60, '', 'A', 'B'], ['B Defense', 60, 80, '', 'D', 'B']]);
  // time ranges, whole groups under one stamp, and what a sentinel leaves on a site
  assert.deepEqual(read('yoru', 'summit', "Intro // 0:00-0:09\n0:09-0:40 - A Main Flash\n0:40 Attacker B site flash tp's"),
    [['A Main Flash', 9, 40, 'Q', '', 'A'], ['B site flash teleports', 40, 100, 'E', 'A', 'B']]);
  assert.deepEqual(read('killjoy', 'split', '0:00 intro!\n0:10 a setups!\n0:30 b lineups!\n1:00 Molly Lineups\n1:30 outro!'),
    [['A setups', 10, 30, '', 'D', 'A'], ['B lineups', 30, 60, 'C', '', 'B'], ['Molly Lineups', 60, 90, 'C', '', '']]);
});

test('lineup videos: one map out of an "every map" video', () => {
  const read = (agent, map, desc) => lineups(onlyMap(desc, map, ['bind', 'breeze', 'haven']), { agent, map, length: 300 });
  const chapters = 'Bind is my favourite map\n0:00 Intro\n0:10 1. BIND\n1:00 BreezeLineups\n2:00 - Haven One Ways\n4:00 Thank you!';
  assert.deepEqual(read('omen', 'bind', chapters), [['Every lineup', 10, 60, '', '', '']]);
  assert.deepEqual(read('omen', 'haven', chapters), [['One Ways', 120, 240, 'E', '', '']]);
  assert.deepEqual(read('neon', 'breeze', 'BIND\n0:05 A Short stun\nBREEZE\nAttack\n0:30 A Main stun\n0:50 Mid wall\nHAVEN\n1:10 C Long stun'),
    [['A Main stun', 30, 50, 'Q', 'A', 'A'], ['Mid wall', 50, 70, 'C', 'A', 'M']]);
  assert.deepEqual(read('veto', 'breeze', '00:00 Best Veto Setups 2026\n00:10 Veto Setup Bind A Main\n00:28 Veto Setup Breeze B Site from A Main\n00:50 Veto Setup Haven C Site'),
    [['B Site from A Main', 28, 50, '', '', 'B']]);
  assert.deepEqual(read('raze', 'bind', '1:15 - (Q) Haven\n1:46 - (C) Bind\n3:25 - (E) Breeze'), [['Every lineup', 106, 205, 'C', '', '']]);
  assert.deepEqual(read('hush', 'haven', '4:13 Site Entries – Haven A\n4:40 Practice routine'), [['A site', 253, 280, '', '', 'A']]);
  assert.deepEqual(read('neon', 'haven', '0:10 Bind\n1:00 Breeze'), []);
});

test('lineup videos: the saved list is sound', () => {
  const { videos } = json('lineups.json');
  const known = new Set(json('maps.json').maps.map(m => m.slug));
  assert.equal(new Set(videos.map(v => v.map + v.agent + v.id)).size, videos.length, 'a video is listed once per map and agent');
  for (const v of videos) {
    assert.ok(known.has(v.map) && /^[\w-]{11}$/.test(v.id) && v.by, v.id);
    assert.equal(new Set(v.rows.map(r => r[1])).size, v.rows.length, v.id);
    for (const [title, start, end, key, side, site] of v.rows) assert.ok(title && end > start && /^[CQEX]?$/.test(key) && /^[AD]?$/.test(side) && /^[ABCM]?$/.test(site), `${v.id} ${start} ${title}`);
  }
});

test('lineups: a start second names one lineup of a map and agent', () => {
  const seen = new Set();
  for (const v of json('lineups.json').videos) {
    for (const r of v.rows) {
      const key = `${v.agent} ${v.map} ${r[1]}`;
      assert.ok(!seen.has(key), key);
      seen.add(key);
    }
  }
});

test('agent guides: every clip and smoke has a place on the map', async () => {
  const dir = new URL('../app/sections/valorant/guides/', import.meta.url), guides = {};
  for (const f of fs.readdirSync(dir).filter(f => !/^(index|types)\.ts$/.test(f))) guides[f.slice(0, -3)] = Object.values(await import(new URL(f, dir)))[0];
  const index = fs.readFileSync(new URL('index.ts', dir), 'utf8');
  const { videos } = json('lineups.json'), { maps } = json('maps.json'), { agents } = json('agents.json');
  const { siteOf } = await import(new URL('types.ts', dir)), slugs = new Set(agents.map(a => a.slug));
  assert.deepEqual([siteOf('Holding B'), siteOf('Stop a push on B', 'mid-courtyard'), siteOf('From B', 'a-main'), siteOf('Is anyone coming A? From B', [59, 20]), siteOf('Who is in mid?', 'mid-top')], ['B', 'B', 'A', 'A', 'Mid']);
  for (const [slug, g] of Object.entries(guides)) {
    assert.ok(index.includes(`from './${slug}'`), `${slug} is missing in guides/index.ts`);
    assert.deepEqual(g.kit.map(k => k.key).sort(), agents.find(a => a.slug === slug).abilities.map(a => a.key).filter(Boolean).sort());
    for (const [who, team] of g.team) assert.ok(team.length && team.every(t => slugs.has(t)), `${slug}: ${who}`);
    const spotsOf = map => new Map(maps.find(m => m.slug === map).callouts.flatMap(c => c.items).map(c => [c.key, c.spots]));
    for (const [map, sides] of Object.entries(g.smokes?.maps || {})) {
      for (const s of [...sides.A, ...sides.D]) {
        assert.ok(s.at.length > 0 && s.at.length <= 3, `${map} ${s.text}`);
        for (const p of s.at) assert.ok(spotsOf(map).get(p)?.length, `${slug} ${map} ${s.text}: no spot for ${p}`);
      }
    }
    for (const [map, sides] of Object.entries(g.clips)) {
      const rows = videos.filter(v => v.map === map && v.agent === slug).flatMap(v => v.rows), spots = spotsOf(map);
      for (const [side, clips] of Object.entries(sides)) {
        const same = clips.map(c => [siteOf(c.text, c.to), c.key, c.text, c.from].join());
        assert.equal(new Set(same).size, clips.length, `${slug} ${map} ${side}: two lineups read the same`);
        for (const a of clips) {
          const site = siteOf(a.text, a.to);
          assert.ok(site === 'Mid' || maps.find(m => m.slug === map).sites.includes(site), `${slug} ${map} ${a.text}: no ${site} site`);
          const row = rows.find(r => r[1] === a.at), name = `${map} ${a.at} ${a.text}`;
          assert.ok(row, name);
          assert.equal(row[3], a.key, name);
          if (row[4]) assert.equal(row[4], side, name);
          for (const p of [a.to, a.from]) if (typeof p === 'string') assert.ok(spots.get(p)?.length, `${name}: no spot for ${p}`);
        }
      }
    }
  }
});

test('lobby banner: every agent has a picture, a place and a motion that never folds the picture', () => {
  for (const { slug } of json('agents.json').agents) {
    const look = LOOKS[slug];
    assert.ok(look, `${slug} has no line in idle.ts`);
    assert.ok(fs.existsSync(new URL(`../app/sections/valorant/cuts/${slug}.webp`, import.meta.url)), `${slug} has no picture: run scripts/valorant-stage.py ${slug}`);
    assert.ok(fs.existsSync(new URL(`../public/images/valorant/maps/${look.map}.webp`, import.meta.url)), `${slug} stands on a map without a picture`);
    assert.ok((look.power ?? []).length <= 6, `${slug}: the shader takes six powers`);
    const m = net(look, placeOf(slug)), out = new Float32Array(m.n * 2), t = m.tris;
    for (let s = 0; s < 24; s += 0.8) {
      pose(m, s, out);
      const at = (i, k) => out[t[i + k] * 2], up = (i, k) => out[t[i + k] * 2 + 1];
      // a triangle that turned over, or a number that broke, shows as a tear in the picture
      for (let i = 0; i < t.length; i += 3) if (!((at(i, 1) - at(i, 0)) * (up(i, 2) - up(i, 0)) - (at(i, 2) - at(i, 0)) * (up(i, 1) - up(i, 0)) < 0)) assert.fail(`${slug} folds at ${s.toFixed(1)}s near ${m.at[t[i] * 2] | 0}, ${m.at[t[i] * 2 + 1] | 0}`);
    }
  }
});

test('aim lab: every task plays, orbs stay in the room, and a miss knows short from past', () => {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const up = { gridshot: 3, spidershot: 1, microshot: 1, sixshot: 6, strafetrack: 1 };
  for (const { id } of TASKS) for (const touch of [false, true]) {
    const r = aim.newRound(id, touch, rnd); let at = [0, 0];
    while (r.t < aim.SECS) {
      aim.step(r, 0.05, ...at);
      if (up[id]) assert.equal(r.orbs.length, up[id], id);
      for (const o of r.orbs) assert.ok(Math.abs(o.x) + o.r < 3.5 && Math.abs(o.y) + o.r < 1.6, `${id}: an orb at ${o.x}, ${o.y}`);
      for (const [i, a] of r.orbs.entries()) for (const b of r.orbs.slice(i + 1)) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > a.r + b.r, `${id}: two orbs touch`);
      if (!r.orbs[0]) continue;
      at = aim.dirTo(r.orbs[0]); aim.fire(r, ...at);
    }
    const got = aim.read(r);
    assert.equal(r.t, aim.SECS); assert.ok(got.points > 2000 && got.pct > (id === 'strafetrack' ? 90 : 99), `${id}: ${got.points} points, ${got.pct}%`);
    const over = r.points; aim.fire(r, ...at); assert.equal(r.points, over, 'a shot after the end counts');
  }
  for (const way of [1, -1]) { // from the middle to an orb on the right, then on the left
    const r = aim.newRound('spidershot', false, rnd); r.orbs = [{ ...r.orbs[0], x: 2 * way }];
    const [yaw] = aim.dirTo(r.orbs[0]);
    assert.equal(aim.fire(r, yaw * 0.7, 0), undefined); assert.equal(aim.fire(r, yaw * 1.3, 0), undefined);
    assert.ok(r.shots[0].along < -1 && r.shots[1].along > 1, `${r.shots[0].along}, ${r.shots[1].along}`);
    assert.equal(r.points, 0, 'points went under zero'); assert.ok(aim.fire(r, yaw, 0));
  }
});
