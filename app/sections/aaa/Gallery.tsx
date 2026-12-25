// The photo gallery: the maker's official pictures with credit, one large, and a viewer that opens on any of them.
import { useEffect, useRef, useState } from 'react';
import { withBase } from '~/shell/paths';
import { useBackClose } from '~/shell/useBackClose';
import { Icon, to } from './ui';

export interface Photo { /** Its address: "/aaa/gta-5/shots/vinewood.webp". */ src: string; /** A smaller one for the grid (about 800 wide). */ small?: string; alt: string }
export interface Credit { name: string; href: string }

/** The viewer. `at` = the open picture, -1 while it is shut. Arrows, the keyboard and a swipe turn it; Back, Escape and a tap outside close it. */
export function Viewer({ pics, at, set, credit }: { pics: readonly Photo[]; at: number; set: (n: number) => void; credit?: Credit }) {
  const box = useRef<HTMLDialogElement>(null), from = useRef<number | null>(null), open = at >= 0, p = pics[Math.max(0, at)];
  const shut = () => set(-1), turn = (d: number) => set((at + d + pics.length) % pics.length);
  useBackClose(open, shut);
  useEffect(() => { const d = box.current!; if (open && !d.open) d.showModal(); else if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog ref={box} className="aa-view" aria-label="Photo" onCancel={e => { e.preventDefault(); shut(); }} onClick={e => { if (e.target === e.currentTarget) shut(); }}
      onKeyDown={e => { if (e.key === 'ArrowRight') turn(1); else if (e.key === 'ArrowLeft') turn(-1); }}
      onPointerDown={e => { from.current = e.clientX; }} onPointerUp={e => { const d = from.current == null ? 0 : e.clientX - from.current; from.current = null; if (e.pointerType !== 'mouse' && Math.abs(d) > 45) turn(d < 0 ? 1 : -1); }}>
      {open && <figure><img key={p.src} src={withBase(p.src)} alt={p.alt} draggable={false} />
        <figcaption><span>{p.alt}</span><small>{at + 1} of {pics.length}{credit && <> · Picture: <a {...to(credit.href)}>{credit.name}</a></>}</small></figcaption></figure>}
      <button type="button" className="aa-x" aria-label="Close" onClick={shut}><Icon n="x" /></button>
      {pics.length > 1 && <><button type="button" className="aa-view-go is-prev" aria-label="Previous photo" onClick={() => turn(-1)}><Icon n="go" /></button><button type="button" className="aa-view-go" aria-label="Next photo" onClick={() => turn(1)}><Icon n="go" /></button></>}
    </dialog>
  );
}

export function Gallery({ pics, credit }: { pics: readonly Photo[]; credit: Credit }) {
  const [at, set] = useState(-1);
  return <>
    <ul className="aa-gal" data-n={pics.length}>{pics.map((p, i) => <li key={p.src}><button type="button" aria-label={'Open photo: ' + p.alt} onClick={() => set(i)}><img src={withBase(p.small ?? p.src)} alt="" loading="lazy" decoding="async" /></button></li>)}</ul>
    <p className="aa-credit"><span>Pictures: <a {...to(credit.href)}>{credit.name}<Icon n="ext" /></a></span></p>
    <Viewer pics={pics} at={at} set={set} credit={credit} />
  </>;
}
