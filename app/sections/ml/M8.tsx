// The M8 World Championship: where it stands, the next matches, every result, the teams and what they pick.
import { useState } from 'react';
import raw from '~/data/ml-m8.json';
import { useHydrated } from '~/shell/useHydrated';
import { finalIn, H, plural, type Lane } from './data';
import { Arrow, Face, LaneIco, Tabs, useNow, useToday } from './parts';
import { Top } from './tools';
import { useBackUp } from './useBackUp';
import { useLook } from './useLook';

interface Map5 { w: number; len: string; v?: string; p: number[][]; b: number[][] }
interface Match { s: string; t: number; bo: number; a: number; b: number; won: number[]; done: boolean; maps: Map5[] }
const TEAMS = raw.teams as unknown as { n: string; via: [string, number]; five: string[]; subs: string[] }[], ALL = raw.matches as unknown as Match[];
const wild = (m: Match) => /Group|Semifinal$|Last chance/.test(m.s) && m.t < Date.UTC(2026, 11, 21);
const IN = new Set(ALL.filter(m => !wild(m)).flatMap(m => [m.a, m.b])), MAPS = ALL.flatMap(m => m.maps);
const FIVE: Lane[] = ['EXP', 'Jungle', 'Mid', 'Gold', 'Roam'];
const nth = (n: number) => n + (['', 'st', 'nd', 'rd'][n] ?? 'th');

const STAGES: [name: string, where: string, how: string, from: number, to: number][] = [
  ['Wild Card', 'ICONSIAM, Bangkok', '10 teams play for 3 places', Date.UTC(2026, 11, 17), Date.UTC(2026, 11, 20)],
  ['Swiss Stage', 'Istanbul', '16 teams. Win 3 and go on, lose 3 and go home', Date.UTC(2027, 0, 3), Date.UTC(2027, 0, 10)],
  ['Knockouts', 'ESA Arena, Istanbul', '8 teams. Two lost series and you are out', Date.UTC(2027, 0, 14), Date.UTC(2027, 0, 19)],
  ['Grand final', 'Ora Arena, Istanbul', 'First to 4 wins. The winner takes $320,000', Date.UTC(2027, 0, 23), Date.UTC(2027, 0, 23)],
];
const DAY = 864e5, date = (t: number, tz?: string) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: tz });
/** The four stages side by side; the one that is on, or comes next, is told in full until another is tapped. */
const Steps = () => {
  const now = useToday(), next = STAGES.findIndex(s => now < s[4] + DAY), [picked, setPicked] = useState<number>(), at = picked ?? (next < 0 ? 3 : next), [, where, how, from, to] = STAGES[at], left = Math.ceil((from - now) / DAY);
  return (
    <div className="m8-steps ph-only">
      <div role="group" aria-label="Stages">{STAGES.map(([n, , , a], k) => <button key={n} type="button" aria-pressed={k === at} className={next < 0 || k < next ? 'is-past' : ''} onClick={() => setPicked(k)}><small>{date(a, 'UTC')}</small><b>{n}</b></button>)}</div>
      <p aria-live="polite"><b>{where}<em>{left > 0 ? `In ${plural(left, 'day')}` : now >= to + DAY ? 'Played' : 'On now'}</em></b>{how}</p>
    </div>
  );
};
const Track = () => {
  const now = useToday();
  return (
    <ol className="m8-track">{STAGES.map(([n, where, how, a, b]) => {
      const past = now >= b + DAY, on = !past && now >= a, left = Math.ceil((a - now) / DAY);
      return <li key={n} className={past ? 'is-past' : on ? 'is-now' : ''}><small>{date(a, 'UTC')}{b > a && ` to ${date(b, 'UTC')}`}</small><h2>{n}</h2><p>{where}<span>{how}</span></p><em>{past ? 'Played' : on ? 'On now' : `In ${plural(left, 'day')}`}</em></li>;
    })}</ol>
  );
};

