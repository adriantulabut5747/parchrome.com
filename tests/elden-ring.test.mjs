// node --test tests/elden-ring.test.mjs : Elden Ring's weapon numbers and item lists, no browser needed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { askAgain } from '../app/sections/eld/again.ts';
import { near, price, total, up } from '../app/sections/eld/level.ts';
import { blessing, charges } from '../app/sections/eld/count.ts';
import { hits, letter, somber, stonesFor } from '../app/sections/eld/power.ts';

const json = f => JSON.parse(readFileSync(new URL('../app/sections/eld/data/' + f, import.meta.url), 'utf8'));
const T = json('ar.json'), GEAR = json('gear.json'), W = Object.fromEntries(GEAR.weapon.map(w => [w.n, w]));
const best = (n, v, two = false, up = 25, aff) => { const l = hits(T, W[n], { v, two, up }); return Math.floor((aff == null ? l[0] : l.find(h => h.aff === aff)).total); };

test('Heavy Giant-Crusher matches the published numbers', () => {
  assert.equal(best('Giant-Crusher', [80, 10, 10, 10, 10], false, 25, 1), 893);
  assert.equal(best('Giant-Crusher', [80, 10, 10, 10, 10], true, 25, 1), 965);
});
test('staves match the published spell power at 80 Intelligence', () => {
  const at80 = { 'Lusat’s Glintstone Staff': 413, 'Azur’s Glintstone Staff': 362, 'Carian Regal Scepter': 373, 'Academy Glintstone Staff': 345, 'Astrologer’s Staff': 340, 'Digger’s Staff': 305, 'Crystal Staff': 367, 'Staff of Loss': 339 };
  for (const [n, want] of Object.entries(at80)) assert.equal(Math.floor(hits(T, W[n], { v: [80, 80, 80, 80, 80].map((_, i) => (i === 2 ? 80 : 10)), two: true, up: 25 }, true)[0].total), want, n);
});
test('a stat you are short of costs 40 percent', () => {
  const short = hits(T, W['Uchigatana'], { v: [1, 1, 1, 1, 1], two: false, up: 0 }).find(h => h.aff === 0);
  assert.equal(short.ok, false); assert.ok(Math.abs(short.total - T.w['Uchigatana'][0][3][0] * 0.6) < 0.01);
});
test('levels and letters', () => { assert.equal(somber(25), 10); assert.equal(somber(0), 0); assert.equal(somber(12), 5); assert.equal(letter(175), 'S'); assert.equal(letter(0), ''); });
test('upgrade stones: twelve of each kind and one at the end, 97 in all', () => {
  assert.deepEqual(stonesFor(0, 25), [12, 12, 12, 12, 12, 12, 12, 12, 0, 1]);
  assert.deepEqual(stonesFor(0, 3).slice(0, 2), [12, 0]); assert.deepEqual(stonesFor(4, 8).slice(0, 4), [0, 10, 6, 0]); assert.equal(stonesFor(24, 25).at(-1), 1); assert.ok(stonesFor(9, 9).every(n => !n));
});
test('runes for each level match both wikis', () => {
  assert.deepEqual([1, 2, 10, 50, 100, 150, 200, 300].map(price), [673, 689, 829, 15102, 61591, 153680, 306369, 853547]);
  assert.deepEqual([10, 50, 100, 150, 200, 300, 713].map(l => total(1, l)), [6667, 262472, 1997878, 7112459, 18253715, 72956252, 1692566842]);
});
test('who you can meet online matches the published tables', () => {
  for (const [me, a, b] of [[1, 1, 11], [9, 1, 19], [20, 8, 32], [21, 9, 33], [29, 17, 41], [30, 17, 43], [60, 44, 76], [125, 103, 147], [150, 125, 175], [200, 170, 230]]) assert.deepEqual([...near(me)], [a, b], 'level ' + me);
  for (const [me, a, b] of [[0, 0, 3], [3, 0, 6], [5, 2, 8], [6, 3, 10], [9, 6, 13], [10, 6, 14], [11, 7, 15], [12, 8, 17], [13, 9, 18], [16, 12, 21], [17, 12, 22], [18, 13, 24], [19, 14, 25], [20, 15, 25], [25, 20, 25]]) assert.deepEqual([...up(me)], [a, b], '+' + me);
});
test('every item says where it is and has its picture', () => {
  const pins = new Set([...json('pins.json').map(p => p.id), ...json('gearpins.json').map(p => p[0])]);
  for (const [kind, list] of Object.entries(GEAR)) {
    assert.equal(new Set(list.map(r => r.n)).size, list.length, kind + ' has a name twice');
    for (const r of list) {
      assert.ok(r.w && r.w.length < 165 && !/ {2}|undefined|None/.test(r.w), r.n + ': ' + r.w);
      if (r.g) assert.ok(pins.has(r.g), r.n + ' has no pin ' + r.g);
      if (r.i || kind !== 'armor') readFileSync(new URL(`../public/aaa/elden-ring/items/${r.i}.webp`, import.meta.url));
    }
  }
});
test('an item a boss gives is in that boss’s own list of rewards, by its whole name', () => {
  const all = json('bosses.json').areas.flatMap(a => a.list);
  const gives = new Map(all.map(b => [b.id, (b.gets ?? '').replace(/Ash of War:? /g, '').split(/, |; | and |\. |¦|\.$/).map(x => x.trim())]));
  for (const [kind, list] of Object.entries(GEAR)) for (const g of list) if (g.g?.startsWith('b') && g.w.startsWith('From ') && gives.has(g.g)) {
    const near = gives.get(g.g).filter(x => x.includes(g.n));
    if (near.length) assert.ok(near.some(x => x.replace(/^(the|an?) /, '') === g.n || x.startsWith(g.n + ' (') || x.startsWith(g.n + ' +')), `${kind} ${g.n}: ${g.g} gives ${near}`);
  }
});

