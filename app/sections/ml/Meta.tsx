// The three number sections. They share one rank with the rest of the page, so they can never disagree.
import { useState } from 'react';
import { ban, bans, DAYS, few, H, ix, kindsOf, matches, pick, plays, ranked, rankName, shortRank, SORTS, thin, tiers, win, type By, type Rank, type Sort } from './data';
import { Arrow, Face, Head, KindTabs, PerRank, RankTabs, Say, splash, Tabs, toolLink } from './parts';
import './meta.css';

export interface RankProps { rank: Rank; setRank: (r: Rank) => void }
const DORI = ix('Dori'), ALL = H.map((_, i) => i);

export function TierList({ rank, setRank }: RankProps) {
  const [sort, setSort] = useState<Sort>('pick'), [by, setBy] = useState<By>('lane'), [lane, setLane] = useState('All'), [seen, setLook] = useState<number | null>(null);
  const { f } = SORTS[sort], { rows, out } = tiers(sort, rank), list = ranked(f, rank);
  // a lane dims the others where they stand, so the list keeps its shape
  const off = (i: number) => !plays(i, lane), look = seen ?? list.find(i => !off(i))!;
  const Btn = (i: number) => <li key={i}><button type="button" aria-label={`${H[i].n}, ${sort === 'pick' ? 'picked' : 'wins'} ${f(i, rank)}%`} aria-pressed={i === look} disabled={off(i)} onPointerEnter={() => setLook(i)} onFocus={() => setLook(i)} onClick={() => setLook(i)}><Face i={i} s={42} /></button></li>;
  return (
    <section className="mb-sec" id="tiers" aria-labelledby="tlT">
      <Head id="tlT" title={`Tier list by ${sort}s.`} action={<a className="mb-key" href={toolLink('tier-list')}>Full tier list<Arrow /></a>}
        sub={<PerRank rank={rank} text={r => <>From {matches(r) ?? 'every'} {r === 'all' ? '' : rankName(r) + ' '}matches, {DAYS}.{thin(r) && ' That is still few, so these numbers jump around.'}</>} />} />
      <div className="ht-top">
        <Tabs label="Sort the tier list by" items={(['pick', 'win'] as Sort[]).map(k => [k, SORTS[k].tab])} value={sort} on={v => { setSort(v); setLook(null); }} className="ht-sort" />
        <RankTabs value={rank} on={r => { setRank(r); setLook(null); }} />
      </div>
      <div className="ht mb-box">
        <div className="ht-bar">
          <KindTabs by={by} setBy={setBy} value={lane} on={v => { setLane(v); setLook(null); }} />
          <p className="ht-look" aria-live="polite"><Face i={look} s={38} /><b>{H[look].n}</b><span>Pick <i className="mb-num">{pick(look, rank).toFixed(2)}%</i></span><span>Win <i className="mb-num">{win(look, rank).toFixed(1)}%</i></span><span>Ban <i className="mb-num">{ban(look, rank).toFixed(1)}%</i></span></p>
        </div>
        {rows.map((x, k) => (
          <div className="ht-row" key={x.t}>
            <h3 className={'ht-k ht-k' + k}>{x.t}<small>{x.note}</small></h3>
            <ul>{x.list.map(Btn)}{!x.list.length && <li className="ht-none">Nobody here right now.</li>}</ul>
          </div>
        ))}
        {out.length > 0 && <div className="ht-row"><h3 className="ht-k ht-k5">?<small>Too few games</small></h3><ul>{out.map(Btn)}</ul></div>}
      </div>
    </section>
  );
}

export function Bans({ rank, setRank }: RankProps) {
  const row = bans(rank, 7);
  const line = (r: Rank) => { const b = bans(r, 7); return <>{H[b[0]].n} misses {Math.round(ban(b[0], r))} of every 100 {r === 'all' ? '' : shortRank(r) + ' '}matches. {b.includes(DORI) ? 'I am in this row too. W-\u2060what did I do?' : 'I am not in this row. Phew.'}</>; };
  return (
    <section className="mb-sec mb-sec--near" id="bans" aria-labelledby="bansT">
      <Head id="bansT" title="Most banned." action={<RankTabs value={rank} on={setRank} />}
        say={<Say><PerRank rank={rank} text={line} /></Say>} />
      <ol className="hb">
        {row.map((i, k) => (
          <li key={i} style={{ animationDelay: k * 40 + 'ms' }}>
            <div className="hb-c">
              <span className="mb-pic"><img src={splash(i)} alt="" width="460" height="460" loading="lazy" /><i aria-hidden="true" /></span>
              <span className="hb-n mb-num">{Math.round(ban(i, rank))}<small>%</small></span>
              <span className="hb-t"><b>{H[i].n}</b><small>Wins {win(i, rank).toFixed(1)}%</small></span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export const COLS = [['Win', win], ['Pick', pick], ['Ban', ban]] as const;
interface TableProps { list: number[]; rank: Rank; by: By; col: number; setCol: (c: number) => void; top?: number[]; value?: number; on?: (i: number) => void }
/** Heroes in rows with their three rates. `top` keeps a hero's place in the whole list while the list is filtered. */
export function HeroTable({ list, rank, by, col, setCol, top = list, value, on }: TableProps) {
  const max = COLS.map(([, f]) => Math.max(...ALL.map(i => f(i, rank))));
  const name = (i: number) => <><Face i={i} s={40} /><span><b>{H[i].n}</b><small>{kindsOf(i, by).join(', ')}</small></span></>;
  return (
    <table>
      <thead><tr><th scope="col">Hero</th>{COLS.map(([t], k) => <th key={t} scope="col" aria-sort={col === k ? 'descending' : 'none'}><button type="button" onClick={() => setCol(k)}>{t}<i> rate</i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></button></th>)}</tr></thead>
      <tbody>
        {list.map(i => (
          <tr key={i} className={i === value ? 'is-on' : ''} onClick={on && (() => on(i))}>
            <th scope="row"><i className="mb-num">{top.indexOf(i) + 1}</i>{on ? <button type="button" aria-label={`${H[i].n}, details`}>{name(i)}</button> : name(i)}</th>
            {COLS.map(([t, f], c) => <td key={t} className={col === c ? 'is-by' : ''}><b className="mb-num">{f(i, rank).toFixed(c === 1 ? 2 : 1)}%{on && !c && few(i, rank) && <small>few games</small>}</b><u aria-hidden="true"><i style={{ width: (f(i, rank) / max[c]) * 100 + '%' }} /></u></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function Numbers({ rank, setRank }: RankProps) {
  const [by, setBy] = useState<By>('lane'), [lane, setLane] = useState('All'), [col, setCol] = useState(0);
  const list = ranked(COLS[col][1], rank).filter(i => plays(i, lane));
  return (
    <section className="mb-sec" id="numbers" aria-labelledby="nmT">
      <Head id="nmT" title="Hero numbers." action={<RankTabs value={rank} on={setRank} />} sub={<PerRank rank={rank} text={r => `All ${H.length} heroes in ${rankName(r)}, ${DAYS}. Pick a column to sort by it.`} />} />
      <div className="nm mb-box">
        <div className="nm-bar"><KindTabs by={by} setBy={setBy} value={lane} on={setLane} /></div>
        <HeroTable list={list.slice(0, 8)} rank={rank} by={by} col={col} setCol={setCol} />
        <a className="mb-key nm-more" href={toolLink('hero-stats')}>See all {H.length} heroes<Arrow /></a>
      </div>
    </section>
  );
}
