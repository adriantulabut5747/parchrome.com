// "Install a world" on /minecraft/java/worlds: an animated walkthrough, kept as the old engine.
// Steps 1-2 are a file window (HTML, per computer); steps 3-4 are the game's own screens drawn in a
// canvas the way 26.3 draws them: real sprites (/minecrafticons/gui/menu/, from the 26.3 jar), the
// real font, real strings and layout (SelectWorldScreen, WorldSelectionList, BackupConfirmScreen).
// Strings are copied from the jar's en_us.json: don't paraphrase them. It plays while on screen and
// shows each step's end state under reduced motion. Styles: mc-worlds.css.
import * as McFont from '../font';
import { manifest, reducedMotion, u } from '../core';

type Os = 'win' | 'mac' | 'linux';
type Kind = 'dir' | 'zip' | 'dat' | 'png';
interface OsInfo { path: string; crumbs: string[]; home: string[]; types: Record<Kind, string>; menu: string[] | null; hot?: number }

const OS: Record<Os, OsInfo> = {
  win: {
    path: '%APPDATA%\\.minecraft\\saves', crumbs: ['Roaming', '.minecraft', 'saves'], home: ['This PC', 'Downloads'],
    types: { dir: 'File folder', zip: 'Compressed (zipped) Folder', dat: 'DAT File', png: 'PNG File' },
    menu: ['Open', 'Extract All…', 'Copy as path', 'Delete'], hot: 1,
  },
  mac: {
    path: '~/Library/Application Support/minecraft/saves', crumbs: ['minecraft', 'saves'], home: ['Downloads'],
    types: { dir: 'Folder', zip: 'ZIP archive', dat: 'Document', png: 'PNG image' },
    menu: null, // a double-click unzips on a Mac
  },
  linux: {
    path: '~/.minecraft/saves', crumbs: ['Home', '.minecraft', 'saves'], home: ['Home', 'Downloads'],
    types: { dir: 'Folder', zip: 'Zip archive', dat: 'Binary', png: 'PNG image' },
    menu: ['Open With Archive Manager', 'Extract Here', 'Extract to…', 'Copy'], hot: 1,
  },
};
export const pathFor = (os: Os) => OS[os].path;

const ICON: Record<Kind, string> = {
  dir: '<svg viewBox="0 0 24 24"><path d="M2 6.5A1.5 1.5 0 0 1 3.5 5h5l2 2h10A1.5 1.5 0 0 1 22 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" fill="#e8b84a"/><path d="M2 9h20v9.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" fill="#f5cd62"/></svg>',
  zip: '<svg viewBox="0 0 24 24"><path d="M2 6.5A1.5 1.5 0 0 1 3.5 5h5l2 2h10A1.5 1.5 0 0 1 22 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" fill="#e8b84a"/><path d="M2 9h20v9.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" fill="#f5cd62"/><path d="M11 9h2v2h-2zm0 3h2v2h-2zm0 3h2v2h-2z" fill="#6b5a2a"/></svg>',
  dat: '<svg viewBox="0 0 24 24"><path d="M5 2h9l5 5v15H5z" fill="#d9dde3"/><path d="M14 2v5h5" fill="#aab1bb"/><path d="M8 12h8M8 15h8M8 18h5" stroke="#7d8591" stroke-width="1.4"/></svg>',
  png: '<svg viewBox="0 0 24 24"><path d="M5 2h9l5 5v15H5z" fill="#d9dde3"/><path d="M14 2v5h5" fill="#aab1bb"/><path d="M7 19l3.5-5 2.5 3 2-2 2 4z" fill="#5aa04a"/><circle cx="9.5" cy="10.5" r="1.6" fill="#e8b84a"/></svg>',
};
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// Our own world, with the facts from /minecraft/java/hcpc: 1.21.6, 1.4 GB, Hardcore.
// 26.3 asks for a backup below data version 4772 (FileFixerUpper); 1.21.6 is 4435.
const WORLD = 'Hardcore Parcore';
const WORLD_VER = '1.21.6';

/** The computer the walkthrough starts on: this one. */
export function guessOs(): Os {
  return /Mac/i.test(navigator.platform || navigator.userAgent) ? 'mac' : /Linux/i.test(navigator.platform) && !/Android/i.test(navigator.userAgent) ? 'linux' : 'win';
}

