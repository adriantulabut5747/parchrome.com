// node --test tests/build-css.test.mjs : the build's minifier writes "font" last, which would take back the digits of one width (vite.config.ts keeps them apart)
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import config from '../vite.config.ts';

const vite = createRequire(createRequire(import.meta.url).resolve('vite')), postcss = vite('postcss'), { transform } = vite('lightningcss');
const build = async css => transform({ filename: 'a.css', minify: true, code: Buffer.from((await postcss(config.css.postcss.plugins).process(css, { from: undefined })).css) }).code.toString();

test('digits of one width come after the font, also inside a query', async () => {
  for (const css of [".a.b > b { font: 700 22px/1 'Sora', sans-serif; color: red; font-variant-numeric: tabular-nums; }", "@container aa (max-width: 620px) { .a.b > b { font: 700 22px/1 'Sora'; font-variant-numeric: tabular-nums; } }"]) {
    const out = await build(css);
    assert.ok(out.includes('font:') && out.indexOf('font-variant-numeric') > out.indexOf('font:'), out);
  }
  assert.equal(await build('.a { font-variant-numeric: tabular-nums; color: red }'), '.a{font-variant-numeric:tabular-nums;color:red}');
});