test('every class adds up, and every build can use what it is told to carry', async () => {
  const { BUILDS, CLASSES } = await import('../app/sections/eld/buildList.ts');
  const by = new Map(Object.entries(GEAR).flatMap(([k, l]) => l.map(x => [k + ':' + x.n, x])));
  for (const c of CLASSES) {
    assert.equal(c.v.reduce((a, b) => a + b, 0) - c.level, 79, c.name);
    for (const n of c.gear) assert.ok(by.get('weapon:' + n) ?? by.get('spell:' + n) ?? by.get('ash:' + n), n);
  }
  for (const b of BUILDS) {
    const k = CLASSES.find(c => c.id === b.start);
    assert.ok(by.get('weapon:' + b.pic), b.pic);
    for (const s of b.stages) {
      s.v.forEach((x, i) => assert.ok(x >= k.v[i], `${b.name} ${s.name}: stat ${i} is below what ${k.name} begins with`));
      for (const p of s.picks) {
        const g = by.get(p.kind + ':' + p.n); assert.ok(g, p.n);
        // two hands count Strength as half as much again
        if (g.q) g.q.forEach((q, i) => assert.ok(Math.floor(s.v[3 + i] * (i ? 1 : 1.5)) >= q, `${b.name} ${s.name}: ${p.n} needs ${q}`));
      }
    }
  }
});

// The lists import each other the way Vite reads them, so they are bundled first.
const bundle = async file => {
  const { rolldown } = await import('rolldown');
  const b = await rolldown({ input: fileURLToPath(new URL('../app/sections/eld/' + file, import.meta.url)), logLevel: 'silent' }), { output } = await b.generate({ format: 'esm' });
  return import('data:text/javascript;base64,' + Buffer.from(output[0].code).toString('base64'));
};
const IDS = json('saveids.json'), KNOWN = new Set([...Object.keys(IDS.f), ...Object.values(IDS.i).flat(), ...Object.keys(IDS.s)]);
const player = (ids, items = [], more = []) => { const on = new Set([...ids.flatMap(id => [IDS.f[id]].flat().slice(0, 1)), ...more]); return { flag: b => on.has(b), items: new Set(items), stats: [], hours: 0 }; };

