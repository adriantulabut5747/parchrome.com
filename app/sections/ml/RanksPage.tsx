// Ranks: a flight of stairs with a step for each rank, as tall as the stars it takes. The lamps burn up to yours. Under it stands what
// changes at your rank, every star on the way up, where a new season puts you and who wins there. The rules are in ladder.ts.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';
import { DIVISIONS, MARKS, MYTHIC, rankAt, stepOf, TOP } from './calc';
import { Bar, RankPick } from './Calcs';
import { best, H, LANES, PATCH, plural, SEASON, win, type Rank } from './data';
import { RESET, resetOf, RULES, tierOf } from './ladder';
import { Arrow, badge, badgeOf, calm, Head, heroLink, LaneIco, splash, toolLink } from './parts';
import type { Room, Scene } from './room';
import { useLook } from './useLook';
import './ranks.css';

const art = import.meta.glob<string>('./art/stairs/*.webp', { eager: true, query: '?url', import: 'default' });
const pic = (n: string) => art[`./art/stairs/${n}-pc.webp`];
/** Where things are on the picture, 2200 by 1640 (scripts/ml-stairs/layout.py): the point of each alcove, its lamp, the badge's stand and the front of the step. */
const PEAK = [[376, 1189], [537, 1169], [698, 1142], [859, 1107], [1020, 1051], [1180, 996], [1341, 940], [1502, 885], [1663, 829], [1824, 718]];
const FOOT = [390, 548, 706, 863, 1021, 1179, 1337, 1494, 1652, 1810], FRONT = [[254, 1525], [442, 1502], [630, 1471], [818, 1429], [1006, 1365], [1194, 1300], [1382, 1235], [1570, 1170], [1758, 1105], [1946, 975]];
const STAIRS: Scene = { spots: PEAK.map(([x, y]) => [x, y + 13]), tall: 1640, reach: 60 };
const brief = (name: string) => name.replace('Mythical ', ''), key = (i: number) => brief(MARKS[i].name).toLowerCase();
const DATA: Rank[] = ['epic', 'legend', 'mythic', 'honor', 'glory']; // the ranks Moonton gives numbers for; Immortal counts with Glory

