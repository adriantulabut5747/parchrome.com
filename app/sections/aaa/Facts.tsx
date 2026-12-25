// The facts of a game: who made it, when it came out and on what, and what the critics said.
import type { ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { day } from './Checked';
import { to } from './ui';

export interface FactsProps {
  /** ["Made by", "Rockstar North"], and if you like the address of a small picture. */ items: readonly (readonly [label: string, value: ReactNode, pic?: string])[];
  /** Release dates, oldest first: the day and what it came out on. */ releases?: readonly { date: string; on: string; what?: string }[];
  /** Metacritic and the like. */ scores?: readonly { score: number; on: string; site?: string; href?: string }[];
}
export function Facts({ items, releases = [], scores = [] }: FactsProps) {
  return (
    <div className="aa-facts">
      <dl className="aa-box aa-facts-l">{items.map(([k, v, pic]) => <div key={k} className={pic && 'has-img'}>{pic && <img src={withBase(pic)} alt="" loading="lazy" decoding="async" />}<dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {releases.length > 0 && <div className="aa-box aa-rel"><h3>Release dates</h3><ol>{releases.map(r => <li key={r.date + r.on}><time dateTime={r.date}>{day(r.date)}</time><b>{r.on}</b>{r.what && <small>{r.what}</small>}</li>)}</ol></div>}
      {scores.length > 0 && <div className="aa-box aa-score"><h3>{scores[0].site ?? 'Metacritic'}</h3><ul>{scores.map(s => <li key={s.on}>{s.href ? <a {...to(s.href)}><b>{s.score}</b><span>{s.on}</span></a> : <><b>{s.score}</b><span>{s.on}</span></>}</li>)}</ul></div>}
    </div>
  );
}
