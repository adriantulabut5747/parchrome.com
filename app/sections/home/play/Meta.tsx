// Mobile Legends at a glance, from its highest ranks: who gets picked, banned and wins, who is rising, and the top tiers by picks.
import { ban, BEST, DAYS, H, movers, pick, ranked, rankName, win } from '../../ml/data';
import { Face, heroLink, splash } from '../../ml/parts';
import { TierTable } from '../../ml/Tiers';

type Row = [hero: number, number: string];
const top = (f: typeof win, digits = 1): Row[] => ranked(f, BEST).slice(0, 5).map(i => [i, f(i).toFixed(digits) + '%']);
const LISTS: [title: string, what: string, rows: Row[]][] = [
  ['Most picked', 'Of all picks', top(pick, 2)],
  ['Most banned', 'Of all matches', top(ban)],
  ['Highest win rate', 'Of their matches', top(win)],
  ['Rising fastest', 'Win rate, last 3 days against the last 30', movers(5, BEST).up.map(([i, n]) => [i, '+' + n.toFixed(1)])],
];

export default function Meta() {
  return (
    <>
      <div className="hq-tops">
        {LISTS.map(([title, what, rows]) => (
          <div key={title} className="hq-top">
            <h3>{title}</h3>
            <p>{what}</p>
            <ol>
              {rows.map(([i, n], k) => (
                <li key={i}><a href={heroLink(i)}>{k ? <Face i={i} s={36} /> : <img src={splash(i)} alt="" width={460} height={460} />}<span><b>{H[i].n}</b><small>{H[i].l.join(', ')}</small></span><strong className="hh-num">{n}</strong></a></li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <div className="hq-tiers"><TierTable sort="pick" rank={BEST} top={3} tile={(i, inside) => <a href={heroLink(i)}>{inside}</a>} /></div>
      <p className="hq-from">The tiers go by how often a hero is picked. Everything here is from {rankName(BEST)}, {DAYS}.</p>
    </>
  );
}
