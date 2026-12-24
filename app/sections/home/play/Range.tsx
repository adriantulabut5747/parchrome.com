// Fifteen targets with a crosshair of your choice: tap them as fast as you can, then copy the crosshair's code into Valorant.
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { json, u } from '../../codm/util';
import { dpr, drawCross, ok, parse, reach } from '../../valorant/crosshair';
import { Copy, useBest } from './bits';

interface Xh { id: string; name: string; code: string }
const SHOTS = 15;
const DARK = { flat: '#1a1c21' };

/** One crosshair drawn at `px` screen pixels per game pixel, never wider than its canvas. */
function Cross({ code, size, px }: { code: string; size: number; px: number }) {
  const c = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const k = dpr(), x = parse(code), side = Math.round(size * k), g = c.current!.getContext('2d')!;
    c.current!.width = c.current!.height = side;
    drawCross(g, x, Math.floor(side / 2), Math.floor(side / 2), Math.min(Math.round(px * k), (side * 0.46) / reach(x)), { move: 0, fire: 0 });
  }, [code, size, px]);
  return <canvas ref={c} style={{ width: size, height: size }} aria-hidden="true" />;
}

const spot = () => ({ x: 10 + Math.random() * 80, y: 18 + Math.random() * 64, s: 0.75 + Math.random() * 0.5 });

export default function Range() {
  const [list, setList] = useState<Xh[]>([]), [at, setAt] = useState(0);
  const [shot, setShot] = useState(-1), [t, setT] = useState(spot), [ms, setMs] = useState(0), [miss, setMiss] = useState(0); // shot -1: not started, SHOTS: over
  const [best, tell] = useBest('pc-home-range', (a, b) => a < b);
  const began = useRef(0), cross = useRef<HTMLDivElement>(null), field = useRef<HTMLDivElement>(null);
  useEffect(() => { json<{ xh: Xh[] }>('/valorant-crosshair-gallery.json').then(d => d && setList(d.xh.filter(x => ok(x.code)))); }, []);
  const xh = list[at], on = shot >= 0 && shot < SHOTS;
  const start = () => { setMiss(0); setT(spot()); setShot(0); began.current = performance.now(); };
  const hit = () => {
    if (!on) return;
    if (shot + 1 === SHOTS) { const each = Math.round((performance.now() - began.current) / SHOTS); setMs(each); tell(each); }
    setT(spot());
    setShot(shot + 1);
  };
  const aim = (e: PointerEvent) => {
    const r = field.current!.getBoundingClientRect();
    cross.current!.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
  };
  return (
    <div className={'hq-range' + (list.length ? '' : ' is-wait')}>
      <div ref={field} className={'hq-field' + (on ? ' is-on' : '')} onPointerMove={aim} onPointerDown={e => { aim(e); if (on && !(e.target as Element).closest('button')) setMiss(miss + 1); }}>
        <img src={u('/images/valorant/maps/the-range.webp')} alt="" width={1600} height={900} />
        {on && <button key={shot} type="button" className="hq-orb" autoFocus={shot > 0 && document.activeElement?.classList.contains('hq-orb')} aria-label={`Target ${shot + 1} of ${SHOTS}`} style={{ left: t.x + '%', top: t.y + '%', scale: String(t.s) }} onPointerDown={hit} onClick={e => { if (!e.detail) hit(); }} />}
        <div ref={cross} className="hq-cross">{xh && <Cross code={xh.code} size={120} px={2} />}</div>
        {on ? <p className="hq-count hh-num">{shot} / {SHOTS}</p> : (
          <div className="hq-start" aria-live="polite">
            {shot === SHOTS && <><strong className="hh-num">{ms} ms</strong><p>a target, {miss ? `with ${miss} ${miss === 1 ? 'miss' : 'misses'}` : 'without a miss'}. {best === ms ? 'That is your best.' : `Your best is ${best} ms.`}</p></>}
            <button type="button" className="hh-key is-red" onClick={start}>{shot === SHOTS ? 'Again' : 'Start shooting'}</button>
          </div>
        )}
      </div>
      <div className="hq-picks">
        <div className="hq-xh"><span><b>{xh?.name}</b><small>Pick one and shoot</small></span>{xh && <Copy text={xh.code}>Copy code</Copy>}</div>
        <div className="hq-grid hq-well" role="group" aria-label="Crosshairs">
          {list.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} aria-label={x.name} title={x.name} style={{ background: i === at ? undefined : DARK.flat }} onClick={() => setAt(i)}><Cross code={x.code} size={48} px={1.5} /></button>)}
        </div>
      </div>
    </div>
  );
}
