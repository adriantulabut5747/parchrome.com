// One tier table for the lobby, the tier list page and the home page, so the three always look and count alike.
import type { ReactNode } from 'react';
import { H, SORTS, tiers, type Rank, type Sort } from './data';
import { Face } from './parts';
import './tiers.css';

interface Props {
  sort: Sort; rank: Rank;
  /** Only the first tiers: 3 is S, A and B. */
  top?: number;
  /** Faces and numbers without the names. */
  small?: boolean;
  as?: 'h2' | 'h3';
  /** The link or button round a hero. */
  tile: (i: number, inside: ReactNode) => ReactNode;
}

export function TierTable({ sort, rank, top, small, as: T = 'h3', tile }: Props) {
  const { rows, out } = tiers(sort, rank), all = out.length ? [...rows, { t: '?', note: 'Too few games', list: out }] : rows;
  return (
    <div className={'tt' + (small ? ' tt--small' : '')}>
      {all.slice(0, top).map(({ t, note, list }) => (
        <div key={t} className={'tt-row is-' + t}>
          <div className="tt-k"><T className="tt-t">{t}<small>{note}</small></T></div>
          <ul>
            {list.map(i => <li key={i}>{tile(i, <><Face i={i} />{!small && <b className="tt-n">{H[i].n}</b>}<span className="tt-v">{SORTS[sort].f(i, rank).toFixed(sort === 'pick' ? 2 : 1)}%</span></>)}</li>)}
            {!list.length && <li className="tt-none">Nobody here right now.</li>}
          </ul>
        </div>
      ))}
    </div>
  );
}
