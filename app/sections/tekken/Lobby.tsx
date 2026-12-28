// Tekken's Discover page. Tekken 8 and Tekken 7 are different games, so a switch in the banner changes the whole page
// and their numbers never mix. Law runs it: he has the line under every title.
// all four, in this order, on every Tekken page: the build keeps the first order it meets
import './lobby.css';
import './fighter.css';
import './pages.css';
import './phone.css';
import { useState, type CSSProperties } from 'react';
import { withBase } from '~/shell/paths';
import { by, by7, iconFor, LINEUP, NEWEST, pageOf, TOOLS, type Game } from './data';
import { Fighters } from './Fighters';
import { Highlights } from './Highlights';
import { GAME } from './kept';
import { Face, useGame } from './Page';
import { pic, Section } from './parts';

/** The fighters at the top of this week's ranked numbers, read at build time (routes/tekken/lobby.tsx). */
export interface Hot { games: number; day: string; win: [id: string, pct: number][]; pick: [id: string, pct: number][] }
const MAIN = by.kazuya, NUDGE: Record<string, number> = { king: -7, law: 5, heihachi: -4 }; // moves a face to the middle of its panel, in % of the picture

function Banner({ game }: { game: Game }) {
  const old = game === '7', f = old ? by7.kazuya : MAIN;
  return (
    <header className={'lu' + (old ? ' is-old' : '')}>
      <div className="lu-row" aria-hidden="true">
        {LINEUP.map((id, i) => <span key={id} className={id === MAIN.id ? 'is-main' : undefined} style={{ '--x': (NUDGE[id] ?? 0) + '%', '--n': i } as CSSProperties}><img src={pic('cut', id)} alt="" width="512" height="512" /></span>)}
      </div>
      <div className="lu-in">
        <div>
          <div className="lu-game" role="group" aria-label="Which Tekken">{(['8', '7'] as const).map(g => <button key={g} type="button" aria-pressed={g === game} onClick={() => GAME.set(g)}>Tekken <b>{g}</b></button>)}</div>
          <h1>{old ? <>The last game. <em>Still played.</em></> : <>Choose your <em>fighter.</em></>}</h1>
        </div>
        <div>
          <p><b>{f.name}</b>{f.style}, {f.n} moves</p>
          <div className="lu-keys">
            <a className="tk-key is-red" href={pageOf(f.id, game)}>See moves</a>
            <a className="tk-key" href="#fighters">All fighters</a>
          </div>
        </div>
      </div>
    </header>
  );
}

const Tools = ({ game }: { game: Game }) => {
  const list = TOOLS.filter(t => t.link !== '/tekken/fighters/' && (!t.only || t.only === game));
  return (
    <Section id="tools" title="Every tool" say={`All ${list.length} of them work for Tekken ${game}. New to it? Start with the punish finder.`}>
      <ul className={'pg is-' + game}>{list.map(t => <li key={t.name}><a href={withBase(t.link)}><img src={withBase(iconFor(game, t.icon))} alt="" width="40" height="40" loading="lazy" /><b>{t.name.replace('derb', 'der\u00adb')}</b><span>{t.sub}</span></a></li>)}</ul>
    </Section>
  );
};

const Changed = () => (
  <Section id="changed" title="What changed" say="Coming back from Tekken 8? These two will catch you out first.">
    <div className="df">
      <article className="tk-box"><h3><small>Tekken 7</small>Rage Drive</h3><h3><small>Tekken 8</small>Heat</h3><p>A strong attack you only get at low health. Tekken 8 replaced it with Heat, which every fighter can use once a round.</p></article>
      <article className="tk-box"><h3><small>Tekken 7</small>Screw</h3><h3><small>Tekken 8</small>Tornado</h3><p>The hit that spins them so a combo can carry on. It works differently in each game, so combos don’t carry over.</p></article>
    </div>
  </Section>
);
const Ranked = ({ hot }: { hot: Hot }) => {
  const list = (title: string, rows: Hot['win']) => <article className="tk-box"><h3>{title}</h3><ol>{rows.map(([id, pct], i) => <li key={id}><a href={withBase(`/tekken/matchup?me=${id}`)}><i>{i + 1}</i><Face game="8" id={id} size={44} /><b>{by[id].name}</b><strong>{pct.toFixed(1)}%</strong></a></li>)}</ol></article>;
  return (
    <Section id="ranked" title="In ranked this week" say={`I counted ${hot.games.toLocaleString('en-US')} games up to ${hot.day}. Tap one to see who they beat.`}>
      <div className="hot">{list('Highest win rate', hot.win)}{list('Most picked', hot.pick)}</div>
      <p className="hot-go"><a className="tk-key" href={withBase('/tekken/win-rates')}>Win rates of all {Object.keys(by).length}</a><a className="tk-key" href={withBase('/tekken/leaderboards')}>The best players</a></p>
    </Section>
  );
};
const Newest = () => (
  <Section id="new" title="New this year" say="Three joined in 2026. Yujiro Hanma is next, in early 2027.">
    <div className="nw">{NEWEST.map(([id, since]) => <a key={id} href={pageOf(id)} style={{ '--ac': by[id].ac } as CSSProperties}><img src={pic('cut', id)} alt="" width="512" height="512" loading="lazy" /><div><h3>{by[id].name}</h3><p>{since}</p></div></a>)}</div>
  </Section>
);

export function Lobby({ hot }: { hot: Hot }) {
  const game = useGame(), [q, setQ] = useState('');
  return (
    <div className="tk ph">
      <Banner game={game} />
      <Highlights key={game} game={game} />
      <Fighters key={'f' + game} game={game} q={q} setQ={setQ} />
      <Tools game={game} />
      {game === '8' ? <><Ranked hot={hot} /><Newest /></> : <Changed />}
    </div>
  );
}
