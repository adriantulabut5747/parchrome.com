// The Horizon pages: every listed page has its file, and the Upgrade Planner's sums and sentences hold.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { COMMON, EXAMPLE, GEAR, gearOf, howTo, idOf, needOf, PARTS, planOf, raise, SELLERS, sum, usesOf } from '../app/sections/hz/forbidden-west/upgrade.ts';
import { LOCKS, SAY } from '../app/sections/hz/zero-dawn/locks.ts';
import * as ZD_CAN from '../app/sections/hz/zero-dawn/can.ts';
import * as FW_CAN from '../app/sections/hz/forbidden-west/can.ts';
import { DINO, DOORS } from '../app/sections/hz/forbidden-west/doors.ts';
import { COUNTS, fits, numberOf, say, SPOTS } from '../app/sections/hz/forbidden-west/stuck.ts';
import { ALWAYS, QUESTS, standing } from '../app/sections/hz/zero-dawn/allies.ts';
import { DUMMIES } from '../app/sections/hz/zero-dawn/dummies.ts';
import { HALF, LEVEL, time, TRIALS } from '../app/sections/hz/zero-dawn/trials.ts';
import * as FW_M from '../app/sections/hz/forbidden-west/machines.ts';
import * as ZD_M from '../app/sections/hz/zero-dawn/machines.ts';
import * as FW_MODS from '../app/sections/hz/forbidden-west/modList.ts';
import * as ZD_MODS from '../app/sections/hz/zero-dawn/modList.ts';
import { lootOf } from '../app/sections/hz/zero-dawn/loot.ts';
import { GEAR_PICS } from '../app/sections/hz/forbidden-west/gearPics.ts';
import { cansOf, idOf as idOfM, lineOf, partOf, worth } from '../app/sections/hz/hunter.ts';

const at = f => new URL('../' + f, import.meta.url), part = n => PARTS.findIndex(p => p.n === n);

test('every listed page has its file, its words, its icon and an address of its own', () => {
  const titles = new Set();
  for (const g of ['forbidden-west', 'zero-dawn']) {
    const pages = JSON.parse(readFileSync(at(`app/sections/hz/${g}/pages.json`), 'utf8'));
    assert.equal(new Set(pages.map(p => p.slug)).size, pages.length, g);
    for (const p of pages) {
      const name = `${g}/${p.slug}`;
      assert.ok(['Resources', 'Tools', 'Archive'].includes(p.group) && p.name && p.sub && p.description.length > 40 && p.title.endsWith(' | Parchrome'), name);
      assert.ok(existsSync(at(`app/routes/hz/${name}.tsx`)) && existsSync(at('public' + p.icon)) && existsSync(at(`public/aaa/home/${name.replace('/', '/p/')}.webp`)), name);
      assert.ok(!titles.has(p.title), p.title); titles.add(p.title);
    }
  }
});

test('Upgrade Planner: the data is whole', () => {
  assert.equal(GEAR.length, 160); assert.equal(PARTS.length, 137);
  assert.equal(new Set(GEAR.map(g => idOf(g.n))).size, 160);
  for (const g of GEAR) {
    assert.ok(g.up.length >= 3 && g.up.length <= 5, g.n);
    for (const [s, ...need] of g.up) { assert.ok(s > 0 && need.length, g.n); for (const [p, n] of need) assert.ok(PARTS[p] && n > 0 && n <= 20, `${g.n}: ${PARTS[p]?.n} ${n}`); }
    if (g.ask) assert.ok(g.up[g.ask[0] - 1], g.n);
  }
  for (const [i, p] of PARTS.entries()) {
    assert.ok(usesOf(i).length, p.n + ' is used by something');
    if (p.how === 'any') { assert.ok(COMMON[p.n], p.n); continue; }
    assert.ok(p.m && (p.how === 'body' || p.at), p.n);
    if (p.buy?.[1] === 'shards') assert.ok(SELLERS[p.buy[2]], p.n);
    assert.doesNotMatch(howTo(p), /undefined|NaN/, p.n);
  }
  assert.match(howTo(PARTS[part('Thunderjaw Tail')]), /^Shoot off the tail before the kill, or it is gone\./);
  assert.match(howTo(PARTS[part('Fireclaw Sac Webbing')]), /^Don’t break the blaze unit/);
});

