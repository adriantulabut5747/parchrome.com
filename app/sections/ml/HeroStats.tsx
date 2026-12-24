// Every hero's rates in one table, with the hero you open beside it.
import { useState } from 'react';
import { BEST, best, DAYS, H, ix, plays, ranked, thin, win, type By, type Rank } from './data';
import { COLS, HeroTable } from './Meta';
import { Field, KindTabs, PerRank, RankTabs } from './parts';
import { Top, useCard } from './tools';
import { useBackUp } from './useBackUp';

const DORI = ix('Dori');
export function HeroStats() {
  const [rank, setRank] = useState<Rank>(BEST), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('All'), [q, setQ] = useState(''), [col, setCol] = useState(0);
  const [hero, show, card] = useCard(best(BEST), rank);
  const up = useBackUp<HTMLElement>(kind + col);
  const top = ranked(COLS[col][1], rank), list = top.filter(i => plays(i, kind) && H[i].n.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="mb ph">
      <Top title="Hero stats" art="Granger" sub={<PerRank rank={rank} text={r => `How often all ${H.length} heroes win, get picked and get banned. ${DAYS}${thin(r) ? ', so few matches yet' : ''}.`} />}
        say={<PerRank rank={rank} text={r => `${H[best(r)].n} leads the popular picks. I win ${win(DORI, r).toFixed(1)}%. W-\u2060we are getting there.`} />}>
        <RankTabs value={rank} on={setRank} />
      </Top>
      <section className="tl" ref={up} aria-label="Every hero">
        <div className="tl-main mb-box">
          <div className="tl-bar"><Field label="Find a hero" hint="Find a hero" value={q} on={setQ} /><KindTabs by={by} setBy={setBy} value={kind} on={setKind} /></div>
          <div className="nm nm--big"><HeroTable list={list} top={top} rank={rank} by={by} col={col} setCol={setCol} value={hero} on={show} /></div>
          {!list.length && <p className="tl-none">No hero fits that. Clear the search or pick another lane.</p>}
        </div>
        {card}
      </section>
    </div>
  );
}
