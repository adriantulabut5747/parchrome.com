// A list of things to get, each with its spot cut out of the game's own map, how to get there, its item picture and a tick.
import { useMemo, type ReactNode } from 'react';
import { Icon, to } from '~/sections/aaa';
import { RUNES } from './areaList';
import { at, mapPin } from './bits';
import { withBase } from '~/shell/paths';
import GEARPINS from './data/gearpins.json';
import RAW from './data/pins.json';
import { Rows, type Pic, type Row } from './Rows';

export interface Pin { id: string; kind: string; name: string; how: string; gets?: string; also?: string }
const PIN = new Map<string, Pin>((RAW as Pin[]).map(p => [p.id, p]));
for (const [id, kind, , , , name, how, gets] of GEARPINS as unknown as string[][]) PIN.set(id, { id, kind, name, how, gets });
export const pin = (id: string) => PIN.get(id)!;
export const kindOf = (kind: string) => (RAW as Pin[]).filter(p => p.kind === kind);
/** How many of the thing one pin gives: a few places hold two. */
export const worth = (p: Pin) => (/^Two /.test(p.gets ?? '') ? 2 : 1);

export interface Want extends Omit<Row, 'group' | 'what' | 'more'> {
  group?: string; /** The pin on the map, when it isn't its own id. */ pin?: string; /** Without it, the pin says how to get there. */ what?: ReactNode;
  /** Its picture: an item's number or a name from nav/. */ i?: number | string; /** One short fact beside the picture: "Needs 16 Strength". */ note?: ReactNode; /** A photo under the map. */ photo?: Pic; more?: ReactNode;
}
export function PinRows({ list, what, tick, lines }: { list: readonly Want[]; what: string; tick: string; lines?: Record<string, string> }) {
  const [rows, pics] = useMemo(() => [
    list.map(({ pin: p, i, note, photo: _, more, ...x }) => ({ ...x, group: x.group ?? '', what: x.what ?? pin(p ?? x.id).how, more: <>{more}
      <p className="eld-item">{i !== undefined && <img className="eld-pic" src={withBase(at(i))} alt="" width="56" height="56" loading="lazy" decoding="async" />}{note && <span>{note}</span>}<a {...to(mapPin(p ?? x.id))}>Open the big map here<Icon n="pin" /></a></p></> })),
    Object.fromEntries(list.map(x => { const map: Pic = [x.pin ?? x.id, `Map: ${x.name}`]; return [x.id, x.photo ? [map, x.photo] : [map]]; })),
  ] as const, [list]);
  return <div className="eld-stack eld-long"><Rows pics={pics} list={rows} what={what} tick={tick} lines={lines} /></div>;
}

/** One thing with its picture: name, what it does. */
export const Item = ({ i, name, children }: { i: number | string; name: ReactNode; children: ReactNode }) => <div className="eld-thing"><img className="eld-pic" src={withBase(at(i))} alt="" width="48" height="48" loading="lazy" decoding="async" /><p><b>{name}</b><span>{children}</span></p></div>;
/** The spot on the map; a tap opens the big one. */
export const Cut = ({ g, name }: { g: string; name: string }) => <a className="eld-way-map" {...to(mapPin(g))} aria-label={'Open the map: ' + name}><img src={withBase(`/aaa/elden-ring/g/${g}.webp`)} alt="" loading="lazy" decoding="async" /></a>;
/** The four places to farm runes, each with its map. */
export const Runs = () => <ol className="eld-runs">{RUNES.map(r => <li key={r.n} className="aa-box"><Cut g={r.pin} name={r.n} /><div><h3>{r.n}</h3><p className="eld-runs-get"><b>{r.get}</b><span>{r.when}</span></p><p>{r.how}</p></div></li>)}</ol>;
