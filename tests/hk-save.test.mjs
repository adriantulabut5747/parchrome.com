// node --test tests/hk-save.test.mjs : reading Hollow Knight saves, no browser needed. The saves are made here, by Node's own AES.
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { decrypt, readSave } from '../app/sections/hk/saveReader.ts';

const KEY = 'UKu52ePUBwetZ9wNX88o54dnfKRu0T1l';
const lock = t => { const c = crypto.createCipheriv('aes-256-ecb', KEY, null); return Buffer.concat([c.update(t, 'utf8'), c.final()]); };
const wrap = json => {
  const b64 = Buffer.from(lock(JSON.stringify(json)).toString('base64')), size = [];
  let n = b64.length; do { size.push((n & 127) | (n > 127 ? 128 : 0)); n >>= 7; } while (n);
  return new Uint8Array(Buffer.concat([Buffer.alloc(22, 1), Buffer.from(size), b64, Buffer.from([11])]));
};

test('decrypts what Node encrypts, at every length round a block', () => {
  for (let n = 0; n < 70; n++) { const t = 'é'.repeat(n % 3) + 'x'.repeat(n); assert.equal(Buffer.from(decrypt(new Uint8Array(lock(t)))).toString('utf8'), t); }
});
test('reads an encrypted PC save, short and long', () => {
  for (const fill of [0, 200, 40000]) {
    const s = readSave(wrap({ playerData: { geo: 7, pad: 'a'.repeat(fill) }, sceneData: { a: 1 } }));
    assert.equal(s.game, 'hk'); assert.equal(s.player.geo, 7); assert.equal(s.scene.a, 1);
  }
});
test('reads a plain JSON save, with or without a byte order mark', () => {
  const j = JSON.stringify({ playerData: { silkMax: 9 } });
  for (const t of [j, '\ufeff' + j]) assert.equal(readSave(new TextEncoder().encode(t)).game, 'ss');
});
test('anything else says so and never crashes some other way', () => {
  const good = wrap({ playerData: { geo: 1 } });
  for (const bad of [new Uint8Array(0), new Uint8Array(10), new Uint8Array(5000).fill(255), new TextEncoder().encode('{}'), new TextEncoder().encode('{"playerData":1}'), new TextEncoder().encode('null'), good.subarray(0, 60)])
    assert.throws(() => readSave(bad), { message: 'Not a save file' });
});

