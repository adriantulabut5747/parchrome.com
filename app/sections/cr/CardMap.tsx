// The card map: the most played cards on one picture. Further right is played more, higher up has a better win rate (sums in map.ts).
import { useEffect, useMemo, useRef, useState } from 'react';
import * as CR from './core';
import { scale, settle } from './map';

const LINES = [46, 48, 50, 52, 54], STEPS = [0.5, 1, 2, 4, 6, 8, 12, 20, 30];
const p1 = (n = 0) => n.toFixed(1);
/** `onOpen`: the Cards page opens the card itself, every other page goes there. */
export function CardMap({ cards, onOpen }: { cards?: CR.Card[]; onOpen?: (id: number) => void }) {
  const box = useRef<HTMLDivElement>(null), [size, setSize] = useState<[number, number] | null>(null);
  useEffect(() => { const o = new ResizeObserver(() => { const b = box.current!; setSize([b.clientWidth, b.clientHeight]); }); o.observe(box.current!); return () => o.disconnect(); }, []);
  const at = useMemo(() => {
    if (!cards?.length || !size) return null;
    const [W, H] = size, small = W < 500, w = small ? 27 : W < 760 ? 38 : 46;
    const list = [...cards].sort((a, b) => (b.usage || 0) - (a.usage || 0)).slice(0, small ? 30 : 46).map(c => ({ c, u: c.usage || 0.1, w: c.winRate || 0 }));
    const { x, y } = scale(list, W, H, w), steps: [number, number][] = [];
    for (const v of STEPS) { const at = x(v); if (at > 14 && at < W - 14 && at - (steps.at(-1)?.[1] ?? -99) > 44) steps.push([v, at]); } // as many as fit
    return { w, list, spots: settle(list, W, H, w), lines: LINES.map(v => [v, y(v)]), steps };
  }, [cards, size]);
  return (
    <div className="ry-mapb ry-box">
      <div className="ry-map" ref={box}>
        {at && <>
          {at.lines.map(([v, y]) => <span key={v} className="ry-map-y" style={{ top: y }}><i>{v}%</i></span>)}
          {at.steps.map(([v, x]) => <span key={v} className="ry-map-x" style={{ left: x }}>{v}%</span>)}
          <ul>
            {at.list.map(({ c }, i) => (
              <li key={c.id} style={{ left: at.spots[i].x, top: at.spots[i].y, width: at.w }} className={at.spots[i].x > size![0] - 90 ? 'is-end' : at.spots[i].x < 90 ? 'is-start' : undefined}>
                <a className="ry-c" href={CR.u('/clash-royale/cards?card=' + c.id)} onClick={onOpen && (e => { e.preventDefault(); onOpen(c.id); })} aria-label={`${c.name}: in ${p1(c.usage)}% of decks, ${p1(c.winRate)}% win rate`}><img src={CR.img(c.id)} alt="" width="136" height="200" decoding="async" /></a>
                <span className="ry-tip" aria-hidden="true"><b>{c.name}</b>In {p1(c.usage)}% of decks, {p1(c.winRate)}% win rate</span>
              </li>
            ))}
          </ul>
        </>}
      </div>
      <p className="ry-map-k" aria-hidden="true"><span>Win rate</span><span>Played, share of decks</span></p>
    </div>
  );
}
