// Pictures with words: what the Metal Gear pages show instead of long text. Pictures: public/aaa/metal-gear/g/<name>.webp.
import { useState, type ReactNode } from 'react';
import { Icon, Missable, to, useTicks, Viewer, type GuidePart } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import '../ac/ac.css';
import './show.css';

/** A picture from the game by its file's name. */
export const G = ({ n, alt = '', at, now }: { n: string; alt?: string; /** The part to keep in view: "50% 20%". */ at?: string; /** At the top of the page: loaded at once. */ now?: boolean }) => (
  <img src={withBase(`/aaa/metal-gear/g/${n}.webp`)} alt={alt} loading={now ? undefined : 'lazy'} decoding="async" data-map={/-map/.test(n) || undefined} style={at ? { objectPosition: at } : undefined} />
);
/** Names with a hyphen stay on one line. */
export const nb = (s: ReactNode) => (typeof s === 'string' ? s.split(/((?:RPG|AK|M)-\d+|Mosin-Nagant|GA-KOs?|D-[A-Z]\w+)/).map((x, i) => (i % 2 ? <span key={i} className="mg-nb">{x}</span> : x)) : s);
/** More than six cards: how many the last row of three would hold. The style sheet evens it out. */
const rest = (n: number) => (n > 6 ? n % 3 : undefined);
export type Shot = readonly [title: ReactNode, text: ReactNode, pic: string, /** The part of the picture to keep in view. */ at?: string];
/** Cards with a photo on top, in rows that are always full. `small`: beside the words on a phone. */
export const Shots = ({ items, small }: { items: readonly Shot[]; small?: boolean }) => (
  <ul className="mg-mo" data-n={items.length} data-r={rest(items.length)} data-small={small || undefined}>{items.map(([title, text, pic, at], i) => <li key={i} className="aa-box"><G n={pic} at={at} /><div><h3>{nb(title)}</h3><p>{nb(text)}</p></div></li>)}</ul>
);
/** Numbered steps, each with the photo that shows it. */
export const PicSteps = ({ steps }: { steps: readonly (readonly [text: ReactNode, pic: string])[] }) => (
  <ol className="mg-mo is-steps" data-n={steps.length} data-r={rest(steps.length)}>{steps.map(([text, pic], i) => <li key={i} className="aa-box"><G n={pic} /><div><b>{i + 1}</b><p>{nb(text)}</p></div></li>)}</ol>
);
/** Pictures of the game's own things to tick off: a uniform, a face paint, an animal. */
export interface Tile { id: string; name: string; pic?: string; /** Stands in where nobody has a picture: a drawing. */ ico?: ReactNode; does?: ReactNode; how?: ReactNode; tag?: string; /** Where to read how to get it, or to see it on the map. */ link?: readonly [text: string, href: string] }
export function Wall({ items, square }: { items: readonly Tile[]; /** Faces and things, not a person from head to knee. */ square?: boolean }) {
  const t = useTicks();
  return (
    <ul className="mg-wall" data-n={items.length} data-square={square || undefined}>{items.map(x => { const on = t.has(x.id); return (
      <li key={x.name} className="aa-box" data-on={on || undefined}>
        <span className="mg-wall-p">{x.pic ? <G n={x.pic} alt={x.name} /> : x.ico}</span>
        <button type="button" className="aa-tick" aria-pressed={on} aria-label={'You have it: ' + x.name} onClick={() => t.toggle(x.id)}><Icon n="check" /></button>
        <div><h4>{x.name}</h4>{x.tag && <em>{x.tag}</em>}{x.does && <p>{x.does}</p>}{x.how && <p className="is-how">{x.how}</p>}{x.link && <a className="aa-link" {...to(x.link[1])}>{x.link[0]}</a>}</div>
      </li>); })}</ul>
  );
}
/** One place of a way you walk: the game's map, a photo, what to do. */
export interface Stage { id: string; name: string; tag?: string; text: ReactNode; warn?: readonly [title: string, text: string]; more?: ReactNode; /** At most two large pictures. */ pics: readonly (readonly [file: string, alt: string])[] }
/** Places in order, each with its pictures and a tick kept in `list`. Any picture opens large. */
export function Walk({ items, list, tick = 'Done' }: { items: readonly Stage[]; list?: string; /** What the tick says. */ tick?: string }) {
  const t = useTicks(list), [at, open] = useState(-1), all = items.flatMap(x => x.pics);
  return (
    <>
      <ol className="ac-maps mg-walk" data-two>{items.map(x => { const on = t.has(x.id); return (
        <li key={x.id} className="aa-box" data-done={on || undefined} data-n={x.pics.length}>
          {x.pics.map((p, i) => <button key={p[0]} type="button" className="ac-maps-pic" data-spot={i === 1 || undefined} aria-label={'Open picture: ' + p[1]} onClick={() => open(all.indexOf(p))}><img src={withBase(`/aaa/metal-gear/g/${p[0]}.webp`)} alt="" loading="lazy" decoding="async" /></button>)}
          <button type="button" className="aa-tick" aria-pressed={on} aria-label={`${tick}: ${x.name}`} onClick={() => t.toggle(x.id)}><Icon n="check" /></button>
          <div className="ac-maps-t"><h3>{x.name}{x.tag && <em>{x.tag}</em>}</h3><p>{nb(x.text)}</p>{x.warn && <Missable title={x.warn[0]}>{x.warn[1]}</Missable>}{x.more}</div>
        </li>); })}</ol>
      <Viewer pics={all.map(p => ({ src: `/aaa/metal-gear/g/${p[0]}.webp`, alt: p[1] }))} at={at} set={open} />
    </>
  );
}
/** The photos of one place, inside running text: the spot first, then the game's own map. */
export const Spot = ({ pics }: { pics: readonly (readonly [file: string, alt: string])[] }) => (pics.length ? <span className="mg-spot">{pics.map(([n, alt]) => <G key={n} n={n} alt={alt} />)}</span> : null);
/** Something to do, own or finish, with its photo. */
export interface Job { id: string; name: string; tag?: string; text: ReactNode; pic?: string; /** Stands in where nobody has a photo. */ ico?: ReactNode; at?: string; rows?: readonly (readonly [label: string, value: ReactNode])[]; warn?: readonly [title: string, text: string]; link?: readonly [text: string, href: string]; /** Nothing to tick off. */ fixed?: boolean }
/** Cards to tick off, each with a photo that opens large. Rows are always full; on a phone the photo stands beside the words. */
export function Jobs({ items, list, tick = 'Done', big }: { items: readonly Job[]; list?: string; tick?: string; /** The photo stays on top on a phone too. */ big?: boolean }) {
  const t = useTicks(list), [at, open] = useState(-1), pics = items.filter(x => x.pic);
  return (
    <>
      <ul className="mg-mo mg-jobs" data-n={items.length} data-r={rest(items.length)} data-small={!big || undefined}>{items.map(x => { const on = !x.fixed && t.has(x.id); return (
        <li key={x.id} id={x.id} className="aa-box" data-done={on || undefined}>
          {x.pic ? <button type="button" className="mg-jobs-p" aria-label={'Open picture: ' + x.name} onClick={() => open(pics.indexOf(x))}><G n={x.pic} at={x.at} /></button> : <span className="mg-jobs-p">{x.ico}</span>}
          <div><header><h3>{nb(x.name)}</h3>{!x.fixed && <button type="button" className="aa-tick" aria-pressed={on} aria-label={`${tick}: ${x.name}`} onClick={() => t.toggle(x.id)}><Icon n="check" /></button>}</header>
            {x.tag && <em>{x.tag}</em>}<p>{nb(x.text)}</p>
            {!!x.rows?.length && <dl className="mg-facts">{x.rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
            {x.warn && <Missable title={x.warn[0]}>{x.warn[1]}</Missable>}
            {x.link && <a className="aa-link" {...to(x.link[1])}>{x.link[0]}</a>}</div>
        </li>); })}</ul>
      <Viewer pics={pics.map(x => ({ src: `/aaa/metal-gear/g/${x.pic}.webp`, alt: x.name }))} at={at} set={open} />
    </>
  );
}
/** Parts of a guide one under the other, all open. */
export const Open = ({ parts }: { parts: readonly GuidePart[] }) => <>{parts.map(p => <div key={p.id} id={p.id} className="mg-part"><h3>{p.title}</h3><div className="aa-read is-in"><section>{p.body}</section></div></div>)}</>;
