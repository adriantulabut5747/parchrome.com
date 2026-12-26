// "What's new": the patch, the official videos and news, the world championship and the leagues, in one box. All but the championship comes from
// app/data/ml-feed.json (scripts/ml-feed.mjs); the championship's dates are from Moonton and typed in here.
import { useEffect, useState, type ReactNode } from 'react';
import saved from '~/data/ml-feed.json';
import { withBase } from '~/shell/paths';
import { finalIn, H, plural } from './data';
import { Arrow, Face, Head, heroLink, splash, Tabs, toolLink, useToday } from './parts';
import './events.css';

/** ch: [part, stat, before, after] for a number that moved, [part, words] for the rest */
interface Change { id?: number; n: string; k: 'new' | 'buff' | 'nerf' | 'adjust'; say: string; ch: string[][] }
interface League { k: string; name: string; won: { n: string; score?: string; over?: string; on?: string } | null; rows: [code: string, name: string, won: number, lost: number][] }
export interface Feed {
  at: string;
  patch: { v: string; on: string; post: number; list: Change[] };
  game: { v: string; on: string; notes: string[] };
  videos: { id: string; t: string; sub: string; on: string }[];
  news: { id: number; t: string; on: string }[];
  leagues: League[];
}
const LIVE = 'https://raw.githubusercontent.com/adriantulabut5747/parchrome.com/ml-feed/ml-feed.json';
/** The copy the site was built with, then a newer one if the three-hourly job has made it. */
export function useFeed() {
  const [feed, set] = useState(saved as unknown as Feed);
  useEffect(() => {
    if (import.meta.env.PROD) fetch(LIVE).then(r => (r.ok ? r.json() : null)).then((f: Feed | null) => { if (f && f.at > saved.at) set(f); }).catch(() => {});
  }, []);
  return feed;
}

const day = (t: number | string, year?: boolean) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: year ? 'numeric' : undefined, timeZone: 'UTC' }).replace(' ', '\u00a0');
const article = (id: number) => 'https://www.mobilelegends.com/news/articleldetail?newsid=' + id; // the address is spelled like that
const Out = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => <a className={className} href={href} target="_blank" rel="noopener">{children}</a>;
const Top = ({ title, sub, children }: { title: string; sub: string; children?: ReactNode }) => <header className="ev-h"><h3>{title}<small>{sub}</small></h3>{children}</header>;

