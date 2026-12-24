// What's winning right now: the Town Hall 19 armies top players use, and Valorant's ranked maps as Riot's queue lists them today.
import { useEffect, useState, type ReactNode } from 'react';
import th19 from '~/data/coc-th19-armies.json';
import sidebar from '~/data/sidebar.json';
import { withBase as u } from '~/shell/paths';
import { maps, useRankedPool } from '../../valorant/maps';
import { useUnits } from './units';
import { readArmy } from './rules';

const day = (d: string) => new Date(`${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}T00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' });
// The most used first; each row says how many attacks its share comes from.
const ARMIES = th19.armies.slice(0, 5);

function Board({ game, title, note, children }: { game: string; title: string; note: ReactNode; children: ReactNode }) {
  const g = sidebar.games.find(x => x.name === game)!;
  return <div className="hq-board"><h3><img className="hh-gi" src={u(g.icon)} alt={game} width={34} height={34} />{title}</h3>{children}<p>{note}</p></div>;
}

export default function Now() {
  const units = useUnits(), live = useRankedPool(), [late, setLate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLate(true), 9000); return () => clearTimeout(t); }, []);
  const pool = live && maps.filter(m => live.has(m.name)), shown = pool ?? (late ? maps.slice(0, 7) : undefined);
  return (
    <div className="hq-boards">
      <Board game="Clash of Clans" title="Town Hall 19 armies" note={`Top players' attacks in Legend League, ${day(th19.from)} to ${day(th19.to)}.`}>
        <ul className="hq-rows">
          {ARMIES.map(a => {
            // its biggest troop by housing space stands for the army
            const top = units ? readArmy(a.code).troops.map(([n, id]) => ({ n, t: units.troop[id] })).filter(x => x.t).sort((x, y) => y.n * y.t.space - x.n * x.t.space)[0] : undefined;
            return <li key={a.name}><a href={u('/coc/town-hall-19/army')}><span className="hq-unit">{top && <img src={top.t.pic} alt="" width={52} height={52} />}</span><span><b>{a.name}</b><small>{a.attacks.toLocaleString('en-US')} attacks by {a.players} players</small></span><strong className="hh-num">{a.three}%<small>3 stars</small></strong></a></li>;
          })}
        </ul>
      </Board>
      <Board game="Valorant" title={!pool && late ? 'Valorant maps' : 'Maps in ranked today'} note={pool ? 'Straight from the ranked queue in North America.' : late ? "The ranked queue isn't answering, so these are not today's list." : 'Asking the ranked queue…'}>
        <ul className="hq-maps">
          {shown?.map(m => <li key={m.slug}><a href={u('/valorant/maps/' + m.slug)}><img src={u(`/images/valorant/maps/${m.slug}-card.webp`)} alt="" width={720} height={405} loading="lazy" /><b>{m.name}</b></a></li>) ?? Array.from({ length: 7 }, (_, i) => <li key={i} className="is-wait" />)}
        </ul>
      </Board>
    </div>
  );
}
