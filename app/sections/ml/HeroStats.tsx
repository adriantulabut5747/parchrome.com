// Every hero's rates in one table, with the hero you open beside it.
import { useState } from 'react';
import { BEST, best, DAYS, H, ix, plays, ranked, thin, win, type By, type Rank } from './data';
import { COLS, HeroTable } from './Meta';
import { Field, KindTabs, PerRank, RankTabs } from './parts';
import { Top, useCard } from './tools';

const DORI = ix('Dori'), SOME = 25;
export function HeroStats() {
  const [rank, setRank] = useState<Rank>(BEST), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('All'), [q, setQ] = useState(''), [col, setCol] = useState(0), [all, setAll] = useState(false);
  const [hero, show, card] = useCard(best(BEST), rank);
  const top = ranked(COLS[col][1], rank), list = top.filter(i => plays(i, kind) && H[i].n.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="mb">
      <Top title="Hero stats" art="Granger" sub={<PerRank rank={rank} text={r => `How often all ${H.length} heroes win, get picked and get banned. ${DAYS}${thin(r) ? ', so few matches yet' : ''}.`} />}
        say={<PerRank rank={rank} text={r => `${H[best(r)].n} leads the popular picks. I win ${win(DORI, r).toFixed(1)}%. W-\u2060we are getting there.`} />}>
        <RankTabs value={rank} on={setRank} />
      </Top>
      <section className="tl" aria-label="Every hero">
        <div className="tl-main mb-box">
          <div className="tl-bar"><Field label="Find a hero" hint="Find a hero" value={q} on={setQ} /><KindTabs by={by} setBy={setBy} value={kind} on={setKind} /></div>
          <div className="nm nm--big"><HeroTable list={all ? list : list.slice(0, SOME)} top={top} rank={rank} by={by} col={col} setCol={setCol} value={hero} on={show} /></div>
          {!list.length && <p className="tl-none">No hero fits that. Clear the search or pick another lane.</p>}
          {!all && list.length > SOME && <button type="button" className="mb-key nm-more" onClick={() => setAll(true)}>Show all {list.length} heroes</button>}
        </div>
        {card}
      </section>
    </div>
  );
}
