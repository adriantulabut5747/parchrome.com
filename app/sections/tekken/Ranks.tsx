// The ladder: Tekken 8 with its points and how many players hold each rank, Tekken 7 as the list it was.
import { useEffect, useState, type CSSProperties } from 'react';
import { useLive, num, day } from './live';
import { rankAt, RANKS, RANKS7, TOP } from './moves';
import { Page, useGame } from './Page';
import { pic, show } from './parts';

const SAVED = 'pc-tekken-points';
const part = (n: number) => (n >= 10 ? n.toFixed(0) : n.toFixed(1)) + '%';
function Eight() {
  const live = useLive(), [points, setPoints] = useState(88000), i = rankAt(points), [name, art] = RANKS[i], next = RANKS[i + 1];
  const all = live.ranks.reduce((a, b) => a + b, 0), below = (live.ranks.slice(0, i).reduce((a, b) => a + b, 0) / all) * 100;
  useEffect(() => { try { const n = Number(localStorage.getItem(SAVED) ?? NaN); if (n >= 0 && n <= TOP) setPoints(n); } catch { /* storage is off: start in the middle */ } }, []);
  const set = (n: number) => { setPoints(n); try { localStorage.setItem(SAVED, String(n)); } catch { /* it just isn't remembered */ } };
  return (
    <>
      <div className="lad tk-box" id="mine">
        <div className="lad-top">
          <img src={pic('rank', art)} alt="" width="220" height="110" />
          <div>
            <h2>{name}</h2>
            <label htmlFor="lad-points">Drag to your points</label>
            <input id="lad-points" type="range" min="0" max={TOP} step="500" value={points} aria-valuetext={`${num(points)} points, ${name}`} style={{ '--p': (points / TOP) * 100 + '%' } as CSSProperties} onChange={e => set(+e.target.value)} />
            <p><b>{num(points)}</b> points. {next ? <><b>{num(next[2] - points)}</b> more for {next[0]}.</> : 'Past here it only counts higher Gods of Destruction.'} {i > 0 && <>Your rank is above <b>{part(below)}</b> of the players in ranked this week.</>}</p>
          </div>
        </div>
      </div>
      <h2 className="tk-h2">Every rank</h2>
      <p className="tp-lead">The points each one starts at, and how many of this week’s players have it as their best rank.</p>
      <ol className="rk">
        {RANKS.map(([n, p, at], k) => (
          <li key={p}><button type="button" className="tk-box" aria-pressed={k === i} onClick={() => { set(at); show(document.getElementById('mine'), 'center'); }}>
            <img src={pic('rank', p)} alt="" width="104" height="52" loading="lazy" />
            <b>{n}</b><small>{at ? num(at) + ' points' : 'You start here'}</small><small>{part((live.ranks[k] / all) * 100)} of players</small>
          </button></li>
        ))}
      </ol>
      <p className="tk-note">{num(all)} players seen in ranked in the {live.days} days up to {day(live.updated)}, from <a href="https://wank.wavu.wiki/" target="_blank" rel="noreferrer">Wavu Wank</a>. People who play a lot are seen more, so the real ladder has more low ranks than this. God of Destruction goes on with numbers after it; they count as one here.</p>
    </>
  );
}
const Seven = () => (
  <>
    <p className="tp-lead">Tekken 7 never showed its points, so this is the order you climb them in, lowest first. Online you start at 1st Dan.</p>
    <ol className="r7">
      {RANKS7.map(([group, colour, names]) => <li key={group} className="tk-box" style={{ '--c': colour } as CSSProperties}><b>{group}</b><ol>{names.map(n => <li key={n}>{n}</li>)}</ol></li>)}
    </ol>
    <p className="tk-note">Offline, Beginner and nine Kyu ranks come before 1st Dan, which makes {RANKS7.reduce((n, r) => n + r[2].length, 0) + 10} in all.</p>
  </>
);
export function Ranks() {
  const game = useGame();
  return <Page id="ranks" both line={game === '8' ? 'Every rank, the points it takes, and where you stand among everybody else.' : 'The whole Tekken 7 ladder, from 1st Dan to Tekken God Omega.'}>{game === '8' ? <Eight /> : <Seven />}</Page>;
}
