// node --test tests/tekken.test.mjs : reading and searching Tekken moves, the ladder and the files, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';
import { board, count } from '../scripts/tekken-live.mjs';
// the app leaves ".ts" out of its imports, node wants it
registerHooks({ resolve: (id, from, next) => next(/^\.\.?\/[^.]*$/.test(id) && from.parentURL?.includes('/app/') ? id + '.ts' : id, from) });
const at = f => import('../app/sections/tekken/' + f);
const { command, levels, packCombo, RANKS, RANKS7, rankAt, read: understood, say, search, spell, split, tokens, TOP, total, unpackCombo } = await at('moves.ts');
const { blockOf, facts7, learn7, opener, punish7, punish8, readyOf, unsafe } = await at('facts.ts');

const read = f => JSON.parse(fs.readFileSync(new URL('../app/data/' + f, import.meta.url), 'utf8'));
const { fighters, date } = read('tekken.json'), table = read('tekken-moves.json');
const has = p => fs.existsSync(new URL('../app/sections/tekken/art/' + p + '.webp', import.meta.url));

test('a command becomes sticks, buttons and words', () => {
  assert.deepEqual(tokens('df+2, 1+2'), [{ t: 'dir', v: 'df', hold: false }, { t: 'limb', v: [2] }, { t: 'then' }, { t: 'limb', v: [1, 2] }]);
  assert.deepEqual(tokens('H.F+1'), [{ t: 'word', v: 'Heat' }, { t: 'dir', v: 'f', hold: true }, { t: 'limb', v: [1] }]);
  for (const [id, list] of Object.entries(table)) for (const m of list) assert.ok(tokens(m[0]).length, id + ' ' + m[0]);
});
test('search: a fighter, a command, a name, nothing', () => {
  assert.deepEqual([split('jin 2,4', fighters)[0].id, split('jin 2,4', fighters)[1]], ['jin', '2,4']);
  assert.equal(split('devil jin', fighters)[0].id, 'devil-jin');
  assert.equal(split('electric', fighters)[0], null);
  assert.equal(search('law 4,3,4', fighters, table)[0][1][0], '4,3,4');
  assert.equal(search('Kazuya', fighters, table).length, fighters.find(f => f.id === 'kazuya').n);
  assert.equal(search('Kazuya', fighters, table)[0][1][1], 'Flash Punch Combo');
  assert.ok(search('electric', fighters, table).length > 0);
  assert.equal(search('zzzq<b>', fighters, table).length, 0);
});
test('a combo in each controller’s words', () => {
  const c = [['df', [2]], ['b', []], ['', [1, 2]]];
  assert.equal(command(c), 'df+2, b, 1+2');
  assert.equal(spell(c, 'Numbers'), 'df+2, b, 1+2');
  assert.equal(spell(c, 'PlayStation'), '↘ △  ←  □+△');
});
test('ladder: every rank starts on its own points', () => {
  RANKS.forEach((r, i) => { assert.equal(rankAt(r[2]), i); if (i) assert.equal(rankAt(r[2] - 1), i - 1); assert.ok(has('rank/' + r[1]), r[0]); });
  assert.equal(rankAt(TOP + 5000), RANKS.length - 1);
});
test('files: every fighter has moves and a picture, every video a picture', () => {
  assert.match(date, /^\d{4}-\d\d-\d\d$/);
  for (const f of fighters) { assert.equal(table[f.id].length, f.n, f.id); assert.ok(has('face/' + f.id), f.id); }
  const src = fs.readFileSync(new URL('../app/sections/tekken/data.ts', import.meta.url), 'utf8');
  const vids = [...src.matchAll(/ v\('([\w-]{11})'/g)].map(m => m[1]);
  assert.equal(vids.length, 14);
  for (const v of vids) assert.ok(has('vid/' + v), v);
});
test('a fighter’s page: every move it names is in the move table, and it has its picture and address', () => {
  assert.equal(total('15,24 (16)'), 39);
  assert.equal(levels('h,h,L'), 'High, High, Low');
  assert.deepEqual(tokens('df#2'), tokens('df+2'));
  assert.deepEqual(tokens('qcf+1'), tokens('d,df,f+1'));
  assert.deepEqual(tokens('SSL'), [{ t: 'word', v: 'SSL' }]);
  assert.deepEqual(tokens('3:4*'), [...tokens('3,4'), { t: 'word', v: 'hold' }]);
  const added = JSON.parse(fs.readFileSync(new URL('../app/legacy/added.json', import.meta.url), 'utf8')).map(p => p.path);
  for (const { id } of fighters) {
    const g = read(`tekken/${id}.json`), cmds = new Set(table[id].map(m => m[0]));
    assert.deepEqual([g.learn.length, g.good.length, g.bad.length, g.versus.length, g.facts.length], [6, 3, 3, 3, 4], id);
    for (const c of g.combos) for (const l of c.list) assert.ok(l.length === 3 && Number.isInteger(l[1]) && l[2], id + ' ' + c.name);
    const named = [...g.learn.map(l => l[0]), ...g.punish.stand.map(p => p[1]), ...g.punish.crouch.map(p => p[1]), ...g.combos.flatMap(c => c.from)];
    for (const c of named) assert.ok(cmds.has(c), id + ' has no move ' + c);
    assert.ok(has('body/' + id), id); assert.ok(added.includes('/tekken/fighters/' + id), id);
  }
});

const seven = read('tekken7.json').fighters, table7 = read('tekken7-moves.json'), combos7 = read('tekken7-combos.json');
const find = (id, cmd) => table[id].find(m => m[0] === cmd) ?? assert.fail(id + ' has no ' + cmd);
test('Tekken 7: 50 fighters, each with moves, combos, a face, a body and an address', () => {
  const added = read('../legacy/added.json').map(p => p.path.replace(/(.)\/$/, '$1'));
  assert.equal(seven.length, 50); assert.equal(new Set(seven.map(f => f.id)).size, 50);
  for (const f of seven) {
    assert.equal(table7[f.id].length, f.n, f.id); assert.ok(f.line, f.id);
    for (const m of table7[f.id]) assert.ok(m.length === 9 && tokens(m[0]).length, f.id + ' ' + m[0]);
    assert.ok(combos7[f.id].every(c => c[0] > 0 && tokens(c[1]).length), f.id);
    assert.ok(has('seven/face/' + f.id) || has('face/' + f.id), f.id); assert.ok(has('seven/body/' + f.id) || has('body/' + f.id), f.id); assert.ok(added.includes('/tekken/7/' + f.id), f.id);
    assert.equal(facts7(table7[f.id]).length, 4, f.id);
    const l = learn7(table7[f.id]).length; assert.ok(l >= 6 && l % 3 === 0, f.id + ' ' + l);
  }
  assert.equal(RANKS7.flatMap(r => r[2]).length, 37);
});
test('how soon a move can answer: the stick needs its time too', () => {
  assert.equal(readyOf(find('kazuya', '1,1,2')), 10);
  assert.equal(readyOf(find('kazuya', 'f,n,d,df+2')), 14); // i11 and three directions before the button
  assert.equal(opener('f,n,d,df+2,1'), 'f,n,d,df+2'); assert.equal(opener('1+2,3'), '1+2');
});
test('punishes: never slower than the opening, best first', () => {
  for (const f of seven) for (const low of [false, true]) for (const gap of [10, 12, 15, 18]) {
    const l = punish7(table7[f.id], gap, low); assert.ok(l.every(a => readyOf(a.m) <= gap && !/l/i.test(a.m[2])), f.id);
    assert.ok(l.findLastIndex(a => a.lifts) < (l.findIndex(a => !a.lifts) + 1 || Infinity), f.id + ' launchers first');
  }
  for (const f of fighters) { const g = read(`tekken/${f.id}.json`); assert.ok(punish8(g, table[f.id], 15, false).length, f.id); }
  for (const m of unsafe(table.kazuya)) assert.ok(blockOf(m) <= -13);
});
test('a combo survives its link, and a broken link gives nothing', () => {
  const c = unpackCombo('df2_b3_f_12_T!_dash_b2_1'); assert.equal(packCombo(c), 'df2_b3_f_12_T!_dash_b2_1'); assert.equal(c.length, 8);
  assert.deepEqual(unpackCombo('<b>_9_zz_'), []); assert.ok(unpackCombo(Array(99).fill('1').join('_')).length <= 40);
});
test('notation: arrows, letters and other people’s spelling', () => {
  for (const [typed, ours] of [['d/f+2', 'df+2'], ['↘ △', 'df+2'], ['f, n, d, df+2', 'f,n,d,df+2'], ['LP RP', '1,2'], ['EWGF', 'f,n,d,df#2'], ['while standing 2', 'ws2']]) assert.deepEqual(tokens(understood(typed)), tokens(ours), typed);
  assert.equal(say('df+2,1', 'PlayStation'), '↘ △, □'); assert.equal(say('df+2', 'Numbers'), 'df+2');
});
test('stages: a picture for every one that names one, and a sane size', async () => {
  const { STAGES, BREAKS } = await at('stages.data.ts');
  for (const g of ['8', '7']) { assert.equal(new Set(STAGES[g].map(s => s.name)).size, STAGES[g].length); for (const s of STAGES[g]) { assert.ok(s.floors.length || s.pic, s.name); if (s.pic) assert.ok(has('stage/' + s.pic), s.name); for (const f of s.floors) for (const [b, n] of f.breaks ?? []) assert.ok(BREAKS[b] && n > 0, s.name); } }
});
test('Frame Quiz: ten fair rounds, the three answers about as often', async () => {
  const { answerOf, rounds } = await at('quizRound.ts');
  assert.deepEqual([-9, -10, -12, -13, -14, -15, 4].map(answerOf), [0, 1, 1, -1, -1, 2, 0]);
  for (const t of [table, table7]) for (let k = 0; k < 30; k++) {
    const l = rounds(t, 10); assert.equal(l.length, 10);
    for (const r of l) assert.equal(answerOf(blockOf(r.m)), r.right);
    for (const a of [0, 1, 2]) assert.ok(l.filter(r => r.right === a).length >= 3);
  }
});
test('Electric Trainer: on the frame, early, late, and what was missing', async () => {
  const { FRAME, judge } = await at('electricJudge.ts'), at5 = [['f', 0], ['n', 3], ['d', 6], ['df', 9]].map(([d, f]) => [d, f * FRAME]);
  assert.deepEqual(judge(at5, 9 * FRAME, 0), { ok: true, off: 0, why: '' });
  assert.deepEqual(judge(at5, 11 * FRAME, 0), { ok: false, off: 2, why: 'late' }); assert.equal(judge(at5, 11 * FRAME, 2).ok, true);
  assert.equal(judge(at5, 7 * FRAME, 0).why, 'early');
  assert.equal(judge(at5.filter(s => s[0] !== 'n'), 9 * FRAME, 0).why, 'neutral'); assert.equal(judge([], 0, 0).why, 'dash');
});
test('Player Tracker: reads a search and a page, and says no to anything else', async () => {
  const { codeOf, readPlayer, readSearch } = await at('wank.ts');
  assert.equal(codeOf('3D93-b37E-5L2G'), '3D93b37E5L2G'); assert.equal(codeOf('knee'), null);
  const row = '<a href="/player/3D93b37E5L2G">A &amp; <b>B</b></a>';
  assert.deepEqual(readSearch(row + row), [{ code: '3D93b37E5L2G', name: 'A & B' }]);
  const foe = (code, name, char) => `<a href="/player/${code}"><span class="player">${name}</span></a><span class="char">${char}</span><span class="rating">1800 <span class="win">+8</span></span></td>`;
  const p = readPlayer(`<div class="name">Knee</div><td class="battle-at"><script>printDateTime(1766800000)</script></td><td class="left">${foe('3D93b37E5L2G', 'Knee', 'Bryan')}<td class="result"> 3-1 </td><td class="right">${foe('2D93b37E5L2G', '&lt;x&gt;', 'Jin')}`, '3D93b37E5L2G');
  assert.equal(p.name, 'Knee'); assert.equal(p.games.length, 1);
  assert.deepEqual([p.games[0].mine, p.games[0].theirs, p.games[0].foe, p.games[0].score, p.games[0].at], ['Bryan', 'Jin', '<x>', [3, 1], 1766800000]);
  assert.equal(readPlayer('<h1>Not found</h1>', 'x'), null);
});
test('ranked numbers: counting, the leaderboard page, and the file the site is built with', () => {
  const all = [0, 1].map(() => [[0, 0], [0, 0]]), high = [0, 1].map(() => [[0, 0], [0, 0]]), g = (o = {}) => ({ battle_type: 2, winner: 1, p1_chara_id: 6, p2_chara_id: 8, p1_rank: 26, p2_rank: 10, p1_polaris_id: 'a', p2_polaris_id: 'b', ...o });
  assert.equal(count([g(), g({ winner: 2, p2_rank: 25 }), g({ winner: 0 }), g({ battle_type: 1 })], ['jin', 'kazuya'], all, high), 2);
  assert.deepEqual([all[0][1], all[1][0], high[0][1], high[1][0]], [[2, 1], [2, 1], [1, 0], [1, 1]]);
  assert.deepEqual(board('<a href="/player/abc">Knee &amp; co</a></td><td class="char">Bryan</td><td class="games">312 games</td><td class="mu">μ 2100</td>'), [['Knee & co', 'abc', 'Bryan', 312, 2100]]);
  const l = read('tekken-live.json'); assert.deepEqual([...l.ids].sort(), fighters.map(f => f.id).sort()); assert.equal(l.ranks.length, RANKS.length);
  for (const t of [l.all, l.high]) t.forEach((r, a) => { assert.equal(r.length, l.ids.length * 2); for (let b = 0; b < a; b++) { assert.equal(r[b * 2], t[b][a * 2]); assert.equal(r[b * 2 + 1] + t[b][a * 2 + 1], r[b * 2]); } });
  for (const r of l.regions) assert.ok(r.top.length >= 10 && r.top.every(p => l.ids[p[2]]), r.id);
});
test('every tool page has its row in the menu, its address and its own banner picture', async () => {
  const { TEKKEN_PAGES } = await import('../app/routes/tekken/rebuilt.ts'), added = read('../legacy/added.json').map(p => p.path.replace(/(.)\/$/, '$1'));
  const links = read('game-nav.json').tekken.groups.flatMap(g => g.pages.map(p => p.link.replace(/\/$/, '')));
  for (const p of TEKKEN_PAGES) { assert.ok(links.includes('/tekken/' + p), p + ' menu'); assert.ok(added.includes('/tekken/' + p), p + ' address'); assert.ok(has('ban/' + p), p + ' banner'); }
  const src = fs.readFileSync(new URL('../app/sections/tekken/TierMaker.tsx', import.meta.url), 'utf8'); // a link keeps a fighter by the place in this list
  assert.deepEqual([.../^ {2}8: \[(.*)\],$/m.exec(src)[1].matchAll(/'([^']+)'/g)].map(m => m[1]).sort(), fighters.map(f => f.id).sort());
});
