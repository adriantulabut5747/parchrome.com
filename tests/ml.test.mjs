// node --test tests/ml.test.mjs : the Mobile Legends calculators, tiers, draft advice and data files, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { nextOf, DIVISIONS, goalsFrom, idOf, luckTo, matchesTo, MYTHIC, rankAt, rankOf, rateAfter, starsAfter, winsNeeded } from '../app/sections/ml/calc.ts';
import { daysTo, lookUp } from '../app/sections/ml/codes.ts';
import * as MK from '../app/sections/ml/maker.ts';
import * as NM from '../app/sections/ml/names.ts';
import * as S from '../app/sections/ml/plan.ts';
import { KINDS, twists } from '../app/sections/ml/twist.ts';
import { NOBODY, profile, seen, sendCode, signIn, typed, undone } from '../app/sections/ml/rank.ts';

const root = fileURLToPath(new URL('../', import.meta.url)).replaceAll('\\', '/');
const json = n => JSON.parse(fs.readFileSync(new URL(`../app/data/${n}.json`, import.meta.url), 'utf8'));

test('win rate: wins in a row to a goal', () => {
  assert.equal(winsNeeded(100, 50, 60), 25);
  assert.equal(winsNeeded(100, 60, 60), 0);
  assert.equal(winsNeeded(10, 50, 100), null);
  assert.equal(winsNeeded(400, 48, 55), 63);
  assert.equal(winsNeeded(400, 48, 55, 90), 80); // 192 wins and 72 of the next 80 is 264 in 480
  assert.equal(winsNeeded(400, 48, 55, 50), null);
  assert.equal(winsNeeded(400, 55, 55, 10), 0);
  assert.equal(rateAfter(400, 192, 100, 58), 50); // 192 and 58 more is 250 in 500
  assert.equal(rateAfter(1, 1, 1, 0), 50);
  assert.deepEqual(goalsFrom(94.2, 1, 96.5), [95, 96, 96.5, 97, 98, 99]);
  assert.deepEqual(goalsFrom(80, 5, 70), [85, 90, 95]);
  assert.deepEqual(goalsFrom(99.5, 1, 99), []);
});
test('stars: the ladder and the matches left', () => {
  assert.equal(MYTHIC, 112);
  assert.deepEqual([0, 8, 9, 62, 111, 112].map(n => rankAt(n).name), ['Warrior III', 'Warrior I', 'Elite III', 'Epic V', 'Legend I', 'Mythic']);
  assert.deepEqual(rankAt(140), { name: 'Mythical Honor', stars: 28 });
  assert.equal(matchesTo(62, 112, 55), 500);
  assert.equal(matchesTo(62, 112, 50), null);
  assert.equal(matchesTo(112, 112, 40), 0);
  assert.equal(matchesTo(0, 10, 50, 100), 20); // no loss costs a star, so half the matches bring one
  assert.equal(matchesTo(0, 10, 45, 50), 58); // 45 up and 27.5 down in 100
  assert.deepEqual(luckTo(64, 67, 100), [3, 3]);
  const [soon, late] = luckTo(64, 112, 54); assert.ok(soon > 280 && soon < 305 && late > 980 && late < 1040, soon + ' ' + late); // 4,000 played out by chance gave 292 and 1,004
  assert.deepEqual(starsAfter(64, 10, 100), [74, 74, 74]);
  assert.equal(starsAfter(64, 50, 54)[1], 68);
  assert.equal(starsAfter(2, 50, 10)[0], 0); // never under Warrior
  for (let s = 0; s < 300; s++) assert.equal(rankOf(idOf(s)).star, s);
  for (const d of DIVISIONS.slice(0, -1)) assert.deepEqual([rankAt(d.at), rankAt(d.at + d.size - 1)], [{ name: d.name, stars: 0 }, { name: d.name, stars: d.size - 1 }]);
});
test('rank tracker: the game\'s rank number', () => {
  const say = id => { const r = rankOf(id); return r && `${r.name} ${r.stars}`; };
  assert.deepEqual([0, 1, 4, 5, 10, 11, 76, 81, 82, 135, 136, 161, 186, 236, 276].map(say), [null, 'Warrior III 0', 'Warrior III 3', 'Warrior II 1', 'Warrior I 3', 'Elite III 0',
    'Epic V 0', 'Epic V 5', 'Epic IV 0', 'Legend I 5', 'Mythic 0', 'Mythical Honor 25', 'Mythical Glory 50', 'Mythical Immortal 100', 'Mythical Immortal 140']);
  for (let id = 2; id < 300; id++) { const up = rankOf(id).star - rankOf(id - 1).star; assert.ok(up === 0 || up === 1, 'rank number ' + id); } // never skips a star
});
test('rank tracker: only a change is remembered, each account on its own', () => {
  const who = (rank, id = 1) => ({ id, zone: 2, name: 'A', avatar: '', level: 1, rank, high: rank, country: '' });
  let s = seen(NOBODY, 'p', who(80), 10); s = seen(s, 'p', who(80), 20); s = seen(s, 'p', who(82), 30); s = seen(s, 'p', who(140, 9), 40); s = seen(s, 'p', who(0), 50);
  assert.deepEqual(s.logs, { '1-2': [[10, 80], [30, 82]], '9-2': [[40, 140]] });
  assert.equal(s.at, 50);
});
test('rank tracker: typed by hand, with a step back', () => {
  let s = typed(typed(typed({ ...NOBODY, logs: { '1-2': [[1, 80]] } }, 80, 10), 82, 20), 81, 30);
  assert.deepEqual([s.logs['0-0'], s.who.rank, s.who.high, s.pass], [[[10, 80], [20, 82], [30, 81]], 81, 82, '']);
  s = undone(undone(s, 40), 41);
  assert.deepEqual([s.logs, s.who.rank, s.who.high], [{ '1-2': [[1, 80]], '0-0': [[10, 80]] }, 80, 80]);
  s = undone(s, 42); assert.deepEqual([s.logs, s.who], [{ '1-2': [[1, 80]] }, null]); // other accounts keep their graph
  assert.deepEqual([80, 135, 105, 136, 236].map(id => { const n = nextOf(id); return n && `${n.name} ${n.left}`; }), ['Legend 21', 'Mythic 0', 'Legend 0', 'Mythical Honor 25', null]);
});
test('rank tracker: a wrong code is not a broken service', async t => {
  const answer = list => { let k = 0; t.mock.method(globalThis, 'fetch', async () => { const [status, body] = list[Math.min(k++, list.length - 1)]; return new Response(JSON.stringify(body), { status }); }); };
  answer([[500, { details: { type: 'ResponseValidationError' } }]]); await assert.rejects(signIn(1, 2, '1234'), /^Error: code$/);
  answer([[200, { code: -19999 }]]); await assert.rejects(sendCode(1, 2), /^Error: id$/);
  answer([[401, {}]]); await assert.rejects(profile('x'), /^Error: out$/);
  answer([[503, {}]]); await assert.rejects(profile('x'), /^Error: down$/);
  answer([[503, {}], [200, { code: 0, data: { roleId: 1, zoneId: 2, name: 'A', level: 9, rank_level: 80, history_rank_level: 90 } }]]);
  assert.equal((await profile('x')).rank, 80); // the second address took over
});
test('tier list maker: every colour can be read as a letter on the dark board', () => {
  const light = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  for (const [name, hex] of MK.COLOURS) assert.ok((light(hex) + 0.05) / (light('#1f2027') + 0.05) >= 4.5, name);
});

