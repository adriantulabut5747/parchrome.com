// /minecraft/tools/circle: circle, ellipse, sphere and dome blueprints, block by block.
// A block is in the shape when its centre is inside the ellipse/ellipsoid (x/rx)^2 + (y/ry)^2 (+ (z/rz)^2) <= 1, r = size / 2.
//   thin outline   shape blocks with a side (4-way) neighbour outside: fewest blocks
//   thick outline  shape blocks with any (8-way) neighbour outside: no diagonal gaps
//   hollow sphere  shape blocks with a face (6-way) neighbour outside
// Spheres and domes are shown one layer at a time, counted from the bottom.
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { NumBox } from '../parts';

type Grid = number[][];
const inside2 = (x: number, y: number, w: number, h: number) => {
  const dx = (x - (w - 1) / 2) / (w / 2), dy = (y - (h - 1) / 2) / (h / 2);
  return dx * dx + dy * dy <= 1;
};
const inside3 = (x: number, y: number, z: number, d: number) => {
  const c = (d - 1) / 2, r = d / 2, a = (x - c) / r, b = (y - c) / r, e = (z - c) / r;
  return a * a + b * b + e * e <= 1;
};
/** 2D: h rows of w blocks. */
export function flat(w: number, h: number, style: string): Grid {
  const out = (a: number, b: number) => a < 0 || b < 0 || a >= w || b >= h || !inside2(a, b, w, h);
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => {
    let on = inside2(x, y, w, h);
    if (on && style !== 'filled') {
      let edge = out(x - 1, y) || out(x + 1, y) || out(x, y - 1) || out(x, y + 1);
      if (style === 'thick') edge = edge || out(x - 1, y - 1) || out(x + 1, y - 1) || out(x - 1, y + 1) || out(x + 1, y + 1);
      on = edge;
    }
    return on ? 1 : 0;
  }));
}
/** 3D: layer y (0 = the bottom) of a d-wide sphere, as a d x d grid. */
export function layer(d: number, y: number, style: string): Grid {
  const out = (a: number, b: number, c: number) => a < 0 || b < 0 || c < 0 || a >= d || b >= d || c >= d || !inside3(a, b, c, d);
  return Array.from({ length: d }, (_, z) => Array.from({ length: d }, (_, x) => {
    let on = inside3(x, y, z, d);
    if (on && style !== 'filled') on = out(x - 1, y, z) || out(x + 1, y, z) || out(x, y - 1, z) || out(x, y + 1, z) || out(x, y, z - 1) || out(x, y, z + 1);
    return on ? 1 : 0;
  }));
}
const sum = (r: number[]) => r.reduce((a, b) => a + b, 0);
const count = (g: Grid) => g.reduce((n, r) => n + sum(r), 0);
const stacks = (n: number) => {
  const st = Math.floor(n / 64), r = n % 64;
  return st ? st + (st === 1 ? ' stack' : ' stacks') + (r ? ' + ' + r : '') : r + ' blocks';
};
const MAX = 255, PAD = 26; // PAD: room for the numbers
const clampSize = (v: string | number) => Math.min(MAX, Math.max(3, parseInt(String(v), 10) || 3));

