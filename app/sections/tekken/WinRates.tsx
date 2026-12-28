// How every Tekken 8 fighter is doing in ranked this week.
import { useMemo, useState, type CSSProperties } from 'react';
import { withBase } from '~/shell/paths';
import { by } from './data';
import { day, FEW, num, stats, useLive, versus, type Who } from './live';
import { Face, Page, Seg } from './Page';

type By = 'rate' | 'pick';
export function WinRates() {
  const live = useLive(), [who, setWho] = useState<Who>('all'), [sort, setSort] = useState<By>('rate');
  const list = useMemo(() => stats(live, who).sort((a, b) => b[sort] - a[sort]), [live, who, sort]), games = who === 'all' ? live.games : list.reduce((n, s) => n + s.games, 0) / 2;
  const far = Math.max(...list.map(s => Math.abs(s.rate - 50)), 1), most = Math.max(...list.map(s => s.pick));
  const foe = (me: number, i: number) => i < 0 ? <span className="wr-foe">–</span> : <a className="wr-foe" href={withBase(`/tekken/matchup?me=${live.ids[me]}&vs=${live.ids[i]}&game=8`)} title={`${by[live.ids[me]].name} against ${by[live.ids[i]].name}`}><Face game="8" id={live.ids[i]} size={34} /><span>{by[live.ids[i]].name}<b className={versus(live, who, me, i)[1]! >= 50 ? 'is-plus' : 'is-bad'}>{versus(live, who, me, i)[1]!.toFixed(1)}%</b></span></a>;
  return (
    <Page id="win-rates" line={`Tekken 8 ranked, the ${live.days} days up to ${day(live.updated)}. Who wins more than they lose?`} bar={<>
      <Seg<Who> label="Whose games" all={[['all', 'Everyone'], ['high', 'Tekken King and up']]} on={who} set={setWho} />
      <Seg<By> label="Order" all={[['rate', 'Win rate'], ['pick', 'Most picked']]} on={sort} set={setSort} /></>}>
      <div className="wr tk-box">
        <div className="wr-h" aria-hidden="true"><span>Fighter</span><span>Win rate</span><span>Picked</span><span>Best against</span><span>Worst against</span></div>
        <ol>
          {list.map((s, n) => (
            <li key={s.id} className={s.rate >= 50 ? 'is-up' : undefined}>
              <i>{n + 1}</i>
              <a className="wr-who" href={withBase(`/tekken/matchup?me=${s.id}&game=8`)}><Face game="8" id={s.id} size={44} /><b>{by[s.id].name}</b></a>
              <span className="wr-rate"><b>{s.rate.toFixed(1)}%</b><u style={{ '--v': Math.abs(s.rate - 50) / far } as CSSProperties} /></span>
              <span className="wr-pick"><b>{s.pick.toFixed(1)}%</b><u style={{ '--v': s.pick / most } as CSSProperties} /></span>
              {foe(s.i, s.best)}{foe(s.i, s.worst)}
            </li>
          ))}
        </ol>
      </div>
      <p className="tk-note">{num(Math.round(games))} ranked games from <a href="https://wank.wavu.wiki/" target="_blank" rel="noreferrer">Wavu Wank</a>, a fair sample of every hour of the week. Mirror matches don’t count for the win rate. Best and worst opponents need at least {FEW} games.</p>
    </Page>
  );
}
