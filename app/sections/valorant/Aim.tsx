// The lobby's aim lab: a small Aimlabs in the page. Six tasks of a minute in one room, at the visitor's own sensitivity and crosshair,
// and after every round where their shots landed. The rules are in aimRules.ts, the room in aimRoom.ts, the mouse and the clock in aimRun.ts.
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { calm } from '~/shell/seen';
import { json } from '../codm/util';
import { Copy } from '../home/play/bits';
import { openRoom } from './aimRoom';
import { TASKS, type Reading, type TaskId } from './aimRules';
import { runLab, type Phase } from './aimRun';
import { dpr, drawCross, ok, parse, reach, store } from './crosshair';
import { u } from './format';
import paint from './walls/greybrick.webp';
import './aim.css';

interface Xh { id: string; name: string; code: string }
interface Kept { sens?: number; mute?: boolean; xh?: string; best?: Partial<Record<TaskId, number>> }
const KEY = 'vl-aim', en = (n: number) => n.toLocaleString('en-US'), sensOf = (s: string) => { const n = parseFloat(s.replace(',', '.')); return n > 0 && n <= 10 ? n : 0; };
const byTouch = (e: MouseEvent) => { const t = (e.nativeEvent as PointerEvent).pointerType; return t ? t === 'touch' : matchMedia('(pointer: coarse)').matches; };

/** One crosshair at the game's own size, or smaller when its box is. */
function Cross({ code, size }: { code: string; size: number }) {
  const c = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const k = dpr(), x = parse(code), side = Math.round(size * k), g = c.current!.getContext('2d')!; c.current!.width = c.current!.height = side;
    drawCross(g, x, Math.floor(side / 2), Math.floor(side / 2), Math.min(Math.max(1, Math.round(k * 1.25)), (side * 0.46) / reach(x)), { move: 0, fire: 0 });
  }, [code, size]);
  return <canvas ref={c} style={{ width: size, height: size }} aria-hidden="true" />;
}

// ---------- the small drawing of every task: x, y, size, and 1 for an orb that comes later ----------
const ART: Record<TaskId, number[][]> = {
  gridshot: [[32, 18, 7], [80, 36, 7], [104, 54, 7], [56, 18, 7, 1], [80, 18, 7, 1], [104, 18, 7, 1], [32, 36, 7, 1], [56, 36, 7, 1], [104, 36, 7, 1], [32, 54, 7, 1], [56, 54, 7, 1], [80, 54, 7, 1]],
  spidershot: [[68, 36, 8], [22, 22, 7, 1], [112, 18, 7, 1], [32, 58, 7, 1], [118, 52, 7, 1]],
  microshot: [[68, 36, 4], [80, 30, 4, 1], [60, 46, 4, 1], [76, 44, 4, 1]],
  sixshot: [[26, 24, 4], [50, 50, 4], [64, 18, 4], [84, 42, 4], [106, 22, 4], [114, 54, 4]],
  strafetrack: [[78, 36, 9], [58, 36, 9, 1], [38, 36, 9, 1]],
  reflexshot: [[68, 36, 9]],
};
const Art = ({ id }: { id: TaskId }) => (
  <svg viewBox="0 0 136 72" aria-hidden="true">
    {id === 'spidershot' && <path d="M68 36 22 22M68 36l44-18M68 36 32 58M68 36l50 16" />}{id === 'strafetrack' && <path d="M22 36h92M30 28l-8 8 8 8M106 28l8 8-8 8" />}{id === 'reflexshot' && <><circle cx="68" cy="36" r="17" className="is-ring" /><circle cx="68" cy="36" r="26" className="is-ring" /></>}
    {ART[id].map(([x, y, r, later], i) => <circle key={i} cx={x} cy={y} r={r} className={later ? 'is-later' : 'is-up'} />)}
  </svg>
);

/** Every shot around one orb, turned so each flick comes in from the left. */
const Landed = ({ got, track }: { got: Reading; track: boolean }) => (
  <figure className="lab-map">
    <svg viewBox="-3.6 -2.7 7.2 5.4" role="img" aria-label={track ? 'Where your crosshair was around the orb' : 'Where your shots landed around the orb'}>
      <path d="M-3.6 0h7.2M0-2.7v5.4" className="is-axis" /><circle r="1" className="is-orb" />
      {got.shots.map((s, i) => { const far = Math.hypot(s.along, s.off), k = Math.min(1, 2.5 / Math.max(far, 0.01)); return <circle key={i} cx={(s.along * k).toFixed(2)} cy={(-s.off * k).toFixed(2)} r={track ? 0.05 : 0.075} className={s.hit ? 'is-hit' : 'is-miss'} />; })}
    </svg>
    <figcaption><span>{track ? 'Behind' : 'Too short'}</span><span>{track ? 'Ahead' : 'Too far'}</span></figcaption>
  </figure>
);