interface Opts { nums: boolean; centre: boolean; ghost: boolean; hover?: [number, number] | null }
/** Draws the blueprint at c pixels a block; returns the padding used. */
function paint(target: HTMLCanvasElement, c: number, W: number, H: number, grid: Grid, under: Grid | null, o: Opts) {
  const pad = o.nums ? PAD : 6;
  target.width = W * c + 2 * pad;
  target.height = H * c + 2 * pad;
  const x = target.getContext('2d')!;
  x.fillStyle = '#0f1013';
  x.fillRect(0, 0, target.width, target.height);
  // the layer below, faint, to line the new one up
  if (o.ghost && under) {
    x.fillStyle = 'rgba(255,255,255,0.08)';
    for (let gy = 0; gy < H; gy++) for (let gx = 0; gx < W; gx++) if (under[gy][gx]) x.fillRect(pad + gx * c, pad + gy * c, c, c);
  }
  for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
    if (!grid[yy][xx]) continue;
    x.fillStyle = '#d6d9de';
    x.fillRect(pad + xx * c, pad + yy * c, c, c);
    if (c >= 8) { // a block's bevel
      x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(pad + xx * c, pad + yy * c, c, 1);
      x.fillStyle = 'rgba(0,0,0,0.22)'; x.fillRect(pad + xx * c, pad + yy * c + c - 1, c, 1);
    }
  }
  if (c >= 4) {
    const lines = (every: number, colour: string) => {
      x.strokeStyle = colour;
      x.beginPath();
      for (let i = 0; i <= W; i += every) { x.moveTo(pad + i * c + 0.5, pad); x.lineTo(pad + i * c + 0.5, pad + H * c); }
      for (let j = 0; j <= H; j += every) { x.moveTo(pad, pad + j * c + 0.5); x.lineTo(pad + W * c, pad + j * c + 0.5); }
      x.stroke();
    };
    x.lineWidth = 1;
    lines(1, 'rgba(255,255,255,0.07)');
    lines(5, 'rgba(255,255,255,0.16)'); // every 5th line a little brighter, for counting
  }
  if (o.centre) {
    x.fillStyle = 'rgba(232,106,106,0.85)';
    const cx = W / 2 * c + pad, cy = H / 2 * c + pad;
    x.fillRect(cx - 1, pad, 2, H * c);
    x.fillRect(pad, cy - 1, W * c, 2);
  }
  if (o.nums) {
    x.fillStyle = '#80858c';
    x.font = '600 11px Sora, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    for (let i = 0; i < W; i += 5) x.fillText(String(i), pad + i * c + c / 2, pad / 2);
    x.textAlign = 'right';
    for (let j = 0; j < H; j += 5) x.fillText(String(j), pad - 6, pad + j * c + c / 2);
  }
  if (o.hover) {
    x.strokeStyle = '#fff';
    x.lineWidth = 2;
    x.strokeRect(pad + o.hover[0] * c + 1, pad + o.hover[1] * c + 1, c - 2, c - 2);
  }
  return pad;
}

/** The shape buttons' little pictures. */
function drawIcon(c: HTMLCanvasElement, k: string) {
  const x = c.getContext('2d')!;
  const g = k === 'circle' ? flat(13, 13, 'thin') : k === 'ellipse' ? flat(15, 9, 'thin') : layer(13, k === 'dome' ? 9 : 6, 'filled');
  c.width = 15; c.height = 15;
  x.clearRect(0, 0, 15, 15);
  const ox = Math.floor((15 - g[0].length) / 2), oy = Math.floor((15 - g.length) / 2);
  x.fillStyle = '#d6d9de';
  g.forEach((r, y) => r.forEach((v, xx) => { if (v) x.fillRect(ox + xx, oy + y, 1, 1); }));
  if (k === 'sphere' || k === 'dome') {
    x.fillStyle = 'rgba(0,0,0,0.35)';
    g.forEach((r, y) => r.forEach((v, xx) => { if (v && (xx + y) % 3 === 0) x.fillRect(ox + xx, oy + y, 1, 1); }));
    if (k === 'dome') { x.clearRect(0, 9, 15, 6); x.fillStyle = '#80858c'; x.fillRect(1, 9, 13, 1); }
  }
}

const SHAPES = [['circle', 'Circle'], ['ellipse', 'Ellipse'], ['sphere', 'Sphere'], ['dome', 'Dome']];
const STYLE_NAMES: Record<string, string> = { thin: 'Thin outline', thick: 'Thick outline', filled: 'Filled' };
interface S { shape: string; w: number; h: number; d: number; style: string; layer: number }

