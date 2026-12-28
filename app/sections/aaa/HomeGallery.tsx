// The gallery of a Triple A lobby: one big box, and every trailer and photo in two columns at its right.
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { withBase } from '~/shell/paths';
import { Viewer } from './Gallery';
import type { HomeGame } from './GameHome';
import { Icon, isCalm } from './ui';

export const pic = (key: string, file: string) => withBase(`/aaa/home/${key}/${file}.webp`);
/** Filled in by the gallery: goes to the first trailer and plays it. */
export type Roll = RefObject<(() => void) | null>;
/** The trailers are t1 and t2, the photos 1, 2, 3…; each has a middle size (-m, 1120 wide) and a small one (-s, 360). */
const shotsOf = (g: HomeGame) => [...g.clips.map(([name, len, id], i) => ({ name, len, id, file: 't' + (i + 1) })), ...g.photos.map((name, i) => ({ name, len: '', id: '', file: String(i + 1) }))];
const big = (key: string, file: string) => ({ sizes: '(max-width: 970px) 94vw, 54vw', srcSet: `${pic(key, file + '-m')} 1120w, ${pic(key, file)} 1920w`, src: pic(key, file + '-m') });

export function HomeGallery({ g, roll }: { g: HomeGame; roll: Roll }) {
  const shots = shotsOf(g), n = shots.length, clips = g.clips.length;
  const [on, setOn] = useState(0), [play, setPlay] = useState(false), [view, setView] = useState(-1);
  const [stack, setStack] = useState([{ n: 0, i: 0 }]); // the picture in the box, over the one before it while it fades in
  const box = useRef<HTMLDivElement>(null), turn = useRef(0), from = useRef(0), s = shots[on];

  const go = async (i: number, start = false) => {
    const mine = ++turn.current; setOn(i); setPlay(start);
    const img = Object.assign(new Image(), { sizes: big(g.key, '').sizes, srcset: big(g.key, shots[i].file).srcSet });
    await Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 400))]); // unpacked, or its small picture shows until it is
    if (mine === turn.current) setStack(l => (l.at(-1)!.i === i ? l : [l.at(-1)!, { n: mine, i }]));
  };
  const step = (d: number) => void go((on + d + n) % n);
  useEffect(() => { roll.current = () => { box.current?.scrollIntoView({ block: 'center', behavior: isCalm() ? 'auto' : 'smooth' }); void go(0, true); }; });
  useEffect(() => () => { turn.current++; }, []);

  return (
    <>
      <div className="tga-gl" ref={box} onKeyDown={e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && view < 0) { e.preventDefault(); step(d); } }}>
        <div className="tga-big" onTouchStart={e => { from.current = e.touches[0].clientX; }} onTouchEnd={e => { const x = e.changedTouches[0].clientX - from.current; if (Math.abs(x) > 45) step(x < 0 ? 1 : -1); }}>
          <button type="button" aria-label={(s.id ? 'Play the trailer: ' : 'Open the photo: ') + s.name} onClick={() => (s.id ? setPlay(true) : setView(on - clips))}>
            {stack.map(x => <img key={x.n} className={x.n ? 'is-new' : undefined} {...big(g.key, shots[x.i].file)} style={{ backgroundImage: `url(${pic(g.key, shots[x.i].file + '-s')})` }} alt="" width="1920" height="1080" loading={x.n ? 'eager' : 'lazy'} decoding={x.n ? 'sync' : 'async'} draggable={false} />)}
            <span className="tga-name">{s.id && <i><Icon n="play" /></i>}<b>{s.name}</b>{s.id && <small>{s.len}</small>}</span>
          </button>
          <div className="tga-go"><button type="button" aria-label="Previous" onClick={() => step(-1)}><Icon n="chev" /></button><span>{on + 1} / {n}</span><button type="button" aria-label="Next" onClick={() => step(1)}><Icon n="chev" /></button></div>
          {play && <iframe title={s.name} src={`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
        </div>
        <div className="tga-pick" role="group" aria-label="Trailers and photos" style={{ '--half': Math.ceil(n / 2) } as CSSProperties}>
          {shots.map((x, i) => (
            <button key={x.file} type="button" aria-pressed={i === on} aria-label={(x.id ? 'Trailer: ' : 'Photo: ') + x.name} title={x.name} onClick={() => (i !== on || play) && void go(i)}>
              <img src={pic(g.key, x.file + '-s')} alt="" width="360" height="203" loading="lazy" decoding="async" />{x.id && <Icon n="play" />}
            </button>
          ))}
        </div>
      </div>
      <Viewer pics={g.photos.map((name, i) => ({ src: `/aaa/home/${g.key}/${i + 1}.webp`, alt: name }))} at={view} set={v => { setView(v); if (v >= 0 && v + clips !== on) void go(v + clips); }} />
    </>
  );
}
