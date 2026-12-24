// The full tier list: every hero with its name, sorted into tiers by one honest number.
import { useRef, useState } from 'react';
import { BEST, H, ix, matches, plays, SORTS, thin, tiers, type By, type Rank, type Sort } from './data';
import { calm, KindTabs, PerRank, RankTabs, splash, Tabs } from './parts';
import { TierTable } from './Tiers';
import { Top, useCard } from './tools';
import { useBackUp, useLook } from './useLook';

const DORI = ix('Dori');
const WHAT: Record<Sort, string> = { win: 'who wins the most', pick: 'who gets picked the most', ban: 'who gets banned the most' };
const mine = (sort: Sort, r: Rank) => tiers(sort, r).rows.find(x => x.list.includes(DORI))?.t;
export function TierPage() {
  const [rank, setRank] = useState<Rank>(BEST), [sort, setSort] = useState<Sort>('pick'), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('All');
  const look = useLook(), up = useBackUp<HTMLElement>(look, kind), box = useRef<HTMLDivElement>(null), { rows, out } = tiers(sort, rank), [hero, show, card] = useCard(rows.find(x => x.list.length)!.list[0], rank);
  return (
    <div className="mb" data-look={look}>
      <Top title="Tier list" art="Lukas" sub={<PerRank rank={rank} text={r => `All ${H.length} heroes by ${WHAT[sort]}.${matches(r) ? ` From ${matches(r)} matches${thin(r) ? ', so it still jumps around' : ''}.` : ''}`} />}
        say={<PerRank rank={rank} text={r => { const t = mine(sort, r); return t === 'S' ? 'I am in the top tier. M-\u2060me? Please check that again.' : t ? `You can find me in tier ${t}. Tap any hero to see whom they beat.` : 'I have too few games to be placed here. Tap any hero to see whom they beat.'; }} />}>
        <RankTabs value={rank} on={setRank} />
      </Top>
      <section className="tl" ref={up} aria-label="Tiers">
        <div className="tl-main tl-main--tiers mb-box" ref={box}>
          <div className="tl-bar tl-bar--two"><Tabs label="Sort the tier list by" items={(['pick', 'win', 'ban'] as Sort[]).map(k => [k, SORTS[k].tab])} value={sort} on={setSort} className="ht-sort" />{/* a lane dims the others where they stand, so the list keeps its shape */}<KindTabs by={by} setBy={setBy} value={kind} on={setKind} /></div>
          {look === 'a' && <nav className="tl-jump" aria-label="Jump to a tier">{[...rows.map(r => r.t), ...(out.length ? ['?'] : [])].map((t, k) => <button key={t} type="button" className={'is-' + t} aria-label={t === '?' ? 'Too few games' : `Tier ${t}`} onClick={() => box.current!.querySelectorAll('.tt-row')[k].scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })}>{t}</button>)}</nav>}
          <TierTable as="h2" sort={sort} rank={rank} tile={(i, inside) => <button type="button" aria-pressed={i === hero} disabled={!plays(i, kind)} onClick={() => show(i)}>{look === 'b' && <img src={splash(i)} alt="" width="460" height="460" loading="lazy" decoding="async" />}{inside}</button>} />
        </div>
        {card}
      </section>
    </div>
  );
}
