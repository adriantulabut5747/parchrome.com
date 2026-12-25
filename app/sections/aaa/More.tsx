// Four smaller parts every game has: tips before you start, where players stop, what an item is for, and a challenge.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { forgetScroll, Icon, Key, matches, None, Search, Seg, to } from './ui';

/** Short tips, spoiler-free. [title, text], and if you like the address of a small picture. */
export const Tips = ({ tips }: { tips: readonly (readonly [title: string, text: ReactNode, pic?: string])[] }) => (
  <ol className="aa-tips">{tips.map(([b, text, pic]) => <li key={b} className={'aa-box' + (pic ? ' has-img' : '')}>{pic && <img src={withBase(pic)} alt="" loading="lazy" decoding="async" />}<b>{b}</b><p>{text}</p></li>)}</ol>
);

/** Where players stop: the share of Steam players who got that far, and the guide that gets you past it. */
export interface Stop { name: string; /** Percent of Steam players: 20.8 */ pct: number; what: ReactNode; href?: string; link?: string; /** Its picture: the achievement's own. */ img?: string }
export const Stops = ({ stops }: { stops: readonly Stop[] }) => (
  <ol className="aa-box aa-stops">{stops.map(s => (
    <li key={s.name}><div className="aa-stops-n"><b>{s.pct}%</b><i aria-hidden="true"><u style={{ width: s.pct + '%' }} /></i></div><div>{s.img && <img src={withBase(s.img)} alt="" width="64" height="64" loading="lazy" decoding="async" />}<b>{s.name}</b><p>{s.what}</p></div>{s.href && <a className="aa-key is-small" {...to(s.href)}>{s.link ?? 'Get past it'}<Icon n="go" /></a>}</li>
  ))}</ol>
);

/** What is this item for: tap one and see who wants it or what it does. */
export interface Item { name: string; kind?: string; img?: string; /** What shows it best, over the answer: a video, a large picture. */ show?: ReactNode; /** What it does, or who wants it. */ use: ReactNode; /** Where it comes from. */ from?: ReactNode; keep?: 'keep' | 'sell' | 'use'; also?: string; href?: string; link?: string }
export function ItemFor({ items, what = 'items' }: { items: readonly Item[]; what?: string }) {
  const [q, setQ] = useState(''), [kind, setKind] = useState(''), [on, pick] = useState(items[0].name), kinds = [...new Set(items.flatMap(x => x.kind ?? []))], pics = items.some(x => x.img);
  useEffect(() => { const w = new URLSearchParams(location.search).get('q'); if (w) { forgetScroll(); setQ(w); } }, []); // ?q=Larval%20Tear opens the page on that thing
  const list = items.filter(x => (!kind || x.kind === kind) && matches([x.name, x.kind, x.also].join(' '), q)), it = list.find(x => x.name === on) ?? list[0];
  // on a phone the answer opens right under the one you tapped, and that one stays under your finger
  const tap = useRef<[el: HTMLElement, y: number]>(null);
  useLayoutEffect(() => { if (tap.current) { const [el, y] = tap.current; tap.current = null; const by = el.getBoundingClientRect().top - y; if (Math.abs(by) > 1) for (const box of [window, el.closest('.coc-main')]) box?.scrollBy(0, by); } }, [on]);
  return (
    <div className="aa-item">
      <div className="aa-tools"><Search what={items.length + ' ' + what} value={q} set={setQ} />{kinds.length > 1 && <Seg label="Kind" items={[['', 'All'], ...kinds.map(k => [k, k] as const)]} value={kind} pick={setKind} />}</div>
      {it ? <div className="aa-item-row">
        <ul className="aa-item-l">{list.map((x, i) => <li key={x.name} style={{ order: i }}><button type="button" aria-pressed={x === it} onClick={e => { tap.current = [e.currentTarget, e.currentTarget.getBoundingClientRect().top]; pick(x.name); }}>{x.img ? <img src={x.img} alt="" loading="lazy" width="32" height="32" /> : pics && <i aria-hidden="true" />}{x.name}</button></li>)}</ul>
        <article className="aa-box aa-item-c" aria-live="polite" style={{ order: list.indexOf(it) }}>{it.show && <div className="aa-item-s" key={it.name}>{it.show}</div>}<h3>{it.name}</h3>{it.keep && <small className="aa-tag">{it.keep === 'keep' ? 'Keep it' : it.keep === 'sell' ? 'Safe to sell' : 'Use it'}</small>}<div>{it.use}</div>{it.from && <dl><div><dt>Where it comes from</dt><dd>{it.from}</dd></div></dl>}{it.href && <a className="aa-link" {...to(it.href)}>{it.link ?? 'Read more'}<Icon n="go" /></a>}</article>
      </div> : <None clear={() => { setQ(''); setKind(''); }}>Nothing fits that.</None>}
    </div>
  );
}

/** One tap for a new way to play it again. */
export interface Dare { name: string; rules: ReactNode; hard?: string; /** The address of a small picture. */ img?: string }
export function Challenge({ dares }: { dares: readonly Dare[] }) {
  const [i, set] = useState(0), d = dares[i];
  const next = () => set(n => (n + 1 + Math.floor(Math.random() * (dares.length - 1))) % dares.length);
  return <div className="aa-box aa-dare"><div key={i} aria-live="polite" className={d.img && 'has-img'}>{d.img && <img src={withBase(d.img)} alt="" decoding="async" />}<h3>{d.name}{d.hard && <small className="aa-tag">{d.hard}</small>}</h3><div>{d.rules}</div></div><Key red icon="dice" onClick={next}>Another one</Key></div>;
}