const { check, GROUPS } = await import('../app/sections/hk/check.ts');
const ids = g => GROUPS[g].flatMap(x => x.lines.map(l => l.id));
const of = (player, scene = {}, game = 'hk') => check({ game, player, scene });
const worth = (g, id, each) => GROUPS[g].find(x => x.id === id).lines.length * each;
test('every line has its own id, across both games', () => { const all = [...ids('hk'), ...ids('ss')]; assert.equal(new Set(all).size, all.length); });
test('Hollow Knight adds up to 112%', () => {
  const one = ['spells', 'arts', 'nail', 'dream', 'charms', 'bosses', 'warriors', 'dreamers', 'colosseum', 'packs'];
  assert.equal(one.reduce((n, id) => n + worth('hk', id, 1), worth('hk', 'abilities', 2) + worth('hk', 'masks', 1 / 4) + worth('hk', 'vessels', 1 / 3)), 112);
  assert.equal(GROUPS.hk.find(x => x.id === 'grubs').lines.length, 46);
});
test('Silksong adds up to 100%, and 107% with Sea of Sorrow', () => {
  const one = ['abilities', 'skills', 'hearts', 'needle', 'pouch', 'tools', 'crests'];
  const base = one.reduce((n, id) => n + worth('ss', id, 1), worth('ss', 'masks', 1 / 4) + worth('ss', 'spools', 1 / 2));
  assert.equal(base, 100); assert.equal(base + worth('ss', 'sea', 1), 107);
  assert.equal(GROUPS.ss.find(x => x.id === 'fleas').lines.length, 30); assert.equal(GROUPS.ss.find(x => x.id === 'reelbugs').lines.length, 60);
});
// A save in which every rule is met, built from the rules themselves.
const full = game => {
  const p = {}, bools = [], put = (box, Name, Data) => ((p[box] ??= { savedData: [] }).savedData.push({ Name, Data }));
  for (const r of GROUPS[game].flatMap(g => g.lines).map(l => (typeof l.rule === 'string' ? l.rule : l.rule[0]))) {
    if (r === 'kingsoul') { p.gotCharm_36 = true; p.royalCharmState = 4; continue; }
    const [kind, a, b] = r.split(':');
    if (kind === 'f') p[a] = true; else if (kind === 'n') p[a] = Math.max(p[a] ?? 0, Number(b));
    else if (kind === 's') bools.push(game === 'hk' ? { sceneName: a, id: b, activated: true } : { SceneName: a, ID: b, Value: true });
    else if (kind === 'v') (p.scenesVisited ??= []).push(a); else if (kind === 'door') p['bossDoorStateTier' + a] = { completed: true };
    else if (kind === 'j' || kind === 'k') (p.EnemyJournalKillData ??= { list: [] }).list.push({ Name: a, Record: { Kills: 1 } });
    else put({ t: 'Tools', c: 'ToolEquips', q: 'QuestCompletionData', i: 'Collectables', r: 'ReelbugsDeposited' }[kind], a, { IsUnlocked: true, IsCompleted: true, IsDeposited: true, Amount: 1 });
  }
  return [p, game === 'hk' ? { persistentBoolItems: bools } : { persistentBools: { serializedList: bools } }];
};
test('an empty save has nothing done, a full one everything, in both games', () => {
  for (const g of ['hk', 'ss']) { assert.deepEqual(of({}, {}, g).done, []); assert.deepEqual(of(...full(g), g).done, ids(g)); }
});
test('levels, half a Kingsoul, and the facts', () => {
  const r = of({ fireballLevel: 1, gotCharm_36: true, royalCharmState: 2, grubsCollected: 12, playTime: 7384, completionPercentage: 54.9 });
  assert.deepEqual(r.done, ['spirit']); assert.equal(r.title, '54% complete'); assert.deepEqual(r.facts, [['Grubs saved', '12 of 46'], ['Time played', '2 h 3 min']]);
});
test('both halves make a Kingsoul, one does not', () => {
  assert.deepEqual(of({ gotCharm_36: true, gotQueenFragment: true, gotKingFragment: true }).done, ['charm-36']);
  assert.deepEqual(of({ gotCharm_36: true, gotQueenFragment: true }).done, []);
});
test('the Collector’s three grubs are told apart, and a jar not yet opened is not done', () => {
  const jar = (sceneName, id, activated = true) => ({ sceneName, id, activated });
  assert.deepEqual(of({}, { persistentBoolItems: [jar('Ruins2_11', 'Grub Bottle (1)'), jar('Ruins1_05', 'Grub Bottle (1)'), jar('Mines_04', 'Grub Bottle', false)] }).done, ['grub-city-of-tears-left', 'grub-collector-2']);
});
test('Silksong: a tool seen but not owned, and a reelbug in the net', () => {
  const r = of({ Tools: { savedData: [{ Name: 'Compass', Data: { IsUnlocked: false, HasBeenSeen: true } }, { Name: 'Harpoon', Data: { IsUnlocked: true } }] }, Collectables: { savedData: [{ Name: 'Reelbug Spindle', Data: { Amount: 1 } }] } }, {}, 'ss');
  assert.deepEqual(r.done, ['ss-tool-longpin', 'ss-reelbug-spindlefin']);
});
test('odd data never crashes it', () => {
  for (const p of [{ Tools: 1, scenesVisited: 'x', EnemyJournalKillData: null }, { Tools: { savedData: [null, 3] }, bossDoorStateTier1: null }]) for (const g of ['hk', 'ss']) assert.deepEqual(of(p, { persistentBools: 4, persistentBoolItems: [null] }, g).done, []);
});
