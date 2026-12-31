import { withBase } from '~/shell/paths';
import type { Which } from './data';
import home from './home.json';

/** An achievement's own picture and the share of Steam players who have it. */
export function cup(which: Which, name: string) {
  const g = home[which === 'hk' ? 0 : 1], [w, h] = g.sheet, [, share, x, y, s] = g.cups.find(c => c[0] === name) as [string, number, number, number, number], pc = (v: number) => +(v * 100).toFixed(3) + '%';
  return { share, pic: <i className="hk-cup" aria-hidden="true" style={{ backgroundImage: `url(${withBase(`/aaa/home/${which}/cups.webp`)})`, backgroundPosition: `${pc(x / (w - s))} ${pc(y / (h - s))}`, backgroundSize: `${pc(w / s)} ${pc(h / s)}` }} /> };
}
