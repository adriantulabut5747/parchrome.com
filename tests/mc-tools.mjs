// node tests/mc-tools.mjs [address] : presses through Colour Codes, Coordinates, Enchant, Fireworks and the Mob Generator in a
// browser and compares every command with tests/mc-tools.expected.json, which was written down from the old pages (Dec 23 2026).
// Each step names the line of that file it must give. Needs a running site (npm run dev, or npm run preview) and Chrome (CHROMIUM_PATH).
import fs from 'node:fs';
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:5173';
const expected = JSON.parse(fs.readFileSync(new URL('./mc-tools.expected.json', import.meta.url), 'utf8'));
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
let bad = 0, good = 0;

// what a person does, sent to the page as [kind, where, value]; "where" is a selector, or the words on a switch or over a box
const tap = where => ['tap', where], type = (where, v) => ['type', where, v], fill = (where, v) => ['fill', where, v];
function press([kind, where, v]) {
  const words = !/[#.[]/.test(where) && [...document.querySelectorAll('.mb label')].find(l => l.textContent.startsWith(where));
  const el = words ? words.querySelector('input, select, textarea') : document.querySelector(where);
  if (!el) return 'nothing at ' + where;
  if (kind === 'tap') { el.click(); return; }
  const P = { SELECT: HTMLSelectElement, TEXTAREA: HTMLTextAreaElement }[el.tagName] || HTMLInputElement;
  Object.getOwnPropertyDescriptor(P.prototype, 'value').set.call(el, v);
  for (const e of kind === 'type' ? ['input'] : ['input', 'change']) el.dispatchEvent(new Event(e, { bubbles: true }));
}
async function run(name, path, read, steps) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => { bad++; console.log(`${name}: page error ${e.message}`); });
  await p.goto(base + path, { waitUntil: 'commit', timeout: 60000 });
  await p.waitForFunction(() => Object.keys(document.querySelector('.mb') || {}).some(k => k.startsWith('__react')) && !/Loading/.test(document.querySelector('#mobCmd')?.textContent || ''), null, { timeout: 60000 });
  await p.waitForTimeout(600);
  for (const [line, ...acts] of steps) {
    for (const a of acts) {
      const no = await p.evaluate(press, a);
      if (no) { bad++; console.log(`${name} ${line}: ${no}`); }
      await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    }
    if (line === null) continue; // a step the old page did not have
    const got = (await p.evaluate(read)).replace(/\s+/g, ' ').trim(), want = expected[name][line].replace(/\s+/g, ' ');
    if (got === want) good++; else { bad++; console.log(`${name} ${line} ${JSON.stringify(acts)}\n  want ${want}\n  got  ${got}`); }
  }
  await p.close();
}
const copied = id => `document.querySelector('${id}').dataset.copy`;