function Stairs({ tier, on }: { tier: number; on: (star: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null), view = useRef<HTMLDivElement>(null), room = useRef<Room>(undefined), shown = useRef(false);
  const lamps = MARKS.map((_, i) => (i <= tier ? 1 : -1)), state = useRef(lamps); state.current = lamps;
  useEffect(() => {
    let gone = false;
    import('./room').then(m => { if (gone) return; room.current = m.startRoom(canvas.current!, { flat: pic('flat'), moon: pic('moon'), lamps: pic('lamps') }, [0, 2200], STAIRS); room.current.light(state.current); }).catch(() => {}); // the still picture stays
    return () => { gone = true; room.current?.stop(); room.current = undefined; };
  }, []);
  useEffect(() => {
    room.current?.light(state.current);
    const v = view.current!; if (v.scrollWidth > v.clientWidth) v.scrollTo({ left: (PEAK[tier][0] / 2200) * v.scrollWidth - v.clientWidth / 2, behavior: shown.current && !calm() ? 'smooth' : 'auto' });
    shown.current = true;
  }, [tier]);
  return (
    <div className="rs-view" ref={view}><div className="rs-scene" role="group" aria-label="The ten ranks">
      <img className="rs-room" src={pic('room')} alt="" width="1650" height="1230" fetchPriority="high" /><canvas className="rs-room" ref={canvas} aria-hidden="true" />
      {MARKS.map((m, i) => (
        <button key={m.name} type="button" className={i <= tier ? 'is-lit' : undefined} aria-pressed={i === tier} aria-label={m.name} onClick={() => on(m.at)}
          style={{ '--x': PEAK[i][0], '--y': PEAK[i][1], '--s': FOOT[i] - PEAK[i][0], '--nx': FRONT[i][0] - PEAK[i][0], '--ny': FRONT[i][1] - PEAK[i][1] } as CSSProperties}>
          <img src={badge('l-' + key(i))} alt="" width="110" height="124" /><span>{i === 3 ? <><i>Grandmaster</i><i>GM</i></> : brief(m.name)}</span>
        </button>
      ))}
    </div></div>
  );
}

/** Small stars in a row, the first `full` of them gold. */
const Pips = ({ of, full }: { of: number; full: number }) => <i className="rs-pips" style={{ '--n': of, '--f': Math.max(0, Math.min(of, full)) } as CSSProperties} />;
const Badge = ({ name, size = 44 }: { name: string; size?: number }) => <img src={badgeOf(name)} alt="" width={size} height={size} loading="lazy" decoding="async" />;

export function RanksPage() {
  const { look, root } = useLook('mb rs'), [whole, setWhole] = useState(false);
  const [q] = useSearchParams(), hydrated = useHydrated(), [typed, setStar] = useState<number>();
  const given = hydrated && /^\d{1,3}$/.test(q.get('stars') ?? '') ? Math.min(TOP + 399, +q.get('stars')!) : null; // the rank tracker can send your own
  const star = typed ?? given ?? 64, tier = tierOf(star), here = rankAt(star), next = MARKS[tier + 1], rule = RULES[tier], lands = resetOf(star);
  const data = DATA[Math.min(4, Math.max(0, tier - 4))], heroes = LANES.map(l => [l, best(data, l.k)] as const), friends = [tier - 1, tier, tier + 1].filter(i => MARKS[i]);
  return (
    <div {...root}>
      <section className="rs-top" aria-labelledby="rsT">
        <header className="rs-head"><h1 className="tp-t" id="rsT">Ranks</h1><p className="tp-sub">Tap your rank to see its rules and where the next season puts you.</p></header>
        <Stairs tier={tier} on={setStar} />
        {look === 'b' && <div className="rs-keys ph-only" role="group" aria-label="Your rank">{MARKS.map((m, i) => <button key={m.name} type="button" aria-pressed={i === tier} onClick={() => setStar(m.at)}><Badge name={m.name} size={36} /><b>{i === 3 ? 'GM' : brief(m.name)}</b></button>)}</div>}
        <div className="rs-you">
          <p aria-live="polite"><b>{here.name}</b><span>{next ? <><i className="mb-num">{next.at - star}</i> {next.at - star === 1 ? 'star' : 'stars'} to {next.name}{tier < 5 && <>, <i className="mb-num">{MYTHIC - star}</i> to Mythic</>}</> : 'The highest rank there is'}</span></p>
          <RankPick label="Your rank" value={star} on={setStar} />
          <Bar label="Your rank" value={Math.min(star, TOP)} min={0} max={TOP} text={`${here.name}, ${plural(here.stars, 'star')}`} on={setStar} />
          <a href={toolLink('star-calculator') + '?stars=' + star}>How many matches is that?<Arrow /></a>
        </div>
      </section>

      <section className="mb-sec rs-at" aria-labelledby="rsA">
        <Head id="rsA" title={`In ${MARKS[tier].name}.`} />
        <dl className="mb-box">
          <div><dt>Picking heroes</dt><dd><b>{rule.bans ? <><i className="mb-num">{rule.bans}</i> bans a team</> : 'No bans'}</b><span>{rule.bans ? 'The teams take turns, and everyone sees the picks.' : 'Everyone picks at once. Bans start in Epic.'}</span></dd></div>
          <div><dt>Friends you can play with</dt>{tier < 6 ? <dd><b className="rs-row">{friends.map(i => <Badge key={i} name={MARKS[i].name} />)}</b><span>Up to one rank apart. Alone or 2, 3 or 5 players, never 4.</span></dd>
            : <dd><b>2, 3 or 5 players</b><span>Never 4. Up to one rank apart, but no guide says how that counts inside Mythic.</span></dd>}</div>
          <div><dt>Points to save a star</dt><dd><b className="mb-num">{rule.guard.toLocaleString('en-US')}</b><span>{rule.points ? 'Then your next loss costs nothing. A bonus star for a win takes as many.' : 'Then your next loss costs nothing. Bonus stars for wins end at Mythic.'}</span></dd></div>
          <div><dt>After the season ends</dt><dd><b className="rs-row">{lands.low ? <><Badge name={lands.low} />{lands.high && !lands.high.startsWith(lands.low.split(' ')[0]) && <Badge name={lands.high} />}<em>{lands.low}{lands.high && <> to {lands.high}</>}</em></> : <><Badge name={here.name} /><em>{MARKS[tier].name}</em></>}</b><span>{lands.high ? 'Somewhere in between. Players’ lists differ.' : lands.low ? 'You start there and climb again.' : 'You keep your rank and start at 0 stars.'}</span></dd></div>
        </dl>
      </section>

      <section className="mb-sec" aria-labelledby="rsL">
        <Head id="rsL" title="Every star on the way." sub="A win gives one star and a loss takes one. Fill a division and the next win moves you up. Tap one to stand there." />
        <ol className="rs-way mb-box">
          {MARKS.map((m, i) => {
            const mine = DIVISIONS.filter(d => d.at < MYTHIC && tierOf(d.at) === i), to = MARKS[i + 1];
            return (
              <li key={m.name} className={i === tier ? 'is-you' : undefined}>
                <h3><Badge name={m.name} size={48} /><span>{m.name}<small>{mine.length ? plural(mine.length * mine[0].size, 'star') : to ? `${m.at - MYTHIC} to ${to.at - MYTHIC - 1} stars` : '100 stars and more'}</small></span></h3>
                <div className={mine.length ? undefined : 'is-long'}>{mine.length ? mine.map(d => (
                  <button key={d.at} type="button" aria-pressed={stepOf(star).at === d.at} aria-label={`${d.name}, ${Math.max(0, Math.min(d.size, star - d.at))} of ${d.size} stars`} onClick={() => setStar(d.at)}><b>{d.name.split(' ')[1]}</b><Pips of={d.size} full={star - d.at} /></button>
                )) : <button type="button" aria-pressed={i === tier} aria-label={m.name} onClick={() => setStar(m.at)}>{to ? Array.from({ length: (to.at - m.at) / 25 }, (_, k) => <Pips key={k} of={25} full={star - m.at - 25 * k} />) : <span>{star >= TOP ? `You have ${star - MYTHIC} stars` : 'No end. Every star counts on.'}</span>}</button>}</div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mb-sec" aria-labelledby="rsR">
        <Head id="rsR" title="When the season ends." sub={`Season ${SEASON} began on December 16, and a season lasts about three months. Then everyone moves down and climbs again.`} />
        <ul className="rs-reset mb-box">{RESET.map((r, k) => (
          <li key={r.at} className={(r === lands ? 'is-you' : '') + (whole || Math.abs(k - RESET.indexOf(lands)) < 3 ? '' : ' is-far') || undefined} aria-current={r === lands || undefined}><span><Badge name={r.name} size={36} />{brief(r.name)}</span><Arrow />{r.low ? <span><Badge name={r.low} size={36} /><span>{r.low}{r.high && <> to <i>{r.high.startsWith(r.low.split(' ')[0]) ? r.high.split(' ')[1] : r.high}</i></>}</span></span> : <span>Same rank, 0 stars</span>}</li>
        ))}</ul>
        {look === 'a' && !whole && <button type="button" className="mb-key rs-all ph-only" onClick={() => setWhole(true)}>Every rank</button>}
        <p className="tl-note">Moonton gives no list for this, so it comes from players. They agree up to Epic II. Above that their lists differ, so you see the lowest and the highest place.</p>
      </section>

      <section className="mb-sec" aria-labelledby="rsH">
        <Head id="rsH" title={`Who wins in ${MARKS[Math.max(4, tier)].name}.`} sub={(tier < 4 ? 'The game gives numbers from Epic up. ' : '') + 'The hero with the best win rate in each lane.'} action={<a className="mb-key" href={toolLink('hero-stats')}>All hero stats</a>} />
        <ul className="rs-heroes">{heroes.map(([l, i]) => (
          <li key={l.k}><a className="mb-box" href={heroLink(i)}><img key={i} src={splash(i)} alt="" width="460" height="460" loading="lazy" decoding="async" /><span><b>{H[i].n}</b><small><LaneIco n={l.k} />{l.k}<i className="mb-num">{win(i, data).toFixed(1)}%</i></small></span></a></li>
        ))}</ul>
      </section>
      <p className="tl-note tl-note--page">Ranks as of patch {PATCH}. Party rules and the points for a star come from players’ guides. Hero numbers from <a href="https://arena.rone.dev" target="_blank" rel="noopener">Rone Arena API</a>. Game data © Moonton.</p>
    </div>
  );
}
