// The Mobile Legends lobby: Fanny in her Skylark skin has the banner (scripts/moving-fanny).
// One rank is shared by the whole page, so the banner, the tier list and the bans always agree.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import articles from '~/data/articles.json';
import { withBase } from '~/shell/paths';
import { seeThrough } from '~/shell/seeThrough';
import fanny from './art/fanny.webp';
import fannyPhone from './art/fanny.mp4';
import fannyMoving from './art/fanny.webm';
import { ban, bans, best as bestAt, BEST, finalIn, H, ix, LANES, movers, pick, plural, ranked, rankName, SEASON, seasonDay, shortRank, win, type Lane, type Rank } from './data';
import { Events, useFeed } from './Events';
import { Bans, TierList } from './Meta';
import { QuickTools } from './QuickTools';
import { Arrow, badge, calm, cutout, Face, GROUPS, Head, HeroFind, LaneIco, Rest, splash, toolLink, useSeen, useToday } from './parts';
import './phone.css';
import './lobby.css';

const DORI = ix('Dori');
const of100 = (n: number) => Math.round(n);
/** The headline heroes at one rank. */
const lead = (r: Rank) => ({ banned: bans(r, 1)[0], best: bestAt(r), move: movers(5, r) });
/** "in Honor", or nothing for all ranks. */
const inRank = (r: Rank) => (r === 'all' ? '' : ' in ' + shortRank(r));

