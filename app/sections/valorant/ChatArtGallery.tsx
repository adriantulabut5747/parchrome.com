// /valorant/chat-art-gallery: Parchrome's own drawings from valorant-chatart.json; Edit opens the maker with the drawing.
// (Dec 22 2026 redesign; styles: crosshairs.css, tools.css.)
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Banner } from './Banner';
import { Seg, useToast } from './Bench';
import { FAIL, HowChat, PASTE } from './ChatArt';
import { MAKER, encode, line, loadGallery, paintCards, type Piece } from './chatArtLib';
import { u } from './format';

export function ChatArtGallery() {
  const [data, setData] = useState<{ art: Piece[]; cats: string[] } | null>(); // null = failed
  const [cat, setCat] = useState('All');
  const { toast, copy, done } = useToast();
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    loadGallery().then(d => live && setData(d)).catch(() => live && setData(null));
    const ro = new ResizeObserver(() => paintCards(grid.current));
    ro.observe(grid.current!);
    return () => { live = false; ro.disconnect(); };
  }, []);
  useLayoutEffect(() => paintCards(grid.current), [data, cat]);

  return (
    <>
      <Banner agent="gekko" color="#371c5c" title="Chat Art Gallery">Copy one and paste it in chat, or <a href={u(MAKER)}>make your own</a>.</Banner>

      <section className="ct-sec xm-starts" aria-labelledby="xcgTitle">
        <div className="xm-bar">
          <h2 className="ct-title" id="xcgTitle">Pick a drawing</h2>
          <Seg label="Kind of drawing" items={['All', ...(data?.cats ?? ['Text', 'Faces', 'Symbols', 'Reactions'])].map(c => [c, c] as const)} value={cat} pick={setCat} />
        </div>
        <div className="xm-cards xm-cards--gal xc-cards" ref={grid} aria-busy={data === undefined}>
          {data === null && <p className="xm-none">The gallery did not load. Refresh the page to try again.</p>}
          {data === undefined && Array.from({ length: 12 }, (_, i) => <div className="xm-card" key={i} aria-hidden="true"><span className="xm-pic" /><div className="xm-act" /></div>)}
          {data?.art.filter(p => cat === 'All' || p.cat === cat).map(p => (
            <article className="xm-card" key={p.id} aria-label={p.name}>
              <div className="xm-pic"><canvas data-a={encode(p.a)} /></div>
              <div className="xm-act">
                <b>{p.name}</b>
                <a href={u(MAKER) + '?a=' + encode(p.a)} aria-label={`Edit ${p.name} in the maker`}>Edit</a>
                <button type="button" className={done === p.id ? 'is-done' : undefined} aria-label={`Copy ${p.name}`} onClick={() => copy(line(p.a), p.id, `${p.name} copied. ${PASTE}`, FAIL)}>{done === p.id ? 'Copied' : 'Copy'}</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {toast}

      <HowChat press={<>Press <b>Copy</b> on a drawing.</>} copy={copy} done={done} />
    </>
  );
}
