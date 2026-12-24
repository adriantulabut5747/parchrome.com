// node tests/mc-ready.mjs [address] [tool,tool] : on every Minecraft tool, clicks each ready-made design and each tile, and checks that it
// loads something new, fits where the game shows it (no warning), and never says "undefined" or "NaN".
// Needs a running site (npm run dev, or npm run preview) and Chrome (CHROMIUM_PATH).
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:5173';
const tools = [...new Set([...readFileSync(new URL('../app/data/game-nav.json', import.meta.url), 'utf8').matchAll(/\/minecraft\/tools\/([a-z-]+)/g)].map(m => m[1]))];
if (process.argv[3]) tools.splice(0, 99, ...process.argv[3].split(','));
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const c = await b.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce', viewport: { width: 1440, height: 1000 } });
await c.route(u => u.origin !== new URL(base).origin && !/fonts\.g/.test(u.hostname), r => r.abort());
let bad = 0;
async function check(tool) {
  const p = await c.newPage(), wrong = [];
  p.on('pageerror', e => wrong.push('page error ' + e.message.slice(0, 160)));
  try {
    await p.goto(`${base}/minecraft/tools/${tool}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await p.waitForSelector('.mb', { timeout: 60000 });
    await p.waitForTimeout(1800);
    const [ready, tiles] = await p.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms)), out = [];
      const look = () => {
        const m = document.querySelector('.mb'), say = m.innerText;
        return { cmd: [...m.querySelectorAll('.mb-codebox input, textarea')].map(e => e.value).join(' | '), say, broken: (say + [...m.querySelectorAll('input')].map(e => e.value).join(' ')).match(/.{0,40}(undefined|NaN|\[object|Infinity:).{0,20}/)?.[0],
          warn: [...m.querySelectorAll('.mb-warn:not(.is-note)')].filter(e => e.offsetParent).map(e => e.textContent)[0], lost: [...m.querySelectorAll('img')].filter(i => i.complete && !i.naturalWidth && i.offsetParent).map(i => i.getAttribute('src'))[0] };
      };
      const n = document.querySelectorAll('.mb-ready button').length;
      for (let i = 0; i < n; i++) { const e = document.querySelectorAll('.mb-ready button')[i]; e.click(); await wait(220); for (let k = 0; k < 80 && document.querySelector('.mb [aria-busy="true"]'); k++) await wait(100); out.push({ name: e.querySelector('b').textContent, ...look() }); }
      const t = document.querySelectorAll('.mb .mb-tile').length, more = [];
      for (let i = 0; i < t; i++) { const e = document.querySelectorAll('.mb .mb-tile')[i]; if (!e || e.disabled) continue; const name = e.textContent; e.click(); await wait(90); more.push({ name, ...look() }); }
      return [out, more];
    });
    const seen = new Map();
    for (const r of ready) {
      const is = r.cmd || r.say;
      if (seen.has(is)) wrong.push(`${r.name} gives the same as ${seen.get(is)}`);
      seen.set(is, r.name);
      if (r.warn) wrong.push(`${r.name}: ${r.warn}`);
    }
    for (const r of [...ready, ...tiles]) { if (r.broken) wrong.push(`${r.name}: "${r.broken}"`); if (r.lost) wrong.push(`${r.name}: no picture ${r.lost}`); }
    console.log(wrong.length ? 'FAIL' : 'ok  ', tool, `${ready.length} ready, ${tiles.length} tiles`, [...new Set(wrong)].slice(0, 6).join('\n       '));
  } catch (e) { wrong.push(e.message); console.log('FAIL', tool, e.message.split('\n')[0]); }
  if (wrong.length) bad++;
  await p.close();
}
await Promise.all([0, 1, 2, 3].map(async () => { while (tools.length) await check(tools.shift()); })); // four tabs at a time
await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]);
process.exit(bad ? 1 : 0);