export default function Aim() {
  const [kept] = useState(() => store.get<Kept>(KEY, {}) || {}), [best, setBest] = useState(kept.best ?? {}), [mute, setMute] = useState(!!kept.mute), [sens, setSens] = useState(String(sensOf(String(kept.sens ?? '')) || 0.4));
  const [id, setId] = useState<TaskId>('gridshot'), [phase, setPhase] = useState<Phase>('wait'), [got, setGot] = useState<Reading & { was: number }>(), [dead, setDead] = useState(false), [ready, setReady] = useState(false);
  const [list, setList] = useState<Xh[]>([]), [xh, setXh] = useState<Xh>();
  const view = useRef<HTMLDivElement>(null), cross = useRef<HTMLDivElement>(null), count = useRef<HTMLElement>(null), time = useRef<HTMLElement>(null), points = useRef<HTMLElement>(null), share = useRef<HTMLElement>(null);
  const lab = useRef<ReturnType<typeof runLab> | null>(null), over = useRef(0), now = useRef({ sens: 0.4, mute, id, best }), task = TASKS.find(t => t.id === id)!, track = id === 'strafetrack';
  now.current = { sens: sensOf(sens) || now.current.sens, mute, id, best };

  useEffect(() => { store.set(KEY, { sens: now.current.sens, mute, best, xh: xh?.id ?? kept.xh } satisfies Kept); }, [sens, mute, best, xh, kept]);
  useEffect(() => {
    json<{ xh: Xh[] }>('/valorant-crosshair-gallery.json').then(d => {
      const mine = store.get<{ n: string; c: string }[]>('vl-xh-saved', []).slice(0, 10).map(s => ({ id: s.c, name: s.n, code: s.c })), all = [...mine, ...(d?.xh ?? [])].filter(x => ok(x.code)); // the ones they made in the crosshair maker come first
      setList(all); setXh(all.find(x => x.id === kept.xh) ?? all[0]);
    });
  }, [kept]);
  useEffect(() => {
    // made here, not in the markup: a canvas whose graphics were let go can't be used again
    const canvas = document.createElement('canvas'); let on = true; canvas.className = 'lab-room'; canvas.setAttribute('aria-hidden', 'true'); canvas.addEventListener('webglcontextlost', () => { if (!on) return; lab.current?.stop(); lab.current = null; setPhase('wait'); setDead(true); }); // the card took the room away: give the mouse back
    view.current!.prepend(canvas);
    openRoom(canvas, paint).then(room => {
      if (!on) { room.stop(); return; }
      lab.current = runLab(canvas, room, { cross: cross.current!, count: count.current!, time: time.current!, points: points.current!, share: share.current! }, {
        calm: calm(), touch: matchMedia('(pointer: coarse)').matches, sens: () => now.current.sens, sound: () => !now.current.mute,
        say: (p, r) => {
          setPhase(p); if (p !== 'over' || !r) return;
          const { id, best } = now.current, was = best[id] ?? 0; over.current = performance.now(); setGot({ ...r, was }); if (r.points > was) setBest({ ...best, [id]: r.points });
        },
      });
      lab.current.pick('gridshot'); setReady(true);
    }).catch(e => { if (on) { console.warn('The aim lab needs WebGL 2:', e); setDead(true); } });
    return () => { on = false; lab.current?.stop(); lab.current = null; canvas.remove(); };
  }, []);

  const pick = (t: TaskId) => { setId(t); lab.current?.pick(t); };
  // the last shots of a round must not press the key that appears under them
  const go = (e: MouseEvent, f: 'start' | 'resume' = 'start') => { if (performance.now() - over.current < 700) return; view.current!.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); void lab.current?.[f](byTouch(e)); };
  const full = () => { void (document.fullscreenElement ? document.exitFullscreen() : view.current!.requestFullscreen()).catch(() => {}); };
  const good = sensOf(sens) > 0, playing = phase === 'play' || phase === 'count', next = TASKS[(TASKS.indexOf(task) + 1) % TASKS.length];
  return (
    <div className="lab">
      <div ref={view} className={`lab-view at-${phase}${ready && !dead ? ' is-ready' : ''}`}>
        <div ref={cross} className="lab-cross">{xh && !dead && <Cross code={xh.code} size={160} />}</div>
        <div className="lab-hud" hidden={phase === 'wait' || phase === 'over'}><p><small>Score</small><b ref={points} className="lab-n">0</b></p><p className="lab-time"><b ref={time} className="lab-n">1:00</b></p><p><small>{track ? 'On the orb' : 'Accuracy'}</small><b ref={share} className="lab-n">0%</b></p></div>
        <b ref={count} className="lab-count lab-n" aria-live="assertive" />
        {!playing && !dead && (
          <div className="lab-side">
            <button type="button" onClick={() => setMute(!mute)} aria-label="Sound" aria-pressed={!mute} title={mute ? 'Sound is off' : 'Sound is on'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z' + (mute ? 'M16 9.5l5 5M21 9.5l-5 5' : 'M15.5 9.2a4 4 0 0 1 0 5.6M18.3 6.8a7.4 7.4 0 0 1 0 10.4')} /></svg></button>
            {document.fullscreenEnabled && <button type="button" onClick={full} aria-label="Full screen" title="Full screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg></button>}
          </div>
        )}
        {dead ? <div className="lab-start"><h3>The room can’t be drawn here</h3><p>The aim lab needs WebGL 2. Turn on hardware acceleration in your browser and load the page again.</p></div>
        : phase === 'wait' ? <div className="lab-start" key={id}><h3>{task.name}</h3><p>{task.how}</p><button type="button" className="hh-key is-red" disabled={!ready} onClick={go}>Start</button></div>
        : phase === 'pause' ? <div className="lab-over is-small"><h3>Paused</h3><p>Your round waits for you.</p><div className="lab-keys"><button type="button" className="hh-key is-red" onClick={e => go(e, 'resume')}>Keep going</button><button type="button" className="hh-key" onClick={() => pick(id)}>Stop</button></div></div>
        : phase === 'over' && got && (
          <div className="lab-over" aria-live="polite">
            <div>
              <h3>{task.name}</h3>
              <strong className="lab-n">{en(got.points)}</strong><p className="lab-best">{got.points > got.was ? (got.was ? `Your new best. It was ${en(got.was)}.` : 'Your first score to beat.') : got.was ? `Your best is ${en(got.was)}.` : 'No points this time.'}</p>
              <dl>
                <div><dt>{track ? 'On the orb' : 'Accuracy'}</dt><dd className="lab-n">{got.pct}%</dd></div>
                <div><dt>{track ? 'Orbs emptied' : 'Hits'}</dt><dd className="lab-n">{track ? got.done : got.hits}</dd></div>
                {got.each > 0 && <div><dt>{id === 'reflexshot' ? 'Reaction' : 'Time a hit'}</dt><dd className="lab-n">{got.each} ms</dd></div>}
              </dl>
              <div className="lab-keys"><button type="button" className="hh-key is-red" onClick={go}>Again</button><button type="button" className="hh-key" onClick={() => performance.now() - over.current > 700 && pick(next.id)}>Try {next.name}</button></div>
            </div>
            <div><Landed got={got} track={track} /><p>{got.say}</p></div>
          </div>
        )}
      </div>

      <ul className="lab-tasks">{TASKS.map(t => <li key={t.id}><button type="button" aria-pressed={t.id === id} disabled={playing} onClick={() => pick(t.id)}><Art id={t.id} /><b>{t.name}</b><small>{t.trains}</small><em className="lab-n">{best[t.id] ? `Best ${en(best[t.id]!)}` : ''}</em></button></li>)}</ul>

      <div className="lab-set vb-box">
        <div className="lab-sens">
          <label htmlFor="labSens">Your sensitivity</label>
          <input id="labSens" className="lab-n" inputMode="decimal" autoComplete="off" value={sens} aria-invalid={!good} onChange={e => setSens(e.target.value)} />
          <p className="vb-fine">{good ? <>Type the number from Valorant’s settings. <a href={u('/valorant/sensitivity')}>Bring it from another game</a></> : 'Type a number from 0.01 to 10.'}</p>
        </div>
        <div className="lab-xh">
          <header><div><b>{xh?.name ?? 'Crosshairs'}</b><small>Your crosshair in the lab</small></div>{xh && <Copy key={xh.id} text={xh.code}>Copy code</Copy>}</header>
          <div role="group" aria-label="Crosshairs">{list.map(x => <button key={x.id} type="button" aria-pressed={x === xh} aria-label={x.name} title={x.name} onClick={() => setXh(x)}><Cross code={x.code} size={42} /></button>)}</div>
        </div>
      </div>
    </div>
  );
}
