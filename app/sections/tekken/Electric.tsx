// Practise the Electric: f, n, d, df and 2 on the very same frame. Keyboard, controller or two thumbs.
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as Press } from 'react';
import { withBase } from '~/shell/paths';
import { FRAME, judge, type Step, type Verdict } from './electricJudge';
import type { Dir } from './moves';
import { Page, Seg, useGame } from './Page';
import { Limbs, pic, Stick } from './parts';

type Level = '2' | '1' | '0';
const LEVELS: [Level, string][] = [['2', 'Easy'], ['1', 'Close'], ['0', 'The real one']];
const MOTION: Dir[] = ['f', 'n', 'd', 'df'], WIDE = 6, KEPT = 12, BEST = 'pc-tekken-electric';
const KEYS: Record<string, 'u' | 'd' | 'l' | 'r'> = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r', KeyW: 'u', KeyS: 'd', KeyA: 'l', KeyD: 'r' };
const HIT = ['KeyI', 'Digit2', 'Numpad2', 'KeyK', 'Space'];
const toDir = (x: number, y: number): Dir => ((y < 0 ? 'u' : y > 0 ? 'd' : '') + (x > 0 ? 'f' : x < 0 ? 'b' : '') || 'n') as Dir;
const WHY: Record<Verdict['why'], string> = {
  '': 'Electric!', neutral: 'You went from forward straight to down. Let go of the stick in between.', down: 'The down was missing. Go through down before down-forward.',
  dash: 'Start with forward, let go, down, then down-forward.', slow: 'Right buttons, but too slow. Do the whole thing in one go.', early: 'Too early. You pressed 2 before the stick got there.', late: 'Too late. Press 2 together with down-forward, not after it.',
};

