// node --test tests/aaa-saves.test.mjs : every save and every chapter on the Save Files pages has its two pictures, no page shows one twice, and each site has a name.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = p => readFileSync(new URL('../app/sections/' + p, import.meta.url), 'utf8');
const SITES = new Set([...read('aaa/SaveFiles.tsx').match(/const SITES[^;]+/)[0].matchAll(/'([\w.-]+\.\w+)': '/g)].map(m => m[1]));
const FILES = { 'eld/SaveFilesPage.tsx': 22, 'gta-5/SaveFilesPage.tsx': 19, 'gta-4/SaveFilesPage.tsx': 5, 'gta-san-andreas/SaveFilesPage.tsx': 9, 'got/tools/SaveFiles.tsx': 17, 'mgs/tools/SaveFiles.tsx': 21, 'hk/toolData.ts': 30, 'ac/valhalla/SaveFilesPage.tsx': 20, 'ac/mirage/SaveFilesPage.tsx': 10, 'ac/odyssey/SaveFilesPage.tsx': 11, 'ac/shadows/SaveFilesPage.tsx': 9 };

for (const [file, count] of Object.entries(FILES)) test(file, () => {
  const text = read(file), saves = text.split('\n').filter(l => /^\s+\{ name: '.*spot: '.*by: '/.test(l)), pics = [...text.matchAll(/ pic: '([^']+)'/g)].map(m => m[1]);
  assert.ok(saves.length >= count, `${saves.length} saves, there were ${count}`);
  assert.equal(new Set(pics).size, pics.length, 'a picture stands twice');
  for (const p of pics) for (const s of ['', '-s']) assert.ok(existsSync(new URL(`../public/aaa/saves/${p}${s}.webp`, import.meta.url)), p + s);
  for (const l of saves) {
    const name = l.match(/name: '([^']+)'/)[1], href = l.match(/href: ([^,]+)/)[1];
    assert.match(l, / pic: '.* short: '.* progress: '/, name);
    const full = href.startsWith("'") ? href.slice(1, -1) : text.match(new RegExp(`\\b${href.match(/^\w+/)[0]} = \\([^)]*\\) => '([^']+)'`))[1];
    assert.ok(SITES.has(new URL(full).hostname), `${name}: ${full} has no name in SITES`);
    assert.match(l, /when: '[A-Z][a-z]{2} 20\d\d'/, name);
  }
});