await Promise.all([
  run('enchant', '/minecraft/tools/enchanted-item', copied('#enCopy'), [
    [0, tap('#enClear')], [1, tap('[data-ench="sharpness"] input')], [2, fill('[data-ench="sharpness"] input[type=number]', '7')], [3, tap('#enMax')], [4, tap('#en255')],
    [5, tap('[data-mat="netherite"]')], [6, tap('[data-type="boots"]')], [7, tap('[data-mat="leather"]')], [8, tap('[data-type="helmet"]')], [9, tap('Show every enchantment')],
    [10, tap('[data-ench="sharpness"] input')], [11, tap('[data-type="bow"]')], [12, tap('Show every enchantment')], [13, tap('[data-type="enchanted_book"]')], [14, tap('[data-ench="mending"] input')],
    [16, type('input[placeholder="God Sword"]', 'God\'s "Book"')], [17, tap('[data-color="gold"]')], [18, tap('Bold name')], [19, type('.mb textarea', 'Line one\n\n  Line two ')],
    [21, tap('[data-attr="max_health"] input')], [22, tap('[data-attr="scale"] input')], [23, type('[data-attr="scale"] input[type=number]', '-0.5')], [24, fill('Works in', 'feet')], [25, tap('[data-type="sword"]')],
    [27, fill('Give to', 'name'), type('Player name', ' Steve ')], [28, fill('How many', '99')], [29, tap('Unbreakable')], [30, tap('Hide the enchantments')], [31, tap('Hide the whole tooltip')],
    [32, fill('Game version', '1')], [33, fill('Game version', '0')], [34, fill('Game version', '2')], [35, tap('[data-type="spear"]')], [36, tap('[data-mat="copper"]')], [37, fill('Game version', '1')],
    [38, tap('[data-type="player_head"]')], [39, type('#enOwner', 'No tch!')], [41, tap('[data-attr="max_health"] input'), tap('[data-attr="scale"] input')], [43, tap('#enClear')],
  ]),
  run('firework', '/minecraft/tools/firework', copied('#fwkCopy'), [
    [0], [1, tap('[data-shape="creeper"]')], [2, tap('#fwkColors [data-dye="blue"]')], [3, tap('#fwkColors [data-dye="red"]')], [4, fill('#fwkColorsCustom', '#123456')], [5, tap('#fwkColors [data-custom]')],
    [6, fill('#fwkColorsCustom', '#654321')], [7, tap('#fwkFade [data-dye="lime"]')], [8, fill('#fwkFadeCustom', '#ff00ff')], [9, tap('Trail')], [10, tap('Twinkle')], [11, tap('[data-tab="add"]')], [12, tap('[data-shape="star"]')],
    [13, tap('#fwkColors [data-dye="white"]')], [14, tap('[data-tab="add"]')], [17, tap('#fwkRemove')], [18, fill('#fwkFlightNum', '3')], [19, fill('#fwkFlightNum', '200')], [20, fill('#fwkFlightNum', '')],
    [21, type('input[placeholder="New Year Rocket"]', 'Big One')], [22, tap('[data-color="gold"]')], [23, type('.mb textarea', 'Boom\n  twice ')], [24, fill('#fwkCount', '5')], [25, fill('Give to', '@r')],
    [26, fill('The command', 'star')], [27, fill('Game version', '1')], [28, fill('Game version', '0')], [29, fill('The command', 'summon')], [30, type('#fwkPos', '0 100 0')], [31, fill('It bursts', 'now')], [32, fill('Game version', '2')], [33, fill('The command', 'rocket')],
  ]),
  run('colors', '/minecraft/tools/color-codes', copied('#ccCopy'), [
    [0], [1, fill('Where it goes', 'escaped')], [2, fill('Where it goes', 'amp')], [3, fill('Where it goes', 'mini')], [4, fill('Where it goes', 'json')], [5, type('#ccInput', '&cRed &lbold&r plain &#12ab34hex &&amp\n&9second <tag>')],
    [6, fill('Where it goes', 'mini')], [7, fill('Where it goes', 'section')], [8, tap('#ccQuick [data-ins="&a"]')], [9, tap('[data-ins="&n"]')], [10, fill('#ccHex', '#00ffaa')],
  ]),
  run('coords', '/minecraft/tools/coordinates', `(() => {
    const q = s => document.querySelector(s), side = id => [...document.querySelectorAll(id + ' input')].map(i => Math.floor(i.value)).join(' ');
    const [walk, nether] = [...document.querySelectorAll('#crdDist dd')].map(d => d.textContent.slice(0, -d.querySelector('small').textContent.length));
    const said = q('#crdSlime b').textContent, n = q('#crdSlime p').textContent.match(/(\\d+) of the 225/);
    const go = q('#crdTpCopy').dataset.copy; // the teleport must match the side it goes to
    const to = go.split('@s ')[1]; if (to !== side(go.includes('nether') ? '#crdNe' : '#crdOw')) return 'teleport goes to ' + to;
    return [side('#crdOw'), side('#crdNe'), walk ? walk.replace(' blocks', '') + ' ' + nether.replace(' blocks', '') : '', (/Add/.test(said) ? 'none' : /Not/.test(said) ? 'no' : 'yes') + (n ? ' ' + n[1] : ''), q('#crdRegion').textContent].join(' | ');
  })()`, [
    // the old page opened with no second spot and no seed; ours opens with an example of both
    [0, ...[...'xyz'].map(a => type(`#crdB [data-axis="${a}"]`, '')), type('#crdSeed', ''), ...['0', '64', '0'].map((v, i) => type(`#crdOw [data-axis="${'xyz'[i]}"]`, v))], [1, type('#crdOw [data-axis="x"]', '-1234.7')], [2, type('#crdOw [data-axis="z"]', '4100')], [3, type('#crdNe [data-axis="x"]', '77')],
    [5, type('#crdB [data-axis="x"]', '900')], [6, type('#crdB [data-axis="z"]', '-3000')], [7, type('#crdSeed', '-4172144997902289642')], [8, type('#crdSeed', 'parchrome')],
    [9, type('#crdPaste', 'XYZ: 120.5 / 70 / -333.2')], [10, type('#crdPaste', '/execute in minecraft:the_nether run tp @s 10.5 64.0 -20.3 0 0')], [11, type('#crdPaste', 'hello')], [12, type('#crdPaste', '')],
  ]),
  run('mob', '/minecraft/tools/mob', copied('#mobCopy'), [
    [0], [1, tap('#mtPickToggle')], [2, tap('#mobList [data-mob="creeper"]')], [3, tap('#mobOpts [data-opt="powered"]')], [4, fill('#mobOpts [data-opt="Fuse"]', '60')], [5, type('#mobName', 'Boom')], [6, tap('#mobNameFmt [data-fmt="bold"]')],
    [7, tap('[data-flag="NoAI"]')], [8, tap('[data-flag="LeftHanded"]')], [9, fill('#mobHealth', '7')], [10, fill('#mobTags', 'boss a1')], [11, fill('#mobYaw', '90')], [12, fill('[data-x="my"]', '1.5')], [13, tap('#mtTabSt')],
    [14, tap('#mobAttrs input[type="checkbox"]')], [15, tap('#mtTabGr')], [16, tap('#mobDoll [data-slot="head"]')], [17, tap('#mobPick [data-item]:nth-child(3)')], [18, tap('#mobEnList input[type="checkbox"]')], [19, tap('#mtTabFx')],
    [20, fill('#mobFxAdd', 'speed')], [21, fill('#mobVerSel', '2')], [22, fill('#mobVerSel', '0')], [23, tap('#mobOut [data-out="egg"]')], [24, tap('#mobOut [data-out="spawner"]')], [25, tap('#mobOut [data-out="bedrock"]')],
    [26, tap('#mobOut [data-out="summon"]')], [27, fill('#mobVerSel', '3')], [28, tap('#mobRiderAdd')], [29, tap('#mobList [data-mob="zombie"]')], [30, tap('#mtRiderDone')], [31, tap('#mtPickToggle')], [32, tap('#mobList [data-mob="villager"]')],
    [33, tap('#mtTabTr')], [34, tap('#mobTrAdd')], [35, tap('#mtTabDet')], [36, tap('#mtReset')], [37, tap('#mtReset')],
  ]),
]);
await b.close();
console.log(`${good} steps give the same command${bad ? `, ${bad} do not` : ''}`);
process.exitCode = bad ? 1 : 0;
