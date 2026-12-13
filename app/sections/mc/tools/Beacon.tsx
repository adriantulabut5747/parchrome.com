// /minecraft/tools/beacon: the closest stained glass stacks for a beam colour. The search tries every
// order of 1 to 6 glass in a worker (beacon.worker.ts), keeps the closest few by a fast RGB distance,
// then ranks them by CIEDE2000 for the match %. Glass colours: DyeColor textureDiffuseColor.
import { Fragment, useEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import { reducedMotion, u } from '../core';
import * as D from '../dyes';
import { beam, search, type Found } from './beaconSearch';

const COLS = D.LIST.map(d => d.tex);
const glassImg = (id: string) => '/minecrafticons/blocks/' + id + '_stained_glass.png';
const beamOf = (ids: string[]) => beam(ids.map(id => D.byId(id).tex));

interface Result { ids: string[]; color: number; de: number }
interface S {
  target: number; max: number; results: Result[]; pick: Result | null; own: string[]; view: 'auto' | 'own'; cmd: 'place' | 'give';
  hexT: string; pickerT: string; busy: boolean; status: string;
}

/** The best stack for each number of glass; a longer stack only earns a row if it beats every shorter one. */
function rank(best: Found[][], target: number): Result[] {
  const firsts: Result[] = [];
  for (let n = 1; n < best.length; n++) {
    const ranked = best[n].map(r => ({ ids: r.idx.map(i => D.LIST[i].id), color: r.color, de: D.de(r.color, target) })).sort((a, b) => a.de - b.de);
    if (ranked[0]) firsts.push(ranked[0]);
  }
  const keep: Result[] = [];
  let bestDe = Infinity;
  for (const r of firsts) if (r.de < bestDe - 0.05) { keep.push(r); bestDe = r.de; }
  return keep;
}

/** The beam picture: the beacon, the glass and the beam after each one, scrolling upward. */
function useBeam(canvas: React.RefObject<HTMLCanvasElement | null>, ids: string[]) {
  const shown = useRef(ids);
  shown.current = ids;
  const kickRef = useRef(() => {});
  useEffect(() => {
    const cv = canvas.current!, ctx = cv.getContext('2d')!, reduced = reducedMotion(), t0 = performance.now();
    let raf = 0;
    const beamTex = D.img('/minecrafticons/entity/beacon_beam.png'), beaconTex = D.img('/minecrafticons/blocks/beacon.png'), shellTex = D.img('/minecrafticons/blocks/glass.png');
    const frame = (now: number) => {
      const W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
      if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, W, H);
      const ids = shown.current, cols = beamOf(ids);
      const B = Math.min(64, Math.floor((H - 40) / (ids.length + 3))), cx = W / 2, bottom = H - 24;
      const bw = Math.max(6, Math.round(B * 0.28)), scroll = reduced ? 0 : ((now - t0) / 1000 * 40) % 32;
      // the beam: white above the beacon, then each glass's mix, the last one up to the sky
      const segs = [{ y0: bottom - B * 2, y1: bottom - B, c: 0xffffff }];
      ids.forEach((_, i) => segs.push({ y0: i === ids.length - 1 ? 0 : bottom - B * (i + 3), y1: bottom - B * (i + 2), c: cols[i] }));
      if (!ids.length) segs[0].y0 = 0;
      for (const g of segs) {
        const hexc = D.hex(g.c);
        const grd = ctx.createLinearGradient(cx - bw * 3, 0, cx + bw * 3, 0); // glow
        grd.addColorStop(0, 'rgba(0,0,0,0)'); grd.addColorStop(0.5, hexc + '55'); grd.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grd;
        ctx.fillRect(cx - bw * 3, g.y0, bw * 6, g.y1 - g.y0);
        // the core: the game's beam texture, tinted
        ctx.save();
        ctx.beginPath(); ctx.rect(cx - bw / 2, g.y0, bw, g.y1 - g.y0); ctx.clip();
        ctx.fillStyle = hexc; ctx.fillRect(cx - bw / 2, g.y0, bw, g.y1 - g.y0);
        if (D.ready(beamTex)) {
          ctx.globalCompositeOperation = 'multiply';
          for (let y = g.y1 + 32 - scroll; y > g.y0 - 32; y -= 32) ctx.drawImage(beamTex, cx - bw / 2, y - 32, bw, 32);
          ctx.globalCompositeOperation = 'source-over';
        }
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(cx - bw / 6, g.y0, bw / 3, g.y1 - g.y0);
        ctx.restore();
      }
      if (D.ready(beaconTex)) {
        ctx.drawImage(beaconTex, cx - B / 2 + B * 0.19, bottom - B + B * 0.19, B * 0.62, B * 0.62);
        if (D.ready(shellTex)) ctx.drawImage(shellTex, cx - B / 2, bottom - B, B, B);
      }
      ids.forEach((id, i) => {
        const im = D.img(glassImg(id));
        if (D.ready(im)) ctx.drawImage(im, cx - B / 2, bottom - B * (i + 3), B, B);
        ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1;
        ctx.strokeRect(cx - B / 2 + 0.5, bottom - B * (i + 3) + 0.5, B - 1, B - 1);
      });
      // labels: the beam after each glass
      ctx.font = '600 11px Sora, sans-serif';
      ctx.textBaseline = 'middle';
      ids.forEach((id, i) => {
        const y = bottom - B * (i + 3) + B / 2;
        ctx.textAlign = 'left'; ctx.fillStyle = '#a9adb3'; ctx.fillText(D.byId(id).name, cx + B / 2 + 12, y - 7);
        ctx.fillStyle = '#e6e8eb'; ctx.font = '500 11px ' + getComputedStyle(document.body).getPropertyValue('--mch-mono'); ctx.fillText(D.hex(cols[i]), cx + B / 2 + 12, y + 8);
        ctx.font = '600 11px Sora, sans-serif';
      });
      ctx.textAlign = 'right'; ctx.fillStyle = '#80858c'; ctx.fillText('Beacon', cx - B / 2 - 12, bottom - B / 2);
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    const kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
    kickRef.current = kick;
    [beamTex, beaconTex, shellTex, ...D.LIST.map(d => D.img(glassImg(d.id)))].forEach(im => im.addEventListener('load', kick));
    const ro = 'ResizeObserver' in window ? new ResizeObserver(kick) : null;
    ro?.observe(cv);
    kick();
    return () => { cancelAnimationFrame(raf); ro?.disconnect(); kickRef.current = () => {}; };
  }, [canvas]);
  useEffect(() => kickRef.current(), [ids]);
}

export function Beacon() {
  const start = 0xff007f;
  const [s, setS] = useState<S>({ target: start, max: 6, results: [], pick: null, own: ['red', 'blue'], view: 'auto', cmd: 'place', hexT: D.hex(start), pickerT: D.hex(start), busy: false, status: '' });
  const [pos, setPos] = useState(['', '', '']);
  const canvas = useRef<HTMLCanvasElement>(null);
  const job = useRef(0);
  const worker = useRef<Worker | null>(null);
  const set = (p: Partial<S> | ((s: S) => Partial<S>)) => setS(x => ({ ...x, ...(typeof p === 'function' ? p(x) : p) }));

  // ---- the search, in a worker ----
  const startSearch = (target: number, max: number) => {
    const me = ++job.current;
    set({ busy: true, status: 'Trying every stack of up to ' + max + ' glass…' });
    const done = (best: Found[][]) => {
      if (me !== job.current) return;
      const results = rank(best, target);
      set(x => ({ results, busy: false, status: results.length ? 'Best stack for each number of glass. Fewer glass is listed only when it is as close.' : '', pick: x.view === 'auto' ? results[results.length - 1] : x.pick }));
    };
    if (window.Worker) {
      worker.current?.terminate();
      const w = (worker.current = new Worker(new URL('./beacon.worker.ts', import.meta.url), { type: 'module' }));
      w.onmessage = e => done(e.data);
      w.postMessage({ cols: COLS, target, max });
    } else setTimeout(() => done(search(COLS, target, max, 24)), 20);
  };
  useEffect(() => { startSearch(s.target, s.max); return () => worker.current?.terminate(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const setTarget = (n: number | null, from?: 'hex' | 'picker') => {
    if (n == null) return;
    set(x => ({ target: n, view: 'auto', hexT: from === 'hex' ? x.hexT : D.hex(n), pickerT: from === 'picker' ? x.pickerT : D.hex(n) }));
    startSearch(n, s.max);
  };

  const ids = s.view === 'own' ? s.own : s.pick ? s.pick.ids : [];
  useBeam(canvas, ids);
  const cols = beamOf(ids), res = cols.length ? cols[cols.length - 1] : null;
  const ownCols = beamOf(s.own), ownRes = ownCols.length ? ownCols[ownCols.length - 1] : null;

  // the commands: a number = the beacon's Y, so the glass starts one above it; "~" = your feet (stand on the beacon)
  const [X, Y, Z] = pos.map(v => v.trim() || '~');
  const up = (y: string, i: number) => (/^-?\d+$/.test(y) ? String(+y + i) : '~' + (i - 1 || ''));
  let lines: string[];
  if (s.cmd === 'place') lines = ids.map((id, i) => `/setblock ${X} ${up(Y, i + 1)} ${Z} minecraft:${id}_stained_glass`);
  else {
    const n: Record<string, number> = {};
    for (const id of ids) n[id] = (n[id] || 0) + 1;
    lines = Object.keys(n).map(id => `/give @p minecraft:${id}_stained_glass ${n[id]}`);
  }
  const out = lines.join('\n');

  return (
    <ToolPage title="Beacon" sub="Colour.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Beacon colour calculator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Colour the{' '}<em>beam.</em></h3>
                <p className="mch-sec-sub">Pick the colour you want. The calculator tries every order of stained glass and shows the closest stacks.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen bcn-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <h4 className="pt-h">Colour you want</h4>
                  <div className="bcn-target">
                    <label className="bcn-pick"><input type="color" id="bcnPicker" value={s.pickerT} aria-label="Pick the beam colour" onChange={e => { const v = e.target.value; set({ pickerT: v }); setTarget(D.parse(v), 'picker'); }} /></label>{' '}
                    <div className="bcn-hexf">
                      <label className="pt-lbl" htmlFor="bcnHex">Hex code</label>{' '}
                      <input className="pt-input" id="bcnHex" type="text" maxLength={7} spellCheck="false" autoComplete="off" value={s.hexT} onChange={e => { const v = e.target.value; set({ hexT: v }); setTarget(D.parse(v), 'hex'); }} />
                    </div>
                  </div>{' '}
                  <span className="pt-lbl">Or start from a glass colour</span>{' '}
                  <div className="pt-slots bcn-row" id="bcnQuick" role="group" aria-label="Glass colours">
                    {D.LIST.map(d => <button key={d.id} type="button" className="pt-slot bcn-glass" data-quick={d.id} title={d.name} aria-label={`${d.name} (${D.hex(d.tex)})`} onClick={() => setTarget(d.tex)}><img src={u(glassImg(d.id))} alt="" /></button>)}
                  </div>
                </div>
                <div className="pt-panel">
                  <div className="pt-head">
                    <h4 className="pt-h">Closest stacks</h4>
                    <div className="pt-filter" id="bcnMax" role="group" aria-label="Most glass to use">
                      {[2, 3, 4, 5, 6].map(n => <button key={n} type="button" data-max={n} aria-pressed={s.max === n} onClick={() => { set({ max: n, view: 'auto' }); startSearch(s.target, n); }}>{n === 6 ? '6 glass' : n}</button>)}
                    </div>
                  </div>
                  <p className="bcn-status" id="bcnStatus" role="status" aria-live="polite">{s.status}</p>
                  <ol className="bcn-results" id="bcnResults" aria-busy={s.busy ? 'true' : undefined}>
                    {s.results.map((r, i) => (
                      <li key={i}><button type="button" className="bcn-res" data-res={i} aria-pressed={s.view === 'auto' && s.pick === r} onClick={() => set({ pick: r, view: 'auto' })}>
                        <span className="bcn-res-n">{r.ids.length}</span>
                        <span className="bcn-res-stack">{r.ids.map((id, k) => <img key={k} src={u(glassImg(id))} alt={D.byId(id).name} title={D.byId(id).name} />)}</span>
                        <span className="bcn-res-sw" style={{ background: D.hex(r.color) }} />
                        <span className="bcn-res-m"><b>{D.match(r.color, s.target)}%</b><small>{D.hex(r.color)}</small></span>
                      </button></li>
                    ))}
                  </ol>
                  <p className="crd-hint">Stacks read bottom to top, starting on the beacon.</p>
                </div>
                <div className="pt-panel">
                  <div className="pt-head">
                    <h4 className="pt-h">Build your own</h4>
                    <div className="bcn-own-acts">
                      <button type="button" className="pt-link" id="bcnClearOwn" onClick={() => set({ own: [], view: 'own' })}>Clear</button>{' '}
                      <button type="button" className="pt-link" id="bcnShowOwn" aria-pressed={s.view === 'own'} onClick={() => set(x => ({ view: x.view === 'own' ? 'auto' : 'own' }))}>Show on the right</button>
                    </div>
                  </div>
                  <ol className="bcn-own" id="bcnOwn" aria-label="Your stack, bottom to top. Click a glass to remove it.">
                    {s.own.length ? s.own.map((id, i) => (
                      <li key={i}><button type="button" className="pt-slot bcn-own-slot" data-own={i} aria-label={`Remove ${D.byId(id).name} (glass ${i + 1})`} onClick={() => set(x => ({ own: x.own.filter((_, k) => k !== i), view: 'own' }))}><img src={u(glassImg(id))} alt="" /><i>{i + 1}</i></button></li>
                    )) : <li className="bcn-own-empty">Add glass from the colours below.</li>}
                  </ol>
                  <div className="bcn-own-res">
                    <span id="bcnOwnRes">{ownRes != null ? <><span style={{ background: D.hex(ownRes) }} />{D.hex(ownRes)}</> : null}</span>
                    <button type="button" className="pt-link" id="bcnUse" disabled={ownRes == null} onClick={() => setTarget(ownRes)}>Use as the colour you want</button>
                  </div>{' '}
                  <span className="pt-lbl">Add glass on top</span>{' '}
                  <div className="pt-slots bcn-row" id="bcnPalette" role="group" aria-label="Add glass">
                    {D.LIST.map(d => <button key={d.id} type="button" className="pt-slot bcn-glass" data-add={d.id} title={'Add ' + d.name} aria-label={`Add ${d.name} glass on top`} onClick={() => set(x => (x.own.length >= 10 ? {} : { own: [...x.own, d.id], view: 'own' }))}><img src={u(glassImg(d.id))} alt="" /></button>)}
                  </div>
                </div>
              </div>
              <aside className="mct-out pt-out bcn-out" aria-label="Beam">
                <div className="bcn-stage">
                  <canvas id="bcnCanvas" aria-hidden="true" ref={canvas} />
                  <div className="bcn-beam" id="bcnBeam" />{' '}
                  <span className="bcn-out-k" id="bcnOutK">{s.view === 'own' ? 'Your stack' : 'Closest stack'}</span>
                </div>
                <div className="bcn-compare">
                  <div><span className="bcn-sw" id="bcnTargetSw" style={{ background: D.hex(s.target) }} /><small>You want</small><b id="bcnTargetHex">{D.hex(s.target)}</b></div>
                  <div><span className="bcn-sw" id="bcnResultSw" style={{ background: res == null ? 'transparent' : D.hex(res) }} /><small>The beam</small><b id="bcnResultHex">{res == null ? 'No glass' : D.hex(res)}</b></div>{' '}
                  <strong className="bcn-match" id="bcnMatch">{res == null ? '' : D.match(res, s.target) + '% match'}</strong>
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head">
                    <div className="pt-ver" id="bcnCmdSeg" role="group" aria-label="Command">
                      <button type="button" data-cmd="place" aria-pressed={s.cmd === 'place'} onClick={() => set({ cmd: 'place' })}>Place the glass</button>
                      <button type="button" data-cmd="give" aria-pressed={s.cmd === 'give'} onClick={() => set({ cmd: 'give' })}>Give me the glass</button>
                    </div>
                  </div>
                  <div className="bcn-pos" id="bcnPos" hidden={s.cmd !== 'place'}>
                    <span className="pt-lbl">Beacon at</span>
                    {['X', 'Y', 'Z'].map((k, i) => <Fragment key={k}>{' '}<input className="pt-input" id={'bcn' + k} type="text" placeholder={k} aria-label={'Beacon ' + k} autoComplete="off" value={pos[i]} onChange={e => { const v = e.target.value; setPos(p => p.map((x, j) => (j === i ? v : x))); }} /></Fragment>)}
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className="mct-code" id="bcnCmd">{out || 'Pick a stack first.'}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta">Empty boxes: stand on the beacon and run them</span>{' '}
                      <CopyBtn className="pt-copy" id="bcnCopy" text={out} disabled={!out} aria-label="Copy the commands" />
                    </div>
                  </div>
                </div>
                <ul className="pt-notes">
                  <li>Glass panes colour the beam the same as glass blocks, and there can be air between them.</li>
                  <li>Tinted glass stops the beam. The top glass changes the colour most.</li>
                </ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
