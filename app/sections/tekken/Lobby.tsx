// The Tekken lobby. Tekken 8 and Tekken 7 are different games, so a switch in the banner changes the whole page
// and their numbers never mix. Law runs it: he has the line under every title.
import './lobby.css';
import { useEffect, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { withBase } from '~/shell/paths';
import { by, ICONS, LINEUP, NEWEST, pageOf, TOOLS, type Game, type Tool } from './data';
import { Fighters } from './Fighters';
import { Highlights } from './Highlights';
import { useParts, type Part } from './PartKeys';
import { pic, Section } from './parts';
import { ComboMaker, Ranks } from './Tools';
import { useLook } from './useLook';

const MAIN = by.kazuya, NUDGE: Record<string, number> = { king: -7, law: 5, heihachi: -4 }; // moves a face to the middle of its panel, in % of the picture

function Banner({ game, setGame }: { game: Game; setGame: (g: Game) => void }) {
  const old = game === '7';
  return (
    <header className={'lu' + (old ? ' is-old' : '')}>
      <div className="lu-row" aria-hidden="true">
        {LINEUP.map((id, i) => <span key={id} className={id === MAIN.id ? 'is-main' : undefined} style={{ '--x': (NUDGE[id] ?? 0) + '%', '--n': i } as CSSProperties}><img src={pic('cut', id)} alt="" width="512" height="512" /></span>)}
      </div>
      <div className="lu-in">
        <div>
          <div className="lu-game" role="group" aria-label="Which Tekken">{(['8', '7'] as const).map(g => <button key={g} type="button" aria-pressed={g === game} onClick={() => setGame(g)}>Tekken <b>{g}</b></button>)}</div>
          <h1>{old ? <>The last game. <em>Still played.</em></> : <>Choose your <em>fighter.</em></>}</h1>
        </div>
        <div>
          {old ? <p>Watch the best of it while its fighters and moves are added.</p> : <p><b>{MAIN.name}</b>{MAIN.style}, {MAIN.n} moves</p>}
          <div className="lu-keys">
            {!old && <a className="tk-key is-red" href={pageOf(MAIN.id)}>See moves</a>}
            <a className={'tk-key' + (old ? ' is-red' : '')} href="#highlights">Highlights</a>
          </div>
        </div>
      </div>
    </header>
  );
}

const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const here = (link: string) => link.slice(link.indexOf('#')); // the built tools all sit on this page for now
function Pages({ game }: { game: Game }) {
  const works = (t: Tool) => !t.soon && (game === '8' || t.both), live = TOOLS.filter(works), rest = TOOLS.filter(t => !works(t)), n = COUNT[live.length] ?? live.length;
  return (
    <Section id="tools" title="Every tool" say={game === '7' ? `${n} of them work for both games. The rest come later.` : `${n} of them work today, right on this page. The rest are being built.`}>
      <ul className={'pg is-' + game}>
        {live.map(t => <li key={t.name}><a href={here(t.link!)}><img src={withBase(t.icon)} alt="" width="40" height="40" loading="lazy" /><small>{t.group}</small><b>{t.name}</b><span>{t.sub}</span></a></li>)}
      </ul>
      <p className="pg-soon"><b>Coming soon</b>{rest.map(t => <span key={t.name}><img src={withBase(t.icon)} alt="" width="18" height="18" loading="lazy" />{t.name}</span>)}</p>
    </Section>
  );
}

const Changed = () => (
  <Section id="changed" title="What changed" say="Coming back from Tekken 8? These two will catch you out first.">
    <div className="df">
      <article className="tk-box"><h3><small>Tekken 7</small>Rage Drive</h3><h3><small>Tekken 8</small>Heat</h3><p>A strong attack you only get at low health. Tekken 8 replaced it with Heat, which every fighter can use once a round.</p></article>
      <article className="tk-box"><h3><small>Tekken 7</small>Screw</h3><h3><small>Tekken 8</small>Tornado</h3><p>The hit that spins them so a combo can carry on. It works differently in each game, so combos don’t carry over.</p></article>
    </div>
  </Section>
);
const Newest = () => (
  <Section id="new" title="New this year" say="Three joined in 2026. Yujiro Hanma is next, in early 2027.">
    <div className="nw">{NEWEST.map(([id, since]) => <article key={id} style={{ '--ac': by[id].ac } as CSSProperties}><img src={pic('cut', id)} alt="" width="512" height="512" loading="lazy" /><div><h3>{by[id].name}</h3><p>{since}</p></div></article>)}</div>
  </Section>
);
const Icons = () => (
  <Section id="icons" title="Move icons" say="The game puts these next to moves. Here is what each one means.">
    <ul className="ic">{ICONS.map(([k, name, line]) => <li key={k}><img src={pic('icon', k)} alt="" width="46" height="46" loading="lazy" /><p><b>{name}</b>{line}</p></li>)}</ul>
  </Section>
);

const PARTS: Record<Game, Part[]> = {
  8: [['Fighters', 'fighters', 'new'], ['Combo', 'combo'], ['Ranks', 'ranks'], ['Icons', 'icons'], ['Watch', 'highlights'], ['Tools', 'tools']],
  7: [['Watch', 'highlights'], ['Combo', 'combo'], ['Changed', 'changed'], ['Tools', 'tools']],
};
const ONLY8 = ['#fighters', '#new', '#icons', '#ranks'];
export function Lobby() {
  const [game, setGame] = useState<Game>('8'), [q, setQ] = useState(''), look = useLook(), { at, keys } = useParts(PARTS[game], look === 'b');
  // The menu links to sections that only Tekken 8 has: from the Tekken 7 side they bring the page back first.
  // Instant, because the router scrolls to the same place a moment later and would cut a smooth one short.
  useEffect(() => {
    const go = () => { if (ONLY8.includes(location.hash)) { flushSync(() => setGame('8')); document.querySelector(location.hash)?.scrollIntoView({ behavior: 'instant' }); } };
    addEventListener('hashchange', go); return () => removeEventListener('hashchange', go);
  }, []);
  const change = (g: Game) => {
    if (g === '7' && location.hash) history.replaceState(history.state, '', location.pathname + location.search); // so the same menu link works again
    setGame(g);
  };
  return (
    <div className="tk" data-look={look} data-part={at}>
      <Banner game={game} setGame={change} />
      {keys}
      <Highlights key={game} game={game} />
      <Pages game={game} />
      {game === '7' && <Changed />}
      {game === '8' && <Fighters q={q} setQ={setQ} />}
      <ComboMaker />
      {game === '8' && <><Newest /><Icons /><Ranks /></>}
    </div>
  );
}
