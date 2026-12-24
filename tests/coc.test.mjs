// node --test tests/coc.test.mjs : how the Player Tracker reads its search field, no browser needed.
import assert from 'node:assert/strict';
import test from 'node:test';
import { rankClans, readLookup } from '../app/sections/coc/lookup.ts';
import { apiTime, cwlZones, dayNow, homeVillage, leads, mergeBattles, outcome, realEvents, shots, standings, topAttackers } from '../app/sections/coc/tracker/maths.ts';
import { profileAddress } from '../app/sections/profileAddress.ts';

test('tags: with #, with O for 0, and from the game\'s share link', () => {
  const tag = t => ({ tag: t, name: null, badTag: false });
  assert.deepEqual(readLookup(' #ll9pucg8v '), tag('LL9PUCG8V'));
  assert.deepEqual(readLookup('# 2PO'), tag('2P0'));
  assert.deepEqual(readLookup('https://link.clashofclans.com/en?action=OpenPlayerProfile&tag=LL9PUCG8V'), tag('LL9PUCG8V'));
  assert.deepEqual(readLookup('https://link.clashofclans.com/?action=OpenClanProfile&tag=%232GYPGPJP9'), tag('2GYPGPJP9'));
  assert.deepEqual(readLookup('#HELLO'), { tag: null, name: null, badTag: true });
});
test('names: a word that could be a tag is looked up as both', () => {
  assert.deepEqual(readLookup('Libra'), { tag: null, name: 'Libra', badTag: false });
  assert.deepEqual(readLookup('LULU'), { tag: 'LULU', name: 'LULU', badTag: false });
  assert.deepEqual(readLookup('py clan'), { tag: null, name: 'py clan', badTag: false });
  assert.deepEqual(readLookup('ab'), { tag: null, name: null, badTag: false });
  assert.deepEqual(readLookup(''), { tag: null, name: null, badTag: false });
});
test('clans: exact name first, then the strongest', () => {
  const c = (name, clanPoints) => ({ name, clanPoints });
  assert.deepEqual(rankClans([c('LIBRA CLAN', 9), c('libra', 1), c('Libra', 5)], 'libra '), [c('Libra', 5), c('libra', 1), c('LIBRA CLAN', 9)]);
});
test('addresses: a player or clan in the path opens the page that reads it', () => {
  assert.equal(profileAddress('/coc/clan/2GYPGPJP9'), '/coc/clan/?tag=2GYPGPJP9');
  assert.equal(profileAddress('/coc/player/LL9PUCG8V/'), '/coc/player/?tag=LL9PUCG8V');
  assert.equal(profileAddress('/valorant/player/Some One-PH1', '?m=5'), '/valorant/player/?m=5&id=Some+One-PH1');
  assert.equal(profileAddress('/genshin-impact/player/800000001'), '/genshin-impact/player/?uid=800000001');
  for (const p of ['/coc/clan/', '/coc/clan/a/b', '/coc/nothing', '/articles/x']) assert.equal(profileAddress(p), null);
});

