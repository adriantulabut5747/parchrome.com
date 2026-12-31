// node --test tests/mod-picks.test.mjs : the five picks on top of each Mods page, and what "Most popular" is counted from.
import assert from 'node:assert/strict';
import test from 'node:test';
import { KIND_LINES, MOD_PICKS, mostPopular, players, updated } from '../app/sections/aaa/modPicks.ts';

const at = f => import('../app/sections/' + f);
const mg = await at('mgs/data/mods.ts'), LISTS = { mgv: mg.V_MODS, mgd: mg.DELTA_MODS, hk: (await at('hk/mods-hk.ts')).HK_MODS, ss: (await at('hk/mods-ss.ts')).SS_MODS };
for (const [g, f] of Object.entries({ eld: 'eld/modList.ts', gta: 'gta-5/modList.ts', iv: 'gta-4/modList.ts', sa: 'gta-san-andreas/modList.ts', acb: 'ac/black-flag/modList.ts', acm: 'ac/mirage/modList.ts', aco: 'ac/odyssey/modList.ts', acs: 'ac/shadows/modList.ts', acv: 'ac/valhalla/modList.ts', hfw: 'hz/forbidden-west/modList.ts', hzd: 'hz/zero-dawn/modList.ts', got: 'got/data/mods.ts' })) LISTS[g] = (await at(f)).MODS;

test('numbers and dates are read from what a page says', () => {
  assert.deepEqual(players('4.61 of 5, 21.8 million downloads'), { n: 21.8e6, text: '21.8 million downloads' });
  assert.deepEqual(players('1,784 likes, 115,000 downloads'), { n: 115000, text: '115,000 downloads' });
  assert.deepEqual(players('43,990 endorsements when we checked'), { n: 43990, text: '43,990 likes' });
  assert.equal(players('No votes').n, 0); assert.equal(updated('3.0.4, October 2026'), 'Oct 2026'); assert.equal(updated('1.0'), undefined);
});
test('every game has five picks that exist, and its most used mod is one of them', () => {
  assert.deepEqual(Object.keys(LISTS).sort(), Object.keys(MOD_PICKS).sort());
  for (const [g, mods] of Object.entries(LISTS)) {
    const ids = MOD_PICKS[g].map(p => p[0]); assert.equal(new Set(ids).size, 5, g);
    for (const id of ids) assert.ok(mods.some(m => m.id === id), g + ' ' + id);
    assert.ok(ids.includes(mostPopular(mods, MOD_PICKS[g])), `${g}: ${mostPopular(mods, MOD_PICKS[g])} is used most, and is no pick`);
    assert.equal(new Set(mods.map(m => players(m.rated).text.split(' ').at(-1)).filter(Boolean)).size, 1, g + ' mixes likes and downloads');
    for (const m of mods) assert.ok(KIND_LINES[m.kind], g + ' ' + m.kind);
  }
});