test('tier list maker: heroes move, and a list comes back whole from its link', () => {
  const ids = Array.from({ length: 134 }, (_, i) => i + 1), names = l => l.rows.map(r => r.h.join());
  let l = MK.put(MK.put(MK.put(MK.fresh(), 5, 0), 133, 0), 7, 0, 1);
  assert.deepEqual(names(l), ['5,7,133', '', '', '', '']);
  l = MK.put(l, 5, 0, 2); assert.equal(names(l)[0], '7,133,5'); // the place counts without the hero that moves
  l = MK.put(l, 133, 2); assert.deepEqual(names(l), ['7,5', '', '133', '', '']);
  const same = MK.put(l, 7, 0, 0); assert.ok(same.rows.every((r, k) => r === l.rows[k])); // nothing moved, nothing to draw again
  assert.deepEqual(names(MK.put(l, 7, -1)), ['5', '', '133', '', '']);
  l = MK.swapRows({ ...l, title: 'Mia & co, 100%', size: 2, names: false, rows: l.rows.map((r, k) => (k ? r : { ...r, name: 'I.main & ü', c: 9 })) }, 0, 1);
  assert.deepEqual(MK.unpack('?' + MK.pack(l, ids), ids), l);
  assert.equal(MK.swapRows(l, 0, -1).rows[0], l.rows[0]);
  const many = MK.fresh('f'); many.rows = many.rows.map((r, k) => ({ ...r, h: ids.map((_, i) => i).filter(i => i % 7 === k) })); assert.ok(MK.pack(many, ids).length < 500); assert.deepEqual(MK.unpack(MK.pack(many, ids), ids), many);
  for (const bad of ['', 'x=1', 'r=nope', 'r=0.zz']) assert.equal(MK.unpack(bad, ids), null);
  assert.deepEqual(MK.unpack('r=99.0101zz02.A&s=9', ids).rows, [{ name: 'A', c: 3, h: [0, 1] }]); // twice in the list, unknown, wrong colour
});
test('names: every letter has its shape, and the length is counted as phones do', () => {
  const all = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  for (const s of NM.STYLES) { const out = [...s.f(all)]; assert.equal(out.length, 52, s.name); assert.ok(out.every(c => c.codePointAt(0) < 0x1f000 && /\p{Assigned}/u.test(c)), s.name); assert.equal(s.f('Ab').length > 2, !!s.heavy, s.name); }
  const look = { style: 0, frame: 0, gap: 'space', tag: '', taken: false };
  assert.equal(NM.make(' Lord  Thief ', { ...look, frame: 2, taken: true }), '乂Lord Thief乂\u3164');
  assert.equal(NM.make('No Map', { ...look, gap: 'none' }), 'NoMap');
  assert.deepEqual([12, 13, 16, 17].map(NM.fits), ['yes', 'maybe', 'maybe', 'no']);
  assert.equal(NM.bio('go  mid now', ['#ff0000', '#00ff00'], true), '[FF0000]go [00FF00]mid [FF0000]now');
  assert.equal(NM.bio('go mid', ['#ff0000'], false), '[FF0000]go mid');
  for (const [k, l] of Object.entries(NM.IDEAS)) { assert.equal(l.length, 12, k); assert.ok(l.every(n => n.length <= 12), k); }
  assert.equal(new Set(Object.values(NM.IDEAS).flat()).size, 12 * Object.keys(NM.IDEAS).length);
});
test('names: the twists on a name', () => {
  assert.deepEqual(twists('PARKOUR', 'mix').slice(0, 3), ['PARCORE', 'P4RC0RE', 'PA CORE']); // what he asked for, first
  assert.equal(twists('Shadow', 'sound')[0], 'Shado'); assert.ok(twists('Late Boss', 'digits').includes('L8 Boss')); assert.ok(twists('乂mia乂', 'mix').every(s => /^乂.+乂$/.test(s)));
  for (const n of [...Object.values(NM.IDEAS).flat(), 'Popol and Kupa', 'Yi Sun-shin', 'X.Borg', "Chang'e", 'Lapu-Lapu', 'Mia', 'Yin', 'Sun', 'Protect Me Please Miya!!']) {
    assert.ok(twists(n, 'mix').length > 11, n); // enough for a full board
    for (const [k] of KINDS) { const l = twists(n, k); assert.ok(new Set(l).size === l.length && !l.includes(n) && l.every(s => s === s.trim() && s.length > 1 && !/[|×]/.test(s)), n + k); }
  }
  assert.deepEqual(twists('', 'mix'), []); assert.deepEqual(twists('影', 'mix'), []);
  assert.ok(!twists('Count', 'mix').concat(twists('Titan', 'short'), twists('Hitman', 'long')).some(s => /^((c|k)unt|tits?|itshit.*)$/i.test(s))); // a clean name stays clean
});
test('redeem codes: the data holds together, and a code is known by any spelling', () => {
  const d = json('ml-codes'), live = [...d.try, ...d.long].map(c => c.code), date = /^20\d\d-\d\d-\d\d$/;
  assert.equal(new Set([...live, ...d.dead, ...d.adventure]).size, live.length + d.dead.length + d.adventure.length);
  for (const c of [...d.try, ...d.long]) assert.ok(c.on.length && c.on.every(k => d.lists[k]), c.code);
  for (const [k, [, day, url]] of Object.entries(d.lists)) assert.ok(date.test(day) && day <= d.checked && url.startsWith('https://'), k);
  for (const f of d.free) assert.ok(date.test(f.from) && date.test(f.to) && f.from < f.to && (f.hero ? json('mobile-legends').heroes.some(h => h.n === f.hero) : f.icon), f.name);
  assert.deepEqual(['ES721AZY3 ', 'mlbbaang', 'CZBR5822335', 'fa79ta3xz', 'ab', 'a-b-c-d', 'qqqq1111', ' '].map(t => { const a = lookUp(t, d); return a && [a.kind, a.code].join(' ').trim(); }),
    ['try es721azy3', 'long MLBBAang', 'adventure CZBR5822335', 'dead fa79ta3xz', 'short', 'odd', 'new', null]);
  assert.deepEqual([daysTo('2026-12-30', Date.UTC(2026, 11, 24)), daysTo('2026-12-24', Date.UTC(2026, 11, 24)), daysTo('2026-12-23', Date.UTC(2026, 11, 24))], [6, 0, -1]);
});
test('numbers: every hero has a row at every rank, and a picture', () => {
  const d = JSON.parse(fs.readFileSync(new URL('../app/data/mobile-legends.json', import.meta.url), 'utf8'));
  for (const r of ['epic', 'legend', 'mythic', 'honor', 'glory', 'all']) {
    assert.equal(d.stats[r].length, d.heroes.length);
    assert.equal(d.month[r].length, d.heroes.length);
    assert.ok(d.stats[r].flat().every(n => n >= 0 && n <= 100));
  }
  for (const h of d.heroes) assert.ok(fs.existsSync(new URL(`../app/sections/ml/art/h/${h.id}.webp`, import.meta.url)), h.n);
});