/** The still is the video's first frame. Phones get their own small video, cut to what they show. The big one is see-through left of the forest: where a browser can't do that, the still stays. */
function Skylark({ play }: { play: boolean }) {
  const video = useRef<HTMLVideoElement>(null), [src, setSrc] = useState(''), [live, setLive] = useState(false);
  useEffect(() => {
    const wide = matchMedia('(min-width: 540px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => { setLive(false); setSrc(still.matches ? '' : wide.matches ? fannyMoving : fannyPhone); };
    on(); wide.addEventListener('change', on); still.addEventListener('change', on);
    return () => { wide.removeEventListener('change', on); still.removeEventListener('change', on); };
  }, []);
  useEffect(() => { const v = video.current; if (v) play ? v.play().catch(() => {}) : v.pause(); }, [play, src]);
  return (
    <div className={'da-art' + (live ? ' is-live' : '')} aria-hidden="true">
      <img src={fanny} alt="" width="1674" height="900" fetchPriority="high" />
      {src && <video key={src} ref={video} className={src === fannyPhone ? 'is-phone' : ''} src={src} muted autoPlay loop playsInline disablePictureInPicture tabIndex={-1} onPlaying={e => { if (!live) setLive(src === fannyPhone || seeThrough(e.currentTarget)); }} />}
    </div>
  );
}

/** Where the face is across a hero's picture, in percent, for those not near the middle: a slot is narrow and would cut it off. */
const FACE: Record<string, number> = { Alucard: 71, Karina: 34, Nana: 36, Harith: 28, Vale: 26, "Chang'e": 68, Selena: 72, Gatotkaca: 78, Hylos: 67, Cici: 72, Nolan: 60, Julian: 36, Zetian: 58, Claude: 64, Kadita: 60, Layla: 42, Hilda: 38, Joy: 32, Barats: 26, Obsidia: 57, Hirara: 43, Karrie: 64, Natan: 58, Bruno: 61, Lunox: 43, Hanzo: 42, Kimmy: 71, Badang: 41, Kaja: 57, Moskov: 60 };
/** The lanes in the order the game lists them. */
const DRAFT: Lane[] = ['EXP', 'Jungle', 'Mid', 'Gold', 'Roam'];
/** The most picked hero of each lane at the top rank, whatever rank the lists below are set to: the line above them names it. */
const mostIn = (k: Lane) => ranked(pick, BEST).find(i => H[i].l[0] === k)!;
function Banner({ rank, patch }: { rank: Rank; patch: string }) {
  const now = useToday(), { banned, best } = lead(rank), toFinal = finalIn(now), [ref, seen] = useSeen<HTMLElement>();
  // the open lane, and the hero someone looked up: it stands in its own lane until another one is opened
  const [open, setOpen] = useState<{ lane: Lane; hero?: number }>({ lane: 'Jungle' });
  const inLane = (k: Lane) => (k === open.lane ? open.hero : undefined) ?? mostIn(k), hero = inLane(open.lane);
  return (
    <section className="da" ref={ref} aria-labelledby="daT">
      <Skylark play={seen} />
      <div className="da-in">
        <h1 className="da-t" id="daT">Win the <br /><em>draft</em></h1>
        <p className="da-line">The most picked hero in every lane, from Mythical Glory up.</p>
        <ul className="da-lanes">
          {DRAFT.map((k, n) => { const i = inLane(k), lane = LANES.find(l => l.k === k)!.name; return (
            <li key={k} style={{ '--i': n } as CSSProperties}><button type="button" aria-pressed={k === open.lane} aria-label={`${lane}, ${H[i].n}`} title={lane} onClick={() => setOpen({ lane: k })}><span><img key={i} src={splash(i)} alt="" width="460" height="460" style={{ '--f': (FACE[H[i].n] ?? 50) + '%' } as CSSProperties} /></span><LaneIco n={k} /></button></li>
          ); })}
        </ul>
        <div className="da-pick" aria-live="polite">
          <p><b>{H[hero].n}</b><a href={toolLink('counter-picks', hero)}>Weak to {H[H[hero].w[0][0]].n}<Arrow /></a></p>
          <dl><div><dt>Of all picks</dt><dd className="mb-num">{pick(hero, BEST).toFixed(1)}%</dd></div><div><dt>Win rate</dt><dd className="mb-num">{win(hero, BEST).toFixed(1)}%</dd></div></dl>
        </div>
        <HeroFind label="Look up a hero" hint="Look up any hero" on={i => setOpen({ lane: H[i].l[0], hero: i })} />
      </div>
      <dl className="da-strip">
        <a href="#events"><img src={badge('immortal')} alt="" width="96" height="96" /><dt>Season {SEASON}</dt><dd>Day {seasonDay(now)}<small>Patch {patch}</small></dd></a>
        <a href="#bans"><img className="is-art" src={splash(banned)} alt="" width="460" height="460" /><dt>Most banned<i>{inRank(rank)}</i></dt><dd>{H[banned].n}<small>Banned in {of100(ban(banned, rank))}%</small></dd></a>
        <a href="#tiers"><img className="is-art" src={splash(best)} alt="" width="460" height="460" /><dt>Best win rate<i>{inRank(rank)}</i></dt><dd>{H[best].n}<small>{win(best, rank).toFixed(1)}% win rate</small></dd></a>
        {toFinal >= 0 && <a href="#events"><img src={withBase('/icons/ml/m8.svg')} alt="" width="96" height="96" /><dt>M8 grand final</dt><dd>{toFinal ? plural(toFinal, 'day') : 'Today'}<small>In Istanbul</small></dd></a>}
      </dl>
    </section>
  );
}

const page = (name: string) => GROUPS.flatMap(g => g.pages).find(p => p.name === name)!;
const here = (link: string) => (link.includes('#') ? link.slice(link.indexOf('#')) : withBase(link)); // some tools sit on this page, the others have their own
const stars = (r: Rank): { name: string; i: number; line: string }[] => { const { banned, best } = lead(r), most = ranked(pick, r)[0]; return [
  { name: 'Tier List', i: most, line: `${H[most].n} is picked the most${inRank(r)}.` },
  { name: 'Hero Stats', i: best, line: `${H[best].n} has a ${win(best, r).toFixed(1)}% win rate${inRank(r)}.` },
  { name: 'Hero Roulette', i: banned, line: `Let it pick, unless it picks ${H[banned].n}.` },
]; };
const thumb = (link = '') => articles.articles.find(a => link === `/articles/${a.game}/${a.id}`)?.image;
const HEADS: Record<string, string> = { Meta: 'Gusion', Database: 'Lunox', Tools: 'Dori' }; // the hero on each group's heading
// Dori and her three favourites are the phone's (phone.css); on a PC they only repeated the cards above and the list below.
const Tools = ({ rank }: { rank: Rank }) => (
  <section className="mb-sec" id="tools" aria-labelledby="dpT">
    <Head id="dpT" title="All Mobile Legends pages." />
    <div className="dp">
      <div className="dp-host ph-only">
        <img src={splash(DORI)} alt="Dori holding her banner" width="460" height="460" loading="lazy" />
        <p><b>Dori <small>Your guide</small></b>I wrote it all down so nobody gets lost. The three at the top are my <span className="mb-nb">f-favourites</span>.</p>
      </div>
      <ul className="dp-stars ph-only">
        {stars(rank).map(s => { const p = page(s.name); return (
          <li key={s.name}><a href={here(p.link!)} className="mb-box"><span className="mb-pic"><img src={splash(s.i)} alt="" width="460" height="460" loading="lazy" /></span><b>{p.name}</b><span>{s.line}</span></a></li>
        ); })}
      </ul>
      <div className="dp-acts mb-box">
        {GROUPS.map(g => (
          <div key={g.name}>
            <h3>{HEADS[g.name] && <span className="mb-pic"><img src={splash(ix(HEADS[g.name]))} alt="" width="460" height="460" loading="lazy" /></span>}<img src={withBase(g.img)} alt="" width="28" height="28" />{g.name}<small>{g.pages.length} pages</small></h3>
            <ul>{g.pages.map(p => { const pic = thumb(p.link), row = <>{pic && <img className="dp-thumb" src={withBase(pic)} alt="" width="800" height="450" loading="lazy" />}{p.icon && <img src={withBase(p.icon)} alt="" width="26" height="26" loading="lazy" />}<b>{p.name}</b></>; return <li key={p.name} title={p.sub}>{p.soon ? <span>{row}<small>Soon</small></span> : <a href={here(p.link!)}>{row}</a>}</li>; })}</ul>
          </div>
        ))}
      </div>
    </div>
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
      <Head id="dcT" title="Newest heroes." sub={`The ten newest heroes, latest first, and how each one is doing in ${rankName(rank)}.`}
        action={<div className="dc-nav"><button type="button" className="mb-key" aria-label="Newer heroes" disabled={end[0]} onClick={() => go(-1)}><Arrow /></button><button type="button" className="mb-key" aria-label="Older heroes" disabled={end[1]} onClick={() => go(1)}><Arrow /></button></div>} />
      <ul className="dc" ref={row} onScroll={look} tabIndex={0} aria-label="Newest heroes">
        {CAST.map(n => { const i = ix(n), h = H[i], l = LANES.find(x => x.k === h.l[0])!; return (
          <li key={n}><div className="dc-c">
            <span className="dc-n mb-num" aria-hidden="true">{h.id}</span>
            <span className="mb-pic"><img src={cutout(n)} alt="" width="440" height="423" loading="lazy" /></span>
            <span className="dc-t"><b>{n}</b><small><LaneIco n={l.k} />{l.name}</small></span>
            <span className="dc-s"><i>Win rate <b className="mb-num">{win(i, rank).toFixed(1)}%</b></i><i>Bans <b className="mb-num">{ban(i, rank).toFixed(1)}%</b></i><i>Picks <b className="mb-num">{pick(i, rank).toFixed(2)}%</b></i></span>
          </div></li>
        ); })}
      </ul>
      <Rest>All {CAST.length} newest heroes</Rest>
    </section>
  );
}

