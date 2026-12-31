// node --test tests/gta4.test.mjs : the lists of GTA IV. How many of each there are, that every picture is there, and that no link is dead.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { CHOICES } from '../app/sections/gta-4/choiceList.ts';
import { FIXES, pic as fixPic } from '../app/sections/gta-4/fixes.ts';
import { awake, hour, PEOPLE } from '../app/sections/gta-4/people.ts';
import { CARS, DROPS, EXPORTS, HITS, JUMPS, MISSIONS, RACES, STRANGERS, WANTED } from '../app/sections/gta-4/lists.ts';

const at = p => new URL('../' + p, import.meta.url), text = p => fs.readFileSync(at(p), 'utf8'), json = p => JSON.parse(text(p)), pic = f => assert.ok(fs.existsSync(at('public/aaa/gta-4/' + f + '.webp')), f);
const files = fs.readdirSync(at('app/sections/gta-4')).filter(f => /\.tsx?$/.test(f)).map(f => [f, text('app/sections/gta-4/' + f)]), pages = json('app/sections/gta-4/pages.json');

test('there are as many of each as in the game', () => {
  assert.deepEqual([MISSIONS, CARS, EXPORTS, RACES, HITS, DROPS, JUMPS].map(l => l.length), [88, 30, 10, 9, 9, 10, 50]);
  assert.deepEqual(WANTED.map(w => w[1].length), [10, 10, 10]);
  assert.equal(CARS.reduce((n, c) => n + c.pay, 0), 398970);
  assert.equal(STRANGERS.filter(s => !s.extra).length, 17, 'strangers that count for 100%');
  const ids = [...MISSIONS, ...STRANGERS, ...CARS, ...EXPORTS].map(x => x.id);
  assert.equal(new Set(ids).size, ids.length, 'an id is used twice');
});
test('every picture is there', () => {
  for (const c of [...CARS, ...EXPORTS]) pic('cars/' + c.pic);
  for (const s of STRANGERS) pic('strangers/' + s.id.slice(2));
  for (const p of PEOPLE) pic('people/' + p.id);
  for (const c of CHOICES) for (const w of c.ways) pic(`choice/${c.id}-${w.id}`);
  for (const m of MISSIONS) pic('m/' + m.id.slice(2));
  for (const [, id] of files.find(f => f[0] === 'Tracker.tsx')[1].matchAll(/^  \{ id: '(\w+)', name/gm)) pic('track/' + id);
  for (const p of [...pages.map(x => x.slug), 'resources', 'tools', 'archive']) pic('art/' + p);
  for (const f of FIXES) assert.ok(fs.existsSync(at('public' + fixPic(f.id))), f.id);
  for (const p of pages) pic('../home/gta-4/p/' + p.slug);
});
test('who picks up, over midnight too', () => {
  const up = (id, h) => awake(PEOPLE.find(p => p.id === id), h);
  assert.deepEqual([up('roman', 4), up('jacob', 3), up('jacob', 4), up('jacob', 12), up('jacob', 13), up('michelle', 23), up('kate', 23), up('kate', 0)], [true, true, false, false, true, false, true, false]);
  assert.deepEqual([0, 9, 12, 13, 24].map(hour), ['12 AM', '9 AM', '12 PM', '1 PM', '12 AM']);
});
test('each achievement on Steam is explained once', () => {
  const plain = s => s.replace(/’/g, "'").toLowerCase(), how = [...files.find(f => f[0] === 'Achievements.tsx')[1].matchAll(/\['(?:plan|short|long|story|tlad|tbogt)', '([^']+)', [^']*?(?:'|<>)/g)].map(m => plain(m[1])).filter(n => !['think of these early', 'quick ones', 'the long ones', 'from the story', 'the lost and damned', 'the ballad of gay tony'].includes(n));
  assert.deepEqual(how.sort(), json('app/sections/gta-5/home.json').find(g => g.key === 'gta-4').cups.map(c => plain(c[0])).sort());
});
test('each choice a mission names is on the Choices page, and every inner link has a page', () => {
  for (const m of MISSIONS) if (m.choice) assert.ok(CHOICES.some(c => c.id === m.choice), m.name);
  for (const [f, t] of files) for (const [, p] of t.matchAll(/['"`]\/gta-4\/([a-z0-9-]+)/g)) assert.ok(pages.some(x => x.slug === p), f + ' ' + p);
  for (const p of pages) assert.ok(fs.existsSync(at(`app/routes/gta-4/${p.slug}.tsx`)), p.slug);
});
test('the map: every pin inside the picture, and one for each car, wanted and stranger of the lists', () => {
  const m = json('app/sections/gta-4/places.json'), slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  assert.deepEqual([m.pigeon, m.jump, m.gun, m.armor, m.aid].map(l => l.length), [200, 50, 120, 40, 57]);
  for (const [x, y] of Object.values(m).flatMap(v => (Array.isArray(v) ? v : Object.values(v)))) assert.ok(x > 0 && x < 1 && y > 0 && y < 1, `${x} ${y}`);
  assert.deepEqual(Object.keys(m.car).sort(), CARS.map(c => c.id.slice(4)).sort()); assert.deepEqual(Object.keys(m.stranger).sort(), STRANGERS.map(s => s.id).sort());
  assert.deepEqual(Object.keys(m.wanted).sort(), WANTED.flatMap(w => w[1].map(r => 'w-' + slug(r[0]))).sort());
  for (const [, , area, how] of m.pigeon) assert.ok(/^[A-Z]/.test(area) && /^[A-Z“].+[.!”]$/.test(how) && !/[—–"]/.test(how), how);
});
