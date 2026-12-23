// The Mobile Legends lobby. Dori, the newest hero, runs it: she has the banner, the facts and a line in every section.
// One rank is shared by the whole page, so the banner, the tier list, the bans and the numbers always agree.
import { useEffect, useRef, useState } from 'react';
import { withBase } from '~/shell/paths';
import dori from './art/dori.webp';
import stage from './art/stage.webp';
import { Roulette, Stars, WinRate } from './Calcs';
import { ban, bans, best as bestAt, BEST, finalIn, H, ix, LANES, movers, PATCH, pick, plural, ranked, rankName, SEASON, seasonDay, shortRank, win, type Rank } from './data';
import { Events } from './Events';
import { Bans, Numbers, TierList } from './Meta';
import { Arrow, badge, calm, cutout, Face, GROUPS, Head, HeroFind, LaneIco, Say, splash, useToday, useSeen } from './parts';
import './lobby.css';

const DORI = ix('Dori');
const of100 = (n: number) => Math.round(n);
/** The headline heroes at one rank. */
const lead = (r: Rank) => ({ banned: bans(r, 1)[0], best: bestAt(r), move: movers(5, r) });
/** "in Honor", or nothing for all ranks. */
const inRank = (r: Rank) => (r === 'all' ? '' : ' in ' + shortRank(r));
/** The bubble holds two lines on every screen: keep each under 76 letters. */
const facts = (r: Rank, now: number) => { const { banned, best, move } = lead(r), [up, by] = move.up[0], of = r === 'all' ? '' : shortRank(r) + ' '; return [
  `Season ${SEASON} is on day ${seasonDay(now)}. I am its newest hero, so p-\u2060please be nice.`,
  `${H[banned].n} is banned in ${of100(ban(banned, r))} of every 100 ${of}matches. I am banned in ${of100(ban(DORI, r))}.`,
  `${H[best].n} wins ${of100(win(best, r))} of every 100 ${of}matches. No regular pick wins more.`,
  `${H[up].n} is climbing fastest, up ${by.toFixed(1)} wins in every 100 since last month.`,
  'Warrior to Mythic takes 112 stars. I would trip on a few of them.',
  'M8 is the first M Series in Europe. 23 teams play for a million dollars.',
]; };
const QUOTES = ['1, 2, woof!', 'I’ll p-push you back!', 'I just... want to protect the stage... a-and all of you, too.'];
// confetti: share of the width, colour, seconds to fall, head start
const PAPER = [[38, 0, 11, 1], [46, 1, 14, 6], [53, 2, 10, 3], [60, 3, 13, 9], [66, 0, 15, 12], [72, 2, 11, 7], [79, 1, 12, 2], [85, 3, 16, 10], [91, 0, 13, 5], [97, 2, 10, 8]];
const HUES = ['#e8b64c', '#8f6ff0', '#e8dcd6', '#d8443c'];