const Move = ({ title, rows, rank, up }: { title: string; rows: [number, number][]; rank: Rank; up?: boolean }) => (
  <div className="dm-box mb-box">
    <h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d={up ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6'} /></svg>{title}</h3>
    <ol>{rows.map(([i, v]) => (
      <li key={i}><Face i={i} s={42} /><span><b>{H[i].n}</b><small>Win rate now {win(i, rank).toFixed(1)}%</small></span>
        <u aria-hidden="true"><i className={up ? 'is-red' : ''} style={{ width: Math.abs(v / rows[0][1]) * 100 + '%' }} /></u><em className="mb-num">{v > 0 ? '+' : '−'}{Math.abs(v).toFixed(1)}</em></li>
    ))}</ol>
  </div>
);
const Movers = ({ rank }: { rank: Rank }) => {
  const { move } = lead(rank), early = seasonDay(useToday()) < 30 && !['epic', 'legend', 'all'].includes(rank);
  return (
    <section className="mb-sec" id="movers" aria-labelledby="dmT">
      <Head id="dmT" title="Win rate changes." sub={<>The win rate in {rankName(rank)} over 3 days, next to the last 30 days.{early && ' This early in a season mostly strong players are this high, which lifts the harder heroes.'}</>} />
      <div className="dm"><Move title="Win rate up from last month" rows={move.up} rank={rank} up /><Move title="Win rate down from last month" rows={move.down} rank={rank} /></div>
    </section>
  );
};

export function Lobby() {
  const [rank, setRank] = useState<Rank>(BEST), p = { rank, setRank }, feed = useFeed();
  return (
    <div className="mb mb-c ph">
      <Banner rank={rank} patch={feed.patch.v} />
      <Tools rank={rank} /><Events feed={feed} /><TierList {...p} /><Bans {...p} /><QuickTools start={bestAt(BEST)} /><Cast rank={rank} /><Movers rank={rank} />
    </div>
  );
}
