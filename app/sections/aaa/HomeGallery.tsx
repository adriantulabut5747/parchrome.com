// The gallery of a Triple A lobby: the trailers and photos stand side by side on one strip. Every picture is one element that
// only slides, grows and clears up (transform and opacity), so nothing is swapped or faded while you look at it.
import { useEffect, useRef, useState, type PointerEvent as Press, type RefObject } from 'react';
import { withBase } from '~/shell/paths';
import { Viewer } from './Gallery';
import type { HomeGame } from './GameHome';
import { around, look, stride } from './slide';
import { Icon, isCalm } from './ui';

export const pic = (key: string, file: string) => withBase(`/aaa/home/${key}/${file}.webp`);
/** Filled in by the gallery: goes to a trailer, the first one if none is named, and plays it. */
export type Roll = RefObject<((clip?: number) => void) | null>;
/** The trailers are t1 and t2, the photos 1, 2, 3…; each has a middle size (-m, 1120 wide) and a small one (-s, 360). */
const shotsOf = (g: HomeGame) => [...g.clips.map(([name, len, id], i) => ({ name, len, id, file: 't' + (i + 1) })), ...g.photos.map((name, i) => ({ name, len: '', id: '', file: String(i + 1) }))];
/** Loaded and unpacked, or a quarter of a second at most: a picture is never awaited longer than that. */
const ready = (img?: HTMLImageElement | null) => Promise.race([img ? img.decode().catch(() => {}) : undefined, new Promise(r => setTimeout(r, 250))]);