export function Circle() {
  const [s, setS] = useState<S>({ shape: 'circle', w: 31, h: 21, d: 21, style: 'thin', layer: 10 });
  const [show, setShow] = useState({ nums: true, centre: true, ghost: true });
  const [zoom, setZoom] = useState(0);
  const [hover, setHover] = useState<[number, number] | null>(null);
  const [hoverText, setHoverText] = useState('');
  const cv = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const icons = useRef<HTMLDivElement>(null);
  const drawn = useRef({ pad: PAD, c: 8 });

  const is3 = s.shape === 'sphere' || s.shape === 'dome';
  const layers = s.shape === 'dome' ? Math.ceil(s.d / 2) : s.d;
  // dome layers are the sphere's top half, numbered from 0 at the floor
  const realY = (i: number) => (s.shape === 'dome' ? i + Math.floor(s.d / 2) : i);
  const [W, H] = is3 ? [s.d, s.d] : s.shape === 'circle' ? [s.w, s.w] : [s.w, s.h];
  const solid = s.style === 'filled' ? 'filled' : 'hollow';
  const { grid, under } = useMemo(() => is3
    ? { grid: layer(s.d, realY(s.layer), solid), under: s.layer > 0 ? layer(s.d, realY(s.layer - 1), solid) : null }
    : { grid: flat(W, H, s.style), under: null }, [s, W, H]); // eslint-disable-line react-hooks/exhaustive-deps
  const total = useMemo(() => {
    if (!is3) return 0;
    let t = 0;
    for (let i = 0; i < layers; i++) t += count(layer(s.d, realY(i), solid));
    return t;
  }, [s.shape, s.d, s.style]); // eslint-disable-line react-hooks/exhaustive-deps
  const n = count(grid);

  /** A change to the shape itself: the hover line clears, as the old page's redraw did. */
  const change = (f: (s: S) => S) => { setHoverText(''); setS(f); };
  const setSize = (v: string | number) => change(x => {
    const size = clampSize(v);
    if (x.shape === 'sphere' || x.shape === 'dome') { const d = size, L = x.shape === 'dome' ? Math.ceil(d / 2) : d; return { ...x, d, layer: Math.min(x.layer, L - 1) }; }
    return { ...x, w: size };
  });
  const setLayer = (i: number) => change(x => ({ ...x, layer: Math.min(layers - 1, Math.max(0, i)) }));
  const pickShape = (shape: string) => change(x => {
    const three = shape === 'sphere' || shape === 'dome', L = shape === 'dome' ? Math.ceil(x.d / 2) : x.d;
    return { ...x, shape, style: three && x.style === 'thick' ? 'thin' : x.style, layer: Math.min(x.layer, L - 1) };
  });

  const draw = () => {
    const el = cv.current!, box = stage.current!;
    const fit = Math.max(2, Math.floor(Math.min(box.clientWidth - 2 * PAD, Math.max(320, box.clientHeight - 2 * PAD)) / Math.max(W, H)));
    const c = zoom ? Math.max(2, Math.round(fit * zoom)) : fit;
    drawn.current = { c, pad: paint(el, c, W, H, grid, under, { nums: show.nums, centre: show.centre, ghost: show.ghost && is3, hover }) };
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useLayoutEffect(() => { draw(); });
  useEffect(() => {
    icons.current!.querySelectorAll<HTMLCanvasElement>('canvas[data-icon]').forEach(c => drawIcon(c, c.dataset.icon!));
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(() => { if (!zoomRef.current) drawRef.current(); });
    ro.observe(stage.current!);
    return () => ro.disconnect();
  }, []);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;

  // hover: which block, measured from the middle, and how many in that row
  const onMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const el = cv.current!, r = el.getBoundingClientRect(), k = el.width / r.width, { pad, c } = drawn.current;
    const gx = Math.floor(((e.clientX - r.left) * k - pad) / c), gy = Math.floor(((e.clientY - r.top) * k - pad) / c);
    if (gx < 0 || gy < 0 || gx >= W || gy >= H) { if (hover) { setHover(null); setHoverText(''); } return; }
    if (hover && hover[0] === gx && hover[1] === gy) return;
    setHover([gx, gy]);
    const mx = gx - (W - 1) / 2, mz = gy - (H - 1) / 2;
    setHoverText(`Block ${gx}, ${gy} · ${mx >= 0 ? '+' : ''}${mx}, ${mz >= 0 ? '+' : ''}${mz} from the middle · ${sum(grid[gy])} in this row${grid[gy][gx] ? '' : ' · empty'}`);
  };
  const savePng = () => {
    const out = document.createElement('canvas');
    const c = Math.max(8, Math.min(24, Math.floor(2400 / Math.max(W, H))));
    paint(out, c, W, H, grid, under, { nums: true, centre: show.centre, ghost: false });
    const a = document.createElement('a');
    a.download = 'parchrome-' + s.shape + '-' + (is3 ? s.d + '-layer-' + (s.layer + 1) : W + 'x' + H) + '.png';
    a.href = out.toDataURL('image/png');
    a.click();
  };

  const even = (is3 ? s.d : s.w) % 2 === 0;
  const profile = [];
  if (is3) for (let i = layers - 1; i >= 0; i--) {
    const wide = Math.max(0, ...layer(s.d, realY(i), 'filled').map(sum));
    profile.push(<button key={i} type="button" data-layer={i} aria-pressed={i === s.layer} aria-label={'Layer ' + (i + 1)} onClick={() => setLayer(i)}><i style={{ width: wide / s.d * 100 + '%' }} /></button>);
  }

  return (
    <ToolPage title="Pixel" sub="Circle.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Pixel circle generator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Draw the{' '}<em>blueprint.</em></h3>
                <p className="mch-sec-sub">Pick a shape and a size. Every square on the right is one block.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen cir-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <h4 className="pt-h">Shape</h4>
                  <div className="pt-slots cir-shapes" id="cirShape" role="group" aria-label="Shape" ref={icons}>
                    {SHAPES.map(([k, name], i) => (
                      <Fragment key={k}>{i ? ' ' : null}
                        <button type="button" className="pt-slot cir-shape" data-shape={k} aria-pressed={s.shape === k} onClick={() => pickShape(k)}>
                          <canvas data-icon={k} width="15" height="15" aria-hidden="true" /><span>{name}</span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Size</h4>
                  <div className="cir-size">
                    <label className="pt-lbl" htmlFor="cirWNum" id="cirWK">{s.shape === 'ellipse' ? 'Width' : 'Diameter'}</label>{' '}
                    <div className="cir-range">
                      <input type="range" id="cirW" min="3" max="255" value={is3 ? s.d : s.w} aria-labelledby="cirWK" onChange={e => setSize(e.target.value)} />
                      <NumBox className="pt-input" id="cirWNum" min="3" max="255" value={is3 ? s.d : s.w} aria-labelledby="cirWK" onCommit={setSize} />
                    </div>
                  </div>
                  <div className="cir-size" id="cirHField" hidden={s.shape !== 'ellipse'}>
                    <label className="pt-lbl" htmlFor="cirHNum" id="cirHK">Length</label>{' '}
                    <div className="cir-range">
                      <input type="range" id="cirH" min="3" max="255" value={s.h} aria-labelledby="cirHK" onChange={e => change(x => ({ ...x, h: clampSize(e.target.value) }))} />
                      <NumBox className="pt-input" id="cirHNum" min="3" max="255" value={s.h} aria-labelledby="cirHK" onCommit={v => change(x => ({ ...x, h: clampSize(v) }))} />
                    </div>
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Style</h4>
                  <div className="pt-seg" id="cirStyle" role="group" aria-label="Style">
                    {['thin', 'thick', 'filled'].map(v => (
                      <button key={v} type="button" data-style={v} aria-pressed={s.style === v} hidden={is3 && v === 'thick'} onClick={() => change(x => ({ ...x, style: v }))}>{is3 && v === 'thin' ? 'Hollow' : STYLE_NAMES[v]}</button>
                    ))}
                  </div>
                </div>
                <div className="pt-panel" data-3d="" hidden={!is3}>
                  <div className="pt-head">
                    <h4 className="pt-h" id="cirLayerK">Layer {s.layer + 1} of {layers}</h4>
                    <div className="cir-step">
                      <button type="button" id="cirPrev" aria-label="Layer below" disabled={s.layer <= 0} onClick={() => setLayer(s.layer - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg></button>{' '}
                      <button type="button" id="cirNext" aria-label="Layer above" disabled={s.layer >= layers - 1} onClick={() => setLayer(s.layer + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
                    </div>
                  </div>{' '}
                  <input type="range" className="cir-layer" id="cirLayerRange" min="0" max={layers - 1} value={s.layer} aria-label="Layer" onChange={e => setLayer(+e.target.value)} />{' '}
                  <div className="cir-profile" id="cirProfile" role="group" aria-label="Side view, one bar per layer. Pick a layer.">{profile}</div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Show</h4>{' '}
                  <label className="pt-toggle"><input type="checkbox" id="cirNums" checked={show.nums} onChange={e => setShow(x => ({ ...x, nums: e.target.checked }))} /><span />Numbers every 5 blocks</label>{' '}
                  <label className="pt-toggle"><input type="checkbox" id="cirCentre" checked={show.centre} onChange={e => setShow(x => ({ ...x, centre: e.target.checked }))} /><span />Centre lines</label>{' '}
                  <label className="pt-toggle" data-3d="" hidden={!is3}><input type="checkbox" id="cirGhost" checked={show.ghost} onChange={e => setShow(x => ({ ...x, ghost: e.target.checked }))} /><span />The layer below, faint</label>
                </div>
              </div>
              <aside className="mct-out pt-out cir-out" aria-label="Blueprint">
                <div className="cir-board">
                  <div className="cir-tools">
                    <dl className="cir-stats" id="cirStats">
                      <div><dt>{is3 ? 'This layer' : 'Blocks'}</dt><dd>{n.toLocaleString('en-US')}</dd><span>{stacks(n)}</span></div>
                      {is3 ? <div><dt>Whole {s.shape}</dt><dd id="cirTotal">{total.toLocaleString('en-US')}</dd><span>{stacks(total)}</span></div> : null}
                      <div><dt>Size</dt><dd>{W} × {is3 ? layers + ' × ' + H : H}</dd><span>{is3 ? 'wide, high, deep' : 'wide by long'}</span></div>
                    </dl>
                    <div className="cir-zoom" role="group" aria-label="Zoom">
                      <button type="button" id="cirZoomOut" aria-label="Zoom out" onClick={() => setZoom(z => Math.max(0.25, (z || 1) / 1.5))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg></button>{' '}
                      <button type="button" id="cirFit" onClick={() => setZoom(0)}>Fit</button>{' '}
                      <button type="button" id="cirZoomIn" aria-label="Zoom in" onClick={() => setZoom(z => Math.min(8, (z || 1) * 1.5))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>
                    </div>
                  </div>
                  <div className="cir-stage" id="cirStage" ref={stage}>
                    <canvas id="cirCanvas" aria-label="Blueprint. Each square is one block." ref={cv} onMouseMove={onMove} onMouseLeave={() => { setHover(null); setHoverText(''); }} />
                  </div>
                  <div className="cir-foot">
                    <span className="cir-hover" id="cirHover" aria-live="polite">{hoverText}</span>{' '}
                    <button type="button" className="pt-btn" id="cirPng" onClick={savePng}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg><span>Save PNG</span></button>
                  </div>
                </div>
                <ul className="pt-notes" id="cirNote">
                  {even ? <li>An even size has no single middle block: the centre lines fall between two blocks.</li> : null}
                  {s.style === 'thin' && !is3 ? <li>Thin outlines touch only at corners. Pick Thick outline for a wall you can walk along.</li> : null}
                  {is3 ? <li>Build from layer 1 up. The faint squares show the layer below, to line the next one up.</li> : null}
                </ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
