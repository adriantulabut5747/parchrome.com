// Every hero's rates in one table, with the hero you open beside it.
import { useState } from 'react';
import { BEST, best, DAYS, H, ix, plays, ranked, thin, win, type By, type Rank } from './data';
import { COLS, HeroTable } from './Meta';
import { Field, KindTabs, PerRank, RankTabs, splash } from './parts';
import { Top, useCard } from './tools';
import { useBackUp, useLook } from './useLook';

const DORI = ix('Dori');
export function HeroStats() {
  const [rank, setRank] = useState<Rank>(BEST), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('All'), [q, setQ] = useState(''), [col, setCol] = useState(0);
  const [hero, show, card] = useCard(best(BEST), rank);
  const look = useLook(), up = useBackUp<HTMLElement>(look, kind + (look === 'b' ? col : '')), [name, rate] = COLS[col];
  const top = ranked(COLS[col][1], rank), list = top.filter(i => plays(i, kind) && H[i].n.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="mb" data-look={look}>
      <Top title="Hero stats" art="Granger" sub={<PerRank rank={rank} text={r => `How often all ${H.length} heroes win, get picked and get banned. ${DAYS}${thin(r) ? ', so few matches yet' : ''}.`} />}
        say={<PerRank rank={rank} text={r => `${H[best(r)].n} leads the popular picks. I win ${win(DORI, r).toFixed(1)}%. W-\u2060we are getting there.`} />}>
        <RankTabs value={rank} on={setRank} />
      </Top>
      <section className="tl" ref={up} aria-label="Every hero">
        <div className="tl-main mb-box">
          <div className="tl-bar"><Field label="Find a hero" hint="Find a hero" value={q} on={setQ} /><KindTabs by={by} setBy={setBy} value={kind} on={setKind} /></div>
          {look === 'a' && list.length > 3 && (
            <ol className="hs-top" aria-label={`Top three, ${name} rate`}>{list.slice(0, 3).map(i => (
              <li key={i}><button type="button" onClick={() => show(i)}><img key={i} src={splash(i)} alt="" width="460" height="460" /><i className="mb-num">{top.indexOf(i) + 1}</i><span><b>{H[i].n}</b><em className="mb-num">{rate(i, rank).toFixed(col === 1 ? 2 : 1)}%</em></span></button></li>
            ))}</ol>
          )}
          <div className={'nm nm--big' + (look === 'a' && list.length > 3 ? ' is-after' : '')}><HeroTable list={list} top={top} rank={rank} by={by} col={col} setCol={setCol} value={hero} on={show} /></div>
          {!list.length && <p className="tl-none">No hero fits that. Clear the search or pick another lane.</p>}
        </div>
        {card}
      </section>
    </div>
  );
}