// the draft's advice and the tiers, loaded the way the site loads them
const vite = await createServer({ configFile: false, root, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, ws: false, watch: null }, optimizeDeps: { noDiscovery: true }, resolve: { alias: { '~': root + 'app' } } });
const LANES = ['gold-lane', 'exp-lane', 'mid-lane', 'jungle', 'roam'];
const D = await vite.ssrLoadModule('/app/sections/ml/data.ts'), P = await vite.ssrLoadModule('/app/sections/ml/pairs.ts');
const guides = await Promise.all(LANES.map(id => vite.ssrLoadModule(`/app/tabs/pages/articles__mobile-legends__${id}.tsx`)));
const { ALL_PAGES } = await vite.ssrLoadModule('/app/legacy/allPages.ts'), { buildSubNav, peekSubNav } = await vite.ssrLoadModule('/app/shell/subnav.ts');
const { readHero } = await vite.ssrLoadModule('/app/sections/ml/hero.server.ts');
const E = await vite.ssrLoadModule('/app/sections/ml/emblems.ts'), sets = (await vite.ssrLoadModule('/app/sections/ml/emblems.server.ts')).readTakers().takers;
const I = await vite.ssrLoadModule('/app/sections/ml/items.ts');
const B = await vite.ssrLoadModule('/app/sections/ml/spells.ts'), takers = (await vite.ssrLoadModule('/app/sections/ml/spells.server.ts')).readTakers().takers;
const R = await vite.ssrLoadModule('/app/sections/ml/ladder.ts');
const SHEETS = (await (await vite.ssrLoadModule('/app/routes/ml/layout.tsx')).loader()).byPage;
const SK = await vite.ssrLoadModule('/app/sections/ml/skins.ts');
const { READY } = await vite.ssrLoadModule('/app/sections/ml/plans.ts'), V = await vite.ssrLoadModule('/app/sections/ml/view.ts'), T = await vite.ssrLoadModule('/app/sections/ml/things.ts');
await vite.close();
const five = [null, null, null, null, null];
test('draft: suggestions are free, play the lane and gain from the enemy team', () => {
  const start = { ally: five, enemy: five, ban: [] }, first = P.suggest(start, 'Mid', 2, 5);
  assert.equal(first.length, 5);
  for (const { i } of first) assert.ok(D.H[i].l.includes('Mid'));
  const banned = P.suggest({ ...start, ban: [first[0].i] }, 'Mid', 2, 5);
  assert.equal(banned[0].i, first[1].i);
  const foe = P.losesTo(D.ix('Xavier'))[0][0]; // whoever does best against Xavier climbs once Xavier is there
  const score = d => P.suggest(d, D.H[foe].l[0], 0, 134).find(x => x.i === foe).score;
  assert.ok(score({ ...start, enemy: [D.ix('Xavier'), ...five.slice(1)] }) > score(start));
});
test('counters: what one hero gains the other loses', () => {
  for (const [i] of D.H.entries()) for (const [h, v] of P.beats(i)) assert.ok(v > 0 && h !== i, D.H[i].n);
  const [h, v] = P.losesTo(D.ix('Fanny'))[0];
  assert.equal(P.against(D.ix('Fanny'), h), -v);
});
test('tiers: every hero once, at every rank and by every number', () => {
  for (const r of ['all', 'glory', 'honor', 'mythic', 'legend', 'epic']) for (const s of ['win', 'pick', 'ban']) {
    const { rows, out } = D.tiers(s, r);
    assert.equal(new Set([...rows.flatMap(x => x.list), ...out]).size, D.H.length);
    assert.equal(rows.flatMap(x => x.list).length + out.length, D.H.length);
  }
});
test('builds and M8: complete rows, known heroes, pictures', () => {
  const b = json('ml-builds'), m = json('ml-m8'), art = id => fs.existsSync(new URL(`../app/sections/ml/art/b/${id}.webp`, import.meta.url));
  D.H.forEach((h, i) => h.l.forEach(l => { for (const [items, emblem, talents, spell] of b.heroes[i][l]) assert.ok([...items.map(x => 'i' + x), 'e' + emblem, ...talents.map(x => 't' + x), 's' + spell].every(art), h.n); }));
  for (const x of m.matches) {
    assert.ok(m.teams[x.a] && m.teams[x.b]);
    if (x.done) assert.equal(x.maps.length, x.won[0] + x.won[1]);
    for (const g of x.maps) assert.ok(g.p.every(l => l.length === 5) && g.p.flat().every(i => D.H[i]));
  }
});
test('heroes: every one has a full guide, a video, a page and a way to it', () => {
  const pages = new Set(json('../legacy/added').map(p => p.path)), found = new Set(Object.values(json('search')).flat().flatMap(g => g.pages ?? []).map(x => x.link)), PART = ['the passive', 'every skill', 'combos', 'items', 'the emblem', 'the battle spell', 'how to play a match'];
  D.H.forEach((h, i) => {
    const g = readHero(i), to = '/mobile-legends/heroes/' + D.slug(i); // readHero throws on a missing picture
    assert.ok(g.line && g.skills.length >= 3 && g.combos.length && g.combos.every(c => c.steps.every(x => x.label !== 'Skill')) && g.order.length > 1 && h.l.every(l => g.builds[l].length), h.n);
    assert.ok(g.good.length && g.bad.length && g.mates.length >= 3 && g.mates.every(([m]) => new Set([...h.l, ...D.H[m].l]).size > 1), h.n + ': matchups'); // no teammate from the same only lane
    assert.ok(g.videos.length && new Set(g.videos.map(v => v.id)).size === g.videos.length, h.n + ': videos');
    for (const v of g.videos) assert.ok(/^[\w-]{11}$/.test(v.id) && v.by && /^https:\/\/www\.youtube\.com\/@/.test(v.href) && /^20\d\d-\d\d-\d\d$/.test(v.on) && v.secs > 120 && v.lacks.every(x => PART.includes(x)), h.n);
    assert.ok(pages.has(to) && found.has(to), to);
  });
});
test('items: every one has its picture, its words and a price that covers its parts', () => {
  const art = new URL('../app/sections/ml/art/b/', import.meta.url), stats = n => Object.fromEntries(I.item(n).stats);
  assert.equal(I.GROUPS.reduce((n, g) => n + g.list.length, 0), I.ITEMS.length); assert.equal(new Set(I.ITEMS.map(I.itemSlug)).size, I.ITEMS.length); // each on one shelf, each with its own address
  for (const x of I.ITEMS) {
    assert.ok(fs.existsSync(new URL(`i${x.id}.webp`, art)), x.n + ': picture'); assert.equal(I.bySlug(I.itemSlug(x)), x);
    assert.ok(x.kind === 'part' || I.SAY[x.id], x.n + ': plain words'); assert.doesNotMatch([I.SAY[x.id], I.free(x), ...x.pass.flat()].join(' '), /[\u2013\u2014<>{}]|\( *\)|\*|undefined/, x.n);
    assert.ok(x.kind === 'bless' || x.kind === 'extra' || x.gold > x.made.reduce((n, id) => n + I.item(id).gold, 0), x.n + ': price');
    assert.ok((x.by ?? []).every(i => D.H[i]), x.n);
  }
  assert.equal(I.bySlug('no-such-item'), undefined);
  assert.deepEqual([stats(3003)['Physical Attack'], stats(3003)['Crit Damage'], stats(2306)['Movement Speed'], I.item(2306).pass.length], ['60', '30%', '55', 0]); // patch 2.1.88, which Moonton's list is behind
});
test('items: the search, the answers to a team and a set of six', () => {
  const names = (k, q) => I.shelf(k, q).flatMap(g => g.list.map(x => x.n)), hero = n => D.H.findIndex(h => h.n === n), roles = I.ROLES, first = q => I.shelf('All', q)[0].list;
  assert.equal(names('All', '').length, I.ITEMS.length); assert.deepEqual(names('Boots', 'tough'), ['Tough Boots']); assert.deepEqual(names('All', 'zzz'), []);
  const steal = first('lifesteal').map(x => parseFloat(I.statIn(x, 'lifesteal'))); assert.ok(steal.length > 1 && steal.every((v, k) => v && (!k || v <= steal[k - 1]))); // the most of it comes first
  assert.ok(names('All', 'anti heal').includes('Sea Halberd') && I.statOf('hp') === 'hp' && I.statOf('sea') === '');
  assert.deepEqual(names('Attack', 'haas’'), ["Haas' Claws"]); assert.ok(names('Boots', 'magic').includes('Magic Boots') && names('Attack', 'damage')[0] === 'Blade of Despair');
  for (let h = 0; h < D.H.length; h++) { const l = I.coreOf(h); assert.ok(l.length > 1 && l.length < 5 && new Set(l).size === l.length && l.every(id => I.fits(I.item(id))), D.H[h].n); }
  for (const r of roles) {
    assert.deepEqual(I.against([], r), []);
    const l = I.against(I.EXAMPLE, r); assert.ok(l.length > 1 && l.every(a => I.fits(a.x) && a.why.length && a.why.every(w => w.who.length)), r); assert.ok(l.filter(a => a.x.kind === 'boots').length < 2, r);
  }
  assert.ok(I.against([hero('Estes')], 'Mage').some(a => a.x.n === 'Glowing Wand')); assert.ok(I.against([hero('Estes')], 'Tank').some(a => a.x.n === 'Dominance Ice')); // healing is cut by whoever faces it
  let set = [3003, 2305]; set = I.toggle(set, 2303); assert.deepEqual(set, [3003, 2303]); assert.deepEqual(I.toggle(set, 3003), [2303]); // one pair of boots
  const six = [3003, 2303, 3002, 3001, 3008, 3004]; assert.deepEqual(I.toggle(six, 3005), six); assert.deepEqual(I.toggle(six, 2305), [3003, 2305, 3002, 3001, 3008, 3004]);
  assert.equal(I.total(six).gold, six.reduce((n, id) => n + I.item(id).gold, 0)); assert.deepEqual(I.total([]), { gold: 0, stats: [], twice: [], over: 0 });
  const both = I.total([3013, 3105]); assert.deepEqual(both.twice.map(t => t.n), ['Lifebane']); // the same effect, once
  const cool = I.ITEMS.filter(x => x.kind === 'full' && x.stats.some(s => s[0] === 'Cooldown Reduction') && x.id !== 2106).slice(0, 6).map(x => x.id), sum = l => parseFloat(I.total(l).stats.find(s => s[0] === 'Cooldown Reduction')[1]);
  assert.equal(I.total(cool).over, sum(cool) > 40 ? 40 : 0); assert.equal(I.total([2106, 2303]).over, 0);
  assert.ok(json('../legacy/added').some(p => p.path === '/mobile-legends/items') && Object.values(json('search')).flat().flatMap(g => g.pages ?? []).some(x => x.link === '/mobile-legends/items'));
});
test('skins: every one has its pictures, its tier and a way to get it', () => {
  const has = new Set(['s', 'l'].flatMap(d => fs.readdirSync(new URL(`../public/ml-skins/${d}/`, import.meta.url)).map(f => `${d}/${f}`)));
  assert.equal(new Set(SK.SKINS.map(s => s.id)).size, SK.SKINS.length);
  assert.deepEqual(json('ml-skins').tiers, SK.TIERS.map(t => t[0]));
  for (const s of SK.byId.values()) {
    assert.ok(D.H[s.hero] && s.name && SK.howToGet(s) && /^(20\d\d(-\d\d){0,2})?$/.test(s.day), s.name);
    assert.ok(has.has(`s/${s.id}.webp`) && (!s.whole || has.has(`l/${s.id}.webp`)), `${s.name}: run python scripts/ml-skins.py`);
  }
  D.H.forEach((h, i) => { const l = SK.looks(i); assert.ok(l.length && l.at(-1).tier < 0 && l.filter(s => s.tier < 0).length === 1, h.n); });
  const usual = t => { const n = {}; for (const s of SK.SKINS) if (s.shop && s.tier === t) n[s.price] = (n[s.price] || 0) + 1; return Object.keys(n).sort((a, b) => n[b] - n[a]); };
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(t => +usual(t)[0] || 0), [0, 0, 0, 899, 749, 269]); // the prices TIERS names
});
test('skins: found by the start of any word, by tier, by series and by what the shop has', () => {
  const all = { q: '', tier: -1, series: '', show: 'all' }, names = w => SK.find({ ...all, ...w }), hero = n => s => D.H[s.hero].n === n;
  assert.equal(names({}).length, SK.SKINS.length);
  for (const n of ['Ling', 'Yi Sun-shin', "Chang'e", 'X.Borg']) { const l = names({ q: n }); assert.ok(l.length > 3 && l.filter(hero(n)).length === SK.looks(D.ix(n)).length - 1, n); }
  assert.ok(names({ q: 'saber' }).some(s => s.series === 'S.A.B.E.R.') && !names({ q: 'ling' }).some(s => s.name.startsWith('Starling')));
  assert.ok(names({ series: 'Naruto', tier: 1 }).every(s => s.series === 'Naruto' && s.tier === 1) && names({ q: 'zzz' }).length === 0);
  assert.ok(names({ show: 'shop' }).every(s => s.price > 0 && /in the shop$/.test(SK.howToGet(s))));
  assert.deepEqual([names({ q: 'zzz' }), names({ q: 'Ling' })].map(l => SK.byYear(l).length), [0, 1]); // a short list isn't split by year
  assert.equal(SK.byYear(SK.SKINS).reduce((n, [, l]) => n + l.length, 0), SK.SKINS.length);
  assert.deepEqual(['2026-10-06', '2026-11', '2016', ''].map(SK.released), ['Oct 6, 2026', 'Nov 2026', '2016', 'Not known']);
});
test('skins: a hero guide brings its own, never the whole list', () => {
  for (const f of ['Hero.tsx', 'SkinLook.tsx', 'skin.ts']) assert.doesNotMatch(fs.readFileSync(new URL(`../app/sections/ml/${f}`, import.meta.url), 'utf8'), /from '(\.\/skins|~\/data\/ml-skins\.json)'/, f);
});
test('a page with pages under it ends in a slash, or the built site answers 404 for it', () => {
  const all = ALL_PAGES.map(p => p.path);
  assert.deepEqual(all.filter(p => !p.endsWith('/') && all.some(q => q.startsWith(p + '/'))), []);
});
test('styles: every page is sent the web fonts', () => {
  for (const p of ALL_PAGES.filter(p => p.path.startsWith('/mobile-legends/'))) assert.ok(SHEETS[p.path]?.some(s => s.includes('family=Orbitron')), p.path);
});
test('styles: every block is closed', () => {
  // the dev server forgives an open block, the build puts the next file's rules inside it
  const dir = new URL('../app/sections/ml/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.css'))) { const s = fs.readFileSync(new URL(f, dir), 'utf8').replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)/g, ''); assert.equal(s.split('{').length, s.split('}').length, f); }
});
test('every game: its articles are the last group, titles only, under the Articles icon', () => {
  const list = json('articles').articles.filter(a => a.status !== 'hidden');
  for (const game of Object.keys(json('articles').games)) {
    const mine = list.filter(a => a.game === game), last = peekSubNav(`/${game}/`).tabs.at(-1);
    if (!mine.length) { assert.notEqual(last.name, 'Articles', game); continue; }
    assert.deepEqual([last.name, last.img, last.href], ['Articles', '/icons/articles.svg', null], game);
    assert.deepEqual(last.panel.tiles.map(t => [t.name, t.href, t.img || t.svg]), mine.map(a => [a.title, a.status === 'live' ? `/articles/${game}/${a.id}` : null, undefined]), game);
  }
});
test('every article: its game\'s menu inside the game, the Articles one inside Articles', () => {
  for (const { game, id } of json('articles').articles.filter(a => a.status === 'live')) {
    const path = `/articles/${game}/${id}`, p = ALL_PAGES.find(x => x.path === path), menu = nav => buildSubNav(path, nav, p.title);
    const own = menu(p.inGame.gameNav), all = menu(p.gameNav), lit = m => m.tabs.flatMap(t => t.panel?.tiles || []).filter(t => t.on).map(t => t.href);
    assert.deepEqual([own.id.href, own.trail[0].href, all.id.href], [`/${game}/`, `/${game}/`, '/articles/']);
    assert.deepEqual([lit(own), lit(all)], [[path], [path]]);
    const trail = p.inGame.secondary.leftHtml;
    assert.ok(trail.indexOf(`href="/${game}/"`) < trail.indexOf('<a>Articles</a>') && !trail.includes('/articles'), path);
  }
});
test('lane articles: each one draws, and is on /articles/ and in the page list', async () => {
  const { createElement } = await import('react'), { renderToStaticMarkup } = await import('react-dom/server'), text = f => fs.readFileSync(new URL('../app/' + f, import.meta.url), 'utf8');
  const built = JSON.parse(text('legacy/added.json')).map(p => p.path), list = json('articles').articles;
  LANES.forEach((id, n) => {
    const link = '/articles/mobile-legends/' + id, html = renderToStaticMarkup(createElement(guides[n].Body)), a = list.find(x => x.id === id);
    assert.ok(built.includes(link) && text('routes/tabs/groups.ts').includes(`"${link}"`) && fs.existsSync(new URL(`../app/routes/tabs/pages/articles__mobile-legends__${id}.tsx`, import.meta.url)), link);
    assert.ok(html.includes(`<h1>${a.title}</h1>`.replaceAll("'", '&#x27;')), link + ' title');
    for (const [, to] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${to}"`), link + '#' + to);
    for (const [img] of html.matchAll(/<img[^>]*>/g)) assert.match(img, / src="[^"]+"/, link); // a misspelled hero has no picture
    const words = html.slice(html.indexOf('ap-body')).replace(/<aside[\s\S]*/, '').replace(/<[^>]*>/g, ' ').split(/\s+/).filter(w => /\w/.test(w)).length, mins = Math.round(words / 220);
    assert.ok(html.includes(`>${mins} min read`) && a.read === mins, `${link}: ${words} words, ${mins} min`);
    assert.doesNotMatch(html, /[\u2013\u2014]|undefined/, link);
  });
});

const IDS = D.H.map(h => h.id), near = (a, b, by = 0.11) => a.every((n, i) => Math.abs(n - b[i]) <= by);
test('strategy planner: a plan comes back whole from its link, and bad links are turned away', async () => {
  let p = READY[0].plan();
  p = S.setHero(S.setHero(p, 0, 3), 7, 12); p = S.hitTurret(S.addInk(p, 1, { k: 'mark', c: 0, m: 2, p: [[40, 40]] }), 1, 'xm1');
  const code = await S.toCode(p, IDS), back = await S.fromCode(code, IDS);
  assert.match(code, /^[\w-]+$/); assert.ok(code.length < 1800, `${code.length} letters`);
  assert.deepEqual({ ...back, steps: 0 }, { ...p, steps: 0 });
  p.steps.forEach((s, k) => { const b = back.steps[k]; assert.deepEqual([b.t, b.name, b.pit, b.say, b.down], [s.t, s.name, s.pit, s.say, s.down]); for (let i = 0; i < 10; i++) assert.ok(near(S.at(p, k, i), S.at(back, k, i))); });
  for (const bad of ['', 'x', code.slice(0, 40), '!!!!', 'a'.repeat(200000)]) assert.equal(await S.fromCode(bad, IDS), null);
  const raw = S.pack(p, IDS), but = f => { const c = structuredClone(raw); f(c); return S.unpack(c, IDS); };
  for (const f of [c => { c[0] = 9; }, c => { c[4] = []; }, c => { c[4][0][3].pop(); }, c => { c[4][0][0] = 'soon'; }, c => { c[3] = {}; }, c => { c[4][1][5][2] = { toString: 1 }; }]) assert.equal(but(f), null, String(f));
  assert.deepEqual(but(c => { c[3][0] = 999999; }).hero[0], null); // a hero this copy of the page doesn't know yet
  assert.ok(but(c => { c[4][1][0] = -50; }).steps[1].t >= p.steps[0].t); // steps can't go back in time
  const far = but(c => { c[4][1][3][0] = [99999, -5]; }); assert.deepEqual(S.at(far, 1, 0), [100, 0]);
});
test('strategy planner: walks, times and who is late', () => {
  let p = S.newPlan();
  assert.equal(S.trip(p, 1, 0), null); // nobody has moved
  p = S.moveTo(p, 1, 1, [S.at(p, 1, 1), [87, 87]]);
  const t = S.trip(p, 1, 1); assert.ok(t.takes > 25 && t.takes < 35 && !t.late); assert.equal(Math.round(t.leave + t.takes), S.TURTLE);
  assert.equal(S.trip(S.setTime(p, 1, S.CAMPS + 10), 1, 1).late, Math.round(t.takes - 10));
  assert.ok(Math.abs(S.trip({ ...p, cross: 80 }, 1, 1).takes - t.takes * 2) < 0.01);
  const on = S.moveTo(p, 1, 1, [[87, 87], [60, 87]]); assert.deepEqual([S.at(on, 1, 1), on.steps[1].way[1].length], [[60, 87], 2]); // a second drag goes on from the end
  const bit = S.moveTo(p, 1, 1, [[87, 87], [86, 84]]); assert.deepEqual([S.at(bit, 1, 1), bit.steps[1].way[1].length], [[86, 84], 1]); // a nudge only moves the end
  const line = Array.from({ length: 200 }, (_, i) => [i / 2, 20 + 15 * Math.sin(i / 15)]), few = S.simplify(line); assert.ok(few.length < 20 && few.length > 5); assert.deepEqual([few[0], few.at(-1)], [line[0], line.at(-1)]);
  assert.deepEqual(['2:05', '205', '2', '61:00', 'x', '2:75'].map(S.parseClock), [125, 125, 120, null, null, null]);
  const two = S.addStep(p, 0); assert.deepEqual(two.steps.map(s => s.t), [25, 73, 120]); assert.equal(S.dropStep(two, 0), two); assert.equal(S.dropStep(two, 1).steps.length, 2);
  const down = S.hitTurret(two, 1, 'e1'); assert.deepEqual([0, 1, 2].map(k => S.fallen(down, k).size), [0, 1, 1]); assert.equal(S.fallen(S.hitTurret(down, 2, 'e1'), 2).size, 0);
  assert.deepEqual(S.setHero(S.setHero(p, 0, 5), 6, 5).hero.slice(0, 7), [null, null, null, null, null, null, 5]);
});
test('strategy planner: heroes put on the map and taken off, notes, and drawings copied', () => {
  let p = { ...S.newPlan(), out: Array(10).fill(true) }; // the empty map
  assert.equal(S.slotFor(p, 5, false, [1], null), 1); assert.equal(S.slotFor(p, 5, true, [1], null), 6); // their own lane first
  p = S.putAt(S.setHero(p, 1, 5), 1, 1, [40, 40]); assert.deepEqual([p.out.filter(o => !o).length, p.hero[1], S.at(p, 1, 1), S.walk(p, 1, 1)], [1, 5, [40, 40], []]); // stands there, no walk drawn
  assert.equal(S.slotFor(p, 5, false, [1], null), 1); // already on this team: the same place
  const next = S.slotFor(p, 6, false, [1], null); assert.ok(next < 5 && next !== 1 && p.out[next]); // lane taken: a free place
  let all = p; for (let h = 10; h < 14; h++) all = S.setHero(all, S.slotFor(all, h, false, [0], null), h); assert.ok(all.hero.slice(0, 5).every(h => h !== null)); // five in a row fill the team
  assert.equal(S.slotFor(all, 20, false, [3], null), 3); assert.equal(S.slotFor(all, 20, false, [3], 2), 2); // full: their lane, or the place you picked
  p = S.moveTo(p, 1, 1, [[40, 40], [60, 60]]); const gone = S.takeOff(p, 1); assert.deepEqual([gone.out[1], gone.hero[1], S.walk(gone, 1, 1)], [true, null, []]); assert.equal(S.setHero(gone, 1, 9).out[1], false);
  p = S.addInk(p, 1, { k: 'text', c: 2, p: [[50, 50]], s: 'Freeze the wave' }); p = S.addInk(p, 1, { k: 'dash', c: 4, p: [[10, 10], [30, 30]] }); p = S.addInk(p, 1, { k: 'zone', c: 5, p: S.ring([95, 50], 9) });
  assert.ok(p.steps[1].ink[2].p.every(([x, y]) => x > 0 && x < 100 && y > 0 && y < 100));
  const raw = S.pack(p, IDS), back = S.unpack(structuredClone(raw), IDS); assert.deepEqual([back.out, back.hero, back.steps[1].ink.map(x => [x.k, x.c, x.s])], [p.out, p.hero, [['text', 2, 'Freeze the wave'], ['dash', 4, undefined], ['zone', 5, undefined]]]);
  assert.deepEqual(S.unpack(raw.slice(0, 5), IDS).out, Array(10).fill(false)); // a link from before anyone could be taken off
  const two = S.copyInk(S.addStep(p, 1), 2); assert.equal(two.steps[2].ink.length, 3); assert.equal(S.setInk(two, 2, 0, { s: 'Push' }).steps[1].ink[0].s, 'Freeze the wave'); // a copy, not the same one
  for (const v of [V.PC, V.PHONE]) for (const x of p.steps[1].ink) if (x.k !== 'text') assert.ok(!/NaN|undefined/.test(V.inkPath(v, x)) && V.inkPath(v, x).length > 40);
});
test('emblems: every part has a picture and words, the sums and links are right, and every hero has a set', () => {
  assert.equal(E.EMBLEMS.length, 7); assert.deepEqual([0, 1, 2].map(k => E.TALENTS.filter(t => t.tier === k).length), [8, 8, 10]);
  for (const x of [...E.EMBLEMS, ...E.TALENTS]) {
    assert.ok(fs.existsSync(new URL(`../app/sections/ml/art/b/${x.id > 2e4 ? 'e' : 't'}${x.id}.webp`, import.meta.url)), x.n);
    assert.ok(E.effect(x).length > 5 && !/undefined|[:\u2013\u2014]/.test(E.effect(x)), x.n); assert.equal(!!x.cd, x.tier === 2, x.n);
  }
  assert.deepEqual(E.total(E.emblem(20005), E.talent(511)), [['Adaptive Penetration', 19], ['Adaptive Attack', 10], ['Movement Speed', 3, '%']]);
  assert.equal(E.total(E.emblem(20012), E.talent(511)).length, 4); // 10% and 5 of the same stat are not 15
  assert.equal(E.emblem(20012).stats[2][1], 10);
  assert.deepEqual(E.read(E.write([20005, 511, 122, 531])), [20005, 511, 122, 531]);
  for (const s of [null, '', 'assassin', 'assassin.122.511.531', 'nobody.511.122.531', 'assassin.511.122.531.1', 'mage.1.2.3']) assert.equal(E.read(s), null, s);
  assert.equal(sets.length, D.H.flatMap(h => h.l).length); assert.ok(sets.every(([, , l]) => l.length && l.every(([s, wins]) => E.read(E.write(s)) && wins >= 40)));
  for (const l of D.LANES) for (const { set, by } of E.common(sets, l.k)) { // the heroes on a lane's card really play that set there, each once
    assert.ok(by.length); assert.equal(new Set(by.map(p => p.i)).size, by.length); assert.ok(by.every(p => sets.some(([i, at, own]) => i === p.i && at === l.k && own.some(s => E.same(s[0], set) === 4))));
    assert.ok(by.every(p => E.players(sets, set).some(x => x.i === p.i))); // and they stand under the shrine too
  }
  assert.equal(readHero(D.ix('Fanny')).builds.Jungle[0].talents[0].t, E.effect(E.talent(sets.find(s => s[0] === D.ix('Fanny'))[2][0][0][1]))); // the hero's page says the same
});
test('battle spells: pictures, words at every level, the waits, and a spell for every hero', () => {
  assert.equal(B.SPELLS.length, 12); assert.equal(new Set(B.SPELLS.map(s => s.k)).size, 12);
  for (const s of B.SPELLS) {
    assert.ok(fs.existsSync(new URL(`../app/sections/ml/art/b/s${s.id}.webp`, import.meta.url)), s.n);
    assert.ok(fs.existsSync(new URL(`../app/sections/ml/art/spells/${s.k}.webp`, import.meta.url)), s.n);
    assert.ok(s.clip[0] < s.clip[1] && s.clip[1] <= B.VIDEO.secs && B.SPELLS.every(o => o === s || o.clip[0] >= s.clip[1] || o.clip[1] <= s.clip[0]), s.n + ' has its own part of the video');
    for (const at of [1, B.LEVELS]) for (const t of [s.line, s.say(at), s.use, s.no, s.big?.[1](at) ?? 'x']) assert.ok(t && !/undefined|NaN|[:\u2013\u2014]/.test(t), `${s.n}, ${t}`);
  }
  assert.deepEqual([0, 7.9, 8, 12].map(B.strike), [1000, 2400, 2600, 3400]); assert.equal(B.SPELLS.find(s => s.k === 'retribution').say(12).includes('3,400'), true); // the simulator and the text agree
  assert.deepEqual([B.wait(120, 0), B.wait(120, 12), B.wait(75, 20)], [120, 105.6, 60]);
  assert.deepEqual(B.ready(120, 0, 600), [0, 120, 240, 360, 480]); assert.equal(B.ready(35, 0, 600).length, 18); assert.equal(B.ready(75, 20, 600).length, 10); // one that is ready at 10:00 sharp is too late
  assert.equal(takers.length, D.H.flatMap(h => h.l).length); assert.ok(takers.every(([, , l]) => l.length && l.every(([s, wins]) => B.SPELLS[s] && wins >= 40)));
});
test('ranks: a rule for each of the ten, badges, and every star has a place after the reset that is not higher', () => {
  const order = [...new Set(Array.from({ length: 260 }, (_, s) => rankAt(s).name))], place = n => order.indexOf(n);
  assert.equal(R.RULES.length, 10); assert.deepEqual([0, 61, 62, 112, 137, 162, 212, 500].map(R.tierOf), [0, 3, 4, 6, 7, 8, 9, 9]);
  for (const n of ['warrior', 'elite', 'master', 'grandmaster', 'epic', 'legend', 'mythic', 'honor', 'glory', 'immortal']) for (const f of [n, 'l-' + n]) assert.ok(fs.existsSync(new URL(`../app/sections/ml/art/ranks/${f}.webp`, import.meta.url)), f);
  for (const r of R.RESET) for (const n of [r.low, r.high]) if (n) assert.ok(place(n) >= 0 && place(n) < place(rankAt(r.at).name), `${r.name} to ${n}`);
  for (const r of R.RESET) if (r.high) assert.ok(place(r.low) < place(r.high), r.name);
  assert.equal(R.resetOf(5).low, undefined); assert.deepEqual([R.resetOf(64).low, R.resetOf(72).low, R.resetOf(400).high], ['Grandmaster II', 'Epic V', 'Legend V']); // Epic V, Epic III, Immortal
  const low = R.RESET.filter(r => r.low).map(r => place(r.low)); assert.deepEqual(low, [...low].sort((a, b) => a - b)); // a higher rank never lands lower
});
test('map and timers: what is up, what is back and when, and the waves', () => {
  const on = k => T.THINGS.find(x => x.k === k), turtle = on('turtle'), lord = on('lord'), buff = on('purple');
  assert.equal(T.comes(turtle, 0, 60, {}), 120); assert.equal(T.comes(turtle, 0, 200, { 'turtle-0': 150 }), 270);
  assert.equal(T.comes(turtle, 0, 480, {}), Infinity); assert.equal(T.comes(turtle, 0, 420, { 'turtle-0': 400 }), Infinity); // its next one would be after 8:00
  assert.equal(T.comes(lord, 0, 100, {}), 480); assert.equal(T.comes(lord, 0, 450, { 'turtle-0': 420 }), 540); assert.equal(T.comes(lord, 0, 450, { 'turtle-0': 300 }), 480);
  assert.equal(T.comes(lord, 0, 700, { 'lord-0': 600 }), 780); assert.equal(T.comes(lord, 0, 1200, { 'lord-0': 1100 }), 1250);
  assert.equal(T.comes(buff, 1, 100, { 'purple-0': 90 }), 25); // only the one that was taken is gone
  assert.equal(T.comes(buff, 0, 50, { 'purple-0': 90 }), 25); // the clock went back to before it was taken
  assert.deepEqual(T.waves(5, 80), []); assert.equal(T.waves(10, 80)[0].d, 0); assert.ok(T.waves(1000, 80).length <= 3); assert.ok(T.waves(1000, 80).every(w => w.d <= 80 && w.fight >= 0 && w.fight <= 1));
  assert.deepEqual(T.away(25).map(x => x.id), ['litho-0', 'crab-0', 'crab-1']); assert.deepEqual(T.away(500).map(x => x.id), ['crab-0', 'crab-1']);
  assert.equal(T.moment(0), -1); assert.equal(T.MOMENTS[T.moment(1800)].name, 'Evolved Lord');
  const patches = S.TURRETS.map(t => T.towerPatch(t.id)); assert.ok(patches.every(Boolean)); assert.equal(new Set(patches.map(String)).size, 18);
  const inPc = (p, [x, y]) => { const s = V.see(V.PC, p), X = (V.BOX.l * -V.ART.w) / V.BOX.w + (s.x * V.ART.w) / V.BOX.w, Y = (V.BOX.t * -V.ART.h) / V.BOX.h + (s.y * V.ART.h) / V.BOX.h; return Math.hypot(X - x, Y - y); };
  for (const x of T.THINGS) for (const a of x.at) if (a.patch) assert.ok(inPc(a.p, a.patch) < 70, `${x.name} stands ${Math.round(inPc(a.p, a.patch))} px from its picture`); // the bare ground covers the right creature
  for (const t of S.TURRETS) assert.ok(inPc(t.at, T.towerPatch(t.id)) < 70, `${t.id} is ${Math.round(inPc(t.at, T.towerPatch(t.id)))} px from its picture`);
});

test('strategy planner: the picture and the ground agree, and the ready plans can be walked', () => {
  for (const v of [V.PC, V.PHONE]) for (const p of [[13, 13], [50, 50], [90, 10], [10, 90], [87, 87]]) { const s = V.see(v, p); assert.ok(s.x > 0 && s.x < 1 && s.y > 0 && s.y < 1); assert.ok(near(V.ground(v, s.x, s.y), p, 0.05), `${p}`); }
  assert.equal(new Set(S.TURRETS.map(t => t.id)).size, 18);
  // the walls of the game's map: round ones and long ones, and their twins on the other half
  const W = JSON.parse(fs.readFileSync(new URL('../scripts/ml-map/walls.json', import.meta.url), 'utf8')), dots = W.dots.flatMap(([x, y, a, b]) => [[x, y, a, b], [100 - x, 100 - y, a, b]]), bars = W.bars.flatMap(([a, b, c, d, w]) => [[a, b, c, d, w], [100 - a, 100 - b, 100 - c, 100 - d, w]]); assert.ok(dots.length > 40);
  const gap = (p, [a, b, c, d]) => { const t = Math.max(0, Math.min(1, ((p[0] - a) * (c - a) + (p[1] - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); return Math.hypot(p[0] - a - t * (c - a), p[1] - b - t * (d - b)); };
  const wall = q => dots.some(([x, y, a, b]) => ((q[0] - x) / a) ** 2 + ((q[1] - y) / b) ** 2 < 1) || bars.some(x => gap(q, x) < x[4]);
  for (const r of READY) { const p = r.plan(); p.steps.forEach((s, k) => { for (let i = 0; i < 10; i++) {
    const w = S.walk(p, k, i), at = `${r.name}, ${s.name}, player ${i}`; assert.ok(!S.trip(p, k, i)?.late, at + ' is late');
    for (const q of w.length ? S.smooth(w) : [S.at(p, k, i)]) assert.ok(!wall(q), `${at} walks through a wall at ${q.map(Math.round)}`);
  } for (const x of s.say) assert.ok(x.length <= S.MAX.say && !/[\u2013\u2014]/.test(x), x); }); }
});

test('what is new: the feed has every part, known heroes and readable lines', () => {
  const f = json('ml-feed'), day = /^\d{4}-\d\d-\d\d$/, heroes = new Set(json('mobile-legends').heroes.map(h => h.id));
  assert.match(f.patch.v, /^\d+\.\d+\.\d+/); assert.match(f.patch.on, day); assert.ok(f.patch.post > 0 && f.patch.list.length);
  for (const c of f.patch.list) {
    assert.ok(['new', 'buff', 'nerf', 'adjust'].includes(c.k) && c.n && (!c.id || heroes.has(c.id)), c.n);
    for (const l of c.ch) assert.ok([2, 4].includes(l.length) && l.every(x => typeof x === 'string') && (l[3] ?? l[1]), `${c.n}: ${l}`);
  }
  assert.equal(new Set(f.patch.list.map(c => c.n)).size, f.patch.list.length); // the page picks by name
  assert.match(f.game.on, day); assert.ok(f.game.v && f.game.notes.length);
  assert.equal(f.videos.length, 5); for (const v of f.videos) assert.ok(/^[\w-]{11}$/.test(v.id) && v.t && day.test(v.on), v.t);
  assert.ok(f.news.length); for (const n of f.news) assert.ok(n.id > 0 && n.t && day.test(n.on), n.t);
  assert.deepEqual(f.leagues.map(l => l.k), ['PH', 'ID', 'MY', 'KH']);
  for (const l of f.leagues) for (const [code] of l.rows) assert.ok(fs.existsSync(new URL(`../app/sections/ml/art/t/${l.k}-${code}.webp`, import.meta.url)), `${l.k} ${code} has no logo`);
});
