// Small pieces every Elden Ring page shares: what hurts something, an item's picture, links to the map, and filters.
import './eld.css';
import { useMemo, useState, type ComponentProps, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, Section, to, useTicks } from '~/sections/aaa';
import { PLATE } from './data';
import { at } from './pic';

export { at };

// Damage and status, each with its own color and mark. The marks are drawn on a 24 grid.
const HURT: Record<string, readonly [color: string, d: string]> = {
  Fire: ['#d8683c', 'M12 3c1 4 5.5 6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.4 1.2-3.8 2.3-5 .3 1.6 1 2.5 2 3C10.5 9 10.8 6 12 3z'], Lightning: ['#d9a93a', 'M13.5 3 6 13.5h5L10 21l8-11h-5.2z'],
  Magic: ['#5a86d8', 'm12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z'], Holy: ['#c9ad62', 'M10.5 3h3v5.5H19v3h-5.5V21h-3v-9.5H5v-3h5.5z'],
  Strike: ['#7d828c', 'M5 4h14v7h-5v10h-4V11H5z'], Slash: ['#7d828c', 'M20 3c.6 8-4.5 14-12.5 15.5L5 21l-2-2 2.5-2.5C13 15 17 10 20 3z'], Pierce: ['#7d828c', 'm12 2 3.5 6H13v14h-2V8H8.5z'],
  Bleed: ['#b8322f', 'M12 3c3.5 5 6 8 6 11.5a6 6 0 0 1-12 0C6 11 8.5 8 12 3z'], Frostbite: ['#6db4d6', 'M11 2h2v5l3.5-3.5 1.5 1.5L13 10v1h1l5-5 1.5 1.5L17 11h5v2h-5l3.5 3.5-1.5 1.5-5-5h-1v1l5 5-1.5 1.5L13 17v5h-2v-5l-3.5 3.5L6 19l5-5v-1h-1l-5 5-1.5-1.5L7 13H2v-2h5L3.5 7.5 5 6l5 5h1v-1L6 5l1.5-1.5L11 7z'],
  'Scarlet rot': ['#c4574f', 'M12 4c2 0 3 1.5 3 3 1.5-.7 3.3 0 4 1.7s0 3.3-1.6 4c1.3.9 1.6 2.7.6 4.2s-2.8 1.8-4.2.8c0 1.7-.8 3.3-1.8 3.3s-1.8-1.6-1.8-3.3c-1.4 1-3.2.7-4.2-.8s-.7-3.3.6-4.2C5 12 4.3 10.4 5 8.7S7.5 6.3 9 7c0-1.5 1-3 3-3z'],
  Madness: ['#dc9a35', 'M12 5.500c5 0 9 6.500 9 6.500s-4 6.500-9 6.500S3 12 3 12s4-6.500 9-6.500zm0 3a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z'],
  Poison: ['#7c9f45', 'M12 3a7 7 0 0 1 4 12.8V20H8v-4.2A7 7 0 0 1 12 3zM9.3 9a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 9.3 9zm5.4 0a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4z'], Sleep: ['#9a83cf', 'M14 3a9 9 0 1 0 7 13.5A8 8 0 0 1 14 3z'],
};
/** The color of each kind of damage, for bars. */
export const HURT_COLOR: Record<string, string> = { Physical: '#8b9099', Magic: HURT.Magic[0], Fire: HURT.Fire[0], Lightning: HURT.Lightning[0], Holy: HURT.Holy[0] };
/** One mark on its own color. The word is there for a screen reader, or beside it with `word`. */
export function Hurt({ n, word }: { n: string; word?: boolean }) {
  const [color, d] = HURT[n];
  return <span className={'eld-hurt' + (word ? ' is-word' : '')} title={word ? undefined : n}><i style={{ background: color }}><svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={d} /></svg></i>{word ? n : <span className="eld-sr">{n}</span>}</span>;
}
export const Hurts = ({ list }: { list: readonly string[] }) => <span className="eld-hurts">{list.map(n => <Hurt key={n} n={n} word />)}</span>;

/** An item's own picture from the game, by its number. */
export const Pic = ({ i, size = 40 }: { i: number; size?: number }) => !i ? <svg className="eld-pic" viewBox="-7 -7 38 38" fill="#747b88" aria-hidden="true"><path d={PLATE} /></svg> : <img className="eld-pic" src={withBase(`/aaa/elden-ring/items/${i}.webp`)} alt="" width={size} height={size} loading="lazy" decoding="async" />;

/** A section with a game picture beside its line. */
export const Sec = ({ ico, sub, ...rest }: ComponentProps<typeof Section> & { ico: number | string; sub: ReactNode }) => (
  <Section {...rest} sub={<span className="eld-say"><img src={withBase(at(ico))} alt="" width="46" height="46" loading="lazy" decoding="async" /><span>{sub}</span></span>} />
);

export const mapPin = (id: string) => `/elden-ring/map?pin=${id}`;
export const PinGo = ({ id, name }: { id: string; name: string }) => <a className="aa-go" {...to(mapPin(id))} aria-label={'Show on the map: ' + name}><Icon n="pin" /></a>;

/** The box at the left of a row: ticked here, it is ticked on the map and in the checklist too. */
export function Tick({ id, name, say = 'Done' }: { id: string; name: string; say?: string }) {
  const t = useTicks(), on = t.has(id);
  return <button type="button" className="aa-tick" aria-pressed={on} aria-label={`${say}: ${name}`} onClick={() => t.toggle(id)}><Icon n="check" /></button>;
}
export const Row = ({ k, v }: { k: string; v?: ReactNode }) => (v ? <div><dt>{k}</dt><dd>{v}</dd></div> : null);

/** A link inside a text: `tools/quests#ranni`, or a whole address. */
export const L = ({ at, children }: { at: string; children: ReactNode }) => <a {...to(/^(https?:|\/|#)/.test(at) ? at : '/elden-ring/' + at)}>{children}</a>;

/** How much of a list is ticked: a number and a thin bar. */
export function Done({ ids, what }: { ids: readonly string[]; what: string }) {
  const t = useTicks(), n = t.count(ids as string[]);
  return <p className="eld-done"><b>{n.toLocaleString('en-US')} of {ids.length.toLocaleString('en-US')}</b> {what}<i aria-hidden="true"><u style={{ transform: `scaleX(${n / ids.length})` }} /></i></p>;
}

/** A search box's text and what is left of the list, kept together. */
export function useFind<T>(list: readonly T[], text: (x: T) => string) {
  const [q, setQ] = useState('');
  const lines = useMemo(() => list.map(x => text(x).toLowerCase()), [list]); // eslint-disable-line react-hooks/exhaustive-deps
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return { q, setQ, words, fits: (i: number) => words.every(w => lines[i].includes(w)) };
}
