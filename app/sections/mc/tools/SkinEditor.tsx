// /minecraft/tools/skin-editor. Paint a 64 x 64 skin one body part at a time, unfolded, and watch it on a 3D player
// (../player3d.ts). Start from one of the game's nine skins, a player's skin (mc-heads.net) or a PNG; old 64 x 32 skins are
// converted. The layout of a skin and what Mirror paints: skin.ts.
// ?player=Name opens a player's skin (Skin Lookup's "Edit this skin").
// The skin itself lives in a 64 x 64 canvas, not in React state: painting writes pixels straight into it, and the sheet,
// the little figure and the 3D player are drawn from it.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { AnyColor, Bench, Group, Seg, Switch } from '../Bench';
import { itemPic, u } from '../core';
import { hex, parse } from '../dyes';
import { ToolPage } from '../Hero';
import { Notes } from '../Ready';
import { player3d, type Viewer } from '../player3d';
import { sized } from './ColorCodes';
import { around, box, mirrorOf, OUTER, parts, SWAP, where, type Rect } from './skin';
import './skins.css';

// greys, skin tones, hair and earth, then the rainbow
const COLORS = ['ffffff', 'c6c6c6', '8d8d8d', '555555', '2b2b2b', '000000', 'ffdbac', 'e0ac69', 'c68642', '8d5524', '5c3a21', '3a2415', 'c23b3b', 'f9801d', 'fed83d', '80c71f', '3c8527', '1f5c3a', '3ab3da', '169c9c', '3c44aa', '7b2fbe', 'c74ebd', 'f38baa'];
const DEFAULTS = ['steve', 'alex', 'ari', 'efe', 'kai', 'makena', 'noor', 'sunny', 'zuri'];
const PARTS = [['head', 'Head', 'Hat'], ['body', 'Body', 'Jacket'], ['rarm', 'Right arm', 'Sleeve'], ['larm', 'Left arm', 'Sleeve'], ['rleg', 'Right leg', 'Trousers'], ['lleg', 'Left leg', 'Trousers']] as const;
const cap = (n: string) => n[0].toUpperCase() + n.slice(1);
const NAME_OK = /^[A-Za-z0-9_]{3,16}$/;
type Tool = 'pencil' | 'eraser' | 'fill' | 'picker' | 'darken' | 'lighten';
const TOOLS: [Tool, string, string, ReactNode][] = [
  ['pencil', 'Pencil', 'Pencil (B)', <path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" />], ['eraser', 'Eraser', 'Eraser (E)', <path d="M8 20h12M5 15l9-9 5 5-8 8H8z" />],
  ['fill', 'Fill', 'Fill one side (G)', <path d="M5 11l7-7 7 7-7 7zM19 15s2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 2-3.5 2-3.5z" />], ['picker', 'Pick', 'Pick a colour from the skin (I)', <path d="M14 4l6 6-2 2-6-6zM12 6L4 14v6h6l8-8" />],
  ['darken', 'Darker', 'Darker', <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />], ['lighten', 'Lighter', 'Lighter', <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.5 1.5M16.9 16.9l1.5 1.5M5.6 18.4l1.5-1.5M16.9 7.1l1.5-1.5" /></>],
];
const KEYS: Record<string, Tool> = { b: 'pencil', e: 'eraser', g: 'fill', i: 'picker' };
/** Where each part stands in the little figure, seen from the front, in skin pixels. */
const figure = (slim: boolean): Record<string, Rect> => { const a = slim ? 3 : 4; return { head: [4, 0, 8, 8], body: [4, 8, 8, 12], rarm: [4 - a, 8, a, 12], larm: [12, 8, a, 12], rleg: [4, 20, 4, 12], lleg: [8, 20, 4, 12] }; };

type Spot = [number, number];
interface Eng { skin: HTMLCanvasElement; sx: CanvasRenderingContext2D; undo: ImageData[]; redo: ImageData[]; last: Spot | null; hover: Spot | null; viewer: Viewer | null; pending: number; view: { r: Rect; cell: number; x: number; y: number } }
const getPx = (d: ImageData, [x, y]: Spot) => [...d.data.subarray((y * 64 + x) * 4, (y * 64 + x) * 4 + 4)];
const setPx = (d: ImageData, [x, y]: Spot, c: number[]) => d.data.set(c, (y * 64 + x) * 4);

export function SkinEditor() {
  const [tool, setTool] = useState<Tool>('pencil');
  const [color, setColor0] = useState(0x3c8527);
  const [mirror, setMirror] = useState(false);
  const [slim, setSlim] = useState(false);
  const [part, setPart] = useState('head'); // '' = the whole skin
  const [over, setOver] = useState(false); // painting the outer layer
  const [bare, setBare] = useState(false); // the 3D player without the outer layer
  const [flat, setFlat] = useState(false); // no 3D here
  const [hist, setHist] = useState([0, 0]); // steps to undo and redo, for the two keys
  const [msg, setMsg] = useState({ text: '', err: false });
  const [name, setName] = useState('');
  const sheet = useRef<HTMLCanvasElement>(null), cv3d = useRef<HTMLCanvasElement>(null), small = useRef<HTMLCanvasElement>(null);
  const E = useRef<Eng | null>(null);
  const now = useRef({ tool, color, mirror, slim, id: '', bare, P: parts(slim) });
  now.current = { tool, color, mirror, slim, id: part && over ? OUTER[part] : part, bare, P: now.current.slim === slim ? now.current.P : parts(slim) };

  // ---- drawing ----
  const drawSheet = () => {
    const cv = sheet.current, e = E.current, room = cv?.parentElement;
    if (!cv || !e || !room?.clientWidth) return;
    const { P, id, mirror } = now.current, W = room.clientWidth, H = room.clientHeight, r: Rect = id ? around(P[id].f) : [0, 0, 64, 64], pad = id ? 28 : 12;
    const cell = Math.max(3, Math.floor(Math.min((W - 24) / r[2], (H - 2 * pad) / r[3]))), ox = Math.round((W - r[2] * cell) / 2), oy = Math.round((H - r[3] * cell) / 2);
    e.view = { r, cell, x: ox, y: oy };
    const x = sized(cv, W, H), shown = id ? { [id]: P[id] } : P;
    const at = (f: Rect): Rect => [ox + (f[0] - r[0]) * cell, oy + (f[1] - r[1]) * cell, f[2] * cell, f[3] * cell];
    for (const k in shown) for (const [face, f] of Object.entries(shown[k].f)) {
      const [a, b, w, h] = at(f);
      // empty pixels show as a checkerboard; under the outer layer the skin shows through faintly
      for (let j = 0; j < f[3]; j++) for (let i = 0; i < f[2]; i++) { x.fillStyle = (i + j) & 1 ? '#26282e' : '#1e2025'; x.fillRect(a + i * cell, b + j * cell, cell, cell); }
      const base = id && P[id].over && P[Object.keys(OUTER).find(o => OUTER[o] === id)!].f[face];
      if (base) { x.globalAlpha = 0.3; x.drawImage(e.skin, ...base, a, b, w, h); x.globalAlpha = 1; }
      x.drawImage(e.skin, ...f, a, b, w, h);
      if (cell >= 7) { x.fillStyle = 'rgba(0, 0, 0, 0.16)'; for (let i = 1; i < f[2]; i++) x.fillRect(a + i * cell, b, 1, h); for (let j = 1; j < f[3]; j++) x.fillRect(a, b + j * cell, w, 1); }
      x.strokeStyle = 'rgba(8, 9, 11, 0.9)'; x.lineWidth = 2; x.strokeRect(a, b, w, h);
      if (id) {
        x.fillStyle = '#c9ccd2'; x.font = '600 11.5px Sora, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText(cap(face), a + w / 2, face === 'top' || face === 'bottom' ? b - 13 : b + h + 14);
      }
    }
    const ring = (s: Spot, c: string) => { const [a, b] = at([s[0], s[1], 1, 1]); x.strokeStyle = c; x.lineWidth = 2; x.strokeRect(a + 1, b + 1, cell - 2, cell - 2); };
    const h = e.hover, m = h && mirror && mirrorOf(P, ...h);
    if (m && where(shown, ...m)) ring(m, 'rgba(255, 255, 255, 0.6)');
    if (h) ring(h, '#fff');
  };
  const drawSmall = () => {
    const x = small.current?.getContext('2d'), { P, slim } = now.current;
    if (!x || !E.current) return;
    x.clearRect(0, 0, 16, 32);
    for (const [k, r] of Object.entries(figure(slim))) for (const p of [k, OUTER[k]]) x.drawImage(E.current.skin, ...P[p].f.front, ...r);
  };
  const draw3d = () => {
    const e = E.current!;
    if (!e.viewer || e.pending) return;
    e.pending = requestAnimationFrame(() => {
      e.pending = 0;
      e.viewer!.loadSkin(e.skin, { model: now.current.slim ? 'slim' : 'default' });
      for (const p of ['head', 'body', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg']) e.viewer!.playerObject.skin[p].outerLayer.visible = !now.current.bare;
    });
  };
  const changed = () => { drawSheet(); drawSmall(); draw3d(); };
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
  /** Fill: the same colour, connected, and only on the side it starts on. */
  const fill = (d: ImageData, at: Spot, to: number[]) => {
    const r = where(now.current.P, ...at)!.r, from = getPx(d, at).join(), next = [at];
    if (from === to.join()) return;
    while (next.length) {
      const [x, y] = next.pop()!;
      if (x < r[0] || y < r[1] || x >= r[0] + r[2] || y >= r[1] + r[3] || getPx(d, [x, y]).join() !== from) continue;
      setPx(d, [x, y], to);
      next.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  };
  const apply = (at: Spot) => {
    const { sx } = E.current!, { tool, color, mirror, P } = now.current, d = sx.getImageData(0, 0, 64, 64), ink = [color >> 16, (color >> 8) & 255, color & 255, 255];
    for (const p of [at, mirror && mirrorOf(P, ...at)]) {
      if (!p) continue;
      const c = getPx(d, p), k = tool === 'darken' ? 0.9 : 1.1;
      if (tool === 'pencil') setPx(d, p, ink);
      else if (tool === 'eraser') setPx(d, p, [0, 0, 0, 0]);
      else if (tool === 'fill') fill(d, p, ink);
      else if (c[3]) setPx(d, p, [...c.slice(0, 3).map(v => Math.min(255, v * k)), c[3]]);
    }
    sx.putImageData(d, 0, 0);
  };
  /** The skin pixel under the pointer, if it is one of the part on show. */
  const spot = (ev: PointerEvent): Spot | null => {
    const b = sheet.current!.getBoundingClientRect(), { r, cell, x, y } = E.current!.view, { P, id } = now.current;
    const p: Spot = [Math.floor((ev.clientX - b.left - x) / cell) + r[0], Math.floor((ev.clientY - b.top - y) / cell) + r[1]];
    return where(id ? { [id]: P[id] } : P, ...p) ? p : null;
  };
  const down = (ev: PointerEvent<HTMLCanvasElement>) => {
    const p = spot(ev), e = E.current!;
    if (!p || ev.button) return;
    if (tool === 'picker') {
      const c = e.sx.getImageData(...p, 1, 1).data;
      if (c[3]) setColor0((c[0] << 16) | (c[1] << 8) | c[2]);
      setTool('pencil');
      return;
    }
    snapshot();
    e.last = p;
    ev.currentTarget.setPointerCapture(ev.pointerId);
    apply(p);
    changed();
  };
  const move = (ev: PointerEvent) => {
    const e = E.current!, p = spot(ev), a = e.last;
    e.hover = ev.pointerType === 'mouse' ? p : null;
    if (a && p && tool !== 'fill') {
      // the gap between two moves is painted too, so a fast stroke stays whole
      const n = Math.max(Math.abs(p[0] - a[0]), Math.abs(p[1] - a[1]));
      for (let i = 1; i <= n; i++) { const q: Spot = [Math.round(a[0] + (p[0] - a[0]) * i / n), Math.round(a[1] + (p[1] - a[1]) * i / n)]; if (where(now.current.P, ...q)) apply(q); }
      e.last = p;
      if (n) { changed(); return; }
    }
    drawSheet();
  };
  const end = () => { E.current!.last = null; };

  // ---- loading ----
  const load = (src: string, asSlim: boolean | null, done = '') => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      if (im.width !== 64 || (im.height !== 64 && im.height !== 32)) { setMsg({ text: `A skin is 64 x 64 pixels. This picture is ${im.width} x ${im.height}.`, err: true }); return; }
      const { sx } = E.current!;
      snapshot();
      sx.clearRect(0, 0, 64, 64);
      sx.drawImage(im, 0, 0);
      if (im.height === 32) for (const [x, y, x2, y2] of [[0, 16, 16, 48], [40, 16, 32, 48]]) { // the left limbs are the right ones, mirrored
        const from = box(x, y, 4, 12, 4), to = box(x2, y2, 4, 12, 4);
        for (const k in from) {
          const t = to[SWAP[k] || k];
          sx.save(); sx.translate(t[0] + t[2], t[1]); sx.scale(-1, 1); sx.drawImage(im, ...from[k], 0, 0, t[2], t[3]); sx.restore();
        }
      }
      // thin arms leave these two columns empty
      const thin = asSlim ?? !sx.getImageData(54, 20, 2, 12).data.some(Boolean);
      now.current.slim = thin; now.current.P = parts(thin); setSlim(thin);
      setMsg({ text: done, err: false });
      changed();
    };
    im.onerror = () => setMsg({ text: 'That skin could not be loaded.', err: true });
    im.src = src;
  };
  const loadPlayer = (n: string) => {
    if (!NAME_OK.test(n)) { setMsg({ text: 'Java usernames are 3 to 16 letters, numbers or underscores.', err: true }); return; }
    setMsg({ text: 'Loading ' + n + '…', err: false });
    load('https://mc-heads.net/skin/' + encodeURIComponent(n), null, `This is ${n}’s skin.`);
  };

  // ---- start: the skin canvas, the 3D player, keys, and the first skin ----
  useEffect(() => {
    const skin = document.createElement('canvas');
    skin.width = skin.height = 64;
    const sx = skin.getContext('2d', { willReadFrequently: true })!;
    sx.imageSmoothingEnabled = false;
    E.current = { skin, sx, undo: [], redo: [], last: null, hover: null, viewer: null, pending: 0, view: { r: [0, 0, 64, 64], cell: 1, x: 0, y: 0 } };
    const stop = player3d(cv3d.current!, 0.86, v => { E.current!.viewer = v; draw3d(); }, () => setFlat(true));
    const key = (e: KeyboardEvent) => {
      if ((e.target as Element).matches('input, textarea, select')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); step(!e.shiftKey); } else if (!e.ctrlKey && !e.metaKey && !e.altKey) { if (KEYS[e.key]) setTool(KEYS[e.key]); if (e.key === 'm') setMirror(m => !m); }
    };
    document.addEventListener('keydown', key);
    const ro = new ResizeObserver(drawSheet);
    ro.observe(sheet.current!.parentElement!);
    document.fonts?.ready.then(drawSheet);
    const q = new URLSearchParams(location.search).get('player');
    if (q && NAME_OK.test(q)) { setName(q); loadPlayer(q); } else load(u('/minecrafticons/skins/steve_wide.png'), false);
    return () => { stop(); ro.disconnect(); document.removeEventListener('keydown', key); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { if (E.current) changed(); }, [slim, bare]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { if (E.current) { E.current.hover = null; drawSheet(); } }, [part, over, mirror]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (c: number) => { setColor0(c); if (tool !== 'pencil' && tool !== 'fill') setTool('pencil'); };
  const save = () => { const a = document.createElement('a'); a.download = 'parchrome-skin.png'; a.href = E.current!.skin.toDataURL('image/png'); a.click(); };
  const outerName = PARTS.find(p => p[0] === part)?.[2];
  return (
    <ToolPage title="Skin Editor" intro="Paint one body part at a time and watch it on the player.">
      <Bench label="Skin editor" className="mb--pin se" left={<>
        <div className="mb-stage se-stage">
          <div className="se-sheet"><canvas ref={sheet} role="img" aria-label="The skin, unfolded. Draw on it with the picked tool." data-tool={tool} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onPointerLeave={() => { E.current!.hover = null; drawSheet(); }} /></div>
          <div className="mb-seg se-tools" role="group" aria-label="Tool">
            {TOOLS.map(([id, label, title, svg]) => <button key={id} type="button" data-tool={id} title={title} aria-label={label} aria-pressed={tool === id} onClick={() => setTool(id)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true">{svg}</svg><span>{label}</span></button>)}
            <button type="button" className="se-undo" title="Undo (Ctrl Z)" aria-label="Undo" disabled={!hist[0]} onClick={() => step(true)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" /></svg><span>Undo</span></button>
            <button type="button" title="Redo (Ctrl Shift Z)" aria-label="Redo" disabled={!hist[1]} onClick={() => step(false)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3" /></svg><span>Redo</span></button>
          </div>
        </div>
        <div className="mb-cmd">
          <div className="mb-cmdline">
            <label className="mb-key sk-file"><input type="file" accept="image/png" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) load(URL.createObjectURL(f), null); }} />Open a skin file</label>
            <button type="button" className="mb-copy" onClick={save}>Download skin</button>
          </div>
        </div>
      </>}>
        {!flat && <div className="sk-3d" style={{ '--wall': `url(${u('/minecrafticons/blocks/stone_bricks.png')})` } as CSSProperties}>
          <canvas ref={cv3d} role="img" aria-label="The player wearing the skin. Drag to turn." />
          <button type="button" className="mb-key" onClick={() => setBare(!bare)}>{bare ? 'Show' : 'Hide'} outer layer</button>
        </div>}
        <Group title="Colour">
          <div className="mb-sws se-colors">
            {COLORS.map(c => <button key={c} type="button" className="mb-sw" style={{ '--c': '#' + c } as CSSProperties} aria-label={'#' + c} title={'#' + c} aria-pressed={color === parse(c)} onClick={() => pick(parse(c)!)} />)}
          </div>
          <AnyColor value={color} pick={pick} />
        </Group>
        <Group title="Part to paint" note={part ? PARTS.find(p => p[0] === part)![1] : 'Whole skin'}>
          <div className="se-part">
            <div className="se-body">
              <canvas ref={small} width={16} height={32} aria-hidden="true" />
              {PARTS.map(([id, label]) => { const r = figure(slim)[id]; return <button key={id} type="button" data-part={id} aria-label={label} title={label} aria-pressed={part === id} style={{ left: r[0] / 0.16 + '%', top: r[1] / 0.32 + '%', width: r[2] / 0.16 + '%', height: r[3] / 0.32 + '%' }} onClick={() => setPart(id)} />; })}
            </div>
            <div>
              {part ? <Seg label="Layer" items={[['base', 'Skin'], ['over', outerName]]} value={over ? 'over' : 'base'} pick={v => setOver(v === 'over')} /> : <p className="mb-hint">Tap the figure to go back to one part.</p>}
              {part && <button type="button" className="mb-key" onClick={() => setPart('')}>Show the whole skin</button>}
              <Switch label="Mirror" note="Paints the other side too" on={mirror} set={setMirror} />
            </div>
          </div>
        </Group>
        <Group title="Start from">
          <div className="mb-tiles">
            {DEFAULTS.map(n => <button key={n} type="button" className="mb-tile" data-def={n} onClick={() => load(u('/minecrafticons/skins/' + n + (slim ? '_slim' : '_wide') + '.png'), slim)}><i className="se-face" style={{ backgroundImage: `url(${u('/minecrafticons/skins/' + n + '_wide.png')})` }} /><span>{cap(n)}</span></button>)}
            <button type="button" className="mb-tile" data-def="blank" onClick={() => { snapshot(); E.current!.sx.clearRect(0, 0, 64, 64); changed(); }}><i className="se-face is-blank" /><span>Blank</span></button>
          </div>
          <form className="se-player" autoComplete="off" onSubmit={e => { e.preventDefault(); loadPlayer(name.trim()); }}>
            <label className="mb-field"><span>Or a player’s skin</span><input type="text" maxLength={16} spellCheck={false} autoCapitalize="none" placeholder="Notch" value={name} onChange={e => setName(e.target.value)} /></label>
            <button type="submit" className="mb-key">Load</button>
          </form>
          {msg.text && <p className={'mb-warn' + (msg.err ? '' : ' is-note')} role="status">{msg.text}</p>}
        </Group>
        <Group title="Arms">
          <Seg label="Arms" items={[[0, 'Classic'], [1, 'Slim']]} value={+slim} pick={v => setSlim(!!v)} />
          <p className="mb-hint">Pick the same kind when you upload the skin at minecraft.net.</p>
        </Group>
      </Bench>
      <Notes id="sk-wear" title="Put it on" list={[
        [itemPic('grass_block'), 'Java', 'In the launcher open Skins, press New skin and pick the file. It shows the next time you join.'],
        [itemPic('bedrock'), 'Bedrock', 'In the Dressing Room edit your character, open Classic skins, then Owned, and pick Choose new skin.'],
        [itemPic('name_tag'), 'On a server', 'Leave and join again if others still see the old one. A server can take a minute to notice.'],
      ]} />
    </ToolPage>
  );
}