export function Electric() {
  const game = useGame(), [level, setLevel] = useState<Level>('2'), [now, setNow] = useState<Dir>('n'), [tries, setTries] = useState<Verdict[]>([]), [run, setRun] = useState(0), [best, setBest] = useState(0), [flash, setFlash] = useState(0), [got, setGot] = useState(0);
  const steps = useRef<Step[]>([['n', 0]]), give = useRef(2), wait = useRef(0), held = useRef(new Set<string>()), pad = useRef<HTMLDivElement>(null); give.current = +level;
  useEffect(() => { try { setBest(Number(localStorage.getItem(BEST)) || 0); } catch { /* no best then */ } return () => clearTimeout(wait.current); }, []);

  const done = useCallback((v: Verdict) => {
    setTries(t => [v, ...t].slice(0, KEPT)); if (v.ok) { setFlash(x => x + 1); setRun(r => { const n = r + 1; setBest(b => { if (n <= b) return b; try { localStorage.setItem(BEST, String(n)); } catch { /* it just isn't remembered */ } return n; }); return n; }); } else setRun(0);
    steps.current = [[steps.current.at(-1)![0], performance.now()]]; setGot(0);
  }, []);
  const move = useCallback((d: Dir, at: number) => {
    const s = steps.current; if (s.at(-1)![0] === d) return; s.push([d, at]); if (s.length > 12) s.shift(); setNow(d);
    const tail = s.map(x => x[0]); let n = 0; for (let k = 1; k <= 4; k++) if (tail.slice(-k).join() === MOTION.slice(0, k).join()) n = k; setGot(n);
  }, []);
  const hit = useCallback((at: number) => {
    clearTimeout(wait.current); const v = judge(steps.current, at, give.current), s = steps.current.at(-1)![0];
    // 2 can come a moment before the stick arrives: wait a little for it, then look again
    if (v.ok || (s !== 'd' && v.off !== null)) return done(v);
    wait.current = window.setTimeout(() => done(judge(steps.current, at, give.current)), WIDE * FRAME);
  }, [done]);

  useEffect(() => {
    const dir = () => { const h = held.current, is = (k: string) => [...h].some(c => KEYS[c] === k); return toDir(+is('r') - +is('l'), +is('d') - +is('u')); };
    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement).tagName) || document.querySelector('dialog[open]')) return;
      const mine = KEYS[e.code] || (HIT.includes(e.code) && !(e.code === 'Space' && (e.target as HTMLElement).closest('button, a'))); if (!mine) return; e.preventDefault(); if (e.repeat) return;
      if (KEYS[e.code]) { held.current.add(e.code); move(dir(), e.timeStamp); } else hit(e.timeStamp);
    };
    const up = (e: KeyboardEvent) => { if (held.current.delete(e.code)) move(dir(), e.timeStamp); }, gone = () => { held.current.clear(); move('n', performance.now()); };
    addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('blur', gone);
    // a controller has no events: read it on every frame while one is plugged in
    let frame = 0, two = false; const read = () => {
      const g = navigator.getGamepads?.().find(Boolean); frame = g ? requestAnimationFrame(read) : 0; if (!g) return;
      const on = (k: number) => !!g.buttons[k]?.pressed, ax = (k: number) => (Math.abs(g.axes[k] ?? 0) > 0.5 ? Math.sign(g.axes[k]) : 0), t = performance.now();
      if (!held.current.size && !touching.current) move(toDir(+on(15) - +on(14) || ax(0), +on(13) - +on(12) || ax(1)), t);
      if (on(3) && !two) hit(t); two = on(3);
    };
    const plug = () => { if (!frame) frame = requestAnimationFrame(read); }; plug(); addEventListener('gamepadconnected', plug);
    return () => { removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('blur', gone); removeEventListener('gamepadconnected', plug); cancelAnimationFrame(frame); };
  }, [move, hit]);

  const touching = useRef(false);
  const slide = (e: Press<HTMLDivElement>) => {
    if (e.type === 'pointerup' || e.type === 'pointercancel') { touching.current = false; move('n', e.timeStamp); return; }
    if (e.type === 'pointerdown') { touching.current = true; e.currentTarget.setPointerCapture(e.pointerId); } else if (!touching.current) return;
    const r = pad.current!.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    if (Math.hypot(x, y) < 0.15) return move('n', e.timeStamp);
    const a = Math.round(Math.atan2(y, x) / (Math.PI / 4)); move((['b', 'ub', 'u', 'uf', 'f', 'df', 'd', 'db', 'b'] as Dir[])[a + 4], e.timeStamp);
  };
  const [last] = tries, ok = tries.filter(t => t.ok).length, off = last?.off;
  return (
    <Page id="electric-trainer" both line="Forward, let go, down, then down-forward and 2 on the same frame. Start easy, then make it real." bar={<Seg<Level> label="How strict" all={LEVELS} on={level} set={v => { setLevel(v); setRun(0); }} />}>
      <div className="el">
        <section className="el-stage tk-box">
          <img src={pic('body', 'kazuya', game)} alt="" className="el-art" /><img key={flash} src={pic('body', 'kazuya', game)} alt="" className={'el-art is-lit' + (flash ? ' is-on' : '')} />
          <ol className="el-do" aria-label="Forward, let go, down, down-forward with 2">{MOTION.map((d, i) => <li key={d} className={i < got ? 'is-got' : undefined}><i><Stick d={d} /></i>{d === 'df' && <Limbs on={[2]} as="game" />}<small>{['Forward', 'Let go', 'Down', 'With 2'][i]}</small></li>)}</ol>
          <div className="el-line" aria-hidden="true">
            <div>{Array.from({ length: WIDE * 2 + 1 }, (_, i) => <u key={i} className={Math.abs(i - WIDE) <= +level ? 'is-in' : undefined} />)}
              {off != null && <b key={tries.length + '-' + flash + '-' + off} className={last.ok ? 'is-ok' : undefined} style={{ '--at': Math.max(-WIDE, Math.min(WIDE, off)) } as CSSProperties} />}</div>
            <p><span>Too early</span><span>Same frame</span><span>Too late</span></p>
          </div>
          <div className="el-say" role="status">{last ? <><b className={last.ok ? 'is-plus' : 'is-bad'}>{last.ok ? (off ? `Out, ${Math.abs(off)} ${Math.abs(off) === 1 ? 'frame' : 'frames'} off` : 'Perfect') : off != null && last.why !== 'slow' ? `${Math.abs(off)} ${Math.abs(off) === 1 ? 'frame' : 'frames'} ${off < 0 ? 'early' : 'late'}` : 'Not yet'}</b><p>{last.ok && off ? 'In the game that would be a normal Wind God Fist. Get it to zero.' : WHY[last.why]}</p></> : <><b>Ready when you are</b><p>Do the motion. Every try shows up here, to the frame.</p></>}</div>
          <dl className="el-n"><div><dt>In a row</dt><dd>{run}</dd></div><div><dt>Best run</dt><dd>{best}</dd></div><div><dt>Last {KEPT}</dt><dd>{tries.length ? Math.round((ok / tries.length) * 100) + '%' : '–'}</dd></div></dl>
          <ol className="el-log" aria-hidden="true">{Array.from({ length: KEPT }, (_, i) => <li key={i} className={tries[KEPT - 1 - i] ? (tries[KEPT - 1 - i].ok ? 'is-ok' : 'is-no') : undefined} />)}</ol>
        </section>
        <section className="el-pad tk-box">
          <div className="el-stick tk-well" ref={pad} role="application" aria-label="Stick: slide your thumb" onPointerDown={slide} onPointerMove={slide} onPointerUp={slide} onPointerCancel={slide} onContextMenu={e => e.preventDefault()}>{(['ub', 'u', 'uf', 'b', 'n', 'f', 'db', 'd', 'df'] as Dir[]).map(d => <i key={d} className={d === now ? 'is-on' : undefined}><Stick d={d} /></i>)}</div>
          <button type="button" className="el-two" aria-label="2, right punch" onPointerDown={e => { e.preventDefault(); hit(e.timeStamp); }} onContextMenu={e => e.preventDefault()}><Limbs on={[2]} as="game" />2</button>
          <ul className="el-keys"><li className="is-pc"><b>Keyboard</b>Arrows or <kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>, and <kbd>I</kbd> or <kbd>2</kbd> to punch</li><li><b>Controller</b>Plug it in and press anything. Triangle or Y punches</li><li className="is-phone"><b>Phone</b>Slide the stick with one thumb, punch with the other</li></ul>
        </section>
      </div>
      <p className="tk-note">You face right here. Browsers add a little delay of their own, so a try can read one frame off now and then. In <a href={withBase('/tekken/fighters/')}>the games</a> Kazuya, Heihachi, Jin and Devil Jin have an Electric, and so does Reina in Tekken 8.</p>
    </Page>
  );
}