const KINDS: Record<Change['k'], [name: string, sign: string]> = {
  new: ['New', 'M12 5v14M5 12h14'], buff: ['Buffed', 'M12 19V5M6 11l6-6 6 6'], nerf: ['Nerfed', 'M12 5v14M6 13l6 6 6-6'], adjust: ['Changed', 'M4 9h13l-4-4M20 15H7l4 4'],
};
const Kind = ({ k }: { k: Change['k'] }) => <span className={'ev-k is-' + k}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={KINDS[k][1]} /></svg>{KINDS[k][0]}</span>;
const at = (c: Change) => H.findIndex(h => h.id === c.id);
const FIT = 4; // lines of one hero that fit beside the list
const GROUPS = [...Object.keys(KINDS), 'map'] as (Change['k'] | 'map')[], groupOf = (c: Change) => (c.id ? c.k : 'map'), nameOf = (g: Change['k'] | 'map') => (g === 'map' ? 'Map' : KINDS[g][0]);
/** "Skill 1: Timid Courage" reads as two words side by side, without the colon */
const Part = ({ of }: { of: string }) => { const [a, b] = of.split(': '); return <b><i>{a}</i>{b}</b>; };
function Patch({ patch }: { patch: Feed['patch'] }) {
  const [pick, setPick] = useState(''), list = patch.list.filter(c => !c.id || at(c) >= 0), groups = GROUPS.filter(g => list.some(x => groupOf(x) === g));
  // it opens on a hero whose numbers moved and all fit
  const c = list.find(x => x.n === pick) ?? list.find(x => x.id && x.ch[2]?.[2] && x.ch.length <= FIT) ?? list[0], i = at(c), more = c.ch.length - FIT;
  return (
    <div className="ev-patch">
      <Top title={'Patch ' + patch.v} sub={`Out since ${day(patch.on, true)}`}><Out className="mb-key" href={article(patch.post)}>Full notes<Arrow /></Out></Top>
      <div className="ev-list">
        <Tabs className="ev-groups" label="Kind of change" items={groups.map(g => [g, nameOf(g)])} value={groupOf(c)} on={g => setPick(list.find(x => groupOf(x) === g)!.n)} />
        {groups.map(g => (
          <div key={g} className={g === groupOf(c) ? 'is-on' : ''}>{g === 'map' ? <span className="ev-k">Map</span> : <Kind k={g} />}<ul className={g === 'map' ? 'ev-map' : ''}>{list.filter(x => groupOf(x) === g).map(x => (
            <li key={x.n}><button type="button" aria-pressed={x === c} title={x.id ? x.n : undefined} aria-label={x.n} onClick={() => setPick(x.n)}>{x.id ? <Face i={at(x)} s={38} /> : x.n}</button></li>
          ))}</ul></div>
        ))}
      </div>
      <div className="ev-who" aria-live="polite">
        {i >= 0 && <span className="mb-pic"><img src={splash(i)} alt="" width="460" height="460" loading="lazy" /></span>}
        <div className="ev-face"><h4>{i >= 0 ? <a href={heroLink(i)}>{c.n}</a> : c.n}</h4><Kind k={c.k} /></div>
        {c.say && <p>{c.say}</p>}
        <ul>{c.ch.slice(0, FIT).map(([part, stat, was, now], n) => (
          <li key={n}>{now ? <><b>{part && <i>{part}</i>}{stat}</b><span>{was}<Arrow /><em>{now}</em></span></> : <>{part && <Part of={part} />}<span>{stat}</span></>}</li>
        ))}</ul>
        {more > 0 && <small>And {more} more in the full notes.</small>}
      </div>
    </div>
  );
}

const Shot = ({ id, size }: { id: string; size: string }) => <><img src={`https://i.ytimg.com/vi/${id}/${size}.jpg`} alt="" width="640" height="360" loading="lazy" decoding="async" /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg></>;
/** The newest one is big and plays in place; a click on another plays that one there. */
function Videos({ list }: { list: Feed['videos'] }) {
  const [id, setId] = useState(''), v = list.find(x => x.id === id) ?? list[0];
  return (
    <div className="ev-videos">
      <Top title="Videos" sub="From the official channel"><Out className="mb-key" href="https://www.youtube.com/@MobileLegends5v5MOBA/videos">All videos<Arrow /></Out></Top>
      <div className="ev-play">
        {id === v.id ? <iframe key={v.id} src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={v.t} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
          : <button type="button" aria-label={`Play ${v.t}`} onClick={() => setId(v.id)}><Shot id={v.id} size="hq720" /></button>}
        <p><b>{v.t}</b><small>{v.sub && v.sub + ', '}{day(v.on)}</small></p>
      </div>
      <ul>{list.filter(x => x !== v).map(x => <li key={x.id}><button type="button" onClick={() => setId(x.id)}><span><Shot id={x.id} size="mqdefault" /></span><span><b>{x.t}</b><small>{x.sub && x.sub + ', '}{day(x.on)}</small></span></button></li>)}</ul>
    </div>
  );
}

const News = ({ game, news }: Pick<Feed, 'game' | 'news'>) => (
  <div className="ev-news">
    <Top title="News" sub="From Moonton" />
    <h4>In the game now<small>Version {game.v}, {day(game.on)}</small></h4>
    <ul>{game.notes.map(n => <li key={n}>{n}</li>)}</ul>
    <ul className="ev-posts">{news.map(n => <li key={n.id}><Out href={article(n.id)}><b>{n.t}</b><small>{day(n.on)}</small></Out></li>)}</ul>
  </div>
);