test('Upgrade Planner: it adds up, and an upgrade spends the parts', () => {
  const tail = part('Thunderjaw Tail'), some = GEAR.find(g => g.up.some(([, ...n]) => n.some(x => x[0] === tail))), id = idOf(some.n), lv = some.up.findIndex(([, ...n]) => n.some(x => x[0] === tail));
  const want = some.up[lv].slice(1).find(x => x[0] === tail)[1], plan = { at: { [id]: lv }, have: { [tail]: want + 1 }, next: true };
  assert.equal(needOf(plan).shards, some.up[lv][0]); assert.equal(sum(needOf(plan).parts.get(tail)), want);
  assert.equal(needOf({ ...plan, next: false }).shards, some.up.slice(lv).reduce((a, u) => a + u[0], 0));
  assert.equal(raise(plan, id, lv + 1).have[tail], 1); assert.equal(raise(plan, id, lv + 1).at[id], lv + 1);
  assert.equal(needOf({ at: { [id]: some.up.length }, have: {}, next: false }).parts.size, 0);
  for (const k of Object.keys(EXAMPLE.at)) assert.ok(gearOf(k), k);
});

test('Upgrade Planner: a broken or old saved list opens as an empty one', () => {
  for (const x of [null, 7, 'x', [], { at: 3, have: null }]) assert.deepEqual(planOf(x), { at: {}, have: {}, next: false });
  assert.deepEqual(planOf({ at: { 'the-blast-forge': 99, nothing: 2 }, have: { 0: -4, 9999: 1 }, next: 1 }), { at: { 'the-blast-forge': 5 }, have: { 0: 0 }, next: false });
});

test('Shield-Weaver: the numbers on the wall lead to the answers shown', () => {
  const turn = note => (note.includes(':') ? (+note.slice(0, 2) % 12) * 30 : +note % 360);
  for (const l of LOCKS) { assert.equal(l.rings.length, 5); for (const [to, note] of l.rings) assert.equal(turn(note), SAY[to], `${l.name} ${note}`); }
});

test('the machine hunter: every machine is whole and every part has its words', () => {
  for (const [game, { MACHINES, WORDS }, n] of [['forbidden-west', FW_M, 44], ['zero-dawn', ZD_M, 27]]) {
    assert.equal(MACHINES.length, n, game); assert.equal(new Set(MACHINES.map(m => idOfM(m.n))).size, n); assert.deepEqual(MACHINES.map(m => m.n), MACHINES.map(m => m.n).sort((a, b) => a.localeCompare(b)), game + ': by name');
    const parts = new Set(), spots = new Set(), seconds = MACHINES.filter(m => m.at !== undefined && !/Bellowback/.test(m.n)).map(m => m.at);
    assert.equal(new Set(seconds).size, seconds.length, game + ': no two machines share a second');
    for (const m of MACHINES) {
      for (const k of m.kinds) {
        for (const x of k.weak + k.strong) assert.ok(WORDS.el[x], `${m.n} ${k.n}: ${x}`); for (const x of k.cans) assert.ok(WORDS.can[x], `${m.n} ${k.n}: ${x}`);
        assert.ok(![...k.weak].some(x => k.strong.includes(x)), `${m.n} ${k.n} is weak and strong to one thing`);
      }
      for (const p of [...(m.stop ?? []), ...(m.gun ?? [])]) { assert.ok(partOf(WORDS, m.n, p), `${m.n}: ${p}`); parts.add(WORDS.parts[`${m.n} ${p}`] ? `${m.n} ${p}` : p); }
      for (const p of m.spots ?? []) { const own = `${m.n} ${p}`; assert.ok(own in WORDS.spots || p in WORDS.spots, own); spots.add(own in WORDS.spots ? own : p); }
      if (/ride it|fly/.test(m.over ?? '')) assert.match(m.k ?? '', /mount/, m.n + ' is found as a mount');
    }
    const extra = Object.keys(WORDS.parts).filter(p => !parts.has(p) && !PARTS.some(x => x.at === p || `${x.m} ${x.at}` === p)); assert.deepEqual(extra, [], game + ': words nobody uses');
    assert.deepEqual(Object.keys(WORDS.spots).filter(p => !spots.has(p)), []);
  }
});

test('the machine hunter: a picture, big and small, of every machine, and what each can drop', () => {
  for (const [game, { MACHINES }] of [['forbidden-west', FW_M], ['zero-dawn', ZD_M]]) for (const m of MACHINES) for (const s of ['', '-s']) assert.ok(existsSync(at(`public/aaa/horizon/${game}/m/${idOfM(m.n)}${s}.webp`)), game + ' ' + m.n);
  assert.deepEqual(lootOf(ZD_M.MACHINES.find(m => m.n === 'Redeye Watcher')), ['Watcher Heart', 'Watcher Lens', 'Machine Core - Small', 'Wire', 'Sparker']);
  for (const m of ZD_M.MACHINES) assert.ok(lootOf(m).length >= 4, m.n);
});

