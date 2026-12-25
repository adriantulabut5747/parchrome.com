// The pieces most Metal Gear tools are made of: a grid of cards, a list to tick off, and a bar that shows how much is done.
import type { ReactNode } from 'react';
import { Icon, useTicks, to } from '~/sections/aaa';
import { onMap } from './core';
import { isTool } from './pages';
import { Ico } from './signs';

export type Row = readonly [label: string, value: ReactNode];
export interface Card { name: string; /** The name of its painted icon. */ ico?: string; /** Kept in the browser when ticked. */ id?: string; tag?: string; text?: ReactNode; rows?: readonly Row[]; href?: string; link?: string }
const Tick = ({ on, name, flip }: { on: boolean; name: string; flip: () => void }) => (
  <button type="button" className="aa-tick" aria-pressed={on} aria-label={(on ? 'Untick ' : 'Tick ') + name} onClick={flip}><Icon n="check" /></button>
);

/** Cards in one, two or three columns, never one left alone. With `tick` the ones that have an id can be ticked off. */
export function Cards({ items, tick, list }: { items: readonly Card[]; tick?: boolean; /** Another tick list than the map's. */ list?: string }) {
  const t = useTicks(list);
  return (
    <ul className="mg-cards">{items.map(c => {
      const on = !!tick && !!c.id && t.has(c.id);
      return (
        <li key={c.id ?? c.name} className={'aa-box' + (on ? ' is-done' : '')}>
          <header>{c.ico && <Ico n={c.ico} />}<h3>{c.name}</h3>{c.tag && <small className="aa-tag">{c.tag}</small>}{tick && c.id && <Tick on={on} name={c.name} flip={() => t.toggle(c.id!)} />}</header>
          {c.text && <p>{c.text}</p>}
          {!!c.rows?.length && <dl>{c.rows.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>}
          {c.href && isTool(c.href) && <a className="aa-link" {...to(c.href)}>{c.link ?? 'Show on the map'}<Icon n="go" /></a>}
        </li>
      );
    })}</ul>
  );
}

export interface Line { id: string; name: string; /** The name of its painted icon. */ ico?: string; text?: ReactNode; tag?: string; /** Beside the name, like a small meter. */ badge?: ReactNode; side?: ReactNode; /** Nothing to tick off. */ fixed?: boolean; /** Its place on the map: a pin key at the end of the line. */ pin?: string; href?: string; link?: string }
/** One line per thing, with a tick in front. */
export function Lines({ items, list }: { items: readonly Line[]; list?: string }) {
  const t = useTicks(list);
  return (
    <ul className="aa-box mg-lines">{items.map(c => {
      const on = t.has(c.id);
      return (
        <li key={c.id + c.name} className={on ? 'is-done' : undefined}>
          {c.fixed ? <span /> : <Tick on={on} name={c.name} flip={() => t.toggle(c.id)} />}
          {c.ico && <Ico n={c.ico} />}
          <div><b>{c.name}{c.tag && <small className="aa-tag">{c.tag}</small>}{c.badge}</b>{c.text && <p>{c.text}</p>}{c.href && isTool(c.href) && <a className="aa-link" {...to(c.href)}>{c.link ?? 'Show on the map'}<Icon n="go" /></a>}</div>
          {(c.side || c.pin) && <span className="mg-side">{c.side}{c.pin && <a className="mg-pin" {...to(onMap(c.pin))} aria-label={`${c.name} on the map`}><Icon n="pin" /></a>}</span>}
        </li>
      );
    })}</ul>
  );
}

/** "12 of 48 eaten", with a bar. */
export const Done = ({ n, of, what }: { n: number; of: number; what: string }) => (
  <div className="mg-done" role="status"><p><b>{n}</b> of {of} {what}</p><i aria-hidden="true"><u style={{ width: (of ? n / of * 100 : 0) + '%' }} /></i></div>
);