const D0 = Date.UTC(2026, 11, 17), D1 = Date.UTC(2027, 0, 23);
const STOPS: [string, string, number][] = [['Bangkok', 'Wild Card', D0], ['Istanbul', 'Knockouts', Date.UTC(2027, 0, 14)], ['Ora Arena', 'Grand final', D1]];
/** How far along the three stops today is; each leg is half the line. */
const along = (t: number) => { const [a, b, c] = STOPS.map(s => s[2]); return t <= a ? 0 : t >= c ? 100 : t < b ? ((t - a) / (b - a)) * 50 : 50 + ((t - b) / (c - b)) * 50; };
function M8() {
  const now = useToday(), left = finalIn(now);
  return (
    <div className="ev-m8">
      <Top title="M8 World Championship" sub="Dec 17 to Jan 23"><a className="mb-key" href={toolLink('m8')}>Matches<Arrow /></a></Top>
      <img src={withBase('/icons/ml/m8.svg')} alt="" width="120" height="120" loading="lazy" />
      <p><b>{left >= 0 ? `The final is ${left ? `in ${plural(left, 'day')}` : 'today'}` : 'The final has been played'}</b>23 teams, one million dollars, and the first M Series held in Europe.</p>
      <div className="ev-line" aria-hidden="true"><i style={{ width: along(now) + '%' }} />{STOPS.map(([, , t], k) => <u key={t} className={now >= t ? 'is-past' : ''} style={{ left: k * 50 + '%' }} />)}</div>
      <ol>{STOPS.map(([where, what, t]) => <li key={what}><b>{what}</b><span>{where}, {day(t)}</span></li>)}</ol>
    </div>
  );
}

const logos = import.meta.glob<string>('./art/t/*', { eager: true, query: '?no-inline', import: 'default' });
function Leagues({ all }: { all: League[] }) {
  const [k, setK] = useState(all[0].k), { name, won, rows } = all.find(l => l.k === k) ?? all[0];
  return (
    <div className="ev-mpl">
      <Top title="Pro League" sub={'MPL ' + name}><Tabs label="League" items={all.map(l => [l.k, l.k])} names={c => 'MPL ' + all.find(l => l.k === c)!.name} value={k} on={setK} /></Top>
      <p>{won ? <><b>{won.n}</b> won the final{won.score && ` ${won.score} against ${won.over}, ${day(won.on!)}`}.</> : 'No champion is listed for this season yet.'}</p>
      <ol>{rows.map(([code, team, w, l], n) => { const logo = logos[`./art/t/${k}-${code}.webp`]; return (
        <li key={code}><i className="mb-num">{n + 1}</i>{logo ? <img className={code === 'ONIC' ? 'is-dark' : ''} src={logo} alt="" width="80" height="80" loading="lazy" /> : <span />}<b>{team}</b><em className="mb-num" aria-label={`${w} won, ${l} lost`}>{w}-{l}</em></li>
      ); })}</ol>
    </div>
  );
}

const PARTS = ['Patch', 'Videos', 'News', 'Esports'];
/** Phones show one part at a time. */
export function Events({ feed }: { feed: Feed }) {
  const [part, setPart] = useState(0);
  return (
    <section className="mb-sec" id="events" aria-labelledby="evT">
      <Head id="evT" title="What’s new." />
      <div className="lo-keys ev-keys ph-only" role="group" aria-label="What’s new">{PARTS.map((t, n) => <button key={t} type="button" aria-pressed={n === part} onClick={() => setPart(n)}>{t}</button>)}</div>
      <div className="ev mb-box" data-at={part}><Patch patch={feed.patch} /><Videos list={feed.videos} /><News game={feed.game} news={feed.news} /><M8 /><Leagues all={feed.leagues} /></div>
      <p className="mb-note">Patch and league data from <Out href="https://arena.rone.dev">Rone Arena API</Out>. Game data © Moonton.</p>
    </section>
  );
}
