// node --test tests/gta5.test.mjs : the map's places, the heist sums, the cheats, the PC lines and the guides of GTA 5. No browser needed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { CHEATS, buttons, dial } from '../app/sections/gta-5/cheatList.ts';
import { CREW, HEISTS, work } from '../app/sections/gta-5/heistMath.ts';
import { FIXES, picOf as fixPic } from '../app/sections/gta-5/fixes.ts';
import { PCS, ROWS } from '../app/sections/gta-5/graphics.ts';
import { TOPICS, picOf as canPic } from '../app/sections/gta-5/can.ts';
import { missionPic } from '../app/sections/gta-5/missionPics.ts';
import { WILD } from '../app/sections/gta-5/wild.ts';
import { SIDE_GOLD, STORY_GOLD } from '../app/sections/gta-5/missionGoals.ts';
import { CPUS, GPUS, LINES } from '../app/sections/gta-5/pc.ts';

const at = p => new URL('../' + p, import.meta.url), text = p => fs.readFileSync(at(p), 'utf8'), json = p => JSON.parse(text(p));
const places = json('app/sections/gta-5/places.json'), pins = Object.values(places).flat(), ids = new Set(pins.map(p => p.id));
const sources = fs.readdirSync(at('app/sections/gta-5'), { recursive: true }).filter(f => /\.tsx?$/.test(f)).map(f => [f, text('app/sections/gta-5/' + f)]);

