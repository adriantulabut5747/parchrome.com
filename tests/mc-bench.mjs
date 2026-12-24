// node tests/mc-bench.mjs [address] [page,page] : uses fourteen of the Minecraft tools the way a visitor does and checks what comes
// out (steps, dyes, commands, shared links, painted pixels, structures). Needs a running site (npm run dev, or npm run preview)
// and Chrome (CHROMIUM_PATH). The other five tools on the same bench: tests/mc-tools.mjs. What the nine tools after the Book must
// give is in mc-bench.json: the same commands their old pages gave for the same choices.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:5173', pick = process.argv[3]?.split(',');
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const open = async more => {
  const c = await b.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce', ...more });
  await c.route(u => u.origin !== new URL(base).origin && !/fonts\.g/.test(u.hostname), r => r.abort());
  return c;
};
const c = await open({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
const ph = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const copied = p => p.evaluate(() => navigator.clipboard.readText());
const cmd = p => p.$eval('.mb-codebox input', e => e.value);
// what each run must end with: read through against each version's command format (Dec 23 2026), not pasted into the game
const WANT = {
  anvil: {
    at5: 'Too expensive. Every order needs a step of 40 levels or more, and Survival doesn’t allow that. Take a book off, or use an item that was on an anvil fewer times.',
    all: '66 in 7',
  },
  anvilPhone: {
    after: '38 levels\nSee the steps',
  },
  armor: {
    0: '/give @s minecraft:leather_boots{display:{color:16746496,Name:\'{"text":"Bob\\\'s","italic":false}\'},Unbreakable:1b}',
    1: '/give @s minecraft:leather_boots[dyed_color={rgb:16746496},unbreakable={},custom_name=\'{"text":"Bob\\\'s","italic":false}\']',
    2: '/give @s minecraft:leather_boots[dyed_color=16746496,unbreakable={},custom_name={"text":"Bob\'s","italic":false}]',
    best: '7 dyes 99%',
  },
  beacon: {
    turq: ['Cyan: 81% match', 'White, Cyan: 90% match', 'White, Lime, Light Blue: 92% match'],
    shown: 'A beacon with, from the bottom up: Cyan',
    n: 1,
  },
  banner: {
    0: '/give @p shield{BlockEntityTag:{Base:5,Patterns:[{Pattern:"cre",Color:15}]}} tiles 40',
    1: '/give @p shield[base_color=lime,banner_patterns=[{pattern:creeper,color:black}]] tiles 42',
    start: '/give @p orange_banner[banner_patterns=[{pattern:gradient,color:magenta},{pattern:gradient_up,color:yellow},{pattern:triangle_bottom,color:black}]]',
    two: '/give @p white_banner[banner_patterns=[{pattern:cross,color:lime},{pattern:creeper,color:lime}]]',
    shield: '/give @p shield[base_color=white,banner_patterns=[{pattern:creeper,color:lime}]]',
    file: 'lime-shield-parchrome.png',
  },
  book: {
    styled: '/give @p minecraft:written_book[written_book_content={title:"Server Guide",author:"Steve",pages:[["",{text:"Hello ",color:"dark_purple",bold:true},{text:"world",color:"dark_red"}],["",{text:"Rules\\n\\n",bold:true},"1. Be kind in chat.\\n2. No griefing.\\n3. Have fun.\\n\\n",{text:"Back to the start",color:"blue",underlined:true,click_event:{action:"change_page",page:1}}]]}]',
    linked: '/give @p minecraft:written_book[written_book_content={title:"Server Guide",author:"Steve",pages:[["",{text:"Hello ",color:"dark_purple",bold:true},{text:"world",color:"blue",underlined:true,click_event:{action:"open_url",url:"https://parchrome.com"},hover_event:{action:"show_text",value:"Our site"}}],["",{text:"Rules\\n\\n",bold:true},"1. Be kind in chat.\\n2. No griefing.\\n3. Have fun.\\n\\n",{text:"Back to the start",color:"blue",underlined:true,click_event:{action:"change_page",page:1}}]]}]',
    after: '/give @p minecraft:written_book[written_book_content={title:"Server Guide",author:"Steve",pages:[["",{text:"Hello ",color:"dark_purple",bold:true},{text:"world",color:"blue",underlined:true,click_event:{action:"open_url",url:"https://parchrome.com"},hover_event:{action:"show_text",value:"Our site"}}," again"],["",{text:"Rules\\n\\n",bold:true},"1. Be kind in chat.\\n2. No griefing.\\n3. Have fun.\\n\\n",{text:"Back to the start",color:"blue",underlined:true,click_event:{action:"change_page",page:1}}]]}]',
    pen: '/give @p minecraft:written_book[written_book_content={title:"Server Guide",author:"Steve",pages:[["",{text:"X",color:"dark_purple",bold:true,italic:true},{text:"Hello ",color:"dark_purple",bold:true},{text:"world",color:"blue",underlined:true,click_event:{action:"open_url",url:"https://parchrome.com"},hover_event:{action:"show_text",value:"Our site"}}," again"],["",{text:"Rules\\n\\n",bold:true},"1. Be kind in chat.\\n2. No griefing.\\n3. Have fun.\\n\\n",{text:"Back to the start",color:"blue",underlined:true,click_event:{action:"change_page",page:1}}]]}]',
    warn: 'The last 3 lines don’t fit on this page.',
    lines: '17 of 14 lines',
    bedrock: '§5§l§oX§r§5§lHello §r§9§nworld§r again',
  },
};

const T = {
  async anvil(p) {
    const steps = () => p.$$eval('.av-steps li', l => l.map(x => x.getAttribute('aria-label')));
    const total = async () => parseInt(await p.textContent('.av-total b'));
    const sum = async () => (await steps()).reduce((n, s) => n + +s.match(/(\d+) levels?\.$/)[1], 0);
    assert.equal(await total(), 31); assert.equal(await sum(), 31); assert.equal((await steps()).length, 5);
    const row = n => p.locator('.av-books li', { hasText: n });
    await row('Sharpness').getByRole('button', { name: 'Level 5' }).click();      // off
    assert.equal((await steps()).length, 4);
    assert.equal(await row('Smite').getByRole('button').count(), 5);               // free again
    await row('Smite').getByRole('button', { name: 'Level 4' }).click();
    assert.match(await row('Sharpness').innerText(), /Not with Smite/);
    assert.ok((await steps()).join().includes('Smite IV'.replace(' ', '\u00a0')));
    await p.getByText('Rename it too').click(); const withName = await total();
    await p.getByText('Rename it too').click(); assert.equal(withName, await total() + 1);
    for (let i = 0; i < 5; i++) await p.getByRole('button', { name: 'One more' }).click();
    assert.match(await p.textContent('.av-steps, .av-none'), /levels|Too expensive/);
    const at5 = await p.locator('.av-none').count() ? await p.innerText('.av-none') : 'total ' + await total();
    for (let i = 0; i < 5; i++) await p.getByRole('button', { name: 'One less' }).click();
    await p.getByText('Combine the books only').click();
    assert.ok(!(await steps()).join().includes('Sword'));
    await p.getByText('Combine the books only').click();
    await p.locator('.mb-tile', { hasText: 'Boots' }).click();
    assert.equal((await steps()).length, 2);                                       // unbreaking + mending stay
    await p.getByRole('button', { name: 'Add all' }).click(); await p.waitForFunction(() => document.querySelectorAll('.av-steps li').length > 5 || document.querySelector('.av-none'));
    const all = await p.locator('.av-none').count() ? 'too expensive' : await total() + ' in ' + (await steps()).length;
    await p.getByRole('button', { name: 'Clear' }).click();
    assert.match(await p.innerText('.av-none'), /Tap a level on a book/);
    return { at5, all };
  },
  async anvilPhone(p) {
    const j = p.locator('.av-jump'), op = () => j.evaluate(e => getComputedStyle(e).opacity + getComputedStyle(e).visibility);
    assert.equal(await op(), '1visible');
    await p.locator('.av-books li').nth(5).scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
    const bar = await j.boundingBox(); assert.ok(bar.y > 600 && bar.y + bar.height < 784, 'jump at ' + bar.y);    // on screen, clear of the bottom bar
    assert.match(await j.innerText(), /31 levels/);
    await p.locator('.av-books li', { hasText: 'Knockback' }).getByRole('button', { name: 'Level 2' }).click(); const after = await j.innerText();
    await j.click(); await p.waitForTimeout(1200); assert.equal(await op(), '0hidden');
    return { after };
  },
  async armor(p) {
    await p.waitForSelector('.ar-craft li');
    const hex = p.locator('.mb-any .mb-field input');
    await p.getByRole('button', { name: 'Red', exact: true }).click();
    await p.waitForFunction(() => document.querySelector('.ar-craft ul')?.innerText.includes('Red Dye'));
    assert.equal(await hex.inputValue(), '#b02e26'); assert.equal(await p.locator('.ar-picks li').count(), 1);
    await hex.fill('#7be0c3'); await p.waitForFunction(() => document.querySelectorAll('.ar-picks li').length > 2);
    const best = await p.innerText('.ar-picks .mb-pick[aria-pressed=true]');
    const inGrid = await p.locator('.ar-craft .mb-slot img').count();
    assert.equal(inGrid, parseInt(best));                                          // as many dyes in the table as it says
    await p.locator('.ar-picks .mb-pick').first().click(); assert.equal(await p.locator('.ar-craft .mb-slot img').count(), 1);
    await hex.fill('#zz'); await hex.blur(); assert.equal(await hex.inputValue(), '#7be0c3'); // nonsense goes back
    await hex.fill('#f80'); await hex.press('Enter'); assert.equal(await hex.inputValue(), '#ff8800');
    await p.getByRole('button', { name: 'Use a command' }).click();
    await p.getByRole('button', { name: /Leather Cap/ }).click();
    assert.equal(await copied(p), '/give @p minecraft:leather_helmet[dyed_color=16746496]');
    assert.equal(await p.getByRole('button', { name: /Leather Cap|Copied/ }).first().evaluate(e => getComputedStyle(e).backgroundColor), 'rgb(47, 107, 70)'); // green under the mouse too
    await p.locator('.mb-fold summary').click(); await p.getByPlaceholder('Forest Ranger').fill("Bob's"); await p.getByText('Unbreakable').click();
    const sel = p.locator('.mb-opts select'); await sel.nth(1).selectOption('@s');
    const v = {}; for (const x of ['2', '1', '0']) { await sel.nth(0).selectOption(x); await p.getByRole('button', { name: /Leather Boots/ }).click(); await p.waitForTimeout(60); v[x] = await copied(p); }
    assert.equal(await p.locator('.ar-give button').count(), 5);                   // no wolf armor before 1.20.5
    return { best: best.replace(/\n/g, ' '), ...v };
  },
  async beacon(p) {
    await p.waitForSelector('.mb-picks li');
    const rows = () => p.$$eval('.mb-pick', l => l.map(x => x.getAttribute('aria-label')));
    const a = await rows();
    await p.getByRole('button', { name: 'Turquoise' }).click(); await p.waitForFunction(x => document.querySelector('.mb-pick')?.getAttribute('aria-label') !== x, a[0]);
    const turq = await rows();
    await p.locator('.mb-pick').first().click(); assert.equal(await p.locator('.mb-pick[aria-pressed=true]').count(), 1);
    const shown = await p.getAttribute('.mb-stage canvas', 'aria-label');
    await p.getByRole('button', { name: 'Stack your own' }).click();
    const n = await p.locator('.bc-mine button').count();
    await p.getByRole('button', { name: 'Clear' }).click(); assert.match(await p.innerText('.bc-mine'), /white/);
    for (const g of ['Add Red', 'Add Blue']) await p.getByRole('button', { name: g, exact: true }).click();
    assert.match(await p.innerText('.bc-result'), /#763968/);                      // the old page's own answer for red + blue
    for (let i = 0; i < 8; i++) await p.getByRole('button', { name: 'Add Lime', exact: true }).click();
    assert.equal(await p.locator('.bc-mine button').count(), 10); assert.ok(await p.getByRole('button', { name: 'Add Lime', exact: true }).isDisabled());
    return { turq, shown, n };
  },
  async banner(p) {
    await p.waitForSelector('.bx-pats button');
    assert.equal(await p.locator('.bx-pats button').count(), 42);
    const start = await cmd(p);
    await p.getByRole('button', { name: 'Start over' }).click();
    assert.equal(await cmd(p), '/give @p orange_banner');
    const color = n => p.locator('.mb-sws').getByRole('button', { name: n, exact: true }).click(), pat = n => p.locator('.bx-pats').getByRole('button', { name: n, exact: true }).click();
    await color('Red'); await pat('Cross'); await pat('Saltire');                   // the second click swaps, it doesn't stack
    assert.equal(await cmd(p), '/give @p orange_banner[banner_patterns=[{pattern:cross,color:red}]]');
    await color('Lime'); await p.getByRole('button', { name: 'New layer' }).click(); await pat('Creeper Charge');
    await p.getByRole('button', { name: 'Cloth' }).click(); await color('White');
    const two = await cmd(p); assert.match(two, /cross,color:lime.*creeper,color:lime/);  // a new layer takes the last colour used
    await p.locator('.bx-layers button').nth(1).click(); await p.getByRole('button', { name: 'Move forward' }).click();
    assert.ok((await cmd(p)).indexOf('creeper') < (await cmd(p)).indexOf('cross'));
    await p.getByRole('button', { name: 'Remove' }).click(); assert.ok(!(await cmd(p)).includes('pattern:cross'));
    await p.getByRole('button', { name: 'Shield', exact: true }).click(); const shield = await cmd(p);
    for (let i = 0; i < 7; i++) { await p.getByRole('button', { name: 'New layer' }).click(); await pat('Bordure'); }
    assert.match(await p.innerText('.mb-warn >> nth=0'), /chat box|loom/i);
    const url = p.url(); const q = await c.newPage(); await q.goto(url); await q.waitForSelector('.bx-pats button');
    assert.equal(await cmd(q), await cmd(p)); await q.close();                      // a shared link opens the same design
    await p.locator('.mb-ready button', { hasText: 'Creeper' }).click(); assert.match(await cmd(p), /pattern:creeper/);
    const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Save picture' }).click()]);
    const old = {}; for (const x of ['1', '0']) { await p.locator('.mb-opts select').first().selectOption(x); old[x] = await cmd(p) + ' tiles ' + await p.locator('.bx-pats button').count(); }
    return { start, two, shield, file: dl.suggestedFilename(), ...old };
  },
  async book(p) {
    const ta = p.locator('.rt-write textarea');
    await ta.dblclick({ position: { x: 40, y: 22 } });                              // a real double click on a word is enough to get the link boxes
    await p.locator('.mb-field', { hasText: 'When clicked' }).waitFor();
    await ta.press('Control+End'); await p.waitForTimeout(80); assert.equal(await p.locator('.mb-field', { hasText: 'When clicked' }).locator('select').inputValue(), 'change_page'); // the cursor is in the link at the end
    await ta.press('Control+Home'); await p.waitForTimeout(80); assert.equal(await p.locator('.rt-nolink').count(), 1);
    await ta.fill('Hello world'); await ta.evaluate(e => e.setSelectionRange(6, 11)); await p.waitForTimeout(80);
    await p.getByRole('button', { name: 'Bold' }).click(); await p.getByRole('button', { name: 'Dark red' }).click();
    const styled = await cmd(p);
    await p.locator('.mb-field', { hasText: 'When clicked' }).locator('select').selectOption('open_url');
    await p.locator('.mb-field', { hasText: 'Address' }).locator('input').fill('https://parchrome.com');
    await p.locator('.mb-field', { hasText: 'mouse is over' }).locator('input').fill('Our site');
    const linked = await cmd(p);
    await ta.focus(); await ta.press('Control+End'); await ta.pressSequentially(' again', { delay: 25 });
    assert.equal(await ta.inputValue(), 'Hello world again'); const after = await cmd(p);
    await ta.press('Home'); await p.getByRole('button', { name: 'Italic' }).click(); await ta.focus(); await ta.pressSequentially('X', { delay: 25 }); const pen = await cmd(p);
    await p.getByRole('button', { name: 'Add a page' }).click(); assert.equal(await p.locator('.bo-pages [aria-pressed=true]').innerText(), '2');
    await ta.fill('line\n'.repeat(16)); const warn = await p.innerText('.mb-warn >> nth=-1'); const lines = await p.innerText('.mb-head h2 span');
    const box = await p.locator('.bo .mb-stage canvas').boundingBox(), k = box.width / 150;
    await p.mouse.click(box.x + (54 - 18) * k, box.y + 165 * k); await p.waitForTimeout(80);
    assert.equal(await p.locator('.bo-pages [aria-pressed=true]').innerText(), '1');  // the arrow in the picture turns back
    await p.locator('.mb-cmd select').first().selectOption('3'); const bedrock = await p.evaluate(() => document.querySelector('.mb-copy').dataset.copy);
    return { styled, linked, after, pen, warn, lines, bedrock };
  },
};

const box = async (p, name, v) => { const b = p.getByLabel(name, { exact: true }); await b.fill(String(v)); await b.press('Tab'); }, key = (p, name) => p.getByRole('button', { name, exact: true }).click();
const opt = (p, name, v) => p.locator('.mb-field', { hasText: name }).locator('select').first().selectOption(v), cmds = p => p.$$eval('.mb-copy[data-copy]', l => l.map(b => b.dataset.copy));
Object.assign(T, {
  async circle(p) {
    const o = {}, step = async (n, f) => { await f?.(); await p.waitForTimeout(80); o[n] = (await p.innerText('.ci-count p')).split('\n')[0] + (await p.locator('.ci-layer').count() ? ' layer ' + await p.innerText('.mb-group[aria-label=Layer] h2 span') : ''); };
    await step('c31'); await step('thick', () => key(p, 'Thick')); await step('c40', () => box(p, 'Across, number', 40)); await step('filled', () => key(p, 'Filled'));
    await step('ellipse', () => key(p, 'Ellipse')); await step('thin', () => key(p, 'Thin')); await step('sphere', () => key(p, 'Sphere')); await step('sphere100', () => box(p, 'Across, number', 100));
    await step('layer3', () => box(p, 'Counted from the bottom, 100 in all, number', 3)); await step('dome15', async () => { await key(p, 'Dome'); await box(p, 'Across, number', 15); }); await step('domeFull', () => key(p, 'Filled'));
    await key(p, 'Layer above'); assert.match(await p.getAttribute('.ci-stage canvas', 'aria-label'), /layer 4 of 8/);
    await key(p, 'Circle'); await key(p, 'Zoom in'); const at = await p.locator('.ci-stage canvas').boundingBox(); await p.mouse.move(at.x + at.width / 2, at.y + at.height / 2); await p.waitForTimeout(60);
    assert.match(await p.innerText('.ci-row'), /^Row \d+, block \d+/);
    const [dl] = await Promise.all([p.waitForEvent('download'), key(p, 'Save picture')]); o.file = dl.suggestedFilename(); return o;
  },
  async repair(p) {
    const o = {}, step = async (n, f) => { await f?.(); await p.waitForTimeout(80); o[n] = await p.$$eval('.rp-ways li', l => l.map(x => x.innerText.replace(/\n+/g, ' / '))); };
    await step('start'); await step('d1200', () => box(p, 'Your pickaxe, number', 1200)); await step('other12', () => box(p, 'Another one to combine with it, number', 12));
    await step('uses5', async () => { for (let i = 0; i < 5; i++) await key(p, 'One more'); }); await step('uses6', () => key(p, 'One more')); await step('plain', () => p.getByText('It has enchantments to keep').click());
    await step('boots', () => key(p, 'Boots')); await step('leather', () => key(p, 'Leather')); await step('trident', () => key(p, 'Trident')); await step('elytra', () => key(p, 'Elytra')); await step('full', () => box(p, 'Your elytra, number', 432));
    assert.match(await p.innerText('.rp-ways'), /full durability/); return o;
  },
  async potion(p) {
    const o = {}, step = async (n, f) => { await f?.(); await p.waitForTimeout(60); const l = await cmds(p); o[n] = l.length > 1 ? l : l[0]; }, make = n => p.click(`[data-make="${n}"]`), add = n => p.click(`[data-add="${n}"]`), ver = v => opt(p, 'Game version', v);
    await step('start'); await p.getByRole('button', { name: 'Remove Speed' }).click(); await make('effect'); await p.waitForTimeout(60); assert.ok(await p.locator('.mb-copy').isDisabled()); await make('potion');
    const tile = p.locator('[data-add=wither]'); await tile.scrollIntoViewIfNeeded(); const was = (await tile.boundingBox()).y; await tile.click(); await p.waitForTimeout(60); assert.ok(Math.abs((await tile.boundingBox()).y - was) < 2, 'the tapped effect moved'); await tile.click();
    for (const x of ['speed', 'regeneration', 'instant_health']) await add(x);
    await step('three'); await step('levels', async () => { await box(p, 'Speed level, 1 to 255', 2); await box(p, 'Regeneration level, 1 to 255', 7); await box(p, 'Speed time, minutes and seconds', '1:15.5'); });
    await step('splash', () => make('splash_potion')); await step('arrow', () => make('tipped_arrow'));
    await step('named', async () => { await p.getByText('Name and lore').click(); await p.getByPlaceholder('Potion of Power').fill('Potion of "Power"'); await p.click('[data-color=aqua]'); await p.getByPlaceholder('Brewed in the Nether').fill('Brewed\nin the Nether'); await box(p, 'How many', 3); });
    await step('named1', () => ver('1')); await step('named0', () => ver('0'));
    await step('faint0', async () => { await p.locator('summary', { hasText: 'Particles' }).click(); await key(p, 'Faint'); await p.getByText('icon on screen').click(); }); await step('faint2', () => ver('2')); await step('color', async () => { await p.getByLabel('Hex code').fill('#33aa77'); });
    await step('cloud2', () => make('cloud')); await step('cloudR', async () => { await box(p, 'Radius in blocks', 5.5); await box(p, 'Stays for, in seconds', 60); }); await step('cloud0', () => ver('0'));
    await step('java0', async () => { await make('effect'); await p.locator('[data-fx=speed]').getByRole('button', { name: 'Forever' }).click(); await add('glowing'); }); await step('java2', () => ver('2')); await step('javaNone', () => key(p, 'Hidden')); await step('bedrock', () => ver('3'));
    await make('potion'); assert.match((await cmds(p))[0], /^\/give @p minecraft:potion\[/); return o; // an item again: back to Java
  },
  async tellraw(p) {
    const o = {}, ta = p.locator('.rt-write textarea'), step = async (n, f) => { await f?.(); await p.waitForTimeout(60); const l = await cmds(p); o[n] = l.length > 1 ? l : l[0]; }, ver = v => opt(p, 'Game version', v);
    for (const v of ['2', '1', '0', '3']) await step('start' + v, () => ver(v)); await ver('2');
    await key(p, 'Title'); assert.equal(await ta.inputValue(), 'Welcome, @p!'); await key(p, 'Chat'); await ta.press('Control+End'); await p.keyboard.type('x'); await ta.press('Backspace'); await step('title', () => key(p, 'Title')); assert.match(await p.innerText('.mb-warn'), /Too long for a title/); await step('titleB', () => ver('3')); await ver('2'); await step('subtitle', async () => { await key(p, 'Subtitle'); await box(p, 'Stay', 5); }); await step('actionbar', async () => { await key(p, 'Action bar'); await opt(p, 'Send to', '@r'); });
    await key(p, 'Chat'); await step('scoreKey', async () => { await ta.press('Control+End'); await ta.evaluate(e => e.setSelectionRange(27, 49)); await p.waitForTimeout(60); await key(p, 'Bold'); await ta.press('Control+End'); await key(p, '+ Score'); await key(p, '+ Key'); });
    await step('scoreKey0', () => ver('0')); await step('scoreKey3', () => ver('3')); o.text = await ta.inputValue(); return o;
  },
  async sign(p) {
    const o = {}, step = async (n, f) => { await f?.(); await p.waitForTimeout(60); [o[n]] = await cmds(p); }, ver = v => opt(p, 'Game version', v), dye = n => p.click(`[data-dye=${n}]`);
    await dye('orange'); for (const v of ['3', '2', '1', '0']) await step('start' + v, () => ver(v)); assert.equal(await p.getByRole('button', { name: 'Back', exact: true }).count(), 0); await ver('3');
    await step('rich3', async () => { await p.getByLabel('Command when this side is clicked').fill('/say hi'); await key(p, 'Line 4 italic'); await dye('light_blue'); await p.locator('.sn').getByText('Glow ink').click(); await p.locator('.sn').getByText('Waxed').click(); await p.click('[data-wood=cherry]'); await key(p, 'Hanging sign'); });
    await step('back3', async () => { await key(p, 'Back'); await p.getByLabel('Line 1', { exact: true }).fill("Bye it's"); });
    for (const v of ['2', '1']) await step('back' + v, () => ver(v)); await ver('3');
    await step('place', async () => { await opt(p, 'The command', 'place'); await p.getByLabel('X', { exact: true }).fill('10'); await p.getByLabel('Z', { exact: true }).fill('-4'); await opt(p, 'Faces', '2'); }); await step('wall', async () => { await opt(p, 'Hangs', 'wall'); await opt(p, 'Faces', 'west'); }); await step('data', () => opt(p, 'The command', 'data'));
    await p.getByLabel('Line 1', { exact: true }).fill('Far too long for this sign'); assert.match((await p.locator('.mb-warn').allInnerTexts()).join(), /Line 1 is too wide/); return o;
  },
  async motd(p) {
    const o = {}, ta = p.locator('.rt-write textarea'), step = async (n, f) => { await f?.(); await p.waitForTimeout(60); const l = await cmds(p); o[n] = l.length > 1 ? l : l[0]; };
    await step('props'); await step('amp', () => key(p, 'Plugins')); await step('mini', () => key(p, 'MiniMessage')); await p.getByText('Centre both lines').click(); await step('left');
    await ta.fill('Shop\nJoin now'); await ta.evaluate(e => e.setSelectionRange(5, 13)); await p.locator('.md summary').click(); await p.waitForTimeout(60); await step('gradMini', () => key(p, 'Colour the selection')); await step('gradAmp', () => key(p, 'Plugins')); await step('gradProps', () => key(p, 'Vanilla')); assert.match(await p.innerText('.mb-warn'), /nearest of the 16/);
    await ta.press('Control+a'); await p.evaluate(() => navigator.clipboard.writeText('motd=\\u00A76\\u00A7lHi \\u00A7rthere\\n&bLine 2')); await ta.press('Control+v'); assert.equal(await ta.inputValue(), 'Hi there\nLine 2'); await step('pasted');
    await ta.press('Control+End'); await ta.press('Enter'); assert.equal((await ta.inputValue()).split('\n').length, 2); return o; // two lines, no more
  },
  async 'skin-editor'(p) {
    const o = {}, png = () => p.evaluate(async () => { const k = HTMLAnchorElement.prototype.click; let href; HTMLAnchorElement.prototype.click = function () { href = this.href; }; [...document.querySelectorAll('.se .mb-copy')].find(b => b.textContent === 'Download skin').click(); HTMLAnchorElement.prototype.click = k; const im = new Image(); im.src = href; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.drawImage(im, 0, 0); let h = 0; for (const v of x.getImageData(0, 0, 64, 64).data) h = (Math.imul(h, 31) + v) | 0; return h; });
    const AT = { head: [0, 0, 32, 16], body: [16, 16, 24, 16], rarm: [40, 16, 16, 16], rleg: [0, 16, 16, 16], '': [0, 0, 64, 64] }; let on = 'head';
    const part = async n => { await p.click(`[data-part=${n}]`); on = n; }, xy = async (x, y) => { const b = await p.locator('.se-sheet').boundingBox(), r = AT[on], cell = Math.max(3, Math.floor(Math.min((b.width - 24) / r[2], (b.height - (on ? 56 : 24)) / r[3]))); return [b.x + Math.round((b.width - r[2] * cell) / 2) + (x - r[0] + 0.5) * cell, b.y + Math.round((b.height - r[3] * cell) / 2) + (y - r[1] + 0.5) * cell]; };
    const line = async (...at) => { await p.mouse.move(...await xy(...at[0])); await p.mouse.down(); for (const a of at.slice(1)) await p.mouse.move(...await xy(...a), { steps: 3 }); await p.mouse.up(); };
    o.start = await png(); await line([10, 10]); o.dot = await png(); await part('body'); await line([20, 24], [27, 24]); o.line = await png(); await key(p, 'Undo'); o.undo = await png(); await key(p, 'Redo'); assert.equal(await png(), o.line);
    await p.getByText('Mirror', { exact: false }).first().click(); await part('rarm'); await line([45, 25]); o.mirror = await png(); await key(p, 'Fill'); await part('body'); await line([22, 30]); o.fill = await png(); await key(p, 'Darker'); await part('head'); await line([10, 10]); o.dark = await png();
    await key(p, 'Eraser'); await part('rleg'); await line([5, 25]); o.erase = await png(); await key(p, 'Slim'); await key(p, 'Pencil'); AT.rarm[2] = 14; await part('rarm'); await line([45, 25]); o.slim = await png();
    await key(p, 'Pick'); await key(p, 'Show the whole skin'); on = ''; await line([5, 25 - 16]); assert.equal(await p.locator('button[data-tool=pencil]').getAttribute('aria-pressed'), 'true'); await p.keyboard.press('Control+z'); assert.equal(await png(), o.erase); await p.keyboard.press('e'); assert.equal(await p.locator('button[data-tool=eraser]').getAttribute('aria-pressed'), 'true'); return o;
  },
  async 'skin-lookup'(p) {
    const o = {}; for (const v of ['2', '1', '0']) { await opt(p, 'Game version', v); await p.waitForTimeout(50); [o[v]] = await cmds(p); }
    o.ids = []; for (const f of ['Dashes', 'No dashes', 'Numbers']) { await key(p, f); await p.waitForTimeout(50); o.ids.push((await cmds(p))[1]); }
    const name = p.getByLabel('Java username'); await name.fill('no'); await key(p, 'Look up'); assert.match(await p.innerText('.sl-under'), /3 to 16 letters/); await name.fill('Steve'); await key(p, 'Look up'); await p.waitForSelector('.mb-warn:not(.is-note)'); assert.match(await p.innerText('.sl-under'), /did not answer/); return o; // no network in this test
  },
  async 'seed-map'(p) {
    const o = {}, pins = () => p.$$eval('.sd-pin', l => l.map(x => x.title).sort()), near = l => l.filter(t => Math.max(...t.match(/-?\d+(?=,|$)/g).map(n => Math.abs(n))) < 700);
    await p.getByLabel('Seed', { exact: true }).fill('12345'); await p.getByLabel('Seed', { exact: true }).press('Enter'); await p.waitForFunction(() => [...document.querySelectorAll('.sd-pin')].some(x => x.title === 'World spawn · 96, -32'), null, { timeout: 30000 }); await p.waitForTimeout(1500);
    o.pins = near(await pins()); o.hash = await p.evaluate(() => location.hash);
    await p.locator('.sd-pin[title^="World spawn"]').click(); assert.match(await p.innerText('.sd-pop'), /World spawn\s+X 96 · Z -32/); await key(p, 'Copy the teleport'); assert.equal(await copied(p), '/tp @s 96 ~ -32');
    await key(p, 'Village'); await p.waitForFunction(() => ![...document.querySelectorAll('.sd-pin')].some(x => x.title.startsWith('Village')));
    await key(p, 'Nether'); await p.waitForFunction(() => [...document.querySelectorAll('.sd-pin')].some(x => x.title.startsWith('Bastion')), null, { timeout: 30000 }); await p.waitForTimeout(1500); o.nether = near(await pins()); return o;
  },
});
const FILE = new URL('./mc-bench.json', import.meta.url);
Object.assign(WANT, JSON.parse(readFileSync(FILE, 'utf8')));

let bad = 0;
const jobs = Object.entries(T).filter(([n]) => !pick || pick.includes(n));
const one = async ([name, run]) => {
  const p = await (name.endsWith('Phone') ? ph : c).newPage(), errs = [];
  p.setDefaultTimeout(8000);
  p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
  try {
    await p.goto(base + '/minecraft/tools/' + name.replace('Phone', ''), { waitUntil: 'domcontentloaded', timeout: 60000 });
    await p.waitForSelector('.mb', { timeout: 60000 });
    await p.waitForTimeout(1200);
    const got = await run(p);
    if (process.env.DUMP) writeFileSync(`${process.env.DUMP}/${name}.json`, JSON.stringify(got, null, 1));
    else assert.deepEqual(got, WANT[name]);
    assert.deepEqual(errs, []);
    console.log('ok   ' + name);
  } catch (e) { bad++; console.log('FAIL ' + name + ' ' + e.message.slice(0, 700) + ' ' + (e.stack.match(/mc-bench\.mjs:\d+/)?.[0] ?? '')); }
  await p.close();
};
await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await one(jobs.shift()); })); // three tabs at a time
await b.close();
process.exit(bad ? 1 : 0);
