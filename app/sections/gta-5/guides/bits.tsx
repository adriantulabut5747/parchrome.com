// Small things the guides share: a link inside the text, and a list of map pins you can tick.
import type { ReactNode } from 'react';
import { Fold, Icon, mapLink, to, useTicks } from '~/sections/aaa';
import { Face, Ico } from '../bits';
import { GTA } from '../data';
import type { Who } from '../missionGoals';
import { KINDS, PINS } from '../places';

export const L = ({ at, children }: { at: string; children: ReactNode }) => <a {...to(at.startsWith('/') || at.startsWith('#') ? at : '/gta-5/' + at)}>{children}</a>;
export const pin = (id: string) => mapLink(GTA, id);

/** Points of a list, each with its painted icon (or a face): <Pts><P i="heart"><b>Bold.</b> Text</P></Pts> */
export const Pts = ({ children }: { children: ReactNode }) => <ul className="g5-pts">{children}</ul>;
export const P = ({ i, who, children }: { i?: string; who?: Who; children: ReactNode }) => <li>{who ? <Face who={who} /> : <Ico n={i!} />}<div>{children}</div></li>;

/** Every pin of a kind with its tick (the same tick as on the map), `by` to a fold. */
export function PinList({ kind, by = 0, noun = 'Number' }: { kind: string; by?: number; noun?: string }) {
  const t = useTicks(), all = PINS.filter(p => p.kind === kind), size = by || all.length, same = new Set(all.map(p => p.how)).size < 3;
  const row = (list: typeof all) => (
    <ul className="aa-list">{list.map(p => (
      <li key={p.id} className={t.has(p.id) ? 'is-done' : ''}>
        <button type="button" className="aa-tick" aria-pressed={t.has(p.id)} aria-label={p.name} onClick={() => t.toggle(p.id)}><Icon n="check" /></button>
        <span><b>{p.name}</b>{!same && <small>{p.how}</small>}</span>
        <a className="aa-go" aria-label={'Show ' + p.name + ' on the map'} {...to(pin(p.id))}><Icon n="pin" /></a>
      </li>
    ))}</ul>
  );
  if (!by) return <div className="aa-box g5-plist">{row(all)}</div>;
  return <>{Array.from({ length: Math.ceil(all.length / size) }, (_, i) => { const list = all.slice(i * size, (i + 1) * size); return <Fold key={i} title={`${noun} ${i * size + 1} to ${i * size + list.length}`} end={<span className="aa-save-c"><b>{t.count(list.map(p => p.id))}</b>/{list.length}</span>}>{row(list)}</Fold>; })}</>;
}
/** "12 of 50 done", from the ticks. */
export function Done({ kind, need }: { kind: string; need?: number }) { const t = useTicks(), ids = PINS.filter(p => p.kind === kind).map(p => p.id), n = t.count(ids); return <p className="g5-done" aria-live="polite"><Ico n={{ part: 'part', scrap: 'scrap', jump: 'stunt-jumps', store: 'stores', tract: 'tract' }[kind] ?? 'save-check'} /><span>{KINDS.find(k => k.id === kind)?.name}: <b>{n}</b> of {ids.length} done{need && n < need ? `, ${need - n} more for 100%` : ''}</span></p>; }
