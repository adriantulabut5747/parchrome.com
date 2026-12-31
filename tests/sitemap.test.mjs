// node --test tests/sitemap.test.mjs : the list for Google holds every page but the ones that ask to be left out
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import config from '../react-router.config.ts';
import { SITE, sitemap } from '../scripts/sitemap.mjs';

test('hidden pages, copies of another page and pages that were not built stay out', () => {
  const html = {
    '/': '<title>Home</title>', '/coc/': `<link rel="canonical" href="${SITE}/coc/"/>`, '/soon': '<meta name="robots" content="noindex"/>',
    '/coc/player/': `<link rel="canonical" href="${SITE}/coc/tools/player-tracker"/>`,
  };
  const out = [...sitemap(['/coc/', '/', '/soon', '/coc/player/', '/not-built', '/'], p => html[p]).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(out, [`${SITE}/`, `${SITE}/coc/`]);
});

test('the build knows every game, its addresses need no escaping, and it writes the list', async () => {
  const paths = await config.prerender.paths();
  for (const p of ['/', '/gta-4/cheats', '/gta-san-andreas/', '/horizon/zero-dawn/mods', '/mobile-legends/', '/valorant/', '/tekken/']) assert.ok(paths.includes(p), p);
  assert.ok(paths.every(p => /^\/[\w./-]*$/.test(p)));
  assert.match(readFileSync('scripts/after-build.mjs', 'utf8'), /sitemap\.xml/);
});
