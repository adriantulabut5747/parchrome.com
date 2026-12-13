// /minecraft/tools/skin-editor. Paint a 64 x 64 skin on its texture sheet with the part outlines,
// and watch it on a 3D player (skinview3d, as on Skin Lookup). Start from one of the game's nine
// default skins, a player's skin (mc-heads.net) or a PNG; old 64 x 32 skins are converted. Mirror
// paints the matching pixel on the other side the way the model mirrors: front and back flip across
// the middle, and the right side face of one limb maps to the left side face of the other.
// ?player=Name opens a player's skin (Skin Lookup's "Edit this skin" button).
// The skin itself lives in a 64 x 64 canvas (not React state): painting writes pixels straight into
// it, and the sheet and the 3D player are redrawn from it.
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { u, reducedMotion } from '../core';

// ---- the skin layout: parts -> faces [x, y, w, h] ----
type Rect = [number, number, number, number];
type Faces = Record<string, Rect>;
interface Part { n: string; o: boolean; f: Faces; mate: string }
function limb(x: number, y: number, w: number): Faces {
  return { top: [x + 4, y, w, 4], bottom: [x + 4 + w, y, w, 4], right: [x, y + 4, 4, 12], front: [x + 4, y + 4, w, 12], left: [x + 4 + w, y + 4, 4, 12], back: [x + 8 + w, y + 4, w, 12] };
}
function cube(x: number, y: number, w: number, h: number, d: number): Faces {
  return { top: [x + d, y, w, d], bottom: [x + d + w, y, w, d], right: [x, y + d, d, h], front: [x + d, y + d, w, h], left: [x + d + w, y + d, d, h], back: [x + 2 * d + w, y + d, w, h] };
}
/** o = outer layer; mate = the part Mirror paints onto. Slim skins have 3-pixel arms. */
function parts(slim: boolean): Record<string, Part> {
  const aw = slim ? 3 : 4;
  return {
    head: { n: 'Head', o: false, f: cube(0, 0, 8, 8, 8), mate: 'head' }, hat: { n: 'Hat', o: true, f: cube(32, 0, 8, 8, 8), mate: 'hat' },
    body: { n: 'Body', o: false, f: cube(16, 16, 8, 12, 4), mate: 'body' }, jacket: { n: 'Jacket', o: true, f: cube(16, 32, 8, 12, 4), mate: 'jacket' },
    rarm: { n: 'Right arm', o: false, f: limb(40, 16, aw), mate: 'larm' }, larm: { n: 'Left arm', o: false, f: limb(32, 48, aw), mate: 'rarm' },
    rsleeve: { n: 'Right sleeve', o: true, f: limb(40, 32, aw), mate: 'lsleeve' }, lsleeve: { n: 'Left sleeve', o: true, f: limb(48, 48, aw), mate: 'rsleeve' },
    rleg: { n: 'Right leg', o: false, f: limb(0, 16, 4), mate: 'lleg' }, lleg: { n: 'Left leg', o: false, f: limb(16, 48, 4), mate: 'rleg' },
    rpants: { n: 'Right pants', o: true, f: limb(0, 32, 4), mate: 'lpants' }, lpants: { n: 'Left pants', o: true, f: limb(0, 48, 4), mate: 'rpants' },
  };
}
const PART_ORDER = ['head', 'body', 'rarm', 'larm', 'rleg', 'lleg', 'hat', 'jacket', 'rsleeve', 'lsleeve', 'rpants', 'lpants'];
const NAMES = parts(false);
const SWAP: Record<string, string> = { left: 'right', right: 'left' };
const PALETTES: Record<string, string[]> = {
  Default: ['000000', '3f3f3f', '7f7f7f', 'bfbfbf', 'ffffff', '7b2fbe', 'c23b3b', 'e86a6a', 'f9801d', 'fed83d', '80c71f', '3c8527', '169c9c', '3ab3da', '3c44aa', '835432'],
  Skin: ['ffdbac', 'f1c27d', 'e0ac69', 'c68642', '8d5524', '6b3e26', '4a2c1a', 'b5835a', 'f3c6a5', 'd8a283', 'a26c4a', '6f4e37'],
  Earth: ['4b6b2b', '6b8e23', '8a9a5b', 'a0522d', '8b5a2b', '5c4033', '9c8b6e', 'c2b280', '708090', '556b2f', '2f4f4f', '3b3b2f'],
  Grey: ['000000', '1c1c1c', '383838', '555555', '717171', '8d8d8d', 'aaaaaa', 'c6c6c6', 'e2e2e2', 'ffffff'],
};
const DEFAULTS = ['steve', 'alex', 'ari', 'efe', 'kai', 'makena', 'noor', 'sunny', 'zuri'];
const cap = (n: string) => n[0].toUpperCase() + n.slice(1);
const NAME_OK = /^[A-Za-z0-9_]{3,16}$/;
type Tool = 'pencil' | 'eraser' | 'fill' | 'picker' | 'darken' | 'lighten';
const TOOLS: [Tool, string, string, React.ReactNode][] = [
  ['pencil', 'Pencil (B)', 'Pencil', <path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" />],
  ['eraser', 'Eraser (E)', 'Eraser', <path d="M8 20h12M5 15l9-9 5 5-8 8H8z" />],
  ['fill', 'Fill (G)', 'Fill', <path d="M5 11l7-7 7 7-7 7zM19 15s2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 2-3.5 2-3.5z" />],
  ['picker', 'Pick a colour (I)', 'Pick', <path d="M14 4l6 6-2 2-6-6zM12 6L4 14v6h6l8-8" />],
  ['darken', 'Shade darker', 'Darker', <><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" /></>],
  ['lighten', 'Shade lighter', 'Lighter', <><circle cx="12" cy="12" r="8" /><path d="M12 8v8M8 12h8" /></>],
];
const KEYS: Record<string, Tool> = { b: 'pencil', e: 'eraser', g: 'fill', i: 'picker' };

type Viewer = { loadSkin(c: HTMLCanvasElement, o: object): void; setSize(w: number, h: number): void; zoom: number; fov: number; animation: { paused: boolean } | null; controls: { enableZoom: boolean }; playerObject: { rotation: { y: number }; skin: Record<string, { outerLayer: { visible: boolean } }> } };
type RGBA = [number, number, number, number];
const hexRgb = (h: string): [number, number, number] => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const setPx = (d: ImageData, x: number, y: number, c: RGBA | number[]) => { const i = (y * 64 + x) * 4; d.data[i] = c[0]; d.data[i + 1] = c[1]; d.data[i + 2] = c[2]; d.data[i + 3] = c[3]; };
const getPx = (d: ImageData, x: number, y: number): RGBA => { const i = (y * 64 + x) * 4; return [d.data[i], d.data[i + 1], d.data[i + 2], d.data[i + 3]]; };

export function SkinEditor() {
  const [tool, setTool] = useState<Tool>('pencil');
  const [color, setColor0] = useState('#3c8527');
  const [mirror, setMirror] = useState(false);
  const [grid, setGrid] = useState(true);
  const [layer, setLayer] = useState('both');
  const [slim, setSlim] = useState(false);
  const [part, setPart] = useState('');
  const [pal, setPal] = useState('Default');
  const [hist, setHist] = useState([0, 0]); // undo and redo depth, for the two buttons
  const [msg, setMsg] = useState({ text: '', err: false });
  const [at, setAt] = useState('');
  const [name, setName] = useState('');
  const sheet = useRef<HTMLCanvasElement>(null);
  const cv3d = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const file = useRef<HTMLInputElement>(null);
  // The painting engine works on refs: the skin canvas, the undo stacks, and the current settings.
  const E = useRef<{ skin: HTMLCanvasElement; sx: CanvasRenderingContext2D; undo: ImageData[]; redo: ImageData[]; drawing: boolean; last: number[]; hover: number[] | null; viewer: Viewer | null; pending: number } | null>(null);
  const now = useRef({ tool, color, mirror, grid, layer, slim, part, P: parts(slim) });
  now.current = { tool, color, mirror, grid, layer, slim, part, P: now.current.slim === slim ? now.current.P : parts(slim) };

  const where = (x: number, y: number) => {
    const P = now.current.P;
    for (const k in P) for (const f in P[k].f) { const r = P[k].f[f]; if (x >= r[0] && y >= r[1] && x < r[0] + r[2] && y < r[1] + r[3]) return { part: k, face: f, u: x - r[0], v: y - r[1], r }; }
    return null;
  };
  const mirrorOf = (x: number, y: number) => {
    const w = where(x, y), P = now.current.P;
    if (!w) return null;
    const r = P[P[w.part].mate].f[SWAP[w.face] || w.face];
    if (!r) return null;
    return [r[0] + r[2] - 1 - Math.min(w.u, r[2] - 1), r[1] + Math.min(w.v, r[3] - 1)];
  };
  const editable = (x: number, y: number) => {
    const w = where(x, y), { layer: l, part: only, P } = now.current;
    if (!w) return false;
    if (l === 'base' && P[w.part].o) return false;
    if (l === 'over' && !P[w.part].o) return false;
    if (only && w.part !== only && w.part !== P[only].mate) return false;
    return true;
  };

  // ---- drawing the sheet ----
  const drawSheet = () => {
    const cv = sheet.current, e = E.current;
    if (!cv || !e) return;
    const c = Math.max(4, Math.floor(Math.min((cv.parentNode as HTMLElement).clientWidth, 640) / 64)), W = 64 * c, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = W * dpr; cv.style.width = W + 'px'; cv.style.height = W + 'px';
    const x = cv.getContext('2d')!;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.imageSmoothingEnabled = false;
    // transparent pixels show as a checkerboard
    for (let yy = 0; yy < 64; yy++) for (let xx = 0; xx < 64; xx++) {
      x.fillStyle = where(xx, yy) ? ((xx + yy) & 1 ? '#2a2c31' : '#222428') : '#111214';
      x.fillRect(xx * c, yy * c, c, c);
    }
    x.drawImage(e.skin, 0, 0, W, W);
    // dim what you can't paint right now
    x.fillStyle = 'rgba(10,11,13,0.62)';
    for (let yy = 0; yy < 64; yy++) for (let xx = 0; xx < 64; xx++) if (where(xx, yy) && !editable(xx, yy)) x.fillRect(xx * c, yy * c, c, c);
    if (now.current.grid && c >= 6) {
      x.strokeStyle = 'rgba(255,255,255,0.06)'; x.lineWidth = 1; x.beginPath();
      for (let i = 0; i <= 64; i++) { x.moveTo(i * c + 0.5, 0); x.lineTo(i * c + 0.5, W); x.moveTo(0, i * c + 0.5); x.lineTo(W, i * c + 0.5); }
      x.stroke();
    }
    // part outlines
    x.strokeStyle = 'rgba(255,255,255,0.28)'; x.lineWidth = 1;
    const P = now.current.P;
    for (const k in P) for (const f in P[k].f) { const r = P[k].f[f]; x.strokeRect(r[0] * c + 0.5, r[1] * c + 0.5, r[2] * c - 1, r[3] * c - 1); }
    const h = e.hover;
    if (h) {
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.strokeRect(h[0] * c + 1, h[1] * c + 1, c - 2, c - 2);
      const m = now.current.mirror && mirrorOf(h[0], h[1]);
      if (m) { x.strokeStyle = 'rgba(232,106,106,0.9)'; x.strokeRect(m[0] * c + 1, m[1] * c + 1, c - 2, c - 2); }
    }
  };
  const update3d = () => {
    const e = E.current!;
    if (!e.viewer || e.pending) return;
    e.pending = requestAnimationFrame(() => {
      e.pending = 0;
      const v = e.viewer!;
      v.loadSkin(e.skin, { model: now.current.slim ? 'slim' : 'default' });
      const sk = v.playerObject.skin, showOver = now.current.layer !== 'base';
      for (const p of ['head', 'body', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg']) sk[p].outerLayer.visible = showOver;
    });
  };
  const changed = () => { drawSheet(); update3d(); };
  const snapshot = () => {
    const e = E.current!;
    e.undo.push(e.sx.getImageData(0, 0, 64, 64));
    if (e.undo.length > 60) e.undo.shift();
    e.redo = [];
    setHist([e.undo.length, 0]);
  };
  const step = (back: boolean) => {
    const e = E.current!, from = back ? e.undo : e.redo, to = back ? e.redo : e.undo;
    if (!from.length) return;
    to.push(e.sx.getImageData(0, 0, 64, 64));
    e.sx.putImageData(from.pop()!, 0, 0);
    setHist([e.undo.length, e.redo.length]);
    changed();
  };

  // ---- painting ----
  // fill: same colour, connected, and only inside the face it starts on
  const fill = (d: ImageData, x: number, y: number) => {
    const r = where(x, y)!.r, from = getPx(d, x, y).join(), to = [...hexRgb(now.current.color), 255], seen: Record<string, 1> = {}, st = [[x, y]];
    if (from === to.join()) return;
    while (st.length) {
      const p = st.pop()!, k = p[0] + ',' + p[1];
      if (seen[k] || p[0] < r[0] || p[1] < r[1] || p[0] >= r[0] + r[2] || p[1] >= r[1] + r[3]) continue;
      seen[k] = 1;
      if (getPx(d, p[0], p[1]).join() !== from) continue;
      setPx(d, p[0], p[1], to);
      st.push([p[0] + 1, p[1]], [p[0] - 1, p[1]], [p[0], p[1] + 1], [p[0], p[1] - 1]);
    }
  };
  const apply = (x: number, y: number) => {
    if (!editable(x, y)) return;
    const { sx } = E.current!, { tool: t, color: c, mirror: mi } = now.current, d = sx.getImageData(0, 0, 64, 64), targets = [[x, y]];
    if (mi) { const m = mirrorOf(x, y); if (m && editable(m[0], m[1])) targets.push(m); }
    for (const p of targets) {
      const cur = getPx(d, p[0], p[1]);
      if (t === 'pencil') setPx(d, p[0], p[1], [...hexRgb(c), 255]);
      else if (t === 'eraser') setPx(d, p[0], p[1], [0, 0, 0, 0]);
      else if (t === 'darken' || t === 'lighten') {
        if (!cur[3]) continue;
        const k = t === 'darken' ? 0.9 : 1.1;
        setPx(d, p[0], p[1], [Math.min(255, cur[0] * k), Math.min(255, cur[1] * k), Math.min(255, cur[2] * k), cur[3]]);
      } else if (t === 'fill') fill(d, p[0], p[1]);
    }
    sx.putImageData(d, 0, 0);
  };
  const px = (e: React.PointerEvent) => { const r = sheet.current!.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * 64), Math.floor((e.clientY - r.top) / r.height * 64)]; };
  const down = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const p = px(ev), e = E.current!;
    if (!where(p[0], p[1])) return;
    if (now.current.tool === 'picker') {
      const c = e.sx.getImageData(p[0], p[1], 1, 1).data;
      if (c[3]) setColor0('#' + [c[0], c[1], c[2]].map(v => ('0' + v.toString(16)).slice(-2)).join(''));
      setTool('pencil');
      return;
    }
    snapshot();
    e.drawing = true; e.last = p;
    sheet.current!.setPointerCapture(ev.pointerId);
    apply(p[0], p[1]);
    changed();
  };
  const move = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const p = px(ev), e = E.current!, w = where(p[0], p[1]);
    e.hover = w ? p : null;
    setAt(w ? now.current.P[w.part].n + ' · ' + w.face + ' · ' + p[0] + ', ' + p[1] : '');
    if (e.drawing && now.current.tool !== 'fill') {
      // fill in the gap between two move events so fast strokes stay solid
      const a = e.last, n = Math.max(Math.abs(p[0] - a[0]), Math.abs(p[1] - a[1]));
      for (let i = 1; i <= n; i++) apply(Math.round(a[0] + (p[0] - a[0]) * i / n), Math.round(a[1] + (p[1] - a[1]) * i / n));
      e.last = p;
      changed();
    } else drawSheet();
  };
  const end = () => { E.current!.drawing = false; };

  // ---- loading ----
  const load = (src: string, asSlim: boolean | null, done: string) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      const { sx } = E.current!;
      snapshot();
      sx.clearRect(0, 0, 64, 64);
      if (im.height === 32) { // old 64 x 32: copy the right limbs to the new left limb slots, mirrored
        sx.drawImage(im, 0, 0);
        for (const m of [[0, 16, 16, 48], [40, 16, 32, 48]]) {
          const tmp = document.createElement('canvas');
          tmp.width = 16; tmp.height = 16;
          tmp.getContext('2d')!.putImageData(sx.getImageData(m[0], m[1], 16, 16), 0, 0);
          const f = limb(0, 0, 4);
          for (const k of Object.keys(f)) {
            const r = f[k], t = f[SWAP[k] || k];
            sx.save(); sx.translate(m[2] + t[0] + t[2], m[3] + t[1]); sx.scale(-1, 1);
            sx.drawImage(tmp, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); sx.restore();
          }
        }
      } else sx.drawImage(im, 0, 0, 64, 64);
      if (asSlim != null) { now.current.slim = asSlim; now.current.P = parts(asSlim); setSlim(asSlim); }
      setMsg({ text: done, err: false });
      changed();
    };
    im.onerror = () => setMsg({ text: 'That skin could not be loaded.', err: true });
    im.src = src;
  };
  const fetchPlayer = (n: string) => {
    if (!NAME_OK.test(n)) { setMsg({ text: 'Java usernames are 3 to 16 letters, numbers or underscores.', err: true }); return; }
    setMsg(m => ({ ...m, text: 'Loading ' + n + '…' }));
    load('https://mc-heads.net/skin/' + encodeURIComponent(n), null, 'Loaded ' + n + '. Pick Slim if the arms look too wide.');
  };

  // ---- start: the skin canvas, the 3D player, keys, and the first skin ----
  useEffect(() => {
    const skin = document.createElement('canvas');
    skin.width = 64; skin.height = 64;
    E.current = { skin, sx: skin.getContext('2d', { willReadFrequently: true })!, undo: [], redo: [], drawing: false, last: [0, 0], hover: null, viewer: null, pending: 0 };
    let gone = false, ro3: ResizeObserver | null = null;
    const c3 = cv3d.current!, st = stage.current!, sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/skinview3d@3.1.0/bundles/skinview3d.bundle.js';
    sc.onload = () => {
      if (gone) return;
      try {
        const sv = window.skinview3d!;
        const v = (E.current!.viewer = new sv.SkinViewer({ canvas: c3, width: st.clientWidth, height: st.clientHeight }) as unknown as Viewer);
        v.zoom = 0.86; v.fov = 40; v.controls.enableZoom = false;
        c3.style.touchAction = 'pan-y';
        v.animation = new sv.IdleAnimation();
        v.animation.paused = reducedMotion();
        v.playerObject.rotation.y = -0.5;
        update3d();
        ro3 = new ResizeObserver(() => v.setSize(st.clientWidth, st.clientHeight));
        ro3.observe(st);
      } catch { st.classList.add('is-flat'); }
    };
    document.head.appendChild(sc);
    const key = (e: KeyboardEvent) => {
      if ((e.target as Element).matches('input, textarea, select')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); step(!e.shiftKey); }
      if (!e.ctrlKey && KEYS[e.key]) setTool(KEYS[e.key]);
      if (!e.ctrlKey && e.key === 'm') setMirror(m => !m);
    };
    document.addEventListener('keydown', key);
    const ro = new ResizeObserver(drawSheet);
    ro.observe(sheet.current!.parentNode as Element);
    const q = new URLSearchParams(location.search).get('player');
    if (q && NAME_OK.test(q)) { setName(q); load('https://mc-heads.net/skin/' + q, null, 'Loaded ' + q + ' from Skin Lookup.'); }
    else load(u('/minecrafticons/skins/steve_wide.png'), false, '');
    return () => { gone = true; ro.disconnect(); ro3?.disconnect(); document.removeEventListener('keydown', key); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // what the sheet dims and the model shape follow the settings
  useLayoutEffect(() => { if (E.current) changed(); }, [layer, slim]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { drawSheet(); }, [grid, part]); // eslint-disable-line react-hooks/exhaustive-deps

  const setColor = (c: string) => { setColor0(c); if (tool === 'eraser' || tool === 'picker') setTool('pencil'); };
  return (
    <ToolPage title="Skin" sub="Editor.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Skin editor">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Paint your{' '}<em>skin.</em></h3>
                <p className="mch-sec-sub">Draw on the sheet, see it on the player. Start from a default skin, a player's skin or your own PNG.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen ske-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel ske-bar">
                  <div className="ske-tools" id="skeTools" role="group" aria-label="Tool">
                    {TOOLS.map(([id, title, label, svg], i) => <Fragment key={id}>{i ? ' ' : null}<button type="button" data-tool={id} title={title} aria-pressed={tool === id} onClick={() => setTool(id)}><svg viewBox="0 0 24 24" aria-hidden="true">{svg}</svg><span>{label}</span></button></Fragment>)}
                  </div>
                  <div className="ske-hist">
                    <button type="button" className="cir-step-btn" id="skeUndo" aria-label="Undo (Ctrl Z)" disabled={!hist[0]} onClick={() => step(true)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" /></svg></button>{' '}
                    <button type="button" className="cir-step-btn" id="skeRedo" aria-label="Redo (Ctrl Shift Z)" disabled={!hist[1]} onClick={() => step(false)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3" /></svg></button>
                  </div>
                </div>
                <div className="pt-panel ske-sheet-panel">
                  <div className="ske-sheet">
                    <canvas id="skeSheet" aria-label="Skin texture. Draw on it with the chosen tool." ref={sheet} style={{ cursor: tool === 'picker' ? 'copy' : 'crosshair' }}
                      onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onPointerLeave={() => { E.current!.hover = null; drawSheet(); }} />
                  </div>
                  <div className="ske-under">
                    <span className="cir-hover" id="skeAt">{at}</span>{' '}
                    <div className="ske-opts">
                      <label className="pt-toggle"><input type="checkbox" id="skeMirror" checked={mirror} onChange={e => setMirror(e.target.checked)} /><span />Mirror (M)</label>{' '}
                      <label className="pt-toggle"><input type="checkbox" id="skeGrid" checked={grid} onChange={e => setGrid(e.target.checked)} /><span />Grid</label>
                    </div>
                  </div>
                </div>
                <div className="pt-panel pt-two">
                  <div className="pt-field">
                    <h4 className="pt-h">Colour</h4>
                    <div className="bcn-target">
                      <label className="bcn-pick"><input type="color" id="skeColor" value={color} aria-label="Paint colour" onChange={e => setColor0(e.target.value)} /></label>{' '}
                      <code className="cir-hover" id="skeHex">{color}</code>
                    </div>
                    <div className="pt-filter" id="skePalTabs" role="group" aria-label="Palette">
                      {Object.keys(PALETTES).map(k => <button key={k} type="button" data-pal={k} aria-pressed={k === pal} onClick={() => setPal(k)}>{k}</button>)}
                    </div>
                    <div className="pt-swatches ske-pal" id="skePal" role="group" aria-label="Colours">
                      {PALETTES[pal].map(h => <button key={h} type="button" className="pt-sw" data-c={'#' + h} style={{ background: '#' + h }} aria-label={'#' + h} aria-pressed={color === '#' + h} onClick={() => setColor('#' + h)} />)}
                    </div>
                  </div>
                  <div className="pt-field">
                    <h4 className="pt-h">Paint on</h4>
                    <div className="pt-seg" id="skeLayer" role="group" aria-label="Layer">
                      {[['both', 'Both'], ['base', 'Base'], ['over', 'Outer layer']].map(([v, l]) => <button key={v} type="button" data-layer={v} aria-pressed={layer === v} onClick={() => setLayer(v)}>{l}</button>)}
                    </div>{' '}
                    <label className="pt-lbl" htmlFor="skePart">Only this part</label>{' '}
                    <select className="pt-input" id="skePart" value={part} onChange={e => setPart(e.target.value)}>
                      <option value="">Every part</option>
                      {PART_ORDER.map(k => <option key={k} value={k}>{NAMES[k].n}</option>)}
                    </select>{' '}
                    <div className="pt-seg" id="skeModel" role="group" aria-label="Arms">
                      <button type="button" data-model="classic" aria-pressed={!slim} onClick={() => setSlim(false)}>Classic arms</button>
                      <button type="button" data-model="slim" aria-pressed={slim} onClick={() => setSlim(true)}>Slim arms</button>
                    </div>
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Start from</h4>
                  <div className="pt-slots ske-defs" id="skeDefaults" role="group" aria-label="Default skins">
                    {DEFAULTS.map(n => <button key={n} type="button" className="pt-slot ske-def" data-def={n} title={cap(n)} onClick={() => load(u('/minecrafticons/skins/' + n + (slim ? '_slim' : '_wide') + '.png'), slim, '')}><span className="ske-face" style={{ backgroundImage: 'url(' + u('/minecrafticons/skins/' + n + '_wide.png') + ')' }} /><span>{cap(n)}</span></button>)}
                  </div>
                  <form className="mch-skin-form" id="skeFetch" autoComplete="off" onSubmit={e => { e.preventDefault(); fetchPlayer(name.trim()); }}>
                    <label className="mch-skin-label" htmlFor="skeName">A player's skin</label>{' '}
                    <div className="mch-skin-field">
                      <input id="skeName" type="text" maxLength={16} spellCheck="false" autoCapitalize="none" placeholder="Notch" value={name} onChange={e => setName(e.target.value)} />{' '}
                      <button type="submit" className="mch-skin-go">Load<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
                    </div>
                  </form>
                  <div className="bcn-own-res">
                    <label className="pt-btn motd-up">
                      <input type="file" id="skeFile" accept="image/png" ref={file} onChange={() => { const f = file.current!.files?.[0]; if (f) load(URL.createObjectURL(f), null, 'Loaded ' + f.name + '.'); }} />
                      Open a PNG
                    </label>{' '}
                    <button type="button" className="pt-link" id="skeClear" onClick={() => { snapshot(); E.current!.sx.clearRect(0, 0, 64, 64); changed(); }}>Start blank</button>
                  </div>
                  <p className={'crd-paste-msg' + (msg.err ? ' is-error' : '')} id="skeMsg" role="status">{msg.text}</p>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="3D preview">
                <div className="arm-stage ske-stage" ref={stage}>
                  <canvas id="ske3d" aria-label="3D player wearing the skin. Drag to turn." ref={cv3d} />
                  <span className="mch-skin-tip">Drag to turn</span>
                </div>
                <div className="pt-cmd ske-save">
                  <button type="button" className="pt-btn" id="skeSave" onClick={() => { const a = document.createElement('a'); a.download = 'parchrome-skin.png'; a.href = E.current!.skin.toDataURL('image/png'); a.click(); }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
                    Download skin PNG
                  </button>{' '}
                  <p className="crd-hint">Upload it at minecraft.net (Profile, then Skin). Choose the same arm type you painted with.</p>
                </div>
                <ul className="pt-notes">
                  <li>Mirror paints the same spot on the other side, so left and right stay matched.</li>
                  <li>Fill only spreads inside the face you click, so it can't leak onto another part.</li>
                  <li>Keys: B pencil, E eraser, G fill, I pick, M mirror, Ctrl Z undo.</li>
                </ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
