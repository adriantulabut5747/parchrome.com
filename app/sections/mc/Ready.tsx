// What stands under a Minecraft tool: designs made in advance (one click puts one in the tool), and what's good to know,
// as short tiles. Styles: bench.css, "sections under the bench".
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { reducedMotion } from './core';
import { img } from './dyes';
import * as F from './font';
import { sized, useWidth } from './tools/ColorCodes';

export interface Design { name: string; say?: ReactNode; pic: ReactNode; load: () => void }

/** Back up to the tool, after something under it changed what it shows. */
export const toBench = () => document.querySelector('.mb')?.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });

/** `cols` = how many side by side on a wide page, on a narrow one and on a phone. `row` = a small picture with the words beside
 *  it; `line` = a wide picture, the words beside it where there is room. */
export function Ready({ id, title = 'Ready designs', say = 'Pick one to change it in the editor.', cols, row, line, list }: { id: string; title?: string; say?: string; cols: [number, number, number]; row?: boolean; line?: boolean; list: Design[] }) {
  return (
    <section className="mb-more" aria-labelledby={id}>
      <h2 className="ct-title" id={id}>{title}</h2>
      <p>{say}</p>
      <div className={'mb-ready' + (row ? ' is-row' : line ? ' is-line' : '')} style={{ '--wide': cols[0], '--mid': cols[1], '--phone': cols[2] } as React.CSSProperties}>
        {list.map(d => (
          <button key={d.name} type="button" onClick={() => { d.load(); toBench(); }}>
            <span className="mb-ready-pic" aria-hidden="true">{d.pic}</span><div><b>{d.name}</b>{d.say && <small>{d.say}</small>}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

/** Tiles of a picture, a few words and a sentence. */
export function Notes({ id, title, say, list }: { id: string; title: string; say?: string; list: [pic: string, name: string, text: ReactNode][] }) {
  return (
    <section className="mb-more" aria-labelledby={id}>
      <h2 className="ct-title" id={id}>{title}</h2>
      {say && <p>{say}</p>}
      <ul className="mb-notes">{list.map(([pic, name, text]) => <li key={name}><img src={pic} alt="" loading="lazy" /><div><h3>{name}</h3><p>{text}</p></div></li>)}</ul>
    </section>
  );
}

/** A small picture drawn in the game's own pixels (w x h of them), as big as its box takes in whole screen pixels.
 *  `src` = the pictures `draw` needs, so it draws again once they are in. */
export function Pixels({ w, h, most = 4, src = [], draw }: { w: number; h: number; most?: number; src?: string[]; draw: (x: CanvasRenderingContext2D) => void }) {
  const box = useRef<HTMLSpanElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const paint = () => {
    const W = box.current?.clientWidth;
    if (!W || !cv.current || !F.ready()) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), k = Math.max(1, Math.min(most * dpr, Math.floor(W * dpr / w))) / dpr, x = sized(cv.current, w * k, h * k);
    x.scale(k, k);
    draw(x);
  };
  const now = useRef(paint);
  now.current = paint;
  useLayoutEffect(paint);
  useEffect(() => { F.load(() => now.current()); for (const p of src) img(p, () => now.current()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useWidth(box, paint);
  return <span ref={box} className="mb-pixels"><canvas ref={cv} /></span>;
}
