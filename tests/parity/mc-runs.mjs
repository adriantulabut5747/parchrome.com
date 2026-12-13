// Minecraft's gesture runs for run.mjs: each one does the same things on today's page and on the
// new one and returns what the page showed after each step (run.mjs compares the two).

const STEP = 150;

/** A frozen clock, so "updated N days ago" and anything dated agree on both sites. */
export const mcSetup = async page => {
  await page.clock.setFixedTime(new Date('2026-12-12T04:00:00Z'));
};

export function mcRuns({ fullSig, pix }) {
  const tap = (page, sel) => page.$eval(sel, el => el.click());
  // as a drag would: the native setter, then the input event
  const slide = (page, sel, v) => page.$eval(sel, (el, v) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, String(v));
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, v);
  const go = async (page, base, path, wait = 1000) => {
    await mcSetup(page);
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(wait);
  };
  const steps = async (page, list, extra) => {
    const out = {};
    for (const [name, act] of list) {
      await act();
      await page.waitForTimeout(STEP);
      out[name] = await fullSig(page);
      if (extra) out[name + ':pix'] = await extra();
    }
    return out;
  };

  // what the windows outside the page body show (command, patch notes, pictures)
  const outside = page => () => page.evaluate(() => ['#cmdModal', '#vtModal', '#pal-lightbox'].map(sel => {
    const m = document.querySelector(sel);
    // the old pages keep empty windows in every page; only an open one counts
    if (!m || !m.classList.contains('open')) return '';
    if (sel === '#pal-lightbox') {
      // where the close and arrow keys sit in the markup differs from page to page; what shows is what counts
      const vis = id => { const b = document.getElementById(id); return b ? getComputedStyle(b).display !== 'none' && getComputedStyle(b).visibility !== 'hidden' : false; };
      const img = document.getElementById('pal-lb-img');
      return sel + ':' + ['pal-lb-fixed-close', 'pal-lb-prev', 'pal-lb-next'].map(vis).join(',') + ':' + (img ? new URL(img.src, location.href).pathname : '') + ':' +
        ['pal-lb-title', 'pal-lb-count'].map(id => document.getElementById(id)?.textContent.trim() || '').join('|');
    }
    return sel + ':' + m.className + ':' + (m.style.display || '') + ':' + m.textContent.replace(/\s+/g, '').slice(0, 300) + ':' + [...m.querySelectorAll('img')].map(i => i.getAttribute('src')).join(',');
  }).join('\n'));
  // a list page: chips, a search, the empty state and its reset; `more` adds the page's own steps
  const listRun = (path, find, chips, empty, more = () => []) => async (page, base) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await go(page, base, path, 2000);
    const t = sel => async () => { if (await page.$(sel)) await tap(page, sel); };
    const type = v => async () => { await page.fill('#' + find, v); await page.waitForTimeout(200); };
    return steps(page, [
      ['start', async () => {}],
      ['chip2', t(`#${chips} button:nth-child(2)`)],
      ['chip3', t(`#${chips} button:nth-child(3)`)],
      ['chipLast', t(`#${chips} button:last-child`)],
      ['chipAll', t(`#${chips} button:first-child`)],
      ['word', type('the')],
      ['wordChip', t(`#${chips} button:nth-child(2)`)],
      // back to All first: today's reset clicks the All chip, which a search with no results has switched off
      ['wordAll', t(`#${chips} button:first-child`)],
      ['nothing', type('zzqqxx')],
      ['reset', t(`#${empty}Reset`)],
      ...more(page, t),
    ], outside(page));
  };

  return {
    mcAnvil: async (page, base) => {
      await go(page, base, '/minecraft/tools/anvil');
      const t = sel => () => tap(page, sel);
      return steps(page, [
        ['start', async () => {}],
        ['level', t('[data-lv="sharpness"][data-n="2"]')],
        ['drop', t('[data-ench="mending"]')],
        ['add', t('[data-ench="sweeping_edge"]')],
        ['blocked', t('[data-ench="smite"]')],
        ['uses', () => slide(page, '#anvUses', 4)],
        ['tooMuch', () => slide(page, '#anvUses', 6)],
        ['creative', t('#anvSurv')],
        ['rename', t('#anvRename')],
        ['survivalAgain', t('#anvSurv')],
        ['boots', t('[data-type="boots"]')],
        ['every', t('#anvMax')],
        ['eleventh', t('[data-ench="thorns"]')],
        ['books', t('[data-type="book"]')],
        ['clear', t('#anvClear')],
        ['one', t('[data-ench="power"]')],
        ['two', t('[data-ench="lure"]')],
      ]);
    },
    mcRepair: async (page, base) => {
      await go(page, base, '/minecraft/tools/repair');
      const t = sel => () => tap(page, sel);
      return steps(page, [
        ['start', async () => {}],
        ['quarter', t('#repQuick [data-q="0.25"]')],
        ['slide', () => slide(page, '#repCur', 1200)],
        ['typed', async () => { await page.fill('#repCurN', '99999'); await page.press('#repCurN', 'Enter'); }],
        ['typedOther', async () => { await page.fill('#repOtherN', '12'); await page.locator('#repOtherN').blur(); }],
        ['iron', t('[data-mat="iron"]')],
        ['uses', () => slide(page, '#repUses', 5)],
        ['plain', t('#repEnch')],
        ['boots', t('[data-item="boots"]')],
        ['leather', t('[data-mat="leather"]')],
        ['trident', t('[data-item="trident"]')],
        ['elytra', t('[data-item="elytra"]')],
        ['full', () => slide(page, '#repCur', 432)],
        ['sword', t('[data-item="sword"]')],
      ]);
    },
    mcCircle: async (page, base) => {
      await go(page, base, '/minecraft/tools/circle');
      const t = sel => () => tap(page, sel);
      const canvas = () => pix(page, 'canvas');
      const out = await steps(page, [
        ['start', async () => {}],
        ['thick', t('[data-style="thick"]')],
        ['size', () => slide(page, '#cirW', 40)],
        ['typed', async () => { await page.fill('#cirWNum', '999'); await page.press('#cirWNum', 'Enter'); }],
        ['ellipse', t('[data-shape="ellipse"]')],
        ['length', async () => { await page.fill('#cirHNum', '2'); await page.press('#cirHNum', 'Enter'); }],
        ['sphere', t('[data-shape="sphere"]')],
        ['small', () => slide(page, '#cirW', 15)],
        ['down', t('#cirPrev')],
        ['bar', t('#cirProfile [data-layer="2"]')],
        ['filled', t('[data-style="filled"]')],
        ['dome', t('[data-shape="dome"]')],
        ['top', () => slide(page, '#cirLayerRange', 7)],
        ['noGhost', t('#cirGhost')],
        ['noNums', t('#cirNums')],
        ['zoom', t('#cirZoomIn')],
        ['fit', t('#cirFit')],
      ]);
      out.pictures = await canvas();
      const box = await page.$('#cirCanvas').then(e => e.boundingBox());
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(150);
      out.hover = [await fullSig(page), await canvas()];
      await page.mouse.move(box.x - 40, box.y - 40); await page.waitForTimeout(150);
      out.left = await fullSig(page);
      return out;
    },
    mcCoordinates: async (page, base) => {
      await go(page, base, '/minecraft/tools/coordinates');
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const out = await steps(page, [
        ['start', async () => {}],
        ['owX', fill('#crdOw [data-axis="x"]', '-1234.7')],
        ['owZ', fill('#crdOw [data-axis="z"]', '4100')],
        ['neX', fill('#crdNe [data-axis="x"]', '77')],
        ['swap', t('#crdSwap')],
        ['b', fill('#crdB [data-axis="x"]', '900')],
        ['bZ', fill('#crdB [data-axis="z"]', '-3000')],
        ['seed', fill('#crdSeed', '-4172144997902289642')],
        ['textSeed', fill('#crdSeed', 'parchrome')],
        ['pasteF3', fill('#crdPaste', 'XYZ: 120.5 / 70 / -333.2')],
        ['pasteNether', fill('#crdPaste', '/execute in minecraft:the_nether run tp @s 10.5 64.0 -20.3 0 0')],
        ['pasteBad', fill('#crdPaste', 'hello')],
        ['pasteEmpty', fill('#crdPaste', '')],
        ['map', async () => { const b = await page.$('#crdMap').then(e => e.boundingBox()); await page.mouse.click(b.x + b.width * 0.2, b.y + b.height * 0.8); }],
        ['bClear', async () => { await page.fill('#crdB [data-axis="x"]', ''); await page.fill('#crdB [data-axis="z"]', ''); }],
      ]);
      out.map = await pix(page, '#crdMap');
      return out;
    },
    mcBeacon: async (page, base) => {
      await go(page, base, '/minecraft/tools/beacon', 6000);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const settle = () => page.waitForFunction(() => !document.querySelector('#bcnResults[aria-busy]'), null, { timeout: 30000 });
      return steps(page, [
        ['start', async () => {}],
        ['second', t('[data-res="0"]')],
        ['give', t('[data-cmd="give"]')],
        ['place', t('[data-cmd="place"]')],
        ['pos', async () => { await page.fill('#bcnX', '10'); await page.fill('#bcnY', '64'); }],
        ['hex', async () => { await page.fill('#bcnHex', '#3c8'); await settle(); }],
        ['badHex', fill('#bcnHex', '#zz')],
        ['quick', async () => { await tap(page, '[data-quick="cyan"]'); await settle(); }],
        ['max3', async () => { await tap(page, '[data-max="3"]'); await settle(); }],
        ['add', t('[data-add="yellow"]')],
        ['remove', t('[data-own="0"]')],
        ['showOwn', t('#bcnShowOwn')],
        ['clear', t('#bcnClearOwn')],
        ['addAgain', t('[data-add="lime"]')],
        ['use', async () => { await tap(page, '#bcnUse'); await settle(); }],
      ]);
    },
    mcArmor: async (page, base) => {
      await go(page, base, '/minecraft/tools/armor', 3000);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const settle = () => page.waitForFunction(() => !document.querySelector('#armRecipes[aria-busy]'), null, { timeout: 30000 });
      const icons = async () => ({ helmet: await pix(page, 'canvas[data-piece="helmet"]'), wolf: await pix(page, 'canvas[data-piece="wolf"]') });
      const out = await steps(page, [
        ['start', settle],
        ['dye', async () => { await tap(page, '[data-dye="light_blue"]'); await settle(); }],
        ['recipe', async () => { await tap(page, '[data-recipe="1"]'); await settle(); }],
        ['hex', async () => { await page.fill('#armHex', '#a06540'); await settle(); }],
        ['badHex', fill('#armHex', '#qq')],
        ['noHelmet', t('[data-pick="helmet"]')],
        ['horse', t('[data-pick="horse"]')],
        ['v1', t('[data-ver="1"]')],
        ['wolf', t('[data-pick="wolf"]')],
        ['v0', t('[data-ver="0"]')],
        ['name', fill('#armName', "Forest 'Ranger'")],
        ['gold', t('[data-ncolor="gold"]')],
        ['lore', fill('#armLore', 'Worn by\n  the wolves ')],
        ['unb', t('#armUnb')],
        ['hide', t('#armHide')],
        ['v2', t('[data-ver="2"]')],
        ['count', fill('#armCount', '16')],
        ['target', () => page.selectOption('#armTarget', '@a')],
        ['white', t('[data-ncolor=""]')],
        ['none', async () => { for (const p of ['chestplate', 'leggings', 'boots', 'horse']) await tap(page, `[data-pick="${p}"]`); }],
      ]);
      out.icons = await icons();
      return out;
    },
    mcPotion: async (page, base) => {
      await go(page, base, '/minecraft/tools/potion');
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      // typed, then Tab out of the box: the browser's change event, as when a person moves on
      const commit = (sel, v) => async () => { await page.fill(sel, v); await page.press(sel, 'Tab'); };
      const color = (sel, v) => () => slide(page, sel, v);
      return steps(page, [
        ['start', async () => {}],
        ['speed', t('[data-add="speed"]')],
        ['regen', t('[data-add="regeneration"]')],
        ['instant', t('[data-add="instant_health"]')],
        ['up', t('[data-fx="speed"] [data-step="1"]')],
        ['lvl', commit('[data-fx="regeneration"] [data-k="lvl"]', '7')],
        ['time', commit('[data-fx="speed"] [data-k="sec"]', '1:15.5')],
        ['badTime', commit('[data-fx="speed"] [data-k="sec"]', 'abc')],
        ['quick', t('[data-fx="regeneration"] [data-q="480"]')],
        ['inf', t('[data-fx="speed"] [data-q="inf"]')],
        ['splash', t('[data-type="splash_potion"]')],
        ['lingering', t('[data-type="lingering_potion"]')],
        ['arrow', t('[data-type="tipped_arrow"]')],
        ['name', fill('#ptName', 'Potion of "Power"')],
        ['aqua', t('[data-ncolor="aqua"]')],
        ['lore', fill('#ptLore', 'Brewed\nin the Nether')],
        ['count', fill('#ptCount', '3')],
        ['ver1', t('[data-ver="1"]')],
        ['ver0', t('[data-ver="0"]')],
        ['faint', t('[data-parts="faint"]')],
        ['noIcon', t('#ptIcon')],
        ['java', t('[data-out="java"]')],
        ['glowing', t('[data-add="glowing"]')],
        ['bedrock', t('[data-out="bedrock"]')],
        ['target', () => page.selectOption('#ptTarget', '@s')],
        ['cloud', t('[data-out="cloud"]')],
        ['radius', fill('#ptRadius', '7.5')],
        ['secs', fill('#ptCloudSec', '90')],
        ['pcolor', color('#ptPColor', '#ff0088')],
        ['cloudVer2', t('[data-ver="2"]')],
        ['trial', t('[data-add="trial_omen"]')],
        ['pauto', t('#ptPAuto')],
        ['give', t('[data-out="give"]')],
        ['color', color('#ptColor', '#12ab34')],
        ['auto', t('#ptAuto')],
        ['none', t('[data-parts="none"]')],
        ['noAuto', t('#ptAuto')],
        ['bad', t('[data-cat="H"]')],
        ['find', fill('#ptFind', 'po')],
        ['nofind', fill('#ptFind', 'zzz')],
        ['all', async () => { await page.fill('#ptFind', ''); await tap(page, '[data-cat=""]'); }],
        ['remove', t('[data-fx="speed"] [data-remove]')],
        ['down', t('[data-fx="regeneration"] [data-step="-1"]')],
        ['clear', t('#ptClear')],
      ]);
    },
    mcColorCodes: async (page, base) => {
      await go(page, base, '/minecraft/tools/color-codes', 1500);
      const t = sel => () => tap(page, sel);
      const sel = (a, b) => page.$eval('#ccInput', (el, [a, b]) => el.setSelectionRange(a, b), [a, b]);
      const out = await steps(page, [
        ['start', async () => {}],
        ['escaped', t('[data-out="escaped"]')],
        ['amp', t('[data-out="amp"]')],
        ['mini', t('[data-out="mini"]')],
        ['json', t('[data-out="json"]')],
        ['type', () => page.fill('#ccInput', '&cRed &lbold&r plain &#12ab34hex &&amp\n&9second <tag>')],
        ['mini2', t('[data-out="mini"]')],
        ['section', t('[data-out="section"]')],
        ['wrapSel', async () => { await sel(0, 6); await tap(page, '#ccQuick [data-ins="&a"]'); }],
        ['caret', async () => { await sel(3, 3); await tap(page, '#ccQuick [data-ins="&n"]'); }],
        ['reset', async () => { await sel(2, 8); await tap(page, '#ccQuick [data-ins="&r"]'); }],
        ['use', t('#ccColors [data-ins="&d"]')],
        ['useStyle', t('#ccStyles [data-ins="&o"]')],
        ['hex', () => page.$eval('#ccHex', el => {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '#00ffaa');
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        })],
        ['item', t('[data-bg="item"]')],
        ['light', t('[data-bg="light"]')],
      ]);
      // the pictures, without the &k tile and with no magic text in the preview (it is random)
      await page.fill('#ccInput', '&6&lGold &r&7| &aGreen &o&nitalic&r &m&cstruck');
      await tap(page, '[data-bg="chat"]');
      await page.waitForTimeout(300);
      out.preview = await pix(page, '#ccPreview');
      out.tiles = await pix(page, 'canvas[data-tile]:not([data-tile="k"])');
      return out;
    },
    mcTellraw: async (page, base) => {
      await go(page, base, '/minecraft/tools/tellraw', 1500);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const pick = (sel, v) => () => page.selectOption(sel, v);
      const shot = async () => pix(page, '#trCanvas');
      const out = await steps(page, [
        ['start', async () => {}],
        ['pick', t('[data-at="4"]')],
        ['action', pick('[data-f="clickAction"]', 'open_url')],
        ['url', fill('[data-f="clickValue"]', 'https://example.com')],
        ['hover', fill('[data-f="hover"]', 'Go &cthere')],
        ['text', fill('[data-f="text"]', 'Read the rules now')],
        ['style', t('[data-style="bold"]')],
        ['color', t('[data-color="light_purple"]')],
        ['hex', () => slide(page, '[data-f="hex"]', '#33aa77')],
        ['addScore', t('[data-add="score"]')],
        ['who', fill('[data-f="name"]', 'Steve')],
        ['obj', fill('[data-f="objective"]', 'kills')],
        ['addKey', t('[data-add="keybind"]')],
        ['key', pick('[data-f="key"]', 'key.sneak')],
        ['pick1', t('[data-at="2"]')],
        ['sel', pick('[data-f="selector"]', '@a')],
        ['del', t('[data-del="0"]')],
        ['v1', t('[data-ver="1"]')],
        ['v0', t('[data-ver="0"]')],
        ['bedrock', t('[data-ver="3"]')],
        ['title', t('[data-mode="title"]')],
        ['fade', fill('#trIn', '5')],
        ['stay', fill('#trStay', '')],
        ['subtitle', t('[data-mode="subtitle"]')],
        ['actionbar', t('[data-mode="actionbar"]')],
        ['target', pick('#trTarget', '@r')],
        ['v2', t('[data-ver="2"]')],
        ['chat', t('[data-mode="chat"]')],
        ['badJson', async () => { await page.fill('#trJson', '{nope'); await tap(page, '#trImport'); }],
        ['json', async () => { await page.fill('#trJson', '["",{"text":"Hi ","color":"gold","bold":true,"extra":[{"text":"there","italic":true}]},{"selector":"@p"},{"text":"!","clickEvent":{"action":"run_command","value":"/say"},"hoverEvent":{"action":"show_text","contents":"tip"}}]'); await tap(page, '#trImport'); }],
        ['empty', async () => { await page.fill('#trJson', '""'); await tap(page, '#trImport'); }],
      ]);
      await page.fill('#trJson', '[{"text":"Hover me please","color":"aqua","hoverEvent":{"action":"show_text","contents":"A tip"}}]');
      await tap(page, '#trImport');
      await page.waitForTimeout(200);
      out.screen = await shot();
      const box = await page.$eval('#trCanvas', el => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
      out.hovers = [];
      for (const [fx, fy] of [[0.05, 0.6], [0.1, 0.62], [0.15, 0.64], [0.2, 0.66]]) {
        await page.mouse.move(box[0] + box[2] * fx, box[1] + box[3] * fy);
        await page.waitForTimeout(60);
        out.hovers.push(await shot());
      }
      await page.mouse.move(0, 0);
      return out;
    },
    mcBook: async (page, base) => {
      await go(page, base, '/minecraft/tools/book', 1500);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const pick = (sel, v) => () => page.selectOption(sel, v);
      // a click on the book at book pixels (bx, by); g is the book's scale
      const at = (bx, by) => async () => {
        const b = await page.$eval('#bkCanvas', el => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width]; });
        const g = b[2] / 192;
        await page.mouse.click(b[0] + bx * g, b[1] + by * g);
        await page.mouse.move(0, 0);
      };
      const box = await page.$eval('#bkCanvas', el => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width]; });
      const hovers = [];
      for (let i = 0; i < 12; i++) {
        await page.mouse.move(box[0] + 50 * box[2] / 192, box[1] + (34 + i * 9) * box[2] / 192);
        await page.waitForTimeout(60);
        hovers.push(await pix(page, '#bkCanvas'));
      }
      await page.mouse.move(0, 0);
      const out = await steps(page, [
        ['start', async () => {}],
        ['row6', at(40, 30 + 6 * 9 + 4)],
        ['row5', at(40, 30 + 5 * 9 + 4)],
        ['row7', at(40, 30 + 7 * 9 + 4)],
        ['fwd', at(127, 165)],
        ['back', at(54, 165)],
        ['fwd2', at(127, 165)],
        ['row6b', at(40, 30 + 6 * 9 + 4)],
        ['row0', at(40, 34)],
        ['tab2', t('#bkPages [data-page="1"]')],
        ['text', fill('[data-f="text"]', 'Rules of the land\n\n')],
        ['add', t('#bkPages [data-page="add"]')],
        ['type', fill('[data-f="text"]', 'A third page that is long enough to wrap onto more lines in the book preview, and then some more words so it wraps again and again.')],
        ['addPart', t('[data-add="text"]')],
        ['link', pick('[data-f="clickAction"]', 'change_page')],
        ['linkTo', fill('[data-f="clickValue"]', '9')],
        ['tab1', t('#bkPages [data-page="0"]')],
        ['del', t('#bkDel')],
        ['title', fill('#bkTitle', 'A very long book title')],
        ['author', fill('#bkAuthor', '')],
        ['gen', pick('#bkGen', '2')],
        ['target', pick('#bkTarget', '@a')],
        ['v1', t('[data-ver="1"]')],
        ['v0', t('[data-ver="0"]')],
        ['bedrock', t('[data-ver="3"]')],
        ['v2', t('[data-ver="2"]')],
      ]);
      out.book = await pix(page, '#bkCanvas');
      out.hovers = hovers;
      await page.mouse.move(0, 0);
      return out;
    },
    mcSign: async (page, base) => {
      await go(page, base, '/minecraft/tools/sign', 1500);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const pick = (sel, v) => () => page.selectOption(sel, v);
      const shots = async () => [await pix(page, '#sgnFront'), await pix(page, '#sgnBack')];
      const out = await steps(page, [
        ['start', async () => {}],
        ['line1', fill('#sgnLines [data-line="0"][data-k="text"]', 'A much longer first line here')],
        ['bold2', t('#sgnLines [data-line="2"][data-k="bold"]')],
        ['ital3', t('#sgnLines [data-line="3"][data-k="italic"]')],
        ['cmd', fill('#sgnLines [data-line="1"][data-k="cmd"]', 'say hi')],
        ['dye', t('[data-dye="light_blue"]')],
        ['glow', t('#sgnGlow')],
        ['wax', t('#sgnWax')],
        ['wood', t('[data-wood="cherry"]')],
        ['hanging', t('[data-kind="hanging"]')],
        ['backOn', t('#sgnBackOn')],
        ['flip', t('#sgnCard')],
        ['backLine', fill('#sgnLines [data-line="0"][data-k="text"]', 'Bye')],
        ['backDye', t('[data-dye="black"]')],
        ['backGlow', t('#sgnGlow')],
        ['sideFront', t('[data-side="front"]')],
        ['place', t('[data-out="place"]')],
        ['x', fill('#sgnX', '10')],
        ['z', fill('#sgnZ', '-4')],
        ['rot', () => slide(page, '#sgnRot', '3')],
        ['wall', t('[data-mount="wall"]')],
        ['face', t('[data-face="west"]')],
        ['data', t('[data-out="data"]')],
        ['v2', t('[data-ver="2"]')],
        ['v1', t('[data-ver="1"]')],
        ['sign', t('[data-kind="sign"]')],
        ['give', t('[data-out="give"]')],
        ['target', pick('#sgnTarget', '@a')],
        ['v3', t('[data-ver="3"]')],
        ['pale', t('[data-wood="pale_oak"]')],
        ['v0', t('[data-ver="0"]')],
      ]);
      out.boards = await shots();
      return out;
    },
    mcMotd: async (page, base) => {
      await go(page, base, '/minecraft/tools/motd', 1500);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const caret = (sel, a, b) => () => page.$eval(sel, (el, r) => { el.focus(); el.setSelectionRange(r[0], r[1]); }, [a, b]);
      const out = await steps(page, [
        ['start', async () => {}],
        ['l1', fill('#motdL1', '&cHello &lthere')],
        ['caret', caret('#motdL1', 2, 7)],
        ['quickA', t('#motdQuick [data-ins="&a"]')],
        ['quickR', t('#motdQuick [data-ins="&r"]')],
        ['centre1', t('[data-centre="motdL1"]')],
        ['focus2', caret('#motdL2', 0, 0)],
        ['quickN', t('#motdQuick [data-ins="&n"]')],
        ['long', fill('#motdL2', 'This second line is far too long to fit in the server list at all, really')],
        ['g1', () => slide(page, '#motdG1', '#00aaff')],
        ['gb', t('#motdGBold')],
        ['grad', async () => { await caret('#motdL1', 0, 0)(); await tap(page, '#motdGrad'); }],
        ['amp', t('[data-out="amp"]')],
        ['mini', t('[data-out="mini"]')],
        ['props', t('[data-out="props"]')],
        ['name', fill('#motdName', '')],
        ['on', fill('#motdOn', '3')],
        ['max', fill('#motdMax', '')],
        ['ping2', t('[data-ping="2"]')],
        ['short', fill('#motdL2', '&#33cc99Hex &bline')],
        ['centre2', t('[data-centre="motdL2"]')],
      ]);
      out.row = await pix(page, '#motdCanvas');
      return out;
    },
    mcEnchant: async (page, base) => {
      await go(page, base, '/minecraft/tools/enchanted-item', 1000);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const commit = (sel, v) => async () => { await page.fill(sel, v); await page.press(sel, 'Tab'); };
      const pick = (sel, v) => () => page.selectOption(sel, v);
      const out = await steps(page, [
        ['start', async () => {}],
        ['sharp', t('[data-ench="sharpness"] input[type=checkbox]')],
        ['lvl', commit('[data-ench="looting"] input[type=number]', '7')],
        ['lvlBad', commit('[data-ench="sharpness"] input[type=number]', '')],
        ['unSharp', t('[data-ench="sharpness"] input[type=checkbox]')],
        ['max', t('#enMax')],
        ['255', t('#en255')],
        ['mat', t('[data-mat="netherite"]')],
        ['boots', t('[data-type="boots"]')],
        ['leather', t('[data-mat="leather"]')],
        ['helmet', t('[data-type="helmet"]')],
        ['all', t('#enAll')],
        ['addOdd', t('[data-ench="sharpness"] input[type=checkbox]')],
        ['bow', t('[data-type="bow"]')],
        ['unAll', t('#enAll')],
        ['book', t('[data-type="enchanted_book"]')],
        ['bookEnch', t('[data-ench="mending"] input[type=checkbox]')],
        ['tabName', t('#enTabName')],
        ['name', fill('#enName', 'God Book')],
        ['color', t('[data-color="gold"]')],
        ['bold', t('#enBold')],
        ['lore', fill('#enLore', 'Line one\n\n  Line two ')],
        ['tabAttr', t('#enTabAttr')],
        ['attr', t('[data-attr="max_health"] input[type=checkbox]')],
        ['attrAmt', fill('[data-attr="scale"] input[type=number]', '-0.5')],
        ['slot', pick('#enSlot', 'feet')],
        ['sword', t('[data-type="sword"]')],
        ['keyTab', async () => { await page.focus('#enTabAttr'); await page.keyboard.press('ArrowRight'); }],
        ['target', fill('#enTarget', ' Steve ')],
        ['count', fill('#enCount', '99')],
        ['unb', t('#enUnb')],
        ['hideE', t('#enHideEnch')],
        ['hideAll', t('#enHideAll')],
        ['v1', t('[data-ver="1"]')],
        ['v0', t('[data-ver="0"]')],
        ['unHideAll', t('#enHideAll')],
        ['v2', t('[data-ver="2"]')],
        ['spear', t('[data-type="spear"]')],
        ['copper', t('[data-mat="copper"]')],
        ['v1b', t('[data-ver="1"]')],
        ['head', t('[data-type="player_head"]')],
        ['owner', async () => { await page.fill('#enOwner', 'No tch!'); await page.waitForTimeout(300); }],
        ['attrClear', async () => { await tap(page, '#enTabAttr'); await tap(page, '#enAttrClear'); }],
        ['clear', async () => { await tap(page, '#enTabEnch'); await tap(page, '#enClear'); }],
      ]);
      return out;
    },
    mcFirework: async (page, base) => {
      await go(page, base, '/minecraft/tools/firework', 1000);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const commit = (sel, v) => async () => { await page.fill(sel, v); await page.press(sel, 'Tab'); };
      const pick = (sel, v) => () => page.selectOption(sel, v);
      const icons = async () => page.$$eval('canvas[data-star], canvas[data-creeper]', cs => cs.map(c => { try { return c.width + 'x' + c.height + ':' + c.toDataURL().length; } catch (e) { return 'x'; } }).join(','));
      const out = await steps(page, [
        ['start', async () => {}],
        ['shape', t('[data-shape="creeper"]')],
        ['dye', t('#fwkColors [data-dye="blue"]')],
        ['undye', t('#fwkColors [data-dye="red"]')],
        ['custom', () => slide(page, '#fwkCustom', '#123456')],
        ['uncustom', t('#fwkColors [data-custom]')],
        ['custom2', () => slide(page, '#fwkCustom', '#654321')],
        ['fade', t('#fwkFade [data-dye="lime"]')],
        ['fadeCustom', () => slide(page, '#fwkFadeCustom', '#ff00ff')],
        ['trail', t('#fwkTrail')],
        ['twinkle', t('#fwkTwinkle')],
        ['add', t('[data-tab="add"]')],
        ['star', t('[data-shape="star"]')],
        ['many', async () => { for (const d of ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray']) await tap(page, '#fwkColors [data-dye="' + d + '"]'); }],
        ['add3', t('[data-tab="add"]')],
        ['tab0', t('[data-tab="0"]')],
        ['tab2', t('[data-tab="2"]')],
        ['remove', t('#fwkRemove')],
        ['flight3', t('[data-flight="3"]')],
        ['flightNum', commit('#fwkFlightNum', '200')],
        ['flightBad', commit('#fwkFlightNum', '')],
        ['name', fill('#fwkName', 'Big One')],
        ['ncolor', t('[data-ncolor="gold"]')],
        ['lore', fill('#fwkLore', 'Boom\n  twice ')],
        ['count', fill('#fwkCount', '5')],
        ['target', pick('#fwkTarget', '@r')],
        ['starOut', t('[data-out="star"]')],
        ['v1', t('[data-ver="1"]')],
        ['v0', t('[data-ver="0"]')],
        ['summon', t('[data-out="summon"]')],
        ['pos', fill('#fwkPos', '0 100 0')],
        ['now', t('[data-burst="now"]')],
        ['v2', t('[data-ver="2"]')],
        ['rocket', t('[data-out="rocket"]')],
        ['replay', t('#fwkReplay')],
      ]);
      out.icons = await icons();
      return out;
    },
    mcBanner: async (page, base) => {
      await go(page, base, '/minecraft/tools/banner', 1200);
      const t = sel => () => tap(page, sel);
      const fill = (sel, v) => () => page.fill(sel, v);
      const pick = (sel, v) => () => page.selectOption(sel, v);
      const thumbs = async () => page.$$eval('#bnLayers canvas, #bnSteps canvas, #bnStarters canvas, #bnGrid canvas', cs => cs.map(c => { try { return c.width + 'x' + c.height + ':' + c.toDataURL().length; } catch (e) { return 'x'; } }).join(','));
      const big = async () => { const out = {}; for (const s of ['#bnCanvas', '#bnMini']) out[s] = await pix(page, s); return out; };
      const out = await steps(page, [
        ['start', async () => {}],
        ['starter', t('[data-starter="7"]')],
        ['ocean', t('[data-starter="6"]')],
        ['v0', t('#bnVer [data-ver="0"]')],
        ['v2', t('#bnVer [data-ver="2"]')],
        ['shield', t('#bnKind [data-kind="shield"]')],
        ['base', t('#bnBase [data-color="black"]')],
        ['color', t('#bnColor [data-color="red"]')],
        ['add', t('#bnGrid [data-p="cross"]')],
        ['add2', t('#bnGridItem [data-p="flow"]')],
        ['sel', t('#bnLayers [data-i="1"] .bn-layer-pick')],
        ['editColor', t('#bnColor [data-color="lime"]')],
        ['editPat', t('#bnGrid [data-p="border"]')],
        ['up', t('#bnLayers [data-i="1"] [data-act="up"]')],
        ['down', t('#bnLayers [data-i="0"] [data-act="down"]')],
        // The old page's shared copy handler also caught Done (a .mch-copy button) and relabelled it
        // "Press Ctrl+C" / "Copy". The rebuild leaves Done alone; put the label back so the rest compares.
        ['done', async () => { await tap(page, '#bnDone'); await page.waitForTimeout(100); await page.$eval('#bnDone span', e => { e.textContent = 'Done'; }); }],
        ['many', async () => { for (const p of ['circle', 'rhombus', 'bricks', 'skull', 'gradient', 'stripe_top', 'cross', 'border', 'flower', 'globe', 'piglin', 'mojang']) await tap(page, '[data-p="' + p + '"]'); }],
        ['full', t('#bnGrid [data-p="cross"]')],
        ['del', t('#bnLayers [data-i="3"] [data-act="del"]')],
        ['v1', t('#bnVer [data-ver="1"]')],
        ['banner', t('#bnKind [data-kind="banner"]')],
        ['name', fill('#bnName', 'Clan \'Flag\'')],
        ['lore', fill('#bnLore', 'Hoist\n  it high ')],
        ['target', pick('#bnTarget', '@a')],
        ['sel2', t('#bnLayers [data-i="2"] .bn-layer-pick')],
        ['delSel', t('#bnLayers [data-i="2"] [data-act="del"]')],
        ['clear', t('#bnClear')],
        ['white', t('#bnBase [data-color="white"]')],
        ['add3', t('#bnGrid [data-p="circle"]')],
      ], big);
      out.thumbs = await thumbs();
      out.hash = await page.evaluate(() => location.hash);
      return out;
    },
    mcSkinEditor: async (page, base) => {
      await go(page, base, '/minecraft/tools/skin-editor', 1500);
      const t = sel => () => tap(page, sel);
      const pick = (sel, v) => () => page.selectOption(sel, v);
      const key = k => () => page.keyboard.press(k);
      // a skin pixel on the sheet, in page coordinates
      const xy = async (x, y) => { await page.$eval('#skeSheet', el => el.scrollIntoView({ block: 'center' })); const b = await page.$eval('#skeSheet', el => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width]; }); return [b[0] + (x + 0.5) * b[2] / 64, b[1] + (y + 0.5) * b[2] / 64]; };
      const dot = (x, y) => async () => { const p = await xy(x, y); await page.mouse.move(p[0], p[1]); await page.mouse.down(); await page.mouse.up(); };
      const hover = (x, y) => async () => { const p = await xy(x, y); await page.mouse.move(p[0], p[1]); };
      const stroke = (a, b) => async () => { const p = await xy(a[0], a[1]), q = await xy(b[0], b[1]); await page.mouse.move(p[0], p[1]); await page.mouse.down(); await page.mouse.move(q[0], q[1], { steps: 2 }); await page.mouse.up(); };
      const sheet = () => pix(page, '#skeSheet');
      return steps(page, [
        ['start', async () => {}],
        ['hover', hover(12, 12)],
        ['pencil', dot(10, 10)],
        ['stroke', stroke([20, 20], [27, 20])],
        ['undo', t('#skeUndo')],
        ['redo', t('#skeRedo')],
        ['mirror', t('#skeMirror')],
        ['hoverArm', hover(45, 25)],
        ['armDot', dot(45, 25)],
        ['palTab', t('#skePalTabs [data-pal="Skin"]')],
        ['swatch', t('#skePal [data-c="#c68642"]')],
        ['fill', t('#skeTools [data-tool="fill"]')],
        ['fillDot', dot(12, 12)],
        ['eraser', t('#skeTools [data-tool="eraser"]')],
        ['erase', dot(9, 9)],
        ['swatch2', t('#skePal [data-c="#8d5524"]')],
        ['darken', t('#skeTools [data-tool="darken"]')],
        ['darkDot', dot(21, 25)],
        ['lighten', t('#skeTools [data-tool="lighten"]')],
        ['lightDot', dot(21, 26)],
        ['picker', t('#skeTools [data-tool="picker"]')],
        ['pickDot', dot(44, 10)],
        ['color', () => slide(page, '#skeColor', '#aa2244')],
        ['base', t('#skeLayer [data-layer="base"]')],
        ['overDot', dot(40, 10)],
        ['over', t('#skeLayer [data-layer="over"]')],
        ['overDot2', dot(40, 10)],
        ['both', t('#skeLayer [data-layer="both"]')],
        ['part', pick('#skePart', 'rarm')],
        ['partDot', dot(5, 25)],
        ['part0', pick('#skePart', '')],
        ['slim', t('#skeModel [data-model="slim"]')],
        ['def', t('#skeDefaults [data-def="alex"]')],
        ['grid', t('#skeGrid')],
        ['bad', async () => { await page.fill('#skeName', 'ab'); await tap(page, '.mch-skin-go'); }],
        ['player', async () => { await page.fill('#skeName', 'Notch'); await tap(page, '.mch-skin-go'); await page.waitForTimeout(500); }],
        ['classic', t('#skeModel [data-model="classic"]')],
        ['def2', t('#skeDefaults [data-def="zuri"]')],
        ['blank', t('#skeClear')],
        ['keys', async () => { await page.evaluate(() => document.activeElement && document.activeElement.blur()); await page.keyboard.press('g'); await page.keyboard.press('m'); }],
        ['keyUndo', key('Control+z')],
        ['keyRedo', key('Control+Shift+Z')],
        ['keyE', key('e')],
      ], sheet);
    },
    mcSkinLookup: async (page, base) => {
      await go(page, base, '/minecraft/tools/skin-lookup', 1500);
      const t = sel => () => tap(page, sel);
      const look = n => async () => { await page.fill('#skinInput', n); await page.$eval('#skinForm', f => f.requestSubmit()); await page.waitForTimeout(300); };
      return steps(page, [
        ['start', async () => {}],
        ['ver1', t('#skinVer [data-ver="1"]')],
        ['ver0', t('#skinVer [data-ver="0"]')],
        ['jeb', t('.mch-skin-picks [data-player="jeb_"]')],
        ['dream', t('.mch-skin-picks [data-player="Dream"]')],
        ['ver2', t('#skinVer [data-ver="2"]')],
        ['typed', look('dinnerbone')],
        ['bad', look('a')],
        ['nobody', look('nobody_here')],
        ['offline', look('Offline')],
        ['notch', look('Notch')],
        ['copy', t('#skinCmd')],
        ['copyId', t('#skinUuids li:nth-child(3) .mch-copy')],
      ]);
    },
    mcSeedMap: async (page, base) => {
      await go(page, base, '/minecraft/tools/seed-map#seed=12345&v=1.21.4&dim=overworld&x=0&z=0&zoom=-1', 4000);
      const settle = fn => async () => { await fn(); await page.waitForTimeout(2500); };
      const t = sel => settle(() => tap(page, sel));
      const tiles = () => page.evaluate(() => {
        let h = 0;
        for (const c of document.querySelectorAll('#smMap canvas')) { const u = c.toDataURL(); for (let i = 0; i < u.length; i += 7) h = (Math.imul(h, 31) + u.charCodeAt(i)) | 0; }
        return document.querySelectorAll('#smMap canvas').length + ':' + h + ' ' + location.hash;
      });
      return steps(page, [
        ['start', async () => {}],
        ['seed', settle(async () => { await page.fill('#smSeed', 'hello'); await page.press('#smSeed', 'Enter'); })],
        ['ver', settle(() => page.selectOption('#smVer', '1.19.2'))],
        ['slime', t('#smShow [data-k="slime"]')],
        ['village', t('#smShow [data-k="0:5"]')],
        ['ruins', t('#smShow [data-k="0:6"]')],
        ['go', settle(async () => { await page.fill('#smX', '1000'); await page.fill('#smZ', '-500'); await page.$eval('#smGo', f => f.requestSubmit()); })],
        ['hover', settle(async () => { const b = await page.$eval('#smMap', el => { el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); return [r.left + r.width / 3, r.top + r.height / 3]; }); await page.mouse.move(b[0], b[1]); await page.mouse.move(b[0] + 3, b[1] + 2); })],
        ['nether', t('#smDim [data-dim="nether"]')],
        ['end', t('#smDim [data-dim="end"]')],
        ['over', t('#smDim [data-dim="overworld"]')],
        ['pin', settle(async () => { const n = await page.$$eval('.sm-pin', ps => ps.length); if (n) await page.$eval('.sm-pin', p => p.dispatchEvent(new MouseEvent('click', { bubbles: true }))); })],
        ['random', t('#smRandom')],
        ['seedNum', settle(async () => { await page.fill('#smSeed', '-42'); await page.$eval('#smSeed', e => e.blur()); })],
      ], tiles);
    },
    mcMob: async (page, base) => {
      await go(page, base, '/minecraft/tools/mob', 2500);
      // tap only when it's there, so one missing control doesn't stop the run (both sites run the same steps)
      const t = sel => async () => { if (await page.$(sel)) await tap(page, sel); };
      const sel = (css, v) => async () => { if (await page.$(css)) await page.selectOption(css, v); };
      const fill = (css, v) => async () => { if (await page.$(css)) { await page.fill(css, v); await page.$eval(css, e => e.dispatchEvent(new Event('change', { bubbles: true }))); } };
      return steps(page, [
        ['start', async () => {}],
        ['open', t('#mtPickToggle')],
        ['filter', t('#mobFilt [data-grp="hostile"]')],
        ['find', async () => { await page.fill('#mobFind', 'cree'); }],
        ['creeper', t('#mobList [data-mob="creeper"]')],
        ['powered', t('#mobOpts [data-opt="powered"]')],
        ['fuse', fill('#mobOpts [data-opt="Fuse"]', '60')],
        ['name', async () => { await page.fill('#mobName', 'Boom'); }],
        ['nameFmt', t('#mobNameFmt [data-fmt="bold"]')],
        ['flag', t('[data-flag="NoAI"]')],
        ['stats', t('#mtTabSt')],
        ['attr', async () => { const b = await page.$('#mobAttrs input[type="checkbox"]'); if (b) await b.click(); }],
        ['gear', t('#mtTabGr')],
        ['slot', t('#mobDoll [data-slot="head"]')],
        ['item', async () => { const b = await page.$$('#mobPick [data-item]'); if (b[2]) await b[2].click(); }],
        ['ench', async () => { const b = await page.$('#mobEnList input[type="checkbox"]'); if (b) await b.click(); }],
        ['fx', t('#mtTabFx')],
        ['fxAdd', sel('#mobFxAdd', 'speed')],
        ['ver2', sel('#mobVerSel', '2')],
        ['ver0', sel('#mobVerSel', '0')],
        ['egg', t('#mobOut [data-out="egg"]')],
        ['spawner', t('#mobOut [data-out="spawner"]')],
        ['bedrock', t('#mobOut [data-out="bedrock"]')],
        ['summon', t('#mobOut [data-out="summon"]')],
        ['ver3', sel('#mobVerSel', '3')],
        ['rider', t('#mobRiderAdd')],
        ['riderDone', t('#mtRiderDone')],
        ['villager', async () => { await tap(page, '#mtPickToggle'); await page.fill('#mobFind', ''); await tap(page, '#mobFilt [data-grp=""]'); await tap(page, '#mobList [data-mob="villager"]'); }],
        ['det', t('#mtTabDet')],
        ['copy', t('#mobCopy')],
        ['reset', async () => { await tap(page, '#mtReset'); await tap(page, '#mtReset'); }],
      ]);
    },
    mcLobby: async (page, base) => {
      // still motion and a seeded Math.random, so the Piglin's picks are the same on both sites
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(() => {
        // a constant until reseeded, so the article order doesn't hang on how many numbers each site drew at load
        let s = 0;
        window.__reseed = n => { s = n; };
        Math.random = () => (s ? (s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 4294967296 : 0.5);
      });
      const reseed = n => page.evaluate(n => window.__reseed(n), n);
      await go(page, base, '/minecraft/', 2500);
      const t = sel => () => tap(page, sel);
      const wait = ms => () => page.waitForTimeout(ms);
      const hover = sel => async () => { await page.$eval(sel, el => el.scrollIntoView({ block: 'center' })); await page.hover(sel); await page.waitForTimeout(300); };
      return steps(page, [
        ['start', async () => {}],
        ['face', async () => { await tap(page, '#mlFace'); await page.waitForTimeout(400); }],
        ['throw', async () => { await reseed(7); await tap(page, '#mlThrow'); await page.waitForTimeout(4500); }],
        ['world4', t('.sw-list .sw-row:nth-child(4)')],
        ['warped', wait(2000)],
        ['search', async () => { await page.fill('.mcs-search input', 'parkour'); await page.waitForTimeout(2000); }],
        ['none', async () => { await page.fill('.mcs-search input', 'zzzz'); }],
        ['clear', async () => { await page.fill('.mcs-search input', ''); await page.waitForTimeout(2000); }],
        ['down', async () => { await page.focus('.sw-row.is-on'); await page.keyboard.press('ArrowDown'); await page.waitForTimeout(2000); }],
        ['random', async () => { await reseed(9); await tap(page, '.sw-random'); await page.waitForTimeout(2000); }],
        ['keyRow', hover('#mlMap .mkg-row[href]')],
        ['mark', hover('#mlMarks .mk:nth-child(3)')],
        ['off', async () => { await page.mouse.move(2, 2); }],
        ['year', async () => { await page.$eval('#tlChart', el => el.scrollIntoView({ block: 'center' })); await tap(page, '#tlChart .mch-tl-blk[data-i="3"]'); }],
        ['home', async () => { await page.focus('#tlChart'); await page.keyboard.press('Home'); }],
        ['right', async () => { await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); }],
        ['end', async () => { await page.keyboard.press('End'); }],
        ['cmd', t('#homeCmdList li:first-child')],
        ['cmdClose', async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(300); }],
        ['faq', t('.qa-item:nth-child(2) summary')],
        ['faq2', t('.qa-item:nth-child(3) summary')],
        ['notes', async () => { await tap(page, '.ml-ver-notes'); await page.waitForTimeout(500); }],
      ]);
    },
    mcCommands: listRun('/minecraft/java/commands', 'cmdFind', 'cmdChips', 'cmd', (page, t) => [
      ['open', t('#cmdGroups .mch-term-name')],
      ['close', async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(300); }],
      ['open2', t('#cmdGroups section:nth-of-type(2) .mch-term-name')],
      ['tapOut', async () => { await page.mouse.click(5, 5); await page.waitForTimeout(300); }],
    ]),
    mcResourcePacks: listRun('/minecraft/java/resource-packs', 'packFind', 'packChips', 'pack'),
    mcShaders: listRun('/minecraft/java/shaders', 'shFind', 'shChips', 'sh'),
    mcMods: listRun('/minecraft/java/mods', 'mpFind', 'mpChips', 'mp', (page, t) => [
      ['tab2', t('.mch-tabs .mch-tab:nth-child(2)')],
      ['tab4', t('.mch-tabs .mch-tab:nth-child(4)')],
      ['keyTab', async () => { await page.focus('.mch-tabs .mch-tab[aria-selected="true"]'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(800); }],
    ]),
    mcDataPacks: async (page, base) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await go(page, base, '/minecraft/java/data-packs', 2000);
      const t = sel => async () => { if (await page.$(sel)) await tap(page, sel); };
      return steps(page, [
        ['start', async () => {}],
        ['old', t('#tab-in-old')],
        ['srv', t('#tab-in-srv')],
        ['keys', async () => { await page.focus('#tab-in-srv'); await page.keyboard.press('ArrowLeft'); }],
        ['new', t('#tab-in-new')],
        ['tab2', t('.mch-tabs .mch-tab:nth-child(2)')],
        ['cmd', t('.mch-term-row .mch-term-name')],
        ['close', t('#cmdModal .cmd-modal-close')],
        ['faq', t('details summary')],
      ], outside(page));
    },
    mcSeeds: listRun('/minecraft/java/seeds', 'seedFind', 'seedChips', 'seed', (page, t) => [
      ['list', t('#seedView [data-view="list"]')],
      ['grid', t('#seedView [data-view="grid"]')],
      ['next', t('.mch-sfeat-arrow[data-step="1"]')],
      ['prev', t('.mch-sfeat-arrow[data-step="-1"]')],
      ['thumb3', t('.mch-sfeat-thumb:nth-child(3)')],
      ['big', async () => { await tap(page, '#sfeatStage'); await page.waitForTimeout(400); }],
      ['bigNext', async () => { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300); }],
      ['bigShut', async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(400); }],
      ['shots', async () => { await tap(page, '.mch-scard-shot'); await page.waitForTimeout(400); }],
      ['shotsShut', async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(400); }],
      ['random', async () => { await page.evaluate(() => { Math.random = () => 0.37; }); await tap(page, '#seedRandom'); await page.waitForTimeout(600); }],
    ]),
    mcWorlds: listRun('/minecraft/java/worlds', 'worldFind', 'worldChips', 'world', (page, t) => [
      ['mac', t('#worldInstall [data-os="mac"]')],
      ['linux', t('#worldInstall [data-os="linux"]')],
      ['win', t('#worldInstall [data-os="win"]')],
      ['shots', async () => { if (await page.$('.mch-scard-shot')) { await tap(page, '.mch-scard-shot'); await page.waitForTimeout(400); } }],
      ['shotsShut', async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(400); }],
    ]),
    mcHcpc: async (page, base) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await go(page, base, '/minecraft/java/hcpc', 2000);
      const t = sel => async () => { if (await page.$(sel)) await tap(page, sel); };
      return steps(page, [
        ['start', async () => {}],
        ['right', t('.hcpc-arrow.right')],
        ['right2', t('.hcpc-arrow.right')],
        ['left', t('.hcpc-arrow.left')],
        ['dot5', t('.hcpc-dot:nth-of-type(5)')],
        ['wrap', t('.hcpc-arrow.right')],
        ['split', t('.hcpc-dl-split')],
        ['pick', t('.hcpc-dropdown a:nth-child(2)')],
        ['split2', t('.hcpc-dl-split')],
        ['away', async () => { await page.mouse.click(5, 5); await page.waitForTimeout(200); }],
        ['copy', t('.hcpc-copy-btn')],
        ['slide', async () => { await tap(page, '.hcpc-slide'); await page.waitForTimeout(400); }],
        ['slideNext', async () => { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300); }],
        ['slideShut', async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(400); }],
      ], outside(page));
    },
    mcHubs: async (page, base) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const out = {};
      for (const path of ['/minecraft/tools/', '/minecraft/java/']) {
        await go(page, base, path, 2000);
        out[path] = await page.evaluate(() => document.querySelector('.coc-main')?.innerText.slice(0, 4000));
        const news = await page.$('.vt-log-row, .mch-news-more, [data-news-more]');
        out[path + ':news'] = !!news;
      }
      return out;
    },
  };
}
