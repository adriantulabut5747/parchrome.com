// node --test tests/mc-java.test.mjs : the Minecraft resource pages' rules and what their files point to.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { TAGS, isLong, matches } from '../app/sections/mc/java/find.ts';

const read = f => JSON.parse(readFileSync(new URL('../app/data/mc/' + f + '.json', import.meta.url), 'utf8'));
const there = p => p.startsWith('http') || existsSync(new URL('../public' + p, import.meta.url));

test('search: every word, any order, any case', () => {
  assert.ok(matches('Cherry Village Trio', 'village cherry'));
  assert.ok(matches('Cherry Village Trio', '  '));
  assert.ok(matches('Cherry Village Trio', 'CHER vil '));
  assert.ok(!matches('Cherry Village Trio', 'cherry island'));
});

test('files: every picture kept here exists, every tag has a name, nothing is listed twice', () => {
  for (const list of ['worlds', 'seeds', 'shaders', 'modpacks', 'datapacks', 'packs', 'commands', 'mods']) {
    const rows = read(list === 'mods' ? 'modpacks' : list)[list];
    const used = new Set();
    for (const x of rows) {
      for (const p of x.shots || [x.img || x.icon]) assert.ok(there(p), `${list}: ${x.name} has no ${p}`);
      for (const t of x.tags || [x.cat || x.group]) { assert.ok(TAGS[list][t], `${list}: ${x.name} has the unknown tag ${t}`); used.add(t); }
      assert.ok((x.desc || x.note).length <= (list === 'seeds' ? 180 : 110), `${list}: the line of ${x.name} is too long for its card`);
    }
    assert.deepEqual(Object.keys(TAGS[list]).filter(t => !used.has(t)), [], list + ' has a filter with nothing under it');
    assert.equal(new Set(rows.map(x => x.name)).size, rows.length, list + ' lists a name twice');
  }
});

test('commands: each is one line, starts with a slash, and an older form says how far it works', () => {
  assert.ok(!isLong('x'.repeat(256)) && isLong('x'.repeat(257)));
  const { commands } = read('commands');
  for (const c of commands) {
    for (const text of [c.cmd, c.old].filter(Boolean)) assert.match(text, /^\/\S[^\n]*$/, c.name);
    assert.equal(!!c.old, !!c.to, c.name);
    if (c.old) assert.ok(c.since, c.name + ' has an older form but not the version the new one starts at');
  }
  assert.deepEqual(commands.filter(c => c.home).map(c => c.home).sort(), [1, 2, 3, 4, 5]); // the lobby's five
});

test('tools index: every tool in the menu is on it, and the icons exist', () => {
  const src = readFileSync(new URL('../app/sections/mc/hub/Hubs.tsx', import.meta.url), 'utf8');
  const on = [...src.matchAll(/href: '(\/minecraft\/tools\/[^']+)', icon: '([^']+)'/g)];
  const nav = JSON.stringify(JSON.parse(readFileSync(new URL('../app/data/game-nav.json', import.meta.url), 'utf8')));
  const menu = new Set([...nav.matchAll(/"(\/minecraft\/tools\/[a-z-]+)\/?"/g)].map(m => m[1]));
  assert.ok(menu.size >= 19);
  assert.deepEqual(on.map(m => m[1]).sort(), [...menu].sort());
  for (const [, href, icon] of on) assert.ok(there(icon), href + ' has no icon ' + icon);
});
