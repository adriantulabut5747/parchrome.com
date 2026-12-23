// The full tier list: every hero with its name, sorted into tiers by one honest number.
import { useState } from 'react';
import { BEST, H, ix, matches, plays, SORTS, thin, tiers, type By, type Rank, type Sort } from './data';
import { Face, KindTabs, PerRank, RankTabs, Tabs } from './parts';
import { Top, useCard } from './tools';

const DORI = ix('Dori');
const WHAT: Record<Sort, string> = { win: 'who wins the most', pick: 'who gets picked the most', ban: 'who gets banned the most' };
const mine = (sort: Sort, r: Rank) => tiers(sort, r).rows.find(x => x.list.includes(DORI))?.t;
export function TierPage() {
  const [rank, setRank] = useState<Rank>(BEST), [sort, setSort] = useState<Sort>('win'), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('All');
  const { rows, out } = tiers(sort, rank), [hero, show, card] = useCard(rows.find(x => x.list.length)!.list[0], rank);
  // a lane dims the others where they stand, so the list keeps its shape
  const Tile = (i: number) => <li key={i}><button type="button" aria-pressed={i === hero} disabled={!plays(i, kind)} onClick={() => show(i)}><Face i={i} s={56} /><b>{H[i].n}</b><small className="mb-num">{SORTS[sort].f(i, rank).toFixed(sort === 'pick' ? 2 : 1)}%</small></button></li>;
  return (
    <div className="mb">
      <Top title="Tier list" art="Lukas" sub={<PerRank rank={rank} text={r => `All ${H.length} heroes by ${WHAT[sort]}.${matches(r) ? ` From ${matches(r)} matches${thin(r) ? ', so it still jumps around' : ''}.` : ''}`} />}
        say={<PerRank rank={rank} text={r => { const t = mine(sort, r); return t === 'S' ? 'I am in the top tier. M-\u2060me? Please check that again.' : t ? `You can find me in tier ${t}. Tap any hero to see whom they beat.` : 'I have too few games to be placed here. Tap any hero to see whom they beat.'; }} />}>
        <RankTabs value={rank} on={setRank} />
      </Top>
      <section className="tl" aria-label="Tiers">
        <div className="tl-main mb-box">
          <div className="tl-bar tl-bar--two"><Tabs label="Sort the tier list by" items={(['win', 'pick', 'ban'] as Sort[]).map(k => [k, SORTS[k].tab])} value={sort} on={setSort} className="ht-sort" /><KindTabs by={by} setBy={setBy} value={kind} on={setKind} /></div>
          {rows.map((x, k) => (
            <div className="tr" key={x.t}><h2 className={'ht-k ht-k' + k}>{x.t}<small>{x.note}</small></h2><ul>{x.list.map(Tile)}{!x.list.length && <li className="ht-none">Nobody here right now.</li>}</ul></div>
          ))}
          {out.length > 0 && <div className="tr"><h2 className="ht-k ht-k5">?<small>Too few games</small></h2><ul>{out.map(Tile)}</ul></div>}
        </div>
        {card}
      </section>
    </div>
  );
}