/** Starts the walkthrough in #worldInstall. Returns `setOs` and a stop function. */
export function startInstall(box: HTMLElement, first: Os) {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => box.querySelector<T>('#' + id)!;
  const stage = $('mwiStage'), win = $('mwiWin'), rowsEl = $('mwiRows'), pathEl = $('mwiPath') as HTMLElement & { _t?: ReturnType<typeof setInterval> };
  const titleEl = $('mwiTitle'), menuEl = $('mwiMenu'), ghost = $('mwiGhost'), tip = $('mwiTip'), cursor = box.querySelector<SVGElement>('#mwiCursor')!;
  const cv = $<HTMLCanvasElement>('mwiMc');
  const steps = Array.from(box.querySelectorAll<HTMLElement>('.mwi-step'));
  const reduce = reducedMotion();
  let os: Os = first;
  let gone = false;

  let current = '26.3'; // replaced by Mojang's latest release
  manifest().then(d => { if (d && d.latest && d.latest.release) current = d.latest.release; }, () => {});

  const row = (name: string, kind: Kind, size?: string, cls?: string) =>
    '<div class="mwi-row' + (cls ? ' ' + cls : '') + '" data-name="' + esc(name) + '"><span class="mwi-n">' + ICON[kind] + '<b>' + esc(name) + '</b></span><span>' + OS[os].types[kind] + '</span><span>' + (size || '') + '</span></div>';
  const rows = (list: string[]) => { rowsEl.innerHTML = list.join(''); };
  const rowOf = (name: string) => rowsEl.querySelector<HTMLElement>('[data-name="' + name + '"]')!;
  const crumbs = (list: string[]) => {
    pathEl.classList.remove('is-typing');
    pathEl.innerHTML = list.map(esc).join('<i>›</i>');
    titleEl.textContent = list[list.length - 1];
  };
  // cursor in stage %, or over an element (its centre-left, where a pointer would sit)
  const at = (el: Element, fx?: number): [number, number] => {
    const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect();
    return [((r.left + r.width * (fx || 0.3)) - s.left) / s.width * 100, ((r.top + r.height * 0.55) - s.top) / s.height * 100];
  };
  const move = (p: [number, number]) => { cursor.style.left = p[0] + '%'; cursor.style.top = p[1] + '%'; };
  let click = () => {
    cursor.classList.remove('is-click');
    void cursor.getBoundingClientRect();
    cursor.classList.add('is-click');
  };
  const showTip = (el: Element, text: string) => {
    const p = at(el, 0.5);
    tip.textContent = text;
    tip.style.left = Math.min(p[0], 62) + '%';
    tip.style.top = p[1] + 7 + '%';
    tip.classList.add('is-on');
  };

  /* ---- the game's screens (canvas) ---- */
  let W = 384, S = 1;
  const H = 240, ctx = cv.getContext('2d')!;
  const still = () => { if (!gone && !playing && SCENES[scene].mode === 'mc') draw(0); };
  const img: Record<string, HTMLImageElement> = {};
  ['button', 'button_highlighted', 'text_field', 'join', 'join_highlighted', 'world-1', 'world-2', 'panorama'].forEach(n => {
    const im = new Image();
    im.onload = still; // the sprites arrive after the first paint: redraw a still canvas once they do
    im.src = u('/minecrafticons/gui/menu/' + n + (/world|panorama/.test(n) ? '.webp' : '.png'));
    img[n] = im;
  });
  img.icon = new Image();
  img.icon.onload = still;
  img.icon.src = u('/minecrafticons/minecraft-hcpc/hcpc3-compresso.jpg');
  let fontReady = false;
  McFont.load(() => { fontReady = true; queueMicrotask(still); }); // load may call back at once, before playing/scene below exist

  const size = () => {
    W = matchMedia('(max-width: 600px)').matches ? 320 : 384; // 4:3 on phones, 16:10 wider: same query as mc-worlds.css
    S = Math.max(1, Math.ceil(stage.clientWidth * (devicePixelRatio || 1) / W));
    cv.width = W * S;
    cv.height = H * S;
  };
  const fill = (x: number, y: number, w: number, h: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  const text = (str: string, x: number, y: number, opt: { color?: string; italic?: boolean; center?: boolean; shadow?: boolean } = {}) => {
    if (!fontReady) return 0;
    const runs = [{ text: str, color: opt.color || 'ffffff', italic: opt.italic }];
    if (opt.center) x -= McFont.width(runs) / 2;
    McFont.draw(ctx, runs, x, y, { scale: 1, shadow: opt.shadow !== false });
    return McFont.width(runs);
  };
  // 200x20 sprites, nine-slice: for widths up to 200 the game's left + right halves are exact
  const sprite2 = (im: HTMLImageElement, x: number, y: number, w: number) => {
    if (!im.complete || !im.naturalWidth) return;
    const h = w / 2;
    ctx.drawImage(im, 0, 0, Math.ceil(h), 20, x, y, Math.ceil(h), 20);
    ctx.drawImage(im, 200 - Math.floor(h), 0, Math.floor(h), 20, x + Math.ceil(h), y, Math.floor(h), 20);
  };
  const button = (label: string, x: number, y: number, w: number, state?: string) => {
    if (state === 'off') {
      sprite2(img.button, x, y, w);
      fill(x, y, w, 20, 'rgba(0,0,0,0.45)'); // button_disabled reads as a darker, flatter key
      text(label, x + w / 2, y + 6, { center: true, color: 'a0a0a0' });
      return;
    }
    sprite2(state === 'hot' ? img.button_highlighted : img.button, x, y, w);
    text(label, x + w / 2, y + 6, { center: true });
  };
  const background = (t: number) => {
    const p = img.panorama;
    if (p.complete && p.naturalWidth) {
      const sh = H, sw = p.naturalWidth * (H / p.naturalHeight);
      const off = (t * 0.004) % sw; // the title panorama turns slowly
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(p, -off, 0, sw, sh);
      ctx.drawImage(p, sw - off, 0, sw, sh);
      ctx.imageSmoothingEnabled = false;
    } else fill(0, 0, W, H, '#2a2a2a');
    fill(0, 0, W, H, 'rgba(0,0,0,0.25)'); // menu_background.png: black at 64/255
  };
  const stamp = (daysAgo: number) => {
    const d = new Date(Date.now() - daysAgo * 864e5);
    return d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: '2-digit' }) + ', ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  // SelectWorldScreen: title y8, search 200x20 at y22, list y48..H-64 (36px rows, 270 wide),
  // footer buttons at H-52 and H-28.
  const mc = { list: 0, hover: false, iconHot: false, sel: false, verGlow: 0, btnHot: '', screen: 'select' };
  const drawSelect = (T: number) => {
    const cx = W / 2, top = 48, bottom = H - 64;
    background(T);
    text('Select World', cx, 8, { center: true });
    sprite2(img.text_field, cx - 100, 22, 200);
    text('search for worlds', cx - 96, 28, { color: '707070', shadow: false });
    fill(0, top, W, bottom - top, 'rgba(0,0,0,0.44)'); // menu_list_background: 112/255
    fill(0, top - 2, W, 1, 'rgba(255,255,255,0.2)'); // header_separator
    fill(0, top - 1, W, 1, 'rgba(0,0,0,0.75)');
    fill(0, bottom, W, 1, 'rgba(0,0,0,0.75)'); // footer_separator
    fill(0, bottom + 1, W, 1, 'rgba(255,255,255,0.2)');
    const left = cx - 135, y = top + 4;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, W, bottom - top);
    ctx.clip();
    const list: { name: string; id: string; mode: string; modeColor?: string; ver: string; old?: boolean; icon: HTMLImageElement; isNew?: boolean }[] = [];
    // LevelSummary.createInfo: "Hardcore Mode" in 0xFF0000, then ", Version: " and the version
    if (mc.list) list.push({ name: WORLD, id: WORLD + ' (' + stamp(0) + ')', mode: 'Hardcore Mode', modeColor: 'ff0000', ver: WORLD_VER, old: true, icon: img.icon, isNew: true });
    list.push({ name: 'New World', id: 'New World (' + stamp(1) + ')', mode: 'Survival Mode', ver: current, icon: img['world-1'] });
    list.push({ name: 'Survival World', id: 'Survival World (' + stamp(4) + ')', mode: 'Survival Mode', ver: current, icon: img['world-2'] });
    const slide = mc.list ? Math.min(1, mc.list) : 1;
    list.forEach((e, i) => {
      const ry = y + i * 36;
      if (e.isNew) ctx.globalAlpha = slide;
      if (e.isNew && mc.sel) {
        fill(left - 2, ry - 2, 274, 36, '#ffffff');
        fill(left - 1, ry - 1, 272, 34, '#000000');
      }
      if (e.icon.complete && e.icon.naturalWidth) {
        ctx.imageSmoothingEnabled = true;
        const iw = e.icon.naturalWidth, ih = e.icon.naturalHeight, m = Math.min(iw, ih);
        ctx.drawImage(e.icon, (iw - m) / 2, (ih - m) / 2, m, m, left, ry, 32, 32);
        ctx.imageSmoothingEnabled = false;
      }
      if (e.isNew && (mc.hover || mc.sel)) {
        fill(left, ry, 32, 32, 'rgba(144,144,144,0.63)'); // 0xA0909090
        const j = mc.iconHot ? img.join_highlighted : img.join;
        if (j.complete) ctx.drawImage(j, left, ry, 32, 32);
      }
      text(e.name, left + 35, ry + 1, { shadow: false });
      text(e.id, left + 35, ry + 12, { color: '808080', shadow: false });
      let w = text(e.mode, left + 35, ry + 21, { color: e.modeColor || '808080', shadow: false });
      w += text(', Version: ', left + 35 + w, ry + 21, { color: '808080', shadow: false });
      if (e.isNew && mc.verGlow) {
        const vw = McFont.width([{ text: e.ver, italic: true }]);
        ctx.globalAlpha = slide * mc.verGlow;
        fill(left + 35 + w - 2, ry + 19, vw + 4, 12, 'rgba(255,215,64,0.28)');
        ctx.strokeStyle = '#ffd740';
        ctx.lineWidth = 1;
        ctx.strokeRect(left + 35 + w - 2.5, ry + 18.5, vw + 5, 13);
        ctx.globalAlpha = slide;
      }
      text(e.ver, left + 35 + w, ry + 21, { color: '808080', shadow: false, italic: e.old }); // a world that needs a backup shows its version in italics
      ctx.globalAlpha = 1;
    });
    ctx.restore();
    button(mc.sel ? 'Upgrade and Play' : 'Play Selected World', cx - 154, H - 52, 150, mc.sel ? (mc.btnHot === 'play' ? 'hot' : '') : 'off');
    button('Create New World', cx + 4, H - 52, 150);
    button('Edit', cx - 154, H - 28, 72, mc.sel ? '' : 'off');
    button('Delete', cx - 76, H - 28, 72, mc.sel ? '' : 'off');
    button('Re-Create', cx + 4, H - 28, 72, mc.sel ? '' : 'off');
    button('Back', cx + 82, H - 28, 72);
  };
  // BackupConfirmScreen: title y50, message from y70 wrapped to width-50, buttons at 100 + (lines + 1) * 9, Cancel 24 below
  const backupLayout = () => {
    const lines = fontReady ? McFont.wrap([{ text: 'This world needs to be upgraded before you can play it. We strongly suggest creating a backup before continuing in case you experience world corruption.' }], W - 50) : [];
    return { lines, by: 100 + (lines.length + 1) * 9 };
  };
  const drawBackup = (T: number) => {
    const cx = W / 2, L = backupLayout();
    background(T);
    text('Create a backup before upgrading this world?', cx, 50, { center: true });
    L.lines.forEach((ln, i) => text(ln.map(r => r.text).join(''), cx, 70 + i * 9, { center: true }));
    button('Create Backup and Load', cx - 155, L.by, 150, mc.btnHot === 'backup' ? 'hot' : '');
    button("I Know What I'm Doing!", cx + 5, L.by, 150);
    button('Cancel', cx - 75, L.by + 24, 150);
  };
  const drawWaiting = (T: number) => {
    const cx = W / 2;
    background(T);
    text('Creating Backup', cx, H / 2 - 30, { center: true });
    const lines = fontReady ? McFont.wrap([{ text: 'Depending on the size of your world, this may take a while. Please do not close the game or shut off your device.' }], W - 50) : [];
    lines.forEach((ln, i) => text(ln.map(r => r.text).join(''), cx, H / 2 - 10 + i * 9, { center: true, color: 'a0a0a0' }));
  };
  function draw(T: number) {
    ctx.setTransform(S, 0, 0, S, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (mc.screen === 'select') drawSelect(T);
    else if (mc.screen === 'backup') drawBackup(T);
    else drawWaiting(T);
  }
  const gui = (x: number, y: number): [number, number] => [x / W * 100, y / H * 100]; // GUI px -> stage %

  /* ---- the four scenes: [ms, action] cues ---- */
  const SCENES: { dur: number; mode: 'win' | 'mc'; cues: [number, () => void][] }[] = [
    { dur: 8200, mode: 'win', cues: [
      [0, () => {
        win.className = 'mwi-win';
        crumbs(OS[os].home);
        rows([row('Pictures', 'dir'), row('hardcore-parcore.zip', 'zip', '1.4 GB'), row('Setup', 'dir')]);
        move([78, 88]);
      }],
      [500, () => move(at(rowsEl.children[1]))],
      [1300, () => {
        const r = rowsEl.children[1];
        r.classList.add('is-sel');
        click();
        const menu = OS[os].menu;
        if (!menu) return click(); // Mac: double-click
        menuEl.innerHTML = menu.map((m, i) => '<span' + (i === OS[os].hot ? ' class="is-hot-later"' : '') + '>' + esc(m) + '</span>').join('');
        const p = at(r, 0.45);
        menuEl.style.left = p[0] + '%';
        menuEl.style.top = p[1] + '%';
        menuEl.classList.add('is-on');
      }],
      [2000, () => { const h = menuEl.querySelector('.is-hot-later'); if (h) move(at(h, 0.4)); }],
      [2400, () => { const h = menuEl.querySelector('.is-hot-later'); if (h) { h.classList.add('is-hot'); click(); } }],
      [2800, () => {
        menuEl.classList.remove('is-on');
        rowsEl.children[1].classList.remove('is-sel');
        rowsEl.insertAdjacentHTML('afterbegin', row(WORLD, 'dir', '', 'is-new'));
      }],
      [3700, () => move(at(rowOf(WORLD)))],
      [4300, () => { click(); rowOf(WORLD).classList.add('is-sel'); }],
      [4500, () => click()],
      [4900, () => {
        crumbs(OS[os].home.concat(WORLD));
        rows([row('data', 'dir'), row('DIM-1', 'dir'), row('DIM1', 'dir'), row('entities', 'dir'), row('playerdata', 'dir'), row('region', 'dir'), row('icon.png', 'png'), row('level.dat', 'dat', '', 'is-key')]);
        move([82, 90]);
      }],
      [5600, () => showTip(rowOf('level.dat'), 'level.dat lives here. This is the world.')],
    ] },
    { dur: 7600, mode: 'win', cues: [
      [0, () => {
        win.className = 'mwi-win is-split';
        crumbs(OS[os].home);
        pathEl.textContent = '';
        rows([]);
        move([60, 18]);
      }],
      [400, () => { click(); pathEl.classList.add('is-typing'); }],
      [600, () => {
        const full = OS[os].path;
        let i = 0;
        clearInterval(pathEl._t);
        pathEl._t = setInterval(() => {
          pathEl.textContent = full.slice(0, ++i);
          if (i >= full.length) clearInterval(pathEl._t);
        }, 1300 / full.length);
      }],
      [2200, () => {
        clearInterval(pathEl._t);
        crumbs(OS[os].crumbs);
        rows([row('New World', 'dir'), row('Survival World', 'dir')]);
      }],
      [2700, () => move(at($('mwiSrc')))],
      [3300, () => {
        const p = at($('mwiSrc'));
        ghost.style.transition = 'none';
        ghost.style.left = p[0] + '%';
        ghost.style.top = p[1] + '%';
        ghost.classList.add('is-on');
        void ghost.offsetWidth;
        ghost.style.transition = '';
      }],
      [3500, () => {
        const p = at(rowsEl, 0.4);
        ghost.style.left = p[0] + '%';
        ghost.style.top = p[1] + '%';
        move(p);
      }],
      [4600, () => {
        ghost.classList.remove('is-on');
        rowOf('Survival World').insertAdjacentHTML('beforebegin', row(WORLD, 'dir', '', 'is-new is-sel'));
      }],
      [5300, () => showTip(rowOf(WORLD), 'In. 3,000 days, one life, now on your PC.')],
    ] },
    { dur: 7400, mode: 'mc', cues: [
      [0, () => { mc.screen = 'select'; mc.list = 0; mc.hover = mc.sel = mc.iconHot = false; mc.verGlow = 0; mc.btnHot = ''; move(gui(W - 30, H - 70)); }],
      [600, () => { mc.list = 0.01; }],
      [1600, () => move(gui(W / 2 - 40, 62))],
      [2200, () => { mc.hover = true; }],
      [2700, () => { click(); mc.sel = true; }],
      [3100, () => { mc.verGlow = 1; move(gui(W / 2 + 40, 78)); }],
      [5300, () => move(gui(W / 2 - 90, H - 42))],
      [5900, () => { mc.btnHot = 'play'; }],
    ] },
    { dur: 7200, mode: 'mc', cues: [
      [0, () => { mc.screen = 'backup'; mc.btnHot = ''; move(gui(W / 2, H - 20)); }],
      [1500, () => { const L = backupLayout(); move(gui(W / 2 - 90, L.by + 12)); }],
      [2200, () => { mc.btnHot = 'backup'; }],
      [3200, () => click()],
      [3500, () => { mc.screen = 'wait'; move(gui(W - 20, H - 20)); }],
    ] },
  ];

  let scene = 0, t0 = 0, fired = 0, playing = false, visible = false, raf = 0;
  const setStep = (i: number) => {
    steps.forEach((s, k) => {
      s.classList.toggle('is-on', k === i);
      s.setAttribute('aria-current', k === i ? 'step' : 'false');
    });
    stage.setAttribute('data-mode', SCENES[i].mode);
  };
  const reset = () => {
    tip.classList.remove('is-on');
    menuEl.classList.remove('is-on');
    ghost.classList.remove('is-on');
    clearInterval(pathEl._t);
  };
  const start = (i: number) => {
    scene = i;
    fired = 0;
    t0 = performance.now();
    reset();
    setStep(i);
    box.style.setProperty('--mwi-dur', SCENES[i].dur + 'ms');
    steps.forEach(s => s.classList.remove('is-run'));
    void steps[i].offsetWidth;
    if (playing) steps[i].classList.add('is-run');
  };
  // reduced motion / paused: run every cue at once and show the end state
  const settle = (i: number) => {
    start(i);
    const cues = SCENES[i].cues, saved = click;
    click = () => {};
    cues.forEach(c => c[1]());
    click = saved;
    clearInterval(pathEl._t);
    if (i === 1) crumbs(OS[os].crumbs);
    fired = cues.length;
    if (SCENES[i].mode === 'mc') { mc.list = 1; draw(0); }
  };
  const tick = (now: number) => {
    raf = 0;
    if (!playing) return;
    const t = now - t0, sc = SCENES[scene];
    while (fired < sc.cues.length && sc.cues[fired][0] <= t) sc.cues[fired++][1]();
    if (sc.mode === 'mc') {
      if (mc.list && mc.list < 1) mc.list = Math.min(1, mc.list + 0.06);
      if (mc.verGlow) mc.verGlow = 0.6 + 0.4 * Math.abs(Math.sin(t / 300));
      draw(now);
    }
    if (t >= sc.dur) start((scene + 1) % SCENES.length);
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (reduce || !visible || playing) return;
    playing = true;
    start(scene);
    raf = requestAnimationFrame(tick);
  };
  const pause = () => {
    playing = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const stepClicks = steps.map((s, i) => {
    const b = s.querySelector('button')!, f = () => (playing ? start(i) : settle(i));
    b.addEventListener('click', f);
    return () => b.removeEventListener('click', f);
  });
  const resize = () => { size(); if (!playing && SCENES[scene].mode === 'mc') draw(0); };
  addEventListener('resize', resize);
  size();

  /** A computer button: the address in step 2 follows it, and a file window scene restarts. */
  const setOs = (k: Os) => {
    os = k;
    box.setAttribute('data-os', k);
    box.querySelectorAll<HTMLElement>('[data-os]').forEach(b => { if (b !== box) b.setAttribute('aria-pressed', b.getAttribute('data-os') === k ? 'true' : 'false'); });
    if (SCENES[scene].mode === 'win') (playing ? start : settle)(scene);
  };
  setOs(os);
  settle(0);
  let obs: IntersectionObserver | null = null;
  if (!reduce && 'IntersectionObserver' in window) {
    obs = new IntersectionObserver(en => {
      visible = en[0].isIntersecting;
      if (visible) play();
      else pause();
    }, { threshold: 0.35 });
    obs.observe(stage);
  }
  return {
    setOs,
    stop() {
      gone = true;
      pause();
      obs?.disconnect();
      removeEventListener('resize', resize);
      stepClicks.forEach(f => f());
      clearInterval(pathEl._t);
    },
  };
}