function Banner({ rank }: { rank: Rank }) {
  const now = useToday(), { banned, best } = lead(rank), FACTS = facts(rank, now), toFinal = finalIn(now);
  const [ref, seen] = useSeen<HTMLElement>();
  const [k, setK] = useState(0), [hold, setHold] = useState(false), [quote, setQuote] = useState(-1), [hero, setHero] = useState<number | null>(null);
  const pop = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!seen || hold || hero !== null || calm()) return;
    const t = setTimeout(() => { setQuote(-1); setK(n => (n + 1) % FACTS.length); }, 6500);
    return () => clearTimeout(t);
  }, [k, quote, seen, hold, hero, FACTS.length]);
  const next = () => { setHero(null); setQuote(-1); setK(n => (n + 1) % FACTS.length); };
  const boop = () => {
    setHero(null); setQuote(q => (q + 1) % QUOTES.length);
    if (calm()) return;
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('i'), a = -Math.PI * Math.random(), d = 120 + Math.random() * 240;
      s.style.background = HUES[i % 4]; pop.current!.append(s);
      s.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(${Math.random() * 500}deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * d * 1.25}px,${Math.sin(a) * d + 340}px) rotate(${Math.random() * 1100}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(0.1,0.7,0.3,1)' }).onfinish = () => s.remove();
    }
  };
  const h = hero === null ? null : H[hero];
  return (
    <section className={'da' + (seen ? '' : ' is-off')} ref={ref} aria-labelledby="daT">
      <div className="da-stage" aria-hidden="true"><img src={stage} alt="" width="960" height="720" /><i /><i /><i /><b /></div>
      <div className="da-paper" aria-hidden="true">{PAPER.map(([x, c, d, t]) => <i key={x} style={{ left: x + '%', background: HUES[c], animationDuration: d + 's', animationDelay: -t + 's' }} />)}</div>
      <button type="button" className="da-dori" onClick={boop} aria-label="Say hello to Dori"><img src={dori} alt="" width="1500" height="1020" /><span ref={pop} /></button>
      <div className="da-in">
        <p className="da-kick">Mobile Legends <i>Patch {PATCH}</i></p>
        <h1 className="da-t" id="daT"><small>Dori’s guide to the</small> Land of<br /><span>Dawn</span><em>.</em></h1>
        <button type="button" className="da-say" onClick={next} onPointerEnter={e => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)} aria-label="Next fact">
          <span className="da-who">Dori <small>{h ? 'Hero check' : quote >= 0 ? 'Says hello' : 'Did you know?'}</small><u aria-hidden="true" /></span>
          <span className="da-line" aria-live="polite" key={h ? 'h' + hero : quote >= 0 ? 'q' + quote : k}>
            {h ? <><b>{h.n}</b> wins <b>{win(hero!, rank).toFixed(1)}%</b> and is banned in <b>{ban(hero!, rank).toFixed(1)}%</b>. Good against {H[h.v[0][0]].n}, weak to {H[h.w[0][0]].n}.</> : quote >= 0 ? QUOTES[quote] : FACTS[k]}
          </span>
        </button>
        <HeroFind label="Look up a hero" hint="Look up any hero" on={i => { setHero(i); setQuote(-1); }} />
      </div>
      <dl className="da-strip">
        <a href="#events"><img src={badge('immortal')} alt="" width="96" height="96" /><dt>Season {SEASON}</dt><dd>Day {seasonDay(now)}<small>Patch {PATCH}</small></dd></a>
        <a href="#bans"><img className="is-art" src={splash(banned)} alt="" width="460" height="460" /><dt>Most banned<i>{inRank(rank)}</i></dt><dd>{H[banned].n}<small>Banned {of100(ban(banned, rank))}%</small></dd></a>
        <a href="#numbers"><img className="is-art" src={splash(best)} alt="" width="460" height="460" /><dt>Best pick<i>{inRank(rank)}</i></dt><dd>{H[best].n}<small>Wins {of100(win(best, rank))}%</small></dd></a>
        {toFinal >= 0 && <a href="#events"><img src={withBase('/icons/ml/m8.svg')} alt="" width="96" height="96" /><dt>M8 grand final</dt><dd>{toFinal ? plural(toFinal, 'day') : 'Today'}<small>In Istanbul</small></dd></a>}
      </dl>
    </section>
  );
}