test('the machine hunter: an element sorts the machines, and the planner knows every machine', () => {
  const by = n => FW_M.MACHINES.find(m => m.n === n);
  assert.equal(worth(by('Thunderjaw'), 'A'), 0); assert.equal(worth(by('Thunderjaw'), 'S'), 1); assert.equal(worth(by('Shell-Walker'), 'S'), 3); assert.equal(worth(by('Shell-Walker'), 'P'), 2);
  assert.equal(worth(by('Rockbreaker'), 'F'), 0); assert.equal(lineOf(by('Rockbreaker'), FW_M.WORDS, 'F'), 'Only the Apex'); assert.equal(lineOf(by('Thunderjaw'), FW_M.WORDS), 'Weak to acid and purgewater');
  assert.equal(lineOf(by('Slitherfang'), FW_M.WORDS), 'Weak to fire, frost and plasma'); assert.equal(lineOf(by('Thunderjaw'), FW_M.WORDS, 'S'), 'Aim for the sparker. Not on the Apex');
  assert.deepEqual(cansOf(by('Thunderjaw')).map(c => c.el + c.who), ['ZNot on the Apex', 'PNot on the Apex', 'SNot on the Apex', 'AOnly the Apex', 'FOnly the Apex', 'WOnly the Apex']);
  const zd = n => lineOf(ZD_M.MACHINES.find(m => m.n === n), ZD_M.WORDS);
  assert.deepEqual(['Strider', 'Watcher', 'Thunderjaw', 'Shell-Walker'].map(zd), ['Fire blows up its blaze canister', 'Aim for its eye', 'Fire, freeze and shock blow up its canisters', 'Break its power generator']);
  for (const p of PARTS) if (p.m) assert.ok(by(p.m.replace('Elemental ', '')), `${p.n}: no ${p.m} in the hunter`);
  // two parts that were wrong once: they are in the body, not on it
  for (const n of ['Fanghorn Circulator', 'Lancehorn Primary Nerve']) assert.equal(PARTS.find(p => p.n === n).how, 'body', n);
});

test('Stuck at 99%: a number is read, and only what fits it is said', () => {
  assert.deepEqual(['99.86', '99,86 %', ' 100 ', '7', '', 'x', '99.8.6', '101', '-3'].map(numberOf), [99.86, 99.86, 100, 7, null, null, null, null, null]);
  // the three numbers of real players, and what they were missing
  assert.deepEqual([99.86, 99.59, 99.65].map(n => say(fits(n)[0])), ['1 machine scan', '3 machine scans', '1 errand']);
  assert.equal(say(fits(99.51)[0]), '1 machine scan and 1 errand'); assert.equal(say(fits(99.3)[0]), '2 errands');
  assert.deepEqual(fits(99.95), []); assert.deepEqual(fits(100), []); assert.equal(fits(98.7).every(f => f.scans + f.errands), true);
});

test('the five lists are whole: no id twice, no count off', () => {
  const ids = [...SPOTS, ...DOORS, ...QUESTS, ...DUMMIES, ...TRIALS].map(x => x.id); assert.equal(new Set(ids).size, ids.length);
  assert.equal(DOORS.length, 18); assert.equal(DINO.length, 5); for (const d of DOORS) assert.match(d.code, /^\d{3,7}$/, d.id);
  assert.equal(DOORS.find(d => d.id === 'isle-of-spires-6').code, '2109' + '109'); // the relic door is the other two in one
  assert.equal(DUMMIES.length, 10); assert.equal(DUMMIES.reduce((n, d) => n + d.n, 0), 23);
  assert.equal(TRIALS.length, 18); assert.equal(time(65), '1:05'); assert.equal(time(HALF), '20:00');
  for (const g of Object.keys(LEVEL)) assert.equal(TRIALS.filter(t => t.ground === g).length, 3, g);
  for (const t of TRIALS) assert.ok(LEVEL[t.ground] && t.sun[0] < t.sun[1] && t.sun[1] < HALF, t.id);
  for (const list of [DUMMIES, TRIALS.filter(t => t.ground !== 'Snowchants')]) for (const [i, x] of list.entries()) if (i) assert.ok(x.at > list[i - 1].at, x.id + ' comes later in the video');
  const count = n => COUNTS.find(c => c[1] === n)[0]; assert.deepEqual([count('legendary weapons'), count('legendary outfits'), count('machine scans')], [9, 6, 102]);
});

test('Before the End: an ally comes when every quest for them is done', () => {
  assert.equal(QUESTS.filter(q => q.group === 'Needed for the trophy').length, 11);
  const none = standing(() => false), of = (list, n) => list.find(a => a.ally === n);
  assert.equal(ALWAYS.length + none.filter(a => !a.extra).length, 13); assert.equal(of(none, 'Talanah').left.length, 4);
  const three = standing(id => /^ally-lodge-[123]$/.test(id)); assert.deepEqual(of(three, 'Talanah').left.map(q => q.name), ['Redmaw']);
  assert.ok(standing(() => true).every(a => !a.left.length));
});