/** Wins first, then the match between the two. */
const table = (g: string) => {
  const ms = ALL.filter(m => m.s === g), wins = (t: number) => ms.filter(m => (m.a === t && m.won[0] > m.won[1]) || (m.b === t && m.won[1] > m.won[0])).length;
  const beat = (x: number, y: number) => { const m = ms.find(q => (q.a === x && q.b === y) || (q.a === y && q.b === x)); return m && (m.won[0] > m.won[1] ? m.a : m.b) === x ? -1 : 1; };
  return [...new Set(ms.flatMap(m => [m.a, m.b]))].map(t => ({ t, w: wins(t), l: ms.filter(m => m.a === t || m.b === t).length - wins(t) })).sort((x, y) => y.w - x.w || beat(x.t, y.t));
};
const Group = ({ g }: { g: string }) => (
  <div className="m8-group mb-box"><h3>{g}</h3><ol>{table(g).map(({ t, w, l }, k) => <li key={t} className={k ? '' : 'is-up'}><b>{TEAMS[t].n}</b><span>{!k ? 'Through' : k < 3 ? (IN.has(t) ? 'Through later' : 'Out later') : 'Out'}</span><i className="mb-num">{w} won, {l} lost</i></li>)}</ol></div>
);
const round = (m: Match) => `${m.s}, ${m.bo > 1 ? `best of ${m.bo}` : 'one game each'}`, route = (t: number) => `${nth(TEAMS[t].via[1])} in ${TEAMS[t].via[0]}`;
const Picks = ({ l }: { l: number[] }) => <span className="m8-five">{l.map(i => <Face key={i} i={i} s={34} />)}</span>;
const Result = ({ m, day }: { m: Match; day?: string }) => {
  const Side = (t: number, k: number) => <b className={m.won[k] > m.won[1 - k] ? 'is-win' : ''}>{TEAMS[t].n}</b>;
  return (
    <li data-day={day}><details><summary><small>{date(m.t, 'Asia/Bangkok')}<span>{m.s}</span></small>{Side(m.a, 0)}<em className="mb-num">{m.won.map((n, k) => <i key={k} className={n > m.won[1 - k] ? 'is-win' : ''}>{n}</i>)}</em>{Side(m.b, 1)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></summary>
      <ol>{m.maps.map((x, k) => (
        <li key={k}><small>Game {k + 1}<span className="mb-num">{x.len}</span></small>
          {[0, 1].map(s => <div key={s} className={x.w === s + 1 ? 'is-win' : ''}><b>{TEAMS[s ? m.b : m.a].n}</b><Picks l={x.p[s]} /><span className="sr">{x.p[s].map(i => H[i].n).join(', ')}</span></div>)}
          {x.v && <a className="mb-key" href={`https://www.youtube.com/watch?v=${x.v}`} target="_blank" rel="noopener">Watch<Arrow /></a>}</li>
      ))}</ol></details></li>
  );
};
const day = (m: Match) => `${date(m.t, 'Asia/Bangkok')}, ${m.s}`;
function Matches() {
  const now = useNow(), here = useHydrated(), next = ALL.filter(m => !m.done && m.t > now - DAY / 4).slice(0, 8), one = next.every(m => m.s === next[0].s && m.bo === next[0].bo), done = ALL.filter(m => m.done).reverse();
  const at = (t: number, o: Intl.DateTimeFormatOptions) => new Date(t).toLocaleString('en-US', { ...o, timeZone: here ? undefined : 'Europe/Istanbul' });
  return (
    <>
      {next.length > 0 && <><header className="m8-h"><h2>Next matches</h2><p>{one && `${round(next[0])}. `}Shown in {here ? 'your own' : 'Istanbul'} time.</p></header>
        <ol className="m8-next">{next.map(m => <li key={m.t}><small><b className="mb-num">{at(m.t, { hour: 'numeric', minute: '2-digit' })}</b>{at(m.t, { weekday: 'short', month: 'short', day: 'numeric' })}</small><div>{!one && <span>{round(m)}</span>}{[m.a, m.b].map(t => <p key={t}><b>{TEAMS[t].n}</b><i>{route(t)}</i></p>)}</div></li>)}</ol></>}
      <header className="m8-h"><h2>Results</h2><p>Open a match for the picks and the video.</p></header>
      <ol className="m8-res mb-box">{done.map((m, k) => <Result key={m.t} m={m} day={k && day(done[k - 1]) === day(m) ? undefined : day(m)} />)}</ol>
      <header className="m8-h"><h2>Wild Card groups</h2></header>
      <div className="m8-groups"><Group g="Group A" /><Group g="Group B" /></div>
    </>
  );
}

const Team = ({ t }: { t: number }) => { const x = TEAMS[t]; return (
  <li className="mb-box"><h3>{x.n}</h3><p>{route(t)}</p><ul>{x.five.map((p, k) => <li key={k}><LaneIco n={FIVE[k]} /><span className="sr">{FIVE[k]}</span>{p}</li>)}</ul>{x.subs.length > 0 && <small>On the bench {x.subs.join(', ')}</small>}</li>
); };
const Teams = () => { const all = TEAMS.map((_, t) => t); return (
  <>
    <header className="m8-h"><h2>In Istanbul</h2><p>{IN.size} teams are still in it.</p></header><ul className="m8-teams">{all.filter(t => IN.has(t)).map(t => <Team key={t} t={t} />)}</ul>
    <header className="m8-h"><h2>Out in the Wild Card</h2></header><ul className="m8-teams">{all.filter(t => !IN.has(t)).map(t => <Team key={t} t={t} />)}</ul>
  </>
); };

const SEEN = H.map((_, i) => { const p = MAPS.filter(m => m.p.flat().includes(i)); return { i, p: p.length, b: MAPS.filter(m => m.b.flat().includes(i)).length, w: p.filter(m => m.p[m.w - 1].includes(i)).length }; }).filter(x => x.p + x.b).sort((x, y) => y.p + y.b - x.p - x.b || y.w - x.w);
const Heroes = () => (
  <>
    <header className="m8-h"><h2>Most wanted heroes</h2><p>Picked or banned in the {MAPS.length} games played so far.</p></header>
    <div className="nm nm--big mb-box"><table>
      <thead><tr><th scope="col">Hero</th><th scope="col">In a draft</th><th scope="col">Banned</th><th scope="col">Picked</th><th scope="col">Won</th></tr></thead>
      <tbody>{SEEN.slice(0, 20).map(({ i, p, b, w }, k) => <tr key={i}><th scope="row"><i className="mb-num">{k + 1}</i><Face i={i} s={40} /><span><b>{H[i].n}</b><small>{H[i].l.join(', ')}</small></span></th><td className="is-by"><b className="mb-num">{Math.round(((p + b) / MAPS.length) * 100)}%</b><u aria-hidden="true"><i style={{ width: ((p + b) / MAPS.length) * 100 + '%' }} /></u></td><td><b className="mb-num">{b}</b></td><td><b className="mb-num">{p}</b></td><td><b className="mb-num">{p ? `${w} of ${p}` : 'Never played'}</b></td></tr>)}</tbody>
    </table></div>
  </>
);

type Tab = 'matches' | 'teams' | 'heroes';
export function M8() {
  const [tab, setTab] = useState<Tab>('matches'), { look, root } = useLook('mb'), box = useBackUp<HTMLElement>(tab), left = finalIn(useToday());
  return (
    <div {...root}>
      <Top title="M8 Worlds" art="Paquito" sub="The Mobile Legends world championship. 23 teams, one million dollars, and the first M Series held in Europe." say={left >= 0 ? `The grand final is ${left ? `in ${plural(left, 'day')}` : 'today'}. I have my b-\u2060banner ready.` : 'It is over. I am still a bit shaky.'} />
      <section className="m8" aria-label="M8 World Championship" ref={box}>
        {look === 'a' && <Steps />}<Track />
        <Tabs label="M8" items={[['matches', 'Matches'], ['teams', 'Teams'], ['heroes', 'Heroes']] as [Tab, string][]} value={tab} on={setTab} className="m8-tabs" />
        {tab === 'matches' ? <Matches /> : tab === 'teams' ? <Teams /> : <Heroes />}
        <p className="tl-note">Results and rosters from <a href="https://liquipedia.net/mobilelegends/M8_World_Championship" target="_blank" rel="noopener">Liquipedia</a> under <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, last updated {date(Date.parse(raw.taken), 'UTC')}.</p>
      </section>
    </div>
  );
}
