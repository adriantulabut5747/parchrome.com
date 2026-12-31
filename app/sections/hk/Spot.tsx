// Where something is: a cut of the game's own map with the closest bench and the place, and the way between them in words.
import type { CSSProperties } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, mapLink, to, type MapPin } from '~/sections/aaa';
import { HK } from './data';
import { Art } from './HkPage';
import { KINDS, PINS, SHEETS } from './mapData';

const ALL = [...PINS.hk, ...PINS.ss], SHEET = [...SHEETS.hk, ...SHEETS.ss], BENCH = new Map(ALL.filter(p => p.kind === 'bench').map(p => [p.name, p]));
export const pinOf = (id: string) => ALL.find(p => p.id === id)!;
const sheetOf = (p: MapPin) => SHEET.find(s => s.id === (p.sheet ?? (p.id.startsWith('ss-') ? 'ss' : 'hk')))!;
const WAY = /(?:From the bench “([^”]+)”: ([^.]*)|In the same room as the bench: ([^.]*))\.?/;
/** "Greenpath. Text. From the bench “X”: up 1 room, then right 2 rooms." in its parts. */
export function wayOf(p: MapPin) {
  const how = String(p.how), m = how.match(WAY), bench = m && BENCH.get(m[1] ?? m[3]);
  return { area: String(p.also), text: how.slice(`${p.also}. `.length).replace(WAY, '').trim(), bench: bench || undefined, turns: m?.[2]?.split(', then ') ?? [] };
}
const RATIO = 2.1; // the same in hk.css
/** `id`: a pin, or a bare point on a sheet. `art`: the picture in the marker, when it isn't the place's own. `name`: said instead of the area. `solo`: no bench beside it. */
export function Spot({ id: at_, art, name, solo, className = '' }: { id: string | { sheet: string; x: number; y: number }; art?: string; name?: string; solo?: boolean; className?: string }) {
  const id = typeof at_ === 'string' ? at_ : undefined, p = id ? pinOf(id) : { ...(at_ as { sheet: string; x: number; y: number }), id: 'ss-', kind: '', name: name!, how: '', also: name } as MapPin, s = sheetOf(p), { bench: b, area } = wayOf(p), bench = !solo && b && b.id !== id && sheetOf(b) === s ? b : undefined, x = p.x * s.w, y = p.y * s.h, bx = (bench?.x ?? p.x) * s.w, by = (bench?.y ?? p.y) * s.h;
  const w = Math.max(720, Math.abs(x - bx) + 360, (Math.abs(y - by) + 380) * RATIO), h = w / RATIO, left = (x + bx - w) / 2, top = (y + by - h) / 2 + 40 /* room for the area's name below */, at = (px: number, py: number): CSSProperties => ({ left: `${((px - left) / w) * 100}%`, top: `${((py - top) / h) * 100}%` });
  const face = p.pic?.match(/([^/]+)\.webp$/)?.[1], icon = KINDS[p.id.startsWith('ss-') ? 'ss' : 'hk'].find(k => k.id === p.kind), near = Math.hypot(x - bx, y - by) < w * 0.09, low = [[x, y], bench ? [bx, by] : [x, y]].some(([px, py]) => (px - left) / w > 0.55 && (py - top) / h > 0.7); // then the name goes to the top, off the marker
  return (
    <a className={'hk-spot ' + (low ? 'is-low ' : '') + className} {...to(id ? mapLink(HK, id) : '/hollow-knight/map?game=silksong')} aria-label={`${p.name} on the map, ${area}`}>
      <span><img src={withBase(s.src)} alt="" loading="lazy" decoding="async" width={s.w} height={s.h} /* without a size a lazy picture this far off its frame never loads */ style={{ width: `${(s.w / w) * 100}%`, left: `${(-left / w) * 100}%`, top: `${(-top / h) * 100}%` }} />
      {bench && !near && <i className="hk-spot-b" style={at(bx, by)}><svg viewBox="0 0 24 24"><path d={KINDS.hk[0].d} /></svg></i>}
      <i className="hk-spot-p" style={at(x, y)}>{art ?? face ? <Art id={art ?? face!} className="" /> : icon ? <svg viewBox="0 0 24 24"><path d={icon.d} /></svg> : null}</i></span>
      <b><Icon n="pin" />{name ?? area}</b>
    </a>
  );
}
/** The way there from the closest bench. */
export function Way({ id }: { id: string }) {
  const { bench, turns } = wayOf(pinOf(id));
  return bench ? <p className="hk-turns"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={KINDS.hk[0].d} /></svg><span>{turns.length ? <>From the bench <b>{bench.name}</b>: {turns.join(', then ')}.</> : <>In the same room as the bench <b>{bench.name}</b>.</>}</span></p> : null;
}
