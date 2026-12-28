// The best Tekken 8 players of every region, from Wavu Wank's boards.
import { useMemo, useState } from 'react';
import { withBase } from '~/shell/paths';
import { by } from './data';
import { day, num, useLive, type Top } from './live';
import { Face, Find, Page, Seg, useParam } from './Page';

export const playerPage = (code: string) => withBase('/tekken/player?id=' + encodeURIComponent(code));
export function Leaderboards() {
  const live = useLive(), [at, setAt] = useParam('region', 'asia', v => live.regions.some(r => r.id === v)), [q, setQ] = useState(''), region = live.regions.find(r => r.id === at) ?? live.regions[0];
  const rows = useMemo(() => region.top.map((t, i): [number, Top] => [i + 1, t]), [region]), n = q.trim().toLowerCase();
  const list = rows.filter(([, t]) => !n || t[0].toLowerCase().includes(n) || by[live.ids[t[2]]]?.name.toLowerCase().includes(n));
  const most = useMemo(() => { const c = new Map<number, number>(); for (const [, t] of rows) if (t[2] >= 0) c.set(t[2], (c.get(t[2]) ?? 0) + 1); return [...c].sort((a, b) => b[1] - a[1]).slice(0, 5); }, [rows]);
  return (
    <Page id="leaderboards" line="The 100 best Tekken 8 players of every region, by who they beat and not by how long they play.">
      <div className="lb-r"><Seg label="Region" all={live.regions.map(r => [r.id, r.name])} on={region.id} set={setAt} /></div>
      <div className="lb-top"><Find q={q} setQ={setQ} label="Find a player or a fighter" hint="A player, or a fighter like Jin" />
        <p><span>Most used up here</span>{most.map(([i, c]) => <button key={i} type="button" title={by[live.ids[i]].name} aria-label={`${by[live.ids[i]].name}, ${c} players`} onClick={() => setQ(q === by[live.ids[i]].name ? '' : by[live.ids[i]].name)}><Face game="8" id={live.ids[i]} size={34} /><b>{c}</b></button>)}</p></div>
      <ol className="lb">
        {list.map(([place, [name, code, fighter, games, rating]]) => (
          <li key={code + fighter} className={place <= 3 ? 'is-top is-' + place : undefined}><a href={playerPage(code)}>
            <i>{place}</i>{fighter >= 0 ? <Face game="8" id={live.ids[fighter]} size={44} /> : <span />}<span><b>{name}</b><small>{fighter >= 0 ? by[live.ids[fighter]].name : 'Unknown fighter'}, {num(games)} games</small></span><strong>{num(rating)}</strong>
          </a></li>
        ))}
      </ol>
      {!list.length && <p className="tp-none">Nobody in the top 100 of {region.name} fits “{q.trim()}”.</p>}
      <p className="tk-note">The number is a rating like in chess: beat strong players and it goes up. A player can be here with more than one fighter. From <a href="https://wank.wavu.wiki/" target="_blank" rel="noreferrer">Wavu Wank</a>, {day(live.updated)}.</p>
    </Page>
  );
}
