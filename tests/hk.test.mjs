// node --test tests/hk.test.mjs : Hollow Knight's and Silksong's data, links and pictures, no browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const url = p => new URL('../' + p, import.meta.url), read = p => fs.readFileSync(url(p), 'utf8'), json = p => JSON.parse(read(p));
const D = 'app/sections/hk/', hk = json(D + 'map-hk.json'), ss = json(D + 'map-ss.json'), pins = new Set([...hk, ...ss].map(p => p.id));
const nav = json('app/data/game-nav.json')['hollow-knight'], added = json('app/legacy/added.json').filter(x => x.path?.startsWith('/hollow-knight/'));
const src = fs.readdirSync(url(D)).filter(f => /\.tsx?$/.test(f)).map(f => [f, read(D + f)]), one = f => src.find(x => x[0] === f)[1];
const paths = new Set(added.map(x => x.path)), n = (list, kind) => list.filter(p => p.kind === kind).length;

test('every place is there once, inside its map', () => {
  assert.equal(pins.size, hk.length + ss.length);
  for (const p of [...hk, ...ss]) { assert.ok(p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1 && p.name && p.how && p.area, p.id); assert.equal(p.id.startsWith('ss-'), ss.includes(p), p.id); }
});
test('real rooms: every place has its spot, every room lies inside the picture and has its files', () => {
  const s = one('mapData.ts'), dir = 'public/aaa/hollow-knight/rooms/', here = fs.existsSync(url(dir)); // the room pictures are too many for git
  for (const [which, id] of [['hk', 'hk-real'], ['wp', 'wp-real']]) {
    const m = json(D + `rooms-${which}.json`), [w, h] = s.match(new RegExp(`id: '${id}'.*? w: (\\d+), h: (\\d+)`)).slice(1).map(Number), W = w / m.ppu, H = h / m.ppu;
    for (const p of hk) if ((p.sheet === 'wp') === (which === 'wp')) assert.ok(m.at[p.id]?.every(v => v > 0 && v < 1), p.id);
    for (const [name, x, y, rw, rh, tiles] of m.rooms) {
      const across = Math.ceil(rw / 16), all = across * Math.ceil(rh / 16);
      assert.ok(x >= 0 && y >= 0 && x + rw <= W + 1 && y + rh <= H + 1, name); assert.equal(tiles.length, Math.ceil(all / 4), name);
      if (!here) continue;
      const has = new Set(fs.readdirSync(url(dir + name))); assert.ok(fs.existsSync(url(`${dir}${name}.avif`)), name);
      for (let i = 0; i < all; i++) if ((parseInt(tiles[i >> 2], 16) >> (i & 3)) & 1) assert.ok(has.has(`64-${i % across}-${Math.floor(i / across)}.avif`), `${name} ${i}`);
    }
  }
});
test('the counts of both games', () => {
  assert.equal(n(hk, 'grub'), 46); assert.equal(n(hk, 'mask'), 16); assert.equal(n(hk, 'vessel'), 9); assert.equal(n(hk, 'ore'), 6);
  assert.equal(n(ss, 'flea'), 30); assert.equal(n(ss, 'mask'), 20); assert.equal(n(ss, 'spool'), 18); assert.equal(n(ss, 'oil'), 3);
});
test('every grub and every flea has its card: a way there, a second in the video and a picture', async () => {
  const { FINDS, REWARDS, WAYS, PICKS, SIDE, groupsOf } = await import('../app/sections/hk/findData.ts'), names = new Set([...hk, ...ss].filter(p => p.kind === 'ability' || p.kind === 'key').map(p => p.name));
  assert.deepEqual(groupsOf('Mantis Claw; Crystal Heart or Monarch Wings.'), [['Mantis Claw'], ['Crystal Heart', 'Monarch Wings']]); assert.deepEqual(groupsOf('Act 2, Clawline and Cling Grip.'), [['Act 2'], ['Clawline'], ['Cling Grip']]); assert.deepEqual(groupsOf(''), []);
  assert.deepEqual(Object.values(PICKS).flat().sort(), Object.keys(WAYS).sort()); for (const id of Object.keys(SIDE)) assert.ok(pins.has(id), id);
  for (const [which, list, kind] of [['hk', hk, 'grub'], ['ss', ss, 'flea']]) {
    assert.deepEqual(FINDS[which].map(f => f.id).sort(), list.filter(p => p.kind === kind).map(p => p.id).sort());
    for (const f of FINDS[which]) { assert.ok(f.how && f.name && f.at >= 0 && f.ways.length && f.ways.every(w => WAYS[w]), f.id); for (const n of [...groupsOf(f.needs ?? list.find(p => p.id === f.id).needs).flat(), ...(f.easier ? [f.easier] : [])]) assert.ok(n === 'Act 2' || names.has(n), `${f.id}: ${n}`); assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/finds/${f.id}.webp`)), f.id); }
    FINDS[which].forEach((f, i, l) => { assert.equal(f.n, i + 1); assert.ok(f.end > f.at && f.end - f.at < 150 && f.at >= (l[i - 1]?.at ?? 0), f.id); }); // the numbers the videos show
    assert.equal(REWARDS[which].at(-1)[0], FINDS[which].length); for (const [, , art] of REWARDS[which]) assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/art/${art}.webp`)), art);
  }
});
test('40 charms, and every set fits: 11 notches, or the slots of its crest', async () => {
  const { CHARMS, TOOLS } = await import('../app/sections/hk/charms.ts'), { BUILDS } = await import('../app/sections/hk/sets.ts');
  assert.equal(CHARMS.length, 40);
  for (const { name, on } of BUILDS.hk) { assert.equal(new Set(on.map(x => x[0])).size, on.length, name); assert.ok(on.reduce((s, [n]) => s + CHARMS[n - 1][0], 0) <= 11, name); }
  // silk skills, red, blue, yellow, with every slot open. The Shaman's set also uses Eva's two extra ones
  const slots = { first: [1, 2, 2, 2], hunter: [1, 2, 2, 2], reaper: [1, 2, 2, 2], wanderer: [1, 1, 2, 3], beast: [1, 2, 0, 2], witch: [1, 2, 3, 0], architect: [0, 3, 2, 2], shaman: [3, 0, 3, 1], seafarer: [1, 2, 2, 2], fire: [1, 1, 2, 2] };
  for (const { id, on } of BUILDS.ss) {
    const kinds = on.map(([p]) => { assert.ok(ss.some(x => x.id === p), p); return p.includes('-tool-') ? TOOLS[p.slice(8)][0] : 'Skill'; });
    ['Skill', 'Red', 'Blue', 'Yellow'].forEach((c, i) => assert.ok(kinds.filter(k => k === c).length <= slots[id][i], `${id}: ${c}`));
  }
});
test('the tier lists hold every charm and every tool once, and no pair gives away Act 3', async () => {
  const [{ TIERS, PAIRS, pinOfPart }, { CHARMS, TOOLS }] = await Promise.all(['ranks', 'charms'].map(f => import(`../app/sections/hk/${f}.ts`)));
  const every = { hk: CHARMS.map((_, i) => 'charm-' + (i + 1)), ss: Object.keys(TOOLS).map(t => 'ss-tool-' + t) };
  for (const w of ['hk', 'ss']) {
    assert.deepEqual(TIERS[w].flatMap(t => t.list.map(x => pinOfPart(x[0]))).sort(), every[w].sort(), w); for (const t of TIERS[w]) for (const [p, why] of t.list) assert.ok(why.length > 20, String(p));
    for (const p of PAIRS[w]) { assert.ok(p.on.length > 1 && new Set(p.on).size === p.on.length && p.when && p.why, p.when); for (const x of p.on) { const id = pinOfPart(x); assert.ok(every[w].includes(id), id); assert.ok(!/Act 3/.test(ss.find(s => s.id === id)?.needs ?? ''), id); } if (w === 'hk') assert.ok(p.on.reduce((n, x) => n + CHARMS[x - 1][0], 0) <= 11, p.when); }
  }
});
test('a set is only sent to a boss whose own guide names a part of it', async () => {
  const [{ BUILDS }, { HK_GUIDES }, { SS_GUIDES }] = await Promise.all(['sets', 'guides-hk', 'guides-ss'].map(f => import(`../app/sections/hk/${f}.ts`))), guides = { ...HK_GUIDES, ...SS_GUIDES };
  const word = p => (p === 25 ? 'Strength' : typeof p === 'number' ? hk.find(x => x.id === 'charm-' + p).name : ss.find(x => x.id === p)?.name.split(' Crest')[0] ?? '');
  for (const b of [...BUILDS.hk, ...BUILDS.ss]) {
    const words = [...b.on.map(x => word(x[0])), ...(b.crest ? [b.crest[1].split(',')[0]] : [])];
    for (const id of b.good ?? []) assert.ok(words.some(w => w && guides[id].bring?.includes(w)), `${b.name}: ${id}`);
    assert.equal(new Set(b.videos.map(v => v[0])).size, b.videos.length, b.name); for (const v of b.videos) assert.ok(/^[\w-]{11}$/.test(v[0]) && v[3] > v[2], b.name);
  }
});
test('hits to kill: the damage is what the source worked out, and every boss has its health', async () => {
  const { swing, ways, uses, sum, CRESTS } = await import('../app/sections/hk/damage.ts'), foes = json(D + 'hits.json'), s = (level, on = [], crest = 'hunter') => ({ level, on, crest });
  const row = (w, on, crest) => [0, 1, 2, 3, 4].map(l => sum(swing(w, s(l, on, crest)))), art = (id, on = []) => [0, 1, 2, 3, 4].map(l => ways('hk', s(l, on)).find(x => x.id === id).hits[0]);
  assert.deepEqual(row('hk', []), [5, 9, 13, 17, 21]); assert.deepEqual(row('hk', ['charm-25']), [8, 14, 20, 26, 32]); assert.deepEqual(row('hk', ['charm-6']), [9, 16, 23, 30, 37]); assert.deepEqual(row('hk', ['charm-25', 'charm-6']), [14, 24, 35, 46, 56]);
  assert.deepEqual(art('great-slash'), [12, 22, 32, 42, 52]); assert.deepEqual(art('great-slash', ['charm-6', 'charm-25']), [22, 39, 57, 74, 92]); assert.deepEqual(art('charm-35', ['charm-35', 'charm-25']), [4, 7, 10, 13, 16]);
  assert.deepEqual(swing('ss', s(4, [], 'architect')), [19, 2, 2]); assert.equal(sum(ways('ss', s(4)).find(x => x.id === 'ss-silkspear').hits), 63); assert.equal(Object.keys(CRESTS).length, 8);
  assert.deepEqual(row('ss', ['focus-2', 'rage']), row('ss', ['focus-2'])); // a crest's own strength only counts with that crest
  assert.equal(uses(foes['ss-boss-moss-mother'].hp, 0, 5), 24); assert.equal(uses(foes['boss-watcher-knights'].hp, 0, 5), 6 * 44); assert.equal(uses(foes['boss-false-knight'].hp, 0, 5), 3 * 13 + 4 * 8);
  const { FREE } = await import('../app/sections/hk/guides.ts');
  assert.deepEqual(Object.keys(foes).sort(), [...[...hk, ...ss].filter(p => p.kind === 'boss').map(p => p.id), ...FREE.map(f => f.id)].sort());
  for (const [id, f] of Object.entries(foes)) { assert.equal(f.mods?.length, id.startsWith('ss-') ? 5 : undefined, id); for (const [, hp, n] of [...f.hp, ...(f.at ?? []), ...(f.asra ?? []), ...(f.late ?? [])]) assert.ok([hp].flat().every(x => x > 0) && n > 0, id); }
});
test('where to go next: every place can be opened, and in an order the game allows', async () => {
  const { GATES, GOALS, isOpen, SIMPLE, STEPS } = await import('../app/sections/hk/open.ts'), needs = { ...json(D + 'open.json'), ...STEPS };
  for (const [w, list] of [['hk', hk], ['ss', ss]]) {
    const goals = list.filter(p => GOALS[w].includes(p.kind)), have = new Set(), has = id => have.has(id), gates = GATES[w].map(g => g.id);
    for (const p of goals) for (const c of needs[p.id].n) for (const x of c.split('|')) assert.ok(gates.includes(x), `${p.id}: ${x}`);
    const first = goals.filter(p => isOpen(needs[p.id].n, has)).length; assert.ok(first > 30 && first < goals.length / 2, w);
    for (let n = -1; n !== have.size;) { n = have.size; for (const g of gates) if ((g === 'simple' ? SIMPLE : [g]).some(x => isOpen(needs[x].n, has))) have.add(g); }
    assert.deepEqual(gates.filter(g => !have.has(g)), []); assert.ok(goals.every(p => isOpen(needs[p.id].n, has)), w);
  }
});
test('the map is the whole page for Hollow Knight only, with its h1, sources and spoiler switch', () => {
  const map = one('Map.tsx'), others = ['eld/Map.tsx', 'got/map/MapPage.tsx', 'gta-4/Map.tsx', 'gta-5/Map.tsx', 'gta-san-andreas/Map.tsx', 'mgs/Map.tsx', 'hk/Next.tsx'];
  for (const s of ['page={{', '<Sources list={MAP_SOURCES}', '<SpoilerSwitch', 'GAMES.map']) assert.ok(map.includes(s), s);
  assert.ok(read('app/sections/aaa/GameMap.tsx').includes('<h1>{page.title}</h1>'));
  for (const f of others) assert.ok(!/<GameMap[^>]*\spage=/.test(read('app/sections/' + f)), f);
});
test('60 reelbugs', async () => {
  const { REELBUGS } = await import('../app/sections/hk/reelbugs.ts');
  assert.equal(new Set(Object.values(REELBUGS).flat().map(x => x[0])).size, 60);
});
test('every boss has its guide, its pictures and a video', async () => {
  const [{ FREE, MAIN }, { HK_GUIDES }, { SS_GUIDES }, { VIDEOS }] = await Promise.all(['guides', 'guides-hk', 'guides-ss', 'videos'].map(f => import(`../app/sections/hk/${f}.ts`)));
  const guides = { ...HK_GUIDES, ...SS_GUIDES }, ids = [...[...hk, ...ss].filter(p => p.kind === 'boss').map(p => p.id), ...FREE.map(f => f.id)].sort();
  assert.deepEqual(Object.keys(guides).sort(), ids); assert.equal(new Set(MAIN).size, MAIN.length);
  for (const id of [...MAIN, ...Object.keys(VIDEOS)]) assert.ok(ids.includes(id), id);
  for (const id of ids) {
    const g = guides[id]; assert.ok(g.plan.length > 40 && g.moves.length && g.moves.every(m => m.length === 3 && m.every(Boolean)), id); assert.equal(new Set(g.moves.map(m => m[0])).size, g.moves.length, id);
    for (const d of ['boss', 'art']) assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/${d}/${id}.webp`)), d + '/' + id);
    if (id !== 'grimmkin') assert.ok(VIDEOS[id]?.length && VIDEOS[id].every(v => /^[\w-]{11}$/.test(v[0]) && v[1] && v[2] > 0), 'video: ' + id);
  }
});
test('every page has its address, its menu line, its search line and its route', () => {
  const menu = nav.groups.flatMap(g => [g.link, ...g.pages.map(p => p.link)]), search = read('app/data/search.json'), routes = read('app/routes.ts');
  assert.deepEqual(new Set(menu), paths);
  for (const p of paths) { assert.ok(search.includes(`"link": "${p}"`), 'search: ' + p); assert.ok(routes.includes(`route('${p.replace(/^\/|\/$/g, '')}'`), 'route: ' + p); }
  for (const x of added) assert.ok(x.title && x.description && x.description.length > 40 && !/undefined/.test(x.title + x.description), x.path);
  assert.equal(new Set(added.map(x => x.title)).size, added.length);
});
test('every link goes somewhere', () => {
  for (const [f, s] of src) {
    for (const m of s.matchAll(/pin(?:=|\(')((?:ss-)?[a-z0-9]+(?:-[a-z0-9]+)*)/g)) if (!s.slice(m.index, m.index + 60).includes('${')) assert.ok(pins.has(m[1]), `${f}: ${m[1]}`);
    for (const m of s.matchAll(/\bkind=(\w+)/g)) assert.ok([...hk, ...ss].some(p => p.kind === m[1]), `${f}: ${m[1]}`);
    for (const m of s.matchAll(/'(\/hollow-knight\/[a-z0-9/-]*)(?:[?#][^']*)?'/g)) if (!/\/(tools|guides)\/$/.test(m[1])) assert.ok(paths.has(m[1]), `${f}: ${m[1]}`);
    for (const m of s.matchAll(/at="((?:tools|guides)\/[a-z0-9-]+)/g)) assert.ok(paths.has('/hollow-knight/' + m[1]), `${f}: ${m[1]}`);
  }
});
test('a banner for every page, and the game’s own picture for everything on a wall', async () => {
  const pic = p => fs.existsSync(url('public/aaa/hollow-knight/' + p + '.webp'));
  const { CHARMS, TOOLS } = await import('../app/sections/hk/charms.ts'), { ITEMS, WISH_KIND, DOES, pinArt } = await import('../app/sections/hk/more.ts'), { REELBUGS } = await import('../app/sections/hk/reelbugs.ts');
  const slug = s => s.toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-'), art = id => assert.ok(pic('art/' + id), 'picture: ' + id);
  for (const p of [...hk, ...ss]) { const id = pinArt(p); if (id) art(id); else assert.ok(!['boss', 'ability', 'tool', 'charm', 'crest', 'key'].includes(p.kind) || p.id.startsWith('white-'), p.id); }
  CHARMS.forEach((_, i) => art('charm-' + (i + 1)));
  for (const g of ['hk', 'ss']) for (const x of ITEMS[g]) { art(`item-${g === 'ss' ? 'ss-' : ''}${slug(x.name)}`); assert.ok(x.kind, x.name); }
  for (const [name] of Object.values(REELBUGS).flat()) art('ss-reelbug-' + slug(name));
  for (const k of Object.values(WISH_KIND)) art('quest-' + k);
  assert.deepEqual(new Set(Object.keys(TOOLS)), new Set(ss.filter(p => p.kind === 'tool').map(p => p.id.slice(8))));
  for (const p of [...hk, ...ss]) if (p.kind === 'ability') assert.ok(p.gets || DOES[p.id], 'what it does: ' + p.id);
  for (const id of Object.keys(WISH_KIND)) assert.ok(pins.has('ss-wish-' + id), id);
  for (const p of paths) if (p !== '/hollow-knight/') assert.ok(pic('banners/' + p.replace(/\/$/, '').split('/').pop()), p);
  for (const p of ['hero-hk', 'hero-ss', 'hero-hk-phone', 'hero-ss-phone']) assert.ok(pic(p), p);
});
test('a line that leaves a piece of a music pillar goes on in the piece below', async () => {
  const { PILLARS } = await import('../app/sections/hk/pillars.ts'), at = (p, end, v) => p.stems.filter(s => s[end] === v).map(s => s[0]).sort((a, b) => a - b);
  assert.equal(PILLARS.length, 4);
  for (const [name, list] of PILLARS) {
    assert.equal(list.length, 4, name); assert.deepEqual(at(list[0], 1, 0), [], name + ': nothing comes from above the first'); assert.deepEqual(at(list[3], 2, 68), [], name + ': nothing leaves the last');
    for (let i = 0; i < 3; i++) { const out = at(list[i], 2, 68), into = at(list[i + 1], 1, 0); assert.ok(out.length && out.length === into.length && out.every((x, k) => Math.abs(x - into[k]) < 1), `${name}, piece ${i + 1}: ${out} / ${into}`); }
  }
});
test('the songs page opens places that are on the map', async () => {
  const { BELLS, SONGS } = await import('../app/sections/hk/more.ts');
  for (const id of [...BELLS.map(b => b[1]), ...SONGS.flatMap(s => (s.pin ? [s.pin] : []))]) assert.ok(pins.has(id), id);
});
test('every wish has its words, a place and pictures, and Act 3 is built from real ones', async () => {
  const { WISHES, BOARDS, MAYBE, TRAP } = await import('../app/sections/hk/wishes.ts'), pic = id => assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/art/${id}.webp`)), 'picture: ' + id);
  const ids = ss.filter(p => p.kind === 'wish').map(p => p.id.slice(8)), known = id => assert.ok(ids.includes(id), id);
  assert.deepEqual(new Set(Object.keys(WISHES)), new Set(ids));
  for (const [id, w] of Object.entries(WISHES)) { assert.ok(w.say, id); if (w.spot) assert.ok(pins.has(w.spot), w.spot); if (w.ask?.[2]) pic(w.ask[2]); for (const g of w.get) if (g[1]) pic(g[1]); if (w.steps) assert.equal(new Set(w.steps.map(s => s[0])).size, w.steps.length, id); }
  BOARDS.forEach(b => b[1].split(' ').forEach(known)); MAYBE.forEach(known); for (const [, at] of TRAP) assert.ok(pins.has(at), at);
});
test('endings, the herald, Steel Soul: every step stands on a real place or has a picture', async () => {
  const { ENDINGS, HERALD } = await import('../app/sections/hk/endings.ts'), { ROAD } = await import('../app/sections/hk/road.ts');
  for (const w of ['hk', 'ss']) {
    assert.equal(HERALD[w].length, 7);
    for (const [title, text, pin, art] of [...ENDINGS[w].flatMap(e => e.steps), ...HERALD[w]]) { assert.ok(text && (pin ? pins.has(pin) : art), `${title}: ${pin}`); if (art) assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/art/${art}.webp`)), art); }
    for (const s of ROAD[w]) for (const id of [...s.at, ...(s.fights ?? []).map(f => f[0])]) assert.ok(pins.has(id), id);
  }
});
test('every reelbug has a place to cast, and every place has one', async () => {
  const { REELBUGS, WATERS } = await import('../app/sections/hk/reelbugs.ts'), waters = WATERS.flatMap(x => x[1]), all = Object.values(REELBUGS).flat();
  assert.equal(all.length, 60);
  for (const [name, where] of all) assert.ok(waters.some(w => w[2].test(where)), name);
  for (const [name, at, x] of waters) { assert.ok(typeof at !== 'string' || pins.has(at), name); assert.ok(all.some(b => x.test(b[1])), name); }
});
test('only what needs Act 3 is hidden as a spoiler', async () => {
  const s = one('mapData.ts'); assert.ok(!/test\(String\(p\.how\)\)/.test(s)); // Pebb's shop says "In Act 3, Grindle has it" and is no secret
});
test('way chips: the bench each place names is on the map', () => {
  for (const list of [hk, ss]) { const names = new Set(list.filter(p => p.kind === 'bench').map(p => p.name)); for (const p of list) { const m = p.how.match(/(?:From the bench “([^”]+)”|In the same room as the bench: ([^.]*))/); if (m) assert.ok(names.has(m[1] ?? m[2]), `${p.id}: ${m[1] ?? m[2]}`); } }
});
test('fix and can I: ids once, pictures there', async () => {
  const { FIXES, TOPICS } = await import('../app/sections/hk/answers.ts');
  assert.equal(new Set(FIXES.map(f => f.id)).size, FIXES.length);
  for (const w of ['hk', 'ss']) for (const t of TOPICS[w]) for (const a of t.asks ?? t.items ?? []) assert.ok(a.q && a.a && a.why, a.q);
});
test('the roulette only knows sets that exist and always has a rule left for one', async () => {
  const { FIGHT, RUN } = await import('../app/sections/hk/dares.ts'), { BUILDS } = await import('../app/sections/hk/sets.ts');
  for (const w of ['hk', 'ss']) {
    const sets = BUILDS[w].filter(b => b.good).map(b => b.id); assert.ok(sets.length > 5, w); assert.equal(FIGHT[w].length, 8); assert.equal(RUN[w].length, 8);
    for (const r of FIGHT[w]) for (const id of r.not ?? []) assert.ok(BUILDS[w].some(b => b.id === id), `${w} ${r.id}: ${id}`);
    for (const r of [...FIGHT[w], ...RUN[w]]) assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/art/${r.art}.webp`)), r.art);
    for (const id of sets) assert.ok(FIGHT[w].filter(r => !r.not?.includes(id)).length > 4, id);
  }
});
test('what a place still needs is said once', async () => {
  const { least } = await import('../app/sections/hk/open.ts');
  assert.deepEqual(least(['claw|wings', 'claw', 'dash|claw', 'heart|wings', 'claw']), [['claw'], ['heart', 'wings']]);
});
test('every Silksong mod in a pack exists, and each has its picture', async () => {
  const { SS_MODS, SS_PACKS } = await import('../app/sections/hk/mods-ss.ts'), ids = new Set(SS_MODS.map(m => m.id)); assert.equal(ids.size, SS_MODS.length);
  for (const p of SS_PACKS) for (const id of p.mods) assert.ok(ids.has(id), id);
  for (const n of [...ids, ...SS_PACKS.map(p => 'pack-' + p.id)]) for (const s of ['', '-s']) assert.ok(fs.existsSync(url(`public/aaa/mods/ss-${n}${s}.webp`)), n);
});
test('every ability has its card: words, a way there, and a part of a video with its picture', async () => {
  const { POWERS, MAKERS } = await import('../app/sections/hk/powerData.ts'), names = new Set(['Act 2', 'Act 3', ...[...hk, ...ss].map(p => p.name)]), { groupsOf } = await import('../app/sections/hk/findData.ts');
  for (const [w, list] of [['hk', hk], ['ss', ss]]) {
    const cards = [...POWERS[w].main, ...POWERS[w].extra];
    assert.deepEqual(cards.map(c => c.id).sort(), list.filter(p => p.kind === 'ability').map(p => p.id).sort()); // once each, none missing
    for (const c of cards) {
      assert.ok(c.does && c.why && c.way.length > 1, c.id);
      for (const n of [...groupsOf(c.needs ?? list.find(p => p.id === c.id).needs).flat(), ...(c.easier ? [c.easier] : [])]) assert.ok(names.has(n) || [...names].some(x => x.startsWith(n + ',')), `${c.id}: ${n}`);
      if (c.clip) { assert.match(c.clip.video, /^[\w-]{11}$/); assert.ok(c.clip.end > c.clip.at && MAKERS[c.clip.by], c.id); assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/powers/${c.id}.webp`)), c.id); }
    }
    // nothing on the main road asks for an ability that comes later
    POWERS[w].main.forEach((c, i) => { for (const g of groupsOf(c.needs)) assert.ok(!g.every(n => POWERS[w].main.slice(i).some(l => list.find(p => p.id === l.id).name === n)), c.id); });
  }
});
test('where to go next: every step of the story, side door and thing that makes you stronger is real', async () => {
  const { STORY, SIDE_DOORS, STRONGER } = await import('../app/sections/hk/story.ts'), { GATES } = await import('../app/sections/hk/open.ts'), { POWERS } = await import('../app/sections/hk/powerData.ts');
  const art = id => fs.existsSync(url(`public/aaa/hollow-knight/art/${id}.webp`));
  for (const w of ['hk', 'ss']) {
    const steps = STORY[w].flatMap(x => x[1]).map(s => (typeof s === 'string' ? POWERS[w].main.find(p => p.id === s) ?? s : s)), ids = steps.map(p => p.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const p of steps) { assert.ok(pins.has(p.pin ?? p.id), p.id); assert.ok(p.pin ? p.name && p.art : true, p.id); assert.ok(art(p.art ?? p.id), `picture of ${p.id}`); assert.ok(p.does && p.why && p.way?.length, p.id); }
    for (const [id] of SIDE_DOORS[w]) assert.ok(GATES[w].some(g => g.id === id) || pins.has(id), id);
    for (const [kind, , pic] of STRONGER[w]) { assert.ok((w === 'hk' ? hk : ss).some(p => p.kind === kind), kind); assert.ok(art(pic), pic); }
  }
});
test('boss tips: every boss is real, and none stands on two levels of difficulty', async () => {
  const { HARD_LISTS, STUN, TRICKS, BASICS } = await import('../app/sections/hk/tricks.ts'), { FREE } = await import('../app/sections/hk/guides.ts');
  const known = JSON.stringify(FREE), hard = HARD_LISTS.flatMap(([, ids]) => ids.split(' '));
  assert.equal(new Set(hard).size, hard.length);
  for (const id of [...hard, ...Object.keys(TRICKS), ...Object.keys(STUN)]) assert.ok(pins.has(id) || known.includes(`"${id}"`), id);
  for (const [pic] of Object.values(BASICS).flat()) assert.ok(fs.existsSync(url(`public/aaa/hollow-knight/art/${pic}.webp`)), pic);
});