const page = (name: string) => GROUPS.flatMap(g => g.pages).find(p => p.name === name)!;
const LIVE = GROUPS.flatMap(g => g.pages).filter(p => !p.soon).length;
const here = (link: string) => (link.includes('#') ? link.slice(link.indexOf('#')) : withBase(link)); // some tools sit on this page, the others have their own
const stars = (r: Rank): { name: string; i: number; line: string }[] => { const { banned, best } = lead(r), most = ranked(pick, r)[0]; return [
  { name: 'Tier List', i: most, line: `${H[most].n} is picked the most${inRank(r)}.` },
  { name: 'Hero Stats', i: best, line: `${H[best].n} wins ${win(best, r).toFixed(1)}%${inRank(r)}.` },
  { name: 'Hero Roulette', i: banned, line: `Let it pick, unless it picks ${H[banned].n}.` },
]; };
const Tools = ({ rank }: { rank: Rank }) => (
  <section className="mb-sec" id="tools" aria-labelledby="dpT">
    <Head id="dpT" title="All Mobile Legends tools." sub={`${LIVE} of them are ready to use today. The rest are being built.`} />
    <div className="dp">
      <div className="dp-host mb-box">
        <img src={splash(DORI)} alt="Dori holding her banner" width="460" height="460" loading="lazy" />
        <p><b>Dori <small>Your guide</small></b>I wrote it all down so nobody gets lost. The three at the top are my <span className="mb-nb">f-favourites</span>.</p>
      </div>
      <ul className="dp-stars">
        {stars(rank).map(s => { const p = page(s.name); return (
          <li key={s.name}><a href={here(p.link!)} className="mb-box"><span className="mb-pic"><img src={splash(s.i)} alt="" width="460" height="460" loading="lazy" /></span><img src={withBase(p.icon)} alt="" width="38" height="38" /><Arrow /><b>{p.name}</b><span>{s.line}</span></a></li>
        ); })}
      </ul>
      <div className="dp-acts mb-box">
        {GROUPS.map(g => (
          <div key={g.name}>
            <h3><img src={withBase(g.img)} alt="" width="28" height="28" />{g.name}<small>{g.pages.length} tools</small></h3>
            <ul>{g.pages.map(p => { const row = <><img src={withBase(p.icon)} alt="" width="26" height="26" loading="lazy" /><b>{p.name}</b></>; return <li key={p.name} title={p.sub}>{p.soon ? <span>{row}<small>Soon</small></span> : <a href={here(p.link!)}>{row}</a>}</li>; })}</ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Try = () => (
  <section className="mb-sec" id="try" aria-labelledby="dtT">
    <Head id="dtT" title="Try three right here." say={<Say>Drag a bar or type your own number. I will do the maths.</Say>} />
    <div className="dt"><Roulette start={bestAt(BEST)} /><WinRate /><Stars /></div>
  </section>
);

// the ten newest, latest first: two full rows of five on a PC. A new hero goes in front and the last one leaves
const CAST = ['Dori', 'Hirara', 'Marcel', 'Sora', 'Obsidia', 'Zetian', 'Kalea', 'Lukas', 'Suyou', 'Zhuxin'];
function Cast({ rank }: { rank: Rank }) {
  const row = useRef<HTMLUListElement>(null), [end, setEnd] = useState([true, false]);
  const look = () => { const r = row.current!; setEnd([r.scrollLeft < 8, r.scrollLeft + r.clientWidth > r.scrollWidth - 8]); };
  const go = (d: number) => row.current!.scrollBy({ left: d * row.current!.clientWidth, behavior: calm() ? 'auto' : 'smooth' });
  return (
    <section className="mb-sec" id="cast" aria-labelledby="dcT">
      <Head id="dcT" title="New on the stage." sub={`The ten newest heroes, latest first, and how each one is doing in ${rankName(rank)}.`}
        action={<div className="dc-nav"><button type="button" className="mb-key" aria-label="Newer heroes" disabled={end[0]} onClick={() => go(-1)}><Arrow /></button><button type="button" className="mb-key" aria-label="Older heroes" disabled={end[1]} onClick={() => go(1)}><Arrow /></button></div>} />
      <ul className="dc" ref={row} onScroll={look} tabIndex={0} aria-label="Newest heroes">
        {CAST.map(n => { const i = ix(n), h = H[i], l = LANES.find(x => x.k === h.l[0])!; return (
          <li key={n}><div className="dc-c">
            <span className="dc-n mb-num" aria-hidden="true">{h.id}</span>
            <span className="mb-pic"><img src={cutout(n)} alt="" width="440" height="423" loading="lazy" /></span>
            <span className="dc-t"><b>{n}</b><small><LaneIco n={l.k} />{l.name}</small></span>
            <span className="dc-s"><i>Wins <b className="mb-num">{win(i, rank).toFixed(1)}%</b></i><i>Bans <b className="mb-num">{ban(i, rank).toFixed(1)}%</b></i><i>Picks <b className="mb-num">{pick(i, rank).toFixed(2)}%</b></i></span>
          </div></li>
        ); })}
      </ul>
    </section>
  );
}

const Move = ({ title, rows, rank, up }: { title: string; rows: [number, number][]; rank: Rank; up?: boolean }) => (
  <div className="dm-box mb-box">
    <h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d={up ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6'} /></svg>{title}</h3>
    <ol>{rows.map(([i, v]) => (
      <li key={i}><Face i={i} s={42} /><span><b>{H[i].n}</b><small>Now wins {win(i, rank).toFixed(1)}%</small></span>
        <u aria-hidden="true"><i className={up ? 'is-red' : ''} style={{ width: Math.abs(v / rows[0][1]) * 100 + '%' }} /></u><em className="mb-num">{v > 0 ? '+' : '−'}{Math.abs(v).toFixed(1)}</em></li>
    ))}</ol>
  </div>
);
const Movers = ({ rank }: { rank: Rank }) => {
  const { move } = lead(rank), me = [move.up, move.down].findIndex(l => l.some(([i]) => i === DORI)), early = seasonDay(useToday()) < 30 && !['epic', 'legend', 'all'].includes(rank);
  return (
    <section className="mb-sec" id="movers" aria-labelledby="dmT">
      <Head id="dmT" title="Up and down." say={<Say>{['I am going up? Me? I n-need to sit down.', 'I am going down. P-please do not look at it.'][me] ?? 'I am not on either list. That is... good, I think?'}</Say>} />
      <div className="dm"><Move title="Winning more than last month" rows={move.up} rank={rank} up /><Move title="Winning less than last month" rows={move.down} rank={rank} /></div>
      <p className="mb-note">Wins in every 100 matches in {rankName(rank)} over 3 days, next to the last 30 days.{early && ' This early in a season mostly strong players are this high, which lifts the harder heroes.'}</p>
    </section>
  );
};

export function Lobby() {
  const [rank, setRank] = useState<Rank>(BEST), p = { rank, setRank };
  return (
    <div className="mb mb-c">
      <Banner rank={rank} /><Tools rank={rank} /><TierList {...p} /><Bans {...p} /><Numbers {...p} /><Try /><Cast rank={rank} /><Movers rank={rank} /><Events />
    </div>
  );
}