export function HomeGallery({ g, roll }: { g: HomeGame; roll: Roll }) {
  const shots = shotsOf(g), n = shots.length, clips = g.clips.length;
  const [on, setOn] = useState(0), [play, setPlay] = useState(-1), [view, setView] = useState(-1);
  const [near, setNear] = useState(() => new Set([0, 1, n - 1])); // whose big picture is on the page
  const stage = useRef<HTMLDivElement>(null), at = useRef(0), turn = useRef(0), stands = useRef<number[]>([]);
  const cards = () => [...stage.current!.children] as HTMLElement[];
  const drag = useRef<{ x: number; y: number; from: number; step: number; to: number; moved: boolean; v: number; t: number; lastX: number } | null>(null), slid = useRef(false), raf = useRef(0);
  const want = (...list: number[]) => setNear(s => (list.every(i => s.has(i)) ? s : new Set([...s, ...list])));

  const put = (el: HTMLElement, i: number, o: number) => { Object.assign(el.style, look(o)); stands.current[i] = o; };
  /** Slides `by` places until picture `i` is in the middle. One that would cross the whole strip starts from the other end instead, out of sight. */
  const glide = (i: number, by: number) => {
    const all = cards(), late = all.filter((el, k) => {
      const start = around(k - i, n) + by; if (Math.abs(start - (stands.current[k] ?? around(k, n))) < 0.01) return false;
      el.style.transition = 'none'; put(el, k, start); return true;
    });
    if (late.length) { stage.current!.getBoundingClientRect(); late.forEach(el => { el.style.transition = ''; }); }
    all.forEach((el, k) => put(el, k, around(k - i, n)));
    at.current = i;
  };
  const go = async (i: number, start = false) => {
    const mine = ++turn.current; setPlay(-1);
    want(i, (i + 1) % n, (i + n - 1) % n); setOn(i);
    const img = cards()[i].querySelector('img');
    if (!img?.complete) { await new Promise(r => requestAnimationFrame(r)); await ready(cards()[i]?.querySelector('img')); }
    if (mine !== turn.current || !stage.current) return;
    glide(i, around(i - at.current, n)); if (start) setPlay(i);
  };
  const step = (d: number) => go((on + d + n) % n);

  // the two on each side are fetched and unpacked before they are needed
  useEffect(() => { const t = setTimeout(() => want(...[-2, -1, 1, 2].map(d => (on + d + n) % n)), 500); return () => clearTimeout(t); }, [on]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { roll.current = (clip = 0) => { stage.current?.scrollIntoView({ block: 'center', behavior: isCalm() ? 'auto' : 'smooth' }); void go(clip, true); }; });
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const down = (e: Press) => {
    slid.current = false; if (e.button || play >= 0) return;
    const el = cards()[at.current], w = el.offsetWidth, off = new DOMMatrix(getComputedStyle(el).transform).m41 / stride(w); // caught mid-slide, it goes on from where it is
    drag.current = { x: e.clientX, y: e.clientY, from: at.current - off, to: at.current - off, step: stride(w), moved: false, v: 0, t: e.timeStamp, lastX: e.clientX };
  };
  const move = (e: Press) => {
    const d = drag.current; if (!d) return;
    const x = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(x) < 7) { if (Math.abs(e.clientY - d.y) > 10) drag.current = null; return; }
      d.moved = slid.current = true; stage.current!.setPointerCapture(e.pointerId); stage.current!.dataset.drag = ''; turn.current++;
    }
    const dt = e.timeStamp - d.t; if (dt > 0) { d.v = 0.7 * ((e.clientX - d.lastX) / dt) + 0.3 * d.v; d.t = e.timeStamp; d.lastX = e.clientX; }
    d.to = Math.max(d.from - 1.2, Math.min(d.from + 1.2, d.from - x / d.step));
    cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => stage.current && cards().forEach((el, k) => put(el, k, around(k - d.to, n))));
  };
  const up = (e: Press) => {
    const d = drag.current; drag.current = null; if (!d?.moved) return;
    cancelAnimationFrame(raf.current); cards().forEach((el, k) => put(el, k, around(k - d.to, n)));
    stage.current!.getBoundingClientRect(); delete stage.current!.dataset.drag;
    const throwTo = e.type === 'pointercancel' || e.timeStamp - d.t > 90 ? 0 : d.v; // px a millisecond, unless the finger had stopped
    const here = Math.round(d.from), place = Math.max(here - 1, Math.min(here + 1, Math.round(d.to - (Math.abs(throwTo) > 0.35 ? Math.sign(throwTo) * 0.5 : 0)))), i = ((place % n) + n) % n;
    want((i + 1) % n, (i + n - 1) % n); setOn(i); setPlay(-1); glide(i, place - d.to);
  };

  return (
    <>
      <div className="tga-gl" onKeyDown={e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && view < 0) { e.preventDefault(); void step(d); } }}>
        <div className="tga-stage" ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClickCapture={e => { if (slid.current) { slid.current = false; e.preventDefault(); e.stopPropagation(); } }}>
          {shots.map((s, i) => (
            <div key={s.file} className="tga-shot" data-on={i === on || undefined} style={START(n)[i]}>
              <button type="button" tabIndex={i === on ? undefined : -1} aria-hidden={i !== on} aria-label={(s.id ? 'Play the trailer: ' : 'Open the photo: ') + s.name} style={{ backgroundImage: `url(${pic(g.key, s.file + '-s')})` }}
                onClick={() => (i !== at.current ? void go(i) : s.id ? setPlay(i) : setView(i - clips))}>
                {near.has(i) && <img src={pic(g.key, s.file + '-m')} srcSet={`${pic(g.key, s.file + '-m')} 1120w, ${pic(g.key, s.file)} 1920w`} sizes="(max-width: 970px) 87vw, min(1300px, 72vw - 215px)" alt="" width="1920" height="1080" loading="lazy" decoding="async" draggable={false} />}
                <span className="tga-name">{s.id && <i><Icon n="play" /></i>}<b>{s.name}</b>{s.id ? <small>{s.len}</small> : <Icon n="full" />}</span>
              </button>
              {play === i && <iframe title={s.name} src={`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
            </div>
          ))}
        </div>
        <button type="button" className="tga-go" aria-label="Previous" onClick={() => void step(-1)}><Icon n="chev" /></button>
        <button type="button" className="tga-go is-next" aria-label="Next" onClick={() => void step(1)}><Icon n="chev" /></button>
        <div className="tga-pick" role="group" aria-label="Trailers and photos" style={{ '--n': n, '--half': Math.ceil(n / 2) } as object}>
          {shots.map((s, i) => (
            <button key={s.file} type="button" aria-pressed={i === on} aria-label={(s.id ? 'Trailer: ' : 'Photo: ') + s.name} title={s.name} onPointerEnter={() => want(i)} onClick={() => (i !== on || play >= 0) && void go(i)}>
              <img src={pic(g.key, s.file + '-s')} alt="" width="360" height="203" loading="lazy" decoding="async" />{s.id && <Icon n="play" />}
            </button>
          ))}
        </div>
      </div>
      <Viewer pics={g.photos.map((name, i) => ({ src: `/aaa/home/${g.key}/${i + 1}.webp`, alt: name }))} at={view} set={v => { setView(v); if (v >= 0 && v + clips !== at.current) void go(v + clips); }} />
    </>
  );
}
/** Where they stand on the page as it is built, with the first one in the middle. After that `put` moves them, not React. */
const first = new Map<number, ReturnType<typeof look>[]>();
const START = (n: number) => { if (!first.has(n)) first.set(n, Array.from({ length: n }, (_, i) => look(around(i, n)))); return first.get(n)!; };
