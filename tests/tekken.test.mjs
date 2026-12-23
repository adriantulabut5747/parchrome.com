// node --test tests/tekken.test.mjs : reading and searching Tekken moves, the ladder and the files, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { command, levels, RANKS, rankAt, search, spell, split, tokens, TOP, total } from '../app/sections/tekken/moves.ts';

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
