// A place from above: a cut of the official map with every part of the puzzle on it. The numbers are the steps beside it.
import { to } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { mapPin } from './bits';
import RAW from './data/spots.json';

interface Place { at: [x: number, y: number, n: string][]; /** The graces close by. */ g: [x: number, y: number, name: string][]; m: number }
const SPOTS = RAW as unknown as Record<string, Place>;
/** Which side a grace's name goes: the one it fits on, in a picture about 340 pixels wide, or under the flame when it fits on neither. */
const side = (x: number, w: string) => { const wide = (w.length * 6.6 + 42) / 3.4, right = x + wide <= 99, left = x - wide >= 1; return right && (x <= 55 || !left) ? '' : left ? ' is-left' : ' is-mid'; };
export function Spot({ n, name, pin, graces = 2 }: { n: string; name: string; pin: string; graces?: number }) {
  const s = SPOTS[n], at = (x: number, y: number) => ({ left: x + '%', top: y + '%' });
  return (
    <a className="eld-spot" {...to(mapPin(pin))} aria-label={`${name}: open the map there`}>
      <img src={withBase(`/aaa/elden-ring/spots/${n}.webp`)} alt={`${name} on the map`} width="760" height="570" loading="lazy" decoding="async" />
      {s.g.slice(0, graces).map(([x, y, w]) => <span key={w} className={'eld-spot-g' + side(x, w)} style={at(x, y)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-6 1-10zM5 19h14v2H5z" /></svg><b>{w}</b></span>)}
      {s.at.map(([x, y, w], i) => (w ? <i key={i} style={at(x, y)}>{w}</i> : <svg key={i} className="eld-spot-p" viewBox="0 0 24 24" style={at(x, y)} aria-hidden="true"><path d="M12 23s-7-7.2-7-12.5a7 7 0 0 1 14 0C19 15.8 12 23 12 23Z" /><circle cx="12" cy="10" r="2.6" /></svg>))}
    </a>
  );
}