test('the map: every place is inside it, named, explained and there once', () => {
  assert.equal(ids.size, pins.length, 'an id is used twice');
  for (const p of pins) { assert.ok(p.x > 0 && p.x < 1 && p.y > 0 && p.y < 1, p.id); assert.ok(p.name && p.how?.length > 4, p.id); assert.doesNotMatch(JSON.stringify(p), /\$-|undefined|NaN|[–—]/, p.id); }
  for (const [kind, n] of Object.entries({ part: 50, scrap: 50, jump: 50, mosaic: 50, bridge: 50, knife: 15, waste: 30, peyote: 27, golden: 7, tract: 10, rampage: 5, store: 19, mystery: 7 })) assert.equal(places[kind].length, n, kind);
});
test('every link to a pin or a kind of pin leads somewhere', () => {
  const kinds = new Set(Object.keys(places));
  for (const [f, t] of sources) {
    for (const [, id] of t.matchAll(/map\?pin=([a-z0-9-]+)/g)) assert.ok(ids.has(id) || id.endsWith('-'), f + ' ' + id);
    for (const [, k] of t.matchAll(/map\?kind=([a-z]+)/g)) assert.ok(kinds.has(k), f + ' ' + k);
  }
});
test('every inner link has a page', () => {
  const routes = text('app/routes.ts');
  for (const [f, t] of sources) for (const [, p] of t.matchAll(/['"`]\/gta-5\/((?:tools|guides)\/[a-z0-9-]+)/g)) assert.ok(routes.includes(`'gta-5/${p}'`), f + ' ' + p);
});
test('the heists pay what the game pays', () => {
  const pay = (id, plan, crew) => Object.fromEntries(work(HEISTS.find(h => h.id === id), { plan, crew }, new Set()).lines.map(l => [l.who, Math.round(l.money)]));
  const jewel = pay('jewel', 'smart', ['packie', 'rickie', 'karim']); assert.equal(jewel.Michael, 1223077); assert.equal(jewel.Franklin, 293538);
  assert.equal(pay('paleto', 'one', ['norm']).Trevor, 455577);
  assert.equal(pay('bureau', 'roof', ['daryl', 'rickie', 'taliana']).Franklin, 242349);
  assert.equal(pay('big', 'obvious', ['taliana', 'karim', 'daryl', 'hugh']).Trevor, 41664000);
  for (const h of HEISTS) for (const c of h.best) assert.ok(CREW.some(m => m.id === c), h.id + ' ' + c);
});
test('cheats: codes only hold buttons, phone numbers start with 1-999', () => {
  assert.ok(CHEATS.length >= 34);
  for (const c of CHEATS) { if (c.code) { assert.match(c.code, /^[XCST1234UDLR]+$/, c.name); assert.ok(!buttons(c.code).includes('undefined'), c.name); } assert.match(dial(c), /999/, c.name); }
  assert.equal(new Set(CHEATS.map(c => c.word)).size, CHEATS.length);
});
test('can I run it: the cards Rockstar names stand on their own lines', () => {
  const all = Object.fromEntries(GPUS.flatMap(g => g[1]).map(([n, s, gb]) => [n, { s, gb }]));
  for (const [n, l, g] of [['GTX 1630', LINES.enh.min, LINES.enh.minGb], ['RX 6400', LINES.enh.min, LINES.enh.minGb], ['RTX 3060', LINES.enh.rec, LINES.enh.recGb], ['RX 6600 XT', LINES.enh.rec, LINES.enh.recGb], ['9800 GT', LINES.leg.min, LINES.leg.minGb], ['HD 4870', LINES.leg.min, LINES.leg.minGb], ['GTX 660', LINES.leg.rec, LINES.leg.recGb]]) assert.ok(all[n].s >= l && all[n].gb >= g, n);
  assert.ok(CPUS.flatMap(g => g[1]).every(c => c[1] >= 0 && c[1] <= 4));
});
test('no page of ours has a long dash or an em dash in its words', () => {
  for (const [f, t] of sources) for (const line of t.split('\n')) if (!/^\s*(\/\/|\/?\*|\{\/\*)/.test(line)) assert.doesNotMatch(line.replace(/\/\/.*$/, ''), /[–—]/, f);
});
test('missions: each once, with a goal, a real pin and a sane time', () => {
  const all = [...STORY_GOLD, ...SIDE_GOLD];
  assert.equal(new Set(all.map(m => m.id)).size, all.length); assert.equal(new Set(all.map(m => m.name)).size, all.length);
  for (const m of all) { assert.ok(m.time || m.goals.length, m.name); if (m.time) assert.match(m.time, /^\d{1,2}:[0-5]\d$/, m.name); if (m.map) assert.ok(ids.has(m.map), m.map); }
  assert.ok(all.length > 70);
});
test('no two files differ only in capitals: Windows takes one for the other', () => {
  const stems = fs.readdirSync(at('app/sections/gta-5'), { recursive: true }).filter(f => /\.tsx?$/.test(f)).map(f => f.replace(/\.tsx?$/, '').toLowerCase());
  assert.equal(new Set(stems).size, stems.length);
});
const there = p => assert.ok(fs.existsSync(at('public' + p)), p), g = n => there(`/aaa/gta-5/g/${n}.webp`);
test('every picture a page asks for exists', () => {
  for (const [kind, photo] of [['part', 'gr-part-'], ['scrap', 'gr-scrap-'], ['peyote', 'gr-peyote-'], ['tract', 'gr-tract-'], ['jump', 'jump-']]) for (const p of places[kind]) g(photo + p.id.split('-')[1]);
  for (const p of places.jump) g(`jump-${p.id.split('-')[1]}b`);
  for (const kind of ['part', 'scrap', 'jump', 'mosaic', 'bridge', 'knife', 'waste', 'peyote', 'golden', 'tract', 'cash', 'epcar', 'rampage']) for (const p of places[kind]) g('m-' + p.id);
  for (const [id, , , , pics] of WILD) for (const c of pics) g(`gr-wild-${id}${c}`);
  for (const m of [...STORY_GOLD, ...SIDE_GOLD]) { const p = missionPic(m.id); if (p) g(p); else if (m.map) g('m-' + m.map); }
  for (const [f, t] of sources) for (const [, n] of t.matchAll(/'((?:gr|gm|car|jump|mosaic)-[a-z0-9-]*[a-z0-9])'/g)) if (!/^(car-(docker|adder|fib|ranger|tractor|dozer|tank|buzzard))$/.test(n)) assert.ok(fs.existsSync(at(`public/aaa/gta-5/g/${n}.webp`)), f + ' ' + n);
  for (const x of FIXES) there(fixPic(x.id)); for (const x of TOPICS) there(canPic(x.id)); for (const v of Object.values(PCS)) for (const [id] of v) there(`/aaa/gta-5/set/${id}.webp`);
});
test('fixes, questions, settings and animals: each once and complete', () => {
  const once = (l, n) => { assert.equal(new Set(l).size, l.length); assert.equal(l.length, n); };
  once(FIXES.map(x => x.id), 10); assert.ok(FIXES.every(x => x.when && x.steps.length > 2)); once(TOPICS.flatMap(t => t.asks.map(a => a.q)), 24); once(WILD.map(w => w[0]), 20);
  for (const rows of Object.values(ROWS)) { once(rows.map(r => r[0]), rows.length); assert.ok(rows.every(r => r.length === 6 && r[4] >= 0 && r[4] <= 3)); }
});