test('the save check has a mark in the save for every line it shows', async () => {
  const { groups } = await bundle('hundred.ts'), lines = groups(true).flatMap(g => g.items);
  assert.equal(new Set(lines.map(x => x.id)).size, lines.length - (9 + 8 + 6 + 7)); // the 30 legendary items stand in two lists
  assert.deepEqual(lines.filter(x => !KNOWN.has(x.id)).map(x => x.id), ['q-boc-7']);
  for (const x of lines) assert.ok(x.how && !/undefined|\.\./.test(x.how) && x.href, x.id + ': ' + x.how);
  const n = Object.fromEntries(groups(true).map(g => [g.id, g.items.length]));
  assert.deepEqual([n.graces, n.bosses, n.quests, n.talismans, n.cookbooks, n.paintings], [414, 207, 49, 154, 104, 10]);
});
test('an armor set is yours once you hold every piece, altered or not', async () => {
  const { doneIn } = await bundle('check.ts'), { slug } = await bundle('gear.ts'), sets = GEAR.armor.map(r => [r, IDS.s['iar-' + slug(r.n)]]);
  assert.equal(sets.length, 230); assert.equal(Object.keys(IDS.s).length, 230);
  for (const [r, s] of sets) assert.equal(s?.length, r.pc?.length ?? 1, r.n);
  assert.ok(GEAR.armor.filter(r => !r.i).length === 3);
  const bull = IDS.s['iar-bull-goat-set'].map(p => 'p' + p[0]), alb = IDS.s['iar-alberichs-set'].map(p => 'p' + p.at(-1));
  assert.equal(doneIn(player([], bull.slice(1)), IDS).has('iar-bull-goat-set'), false);
  assert.ok(doneIn(player([], bull), IDS).has('iar-bull-goat-set')); assert.ok(doneIn(player([], alb), IDS).has('iar-alberichs-set'));
});
test('a save ticks what it holds and nothing else', async () => {
  const { bestLevel, doneIn, journey } = await bundle('check.ts');
  assert.equal(doneIn(player([]), IDS).size, 0);
  assert.deepEqual([...doneIn(player(['b10000850']), IDS)].sort(), ['b10000850', 'xb10000850']); // Margit and his achievement
  const key = id => Object.keys(IDS.i).find(k => [IDS.i[k]].flat().includes(id));
  const club = 'w' + (+key('iw-giant-crusher').slice(1) + 325); // Heavy, +25
  const got = doneIn(player([], [club]), IDS);
  assert.ok(got.has('iw-giant-crusher') && got.has('xarm')); assert.equal(bestLevel(player([], [club]), IDS), 25);
  assert.equal(doneIn(player([], ['w' + (+key('iw-giant-crusher').slice(1) + 24)]), IDS).has('xarm'), false);
  assert.ok(doneIn(player([], ['w' + (+key('iw-moonveil').slice(1) + 10)]), IDS).has('xarm')); // somber stops at +10
  const legends = ['iw-bolt-of-gransax', 'iw-dark-moon-greatsword', 'iw-devourers-scepter', 'iw-eclipse-shotel', 'iw-golden-order-greatsword', 'iw-grafted-blade-greatsword', 'iw-marais-executioners-sword', 'iw-ruins-greatsword', 'iw-sword-of-night-and-flame'].map(key);
  assert.ok(doneIn(player([], legends), IDS).has('xarms')); assert.equal(doneIn(player([], legends.slice(1)), IDS).has('xarms'), false);
  assert.equal(journey(player([]), IDS), 1); assert.equal(journey(player(['journey-2', 'journey-3']), IDS), 3);
});
test('a later quest step means the ones before it', async () => {
  const { doneIn } = await bundle('check.ts'), late = Object.keys(IDS.f).filter(id => id.startsWith('q-ranni-')).sort((a, b) => +a.split('-')[2] - +b.split('-')[2]).at(-1);
  const got = doneIn(player([late]), IDS), q = json('quests.json').find(x => x.id === 'ranni');
  q.s.forEach((s, i) => { if (!s.o && i < +late.split('-')[2]) assert.ok(got.has(`q-ranni-${i + 1}`), 'step ' + (i + 1)); });
});
test('no item is on the map twice', () => {
  const ids = [...json('pins.json').map(p => p.id), ...json('gearpins.json').map(p => p[0]), ...json('books.json').pins.map(p => p[0]), ...json('rare.json').map(p => p[0]), ...json('gestures.json').map(p => p[0])];
  assert.equal(new Set(ids).size, ids.length);
  // a legendary item's pin carries the item's own id, so one tick counts on the map, in the lists and in the save check
  const legends = json('pins.json').filter(p => p.kind === 'legend').map(p => p.id);
  assert.equal(legends.length, 17); for (const id of legends) assert.ok(IDS.f[id], id);
});
test('every pin says what you get', () => {
  for (const p of json('pins.json')) assert.ok(p.gets, p.name);
  for (const r of [...json('gearpins.json'), ...json('books.json').pins]) assert.ok(typeof r[7] === 'string' && r[7].length > 5 && !/undefined|None\b/.test(r[7]), r[5]);
});
test('every Larval Tear, Deathroot and last smithing stone has its pin and its mark in the save', () => {
  const rows = json('rare.json'), n = kind => rows.filter(r => r[1] === kind).length, pins = new Set(json('pins.json').map(p => p.id)), quests = new Set(json('quests.json').map(q => q.id));
  assert.deepEqual([n('larval'), n('deathroot'), n('stones')], [26, 9, 36]); // the Mimic Tear gives two tears, Senessax two stones
  for (const [id, , , x, y, name, how, , more] of rows) {
    assert.ok(IDS.f[id], id); assert.ok(x > 0 && x < 1 && y > 0 && y < 1, id); assert.ok(how.length > 30 && !/undefined|\.$/.test(how), name);
    const [, pin, quest] = more?.[1].match(/pin=(.+)|quests#(.+)/) ?? []; if (pin) assert.ok(pins.has(pin), pin); if (quest) assert.ok(quests.has(quest), quest);
  }
});
test('all 40 gestures you can learn are in the list, on the map and in the save', async () => {
  const rows = json('gestures.json'), marks = Object.entries(IDS.i).filter(([k]) => k[0] === 'e'), ids = new Set(marks.map(m => m[1])), quests = new Set(json('quests.json').map(q => q.id));
  assert.equal(rows.length, 39); assert.equal(ids.size, 40); assert.ok(ids.has('zmother')); // O Mother is learned at its puzzle's own pin
  for (const [id, kind, sheet, x, y, name, how, , more] of rows) {
    assert.ok(ids.has(id), id); assert.equal(kind, 'gesture'); assert.ok(how.length > 30 && !/\.$/.test(how), name);
    if (sheet) assert.ok(x > 0 && x < 1 && y > 0 && y < 1, id);
    const quest = more?.[1].match(/quests#(.+)/)?.[1]; if (quest) assert.ok(quests.has(quest), quest);
  }
  assert.deepEqual(rows.filter(r => !r[2]).map(r => r[0]), ['e-ring', 'e-ring-of-miquella']); // from a pre-order, or from another player
  const { doneIn } = await bundle('check.ts'), got = doneIn(player([], ['e3', 'e217']), IDS);
  assert.ok(got.has('e-polite-bow') && got.has('e-ring') && !got.has('e-bravo'));
});
test('what you can carry matches both wikis', async () => {
  const { carry } = await import('../app/sections/eld/level.ts');
  const table = { 1: 45, 8: 45, 9: 46.6, 13: 52.9, 20: 64.1, 21: 65.6, 25: 72, 26: 73, 30: 77.6, 37: 86.8, 40: 90.9, 46: 99.4, 50: 105.2, 53: 109.6, 60: 120, 61: 121, 70: 130.3, 78: 138.5, 82: 142.6, 90: 150.8, 99: 160 };
  for (const [end, want] of Object.entries(table)) assert.equal(carry(+end), want, 'Endurance ' + end);
});
test('a file that is not a save is turned away', async () => {
  const { readSave } = await import('../app/sections/eld/save.ts');
  assert.throws(() => readSave(new ArrayBuffer(100))); assert.throws(() => readSave(new ArrayBuffer(0x1c00000)));
});
test('the bosses you must beat are in the list: eight, three in the expansion, and five who hold an early Great Rune', () => {
  const read = f => readFileSync(new URL('../app/sections/eld/' + f, import.meta.url), 'utf8'), { areas } = JSON.parse(readFileSync(new URL('../app/sections/eld/data/bosses.json', import.meta.url), 'utf8'));
  const ids = (f, re) => read(f).match(re)[1].match(/b\d+/g), dlc = new Map(areas.flatMap(a => a.list.map(b => [b.id, !!a.dlc])));
  const base = ids('must.ts', /MUST_BASE = \[(.*?)\]/), must = [...base, ...ids('must.ts', /MUST_BASE, (.*?)\]/)], runes = ids('bossList.ts', /RUNES = new Set\(\[(.*?)\]\)/);
  for (const id of [...must, ...runes]) assert.ok(dlc.has(id), id);
  assert.ok(base.every(i => !dlc.get(i)));
  assert.deepEqual([must.filter(i => !dlc.get(i)).length, must.filter(i => dlc.get(i)).length, runes.length], [8, 3, 5]);
});
test('every page brings its own style sheet, also when it is the first one you open', () => {
  const dir = new URL('../app/sections/eld/', import.meta.url), pages = readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.tsx')).map(f => [f, readFileSync(new URL(f, dir), 'utf8')]).filter(([, s]) => s.includes('className="eld-page"'));
  assert.ok(pages.length > 15); for (const [f, s] of pages) assert.match(s, /import '\.{1,2}\/eld\.css'|from '\.{1,2}\/bits'/, f);
});
test('every small picture a page asks for is there', () => {
  const dir = new URL('../app/sections/eld/', import.meta.url), have = p => new Set(readdirSync(new URL('../public/aaa/elden-ring/' + p, import.meta.url)).map(f => f.replace('.webp', '')));
  const code = readdirSync(dir, { recursive: true }).filter(f => /\.tsx?$/.test(f)).map(f => [f, readFileSync(new URL(f, dir), 'utf8')]), used = new Set();
  const take = (s, re) => { for (const m of s.matchAll(re)) used.add(m[1] ?? m[2]); };
  for (const [f, s] of code) {
    take(s, /\bat\((?:'([\w-]+)'|(\d+))\)/g); take(s, /<P i=(?:"([\w-]+)"|\{(\d+)\})/g); take(s, /\bico=(?:"([\w-]+)"|\{(\d+)\})/g);
    if (f.includes('guides')) take(s, /icon: (?:'([\w-]+)'|(\d+))/g); take(s, /\bi(?:=\{?|: )(?:["']([\w-]+)["']|(\d+))/g);
    if (f.endsWith('list.ts')) for (const m of s.matchAll(/: \['([\w-]+)', (?:'([\w-]+)'|(\d+))\]/g)) used.add(m[1]).add(m[2] ?? m[3]);
  }
  take(/ SIGN: [^=]+= \{(.+)\};/.exec(readFileSync(new URL('Checklist.tsx', dir), 'utf8'))[1], /: (?:'([\w-]+)'|(\d+))/g);
  const deep = o => { if (Array.isArray(o)) o.forEach(deep); else if (o && typeof o === 'object') { if (o.i) used.add(String(o.i)); Object.values(o).forEach(deep); } };
  for (const f of ['whatfor', 'bosses', 'quests', 'books', 'gear']) deep(json(f + '.json'));
  const nav = have('nav/'), items = have('items/'); assert.ok(used.size > 150, String(used.size));
  assert.deepEqual([...used].filter(u => !(/^\d+$/.test(u) ? items : nav).has(u)), []);
  assert.deepEqual([...nav].filter(n => !used.has(n)), []);
  for (const m of code.flatMap(([, s]) => [...s.matchAll(/hard\('([\w-]+)'\)/g)])) readFileSync(new URL(`../public/aaa/gta-5/icons/${m[1]}.svg`, import.meta.url));
});
test('every cut of the map has its picture, and each boss guide has one', () => {
  const spots = json('spots.json'), have = new Set(readdirSync(new URL('../public/aaa/elden-ring/spots/', import.meta.url)).map(f => f.replace('.webp', ''))), dir = new URL('../app/sections/eld/guides/', import.meta.url);
  assert.deepEqual(Object.keys(spots).filter(k => !have.has(k)), []);
  const text = readdirSync(dir).map(f => readFileSync(new URL(f, dir), 'utf8')).join('\n'), boss = [...text.matchAll(/ boss="(b\d+)"/g)].map(m => m[1]), way = [...text.matchAll(/<Way n="([\w-]+)"/g)].map(m => m[1]);
  assert.ok(boss.length >= 11 && way.length > 4); const cuts = new Set(readdirSync(new URL('../public/aaa/elden-ring/g/', import.meta.url))); for (const k of way) assert.ok(spots[k], k); for (const k of boss) assert.ok(spots[k] || cuts.has(k + '.webp'), k);
  for (const { at, g } of Object.values(spots)) for (const [x, y] of [...at, ...g]) assert.ok(x > 0 && x < 100 && y > 0 && y < 100);
});
test('no two parts of a page share their address', () => {
  const dir = new URL('../app/sections/eld/', import.meta.url);
  for (const f of [...readdirSync(dir), ...readdirSync(new URL('guides/', dir)).map(x => 'guides/' + x)].filter(x => x.endsWith('.tsx'))) {
    const src = readFileSync(new URL(f, dir), 'utf8');
    // "next" is the shared "Read next" at the end of each guide
    const ids = [...src.matchAll(/<Sec id="([\w-]+)"|\{ id: '([\w-]+)', (?:icon|veil)/g)].map(m => m[1] ?? m[2]).concat(f.startsWith('guides/') ? ['next'] : []);
    assert.deepEqual(ids.filter((x, i) => ids.indexOf(x) !== i), [], f);
  }
});
test('the numbers Google shows for our pages are the real ones', () => {
  const say = Object.fromEntries(readFileSync(new URL('../app/legacy/added.json', import.meta.url), 'utf8').split('\n').filter(l => l.includes('"key": "elden-ring/')).map(l => JSON.parse(l.replace(/,\s*$/, ''))).map(r => [r.key.slice(11), r.description])), en = n => n.toLocaleString('en-US');
  const pins = json('pins.json').length + json('gearpins.json').length + json('books.json').pins.length + json('rare.json').length + json('gestures.json').filter(p => p[2]).length;
  assert.ok(say.map.includes(en(pins) + ' places'), `${pins} pins`);
  const c = say['tools/checklist']; for (const w of [json('bosses.json').areas.flatMap(a => a.list).length, json('quests.json').length, json('pins.json').filter(p => p.kind === 'grace').length]) assert.ok(c.includes(w + ' '), String(w));
  for (const [k, d] of Object.entries(say)) assert.ok(d.length >= 60 && d.length <= 175, k);
});

test('the menu lists every tool and every guide', () => {
  const nav = JSON.parse(readFileSync(new URL('../app/data/game-nav.json', import.meta.url), 'utf8'))['elden-ring'].groups;
  const listed = new Set(nav.flatMap(g => [g.link, ...g.pages.map(p => p.link)]));
  const routes = readFileSync(new URL('../app/routes.ts', import.meta.url), 'utf8');
  const ours = [...routes.matchAll(/route\('(elden-ring\/(?:tools|guides)\/[\w-]+)'/g)].map(m => '/' + m[1]);
  assert.ok(ours.length > 20, String(ours.length));
  for (const at of ours) assert.ok(listed.has(at), at + ' is not in the menu');
});

test('a picture that got lost is asked for once more, and only once', () => {
  const home = 'https://x.test', now = f => f(); let asked = 0;
  const pic = (src, naturalWidth) => ({ dataset: {}, complete: true, naturalWidth, get src() { return src; }, set src(_) { asked++; } });
  const lost = pic(home + '/a.webp', 0);
  assert.ok(askAgain(lost, home, now)); assert.ok(!askAgain(lost, home, now)); assert.equal(asked, 1);
  assert.ok(!askAgain(pic('https://other.test/a.webp', 0), home, now)); assert.equal(asked, 1); // not ours
  askAgain(pic(home + '/b.webp', 90), home, now); assert.equal(asked, 1); // came in after all
});
test('seeds and fragments give the right level', () => {
  assert.deepEqual([charges(0), charges(1), charges(30), charges(45)], [[4, 1], [5, 1], [14, 0], [14, 0]]);
  assert.deepEqual([blessing(0), blessing(17), blessing(50)], [[0, 1], [9, 3], [20, 0]]);
});