/* ---- the sums behind the player and clan pages ---- */
const team = (tag, stars, destructionPercentage, members = []) => ({ tag, stars, destructionPercentage, members });
test('wars: stars first, then destruction', () => {
  assert.equal(outcome(team('a', 15, 90), team('b', 14, 99)), 'w');
  assert.equal(outcome(team('a', 15, 90), team('b', 15, 99)), 'l');
  assert.equal(outcome(team('a', 15, 100), team('b', 15, 100)), 'd');
  assert.equal(apiTime('20261004T210926.000Z'), Date.UTC(2026, 9, 4, 21, 9, 26));
  assert.equal(apiTime(undefined), 0);
});
test('war league: ten stars for a won war, only once it has ended', () => {
  const clans = [{ tag: 'a' }, { tag: 'b' }];
  const war = (state, x, y) => ({ state, teamSize: 15, clan: team('a', x, 50), opponent: team('b', y, 50) });
  const rows = standings(clans, [war('warEnded', 20, 31), war('inWar', 25, 5), war('preparation', 99, 0), null]);
  assert.deepEqual(rows.map(r => [r.clan.tag, r.stars, r.w, r.l]), [['b', 46, 1, 0], ['a', 45, 0, 1]]);
  assert.deepEqual(cwlZones('Gold League I', 8), { up: 2, down: 2 });
  assert.deepEqual(cwlZones('Champion League II', 7), { up: 1, down: 0 });
  assert.equal(dayNow([{ state: 'warEnded' }, { state: 'inWar' }, { state: 'preparation' }, null]), 1);
  assert.equal(dayNow([{ state: 'warEnded' }, { state: 'warEnded' }, null]), 1);
});
test('battles: one found in both logs is shown once, defenses stay', () => {
  const b = (attack, at, stars, from) => ({ attack, at, stars, from });
  const all = mergeBattles([b(true, 1e6, 3, 'game'), b(false, 2e6, 1, 'game')], [b(true, 1e6 + 5000, 3, 'old'), b(true, 5e6, 2, 'old'), b(true, 0, 2, 'old')]);
  assert.deepEqual(all.map(x => [x.at, x.from]), [[5e6, 'old'], [2e6, 'game'], [1e6, 'game']]);
});
test('town hall progress: what the last hall allowed and the player skipped is "rushed"', () => {
  const idx = { barbarian: { name: 'Barbarian', img: '', group: 'troops' }, archer: { name: 'Archer', img: '', group: 'troops' } };
  const caps = { th: { 9: { Barbarian: 6, Archer: 4 }, 10: { Barbarian: 8, Archer: 8 } } };
  const v = homeVillage({ townHallLevel: 10, troops: [{ name: 'Barbarian', village: 'home', level: 8, maxLevel: 12 }] }, idx, caps);
  assert.deepEqual(v.total, [8, 16]);
  assert.equal(v.rushed, 40);
  assert.deepEqual(v.behind.map(u => u.name), ['Archer']);
  assert.equal(homeVillage({ townHallLevel: 10 }, idx, null).rushed, null);
});
test('clan history: a member who never left is not shown leaving, and stars add up', () => {
  const e = (type, tag, at) => ({ type, tag, at });
  assert.deepEqual(realEvents([e('leave', 'x', 5), e('leave', 'y', 5), e('leave', 'z', 5), e('join', 'z', 9)], new Set(['x', 'z'])).map(x => x.tag), ['y', 'z', 'z']);
  const hit = (stars, destructionPercentage) => ({ stars, destructionPercentage });
  const war = { state: 'warEnded', attacksPerMember: 2, opponent: team('us', 0, 0, [{ tag: 'p', name: 'P', attacks: [hit(3, 100), hit(1, 50)] }, { tag: 'q', name: 'Q' }]), clan: team('foe', 0, 0) };
  assert.deepEqual(topAttackers([{ war }, { war: { ...war, state: 'preparation' } }], 'us'), [{ tag: 'p', name: 'P', attacks: 2, stars: 4, triples: 1, chances: 2, pct: 75 }]);
});
test('war charts: newest attack first, and how far ahead each clan war ended', () => {
  const war = (at, ...stars) => ({ at, attacks: stars.map(s => ({ stars: s })), defenses: [] });
  assert.deepEqual(shots([war(2, 3, 1), war(1), war(0, 2)], 'attacks').map(h => [h.war.at, h.stars]), [[2, 1], [2, 3], [0, 2]]);
  const row = (us, them, more) => ({ endTime: '20261222T100000.000Z', teamSize: 5, result: 'win', clan: { stars: us, destructionPercentage: 90 }, opponent: { name: 'X', stars: them, destructionPercentage: 80 }, ...more });
  assert.deepEqual(leads([row(15, 12), row(9, 12, { result: 'lose' }), row(12, 12), row(40, 0, { result: null, opponent: {} })]).map(x => [x.by, x.result]), [[3, 'w'], [3, 'l'], [0, 'w']]);
});