test('Mods: every pack, every need and every picture is there', () => {
  const pic = f => ['', '-s'].every(s => existsSync(at(`public/aaa/mods/${f}${s}.webp`)));
  for (const [game, { MODS, PACKS }, n] of [['hfw', FW_MODS, 18], ['hzd', ZD_MODS, 24]]) {
    const by = Object.fromEntries(MODS.map(m => [m.id, m])); assert.equal(MODS.length, n); assert.equal(Object.keys(by).length, n);
    assert.equal(new Set(MODS.map(m => m.href)).size, n, game + ': no page twice');
    for (const m of MODS) { assert.ok(pic(`${game}-${m.id}`), m.id); assert.ok(m.install.length && /likes, .* downloads$/.test(m.rated) && /20\d\d$/.test(m.version), m.id); }
    for (const p of PACKS) {
      assert.ok(pic(`${game}-pack-${p.id}`), p.id);
      p.mods.forEach((id, i) => { const m = by[id]; assert.ok(m, `${p.id}: ${id}`); if (p.works) assert.deepEqual(m.works, p.works, `${p.id}: ${id} is for the other version`);
        for (const need of m.needs ?? []) if (by[need]) assert.ok(p.mods.indexOf(need) >= 0 && p.mods.indexOf(need) < i, `${p.id}: ${need} before ${id}`); });
    }
  }
});

test('Save files: every save has its own picture, a page and a date', () => {
  for (const [g, n] of [['forbidden-west', 16], ['zero-dawn', 17]]) {
    const text = readFileSync(at(`app/sections/hz/${g}/SaveFiles.tsx`), 'utf8'), saves = text.split('\n').filter(l => l.startsWith('    { name: ')), pics = [...text.matchAll(/pic: '([^']+)'/g)].map(m => m[1]);
    assert.equal(saves.length, n); assert.equal(new Set(pics).size, pics.length);
    for (const p of pics) for (const s of ['', '-s']) assert.ok(existsSync(at(`public/aaa/saves/${p}${s}.webp`)), p);
    for (const l of saves) assert.match(l, /href: (nexus|re|ce)\(\d+\), when: '[A-Z][a-z]{2} 20\d\d', downloads: '[\d,]+'/);
  }
});

test('pictures: every one named is there, and none lies there unused', () => {
  const dir = g => `public/aaa/horizon/${g}/`, FW = 'forbidden-west';
  assert.deepEqual([...GEAR_PICS].sort(), readdirSync(at(dir(FW) + 'gear')).map(f => f.replace('.webp', '')).sort()); for (const id of GEAR_PICS) assert.ok(gearOf(id), id);
  for (const p of PARTS) if (p.m) assert.ok(existsSync(at(`${dir(FW)}m/${idOfM(p.m.replace('Elemental ', ''))}-s.webp`)), p.m);
  for (const d of DOORS) for (const [f, alt] of d.pics ?? []) assert.ok(alt && existsSync(at(`${dir(FW)}g/${f}.webp`)), f);
  for (const [g, ids] of [[FW, SPOTS], ['zero-dawn', [...DUMMIES, ...TRIALS, ...QUESTS]]]) for (const [id, list] of Object.entries(JSON.parse(readFileSync(at(`app/sections/hz/${g}/pics.json`), 'utf8')))) {
    assert.ok(ids.some(s => s.id === id), id); for (const [f, alt] of list) assert.ok(alt && existsSync(at(`${dir(g)}g/${f}.webp`)), f);
  }
});

test('Can I...?: every topic has its picture, every link its page, every question once', () => {
  for (const [g, { TOPICS, PICS }] of [['zero-dawn', ZD_CAN], ['forbidden-west', FW_CAN]]) {
    const pages = JSON.parse(readFileSync(at(`app/sections/hz/${g}/pages.json`), 'utf8')).map(p => `/horizon/${g}/${p.slug}`), asks = TOPICS.flatMap(t => t.asks);
    for (const t of TOPICS) assert.ok(existsSync(at(`public/aaa/home/${g}/${PICS[t.id]}-m.webp`)), t.id);
    assert.equal(new Set(Object.values(PICS)).size, TOPICS.length); assert.equal(new Set(asks.map(a => a.q)).size, asks.length);
    for (const a of asks) if (a.more) assert.ok(pages.includes(a.more[1].split('#')[0]), a.more[1]);
    assert.ok(TOPICS.find(t => t.id === 'story').asks.every(a => a.tells), 'story answers stay covered');
  }
});
