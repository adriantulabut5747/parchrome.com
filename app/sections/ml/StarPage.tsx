// The Star Calculator: how many matches lie between two ranks. It stands in the war room, where the lamps are the matches you win of ten.
// Under it stands every rank above yours.
import { memo, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';
import { LONG, luckTo, matchesTo, MYTHIC, rankAt, starsAfter, STEPS, stepOf, TOP } from './calc';
import { Bar, RankPick, Slide } from './Calcs';
import { plural } from './data';
import { badgeOf, Head, Say, Tabs } from './parts';
import { useLook, type Look } from './useLook';
import { burning, games, glow, Lamps, num, Out, Paces, soon, WarRoom } from './WarRoom';
import './stars.css';

type Ask = 'goal' | 'next';
const brief = (name: string) => name.replace('Mythical ', '');
const full = (star: number) => { const r = rankAt(star); return `${r.name}, ${plural(r.stars, 'star')}`; };
const signed = (n: number) => (n < 0 ? '−' : '+') + num(Math.abs(n));
const long = (days: number) => (days < 61 ? plural(days, 'day') : days < 730 ? `about ${plural(Math.round(days / 30.4), 'month')}` : `about ${Math.round(days / 365)} years`);

/** A rank on the board: its badge, its name under it. */
const Medal = ({ star, end }: { star: number; end?: boolean }) => { const r = rankAt(star); return (
  <span className={'st-medal' + (end ? ' is-end' : '')}><img src={badgeOf(r.name)} alt="" width="96" height="96" /><b>{brief(r.name).replace('Grandmaster', 'GM')}</b><i>{plural(r.stars, 'star')}</i></span>
); };

const PACES = [55, 60, 65, 70, 80, 52], SPANS = [5, 10, 20, 30, 50, 75, 100, 150, 200, 300, 500, 1000];
interface ListProps { ask: Ask; from: number; goal: number; rate: number; saved: number; more: number; day: number; look: Look; aim: (star: number) => void }
/** One card for every tier above you, or where you stand after more and more matches. How often you win goes across. */
const Ladder = memo(function Ladder({ ask, from, goal, rate, saved, more, day, look, aim }: ListProps) {
  const [unit, setUnit] = useState<'matches' | 'days'>('matches'), [at, setAt] = useState(0), [card, setCard] = useState<string>();
  const paces = [rate, ...PACES.filter(p => p !== rate).slice(0, 5).sort((a, b) => a - b)], up = ask === 'goal', word = unit === 'days' ? 'Days' : 'Matches';
  const count = (n: number) => num(unit === 'days' ? Math.ceil(n / day) : n);
  const heads = <tr><th scope="col">{up ? 'Rank' : 'After'}</th>{paces.map((p, k) => <th key={k} scope="col" className={k ? undefined : 'is-you'}>{!k && <small>You</small>}{+p.toFixed(1)}%</th>)}</tr>;
  const above = STEPS.filter(s => s.at > from), tiers = [...new Set(above.map(s => (s.at < MYTHIC ? s.name.split(' ')[0] : 'Mythic')))];
  const spans = [...new Set([...SPANS, more])].sort((a, b) => a - b), half = Math.ceil(spans.length / 2);
  const tierOf = (star: number) => (star < MYTHIC ? rankAt(star).name.split(' ')[0] : 'Mythic'), seen = card && tiers.includes(card) ? card : tiers.includes(tierOf(goal)) ? tierOf(goal) : tiers[0]; // choice A: one card, first the goal's
  const inTier = (t: string) => above.filter(s => (t === 'Mythic' ? s.at >= MYTHIC : s.name.startsWith(t + ' '))), p = paces[at];
  return (
    <section className="mb-sec lw-list" aria-labelledby="stE">
      <Head id="stE" title={up ? 'Every rank above you' : 'Where it takes you'}
        sub={up ? `From ${full(from)}. The brighter the light, the sooner you are there. Dark means never. Tap a rank to aim for it.` : `From ${full(from)}, on average. The number after the dot is your stars.`}
        action={<Tabs label="Count in" items={[['matches', 'Matches'], ['days', 'Days']]} value={unit} on={setUnit} />} />
      {look === 'a' && up && tiers.length > 1 && <div className="lo-keys st-tiers ph-only" role="group" aria-label="Rank">{tiers.map(t => <button key={t} type="button" aria-pressed={t === seen} onClick={() => setCard(t)}><img src={badgeOf(t)} alt="" width="96" height="96" />{t.replace('Grandmaster', 'GM')}</button>)}</div>}
      {look === 'b' && (above.length > 0 || !up) && <Paces label="How often you win" paces={paces} at={at} on={setAt}>
        {up ? <ul className="st-rows mb-num">{tiers.map(t => <li key={t}><h4><img src={badgeOf(t)} alt="" width="96" height="96" />{t.replace('Grandmaster', 'GM')}</h4><div>{inTier(t).map(s => { const n = matchesTo(from, s.at, p, saved); return (
          <button key={s.at} type="button" aria-label={`Aim for ${s.name}, ${n === null ? 'never' : count(n) + ' ' + word.toLowerCase()}`} aria-pressed={s.at === goal} className={n === null ? 'is-never' : undefined} style={n === null ? undefined : soon(n)} onClick={() => aim(s.at)}><small>{s.at < MYTHIC ? s.name.split(' ')[1] : brief(s.name)}</small><b>{n === null ? '–' : count(n)}</b></button>); })}</div></li>)}</ul>
          : <ul className="lw-tiles st-tiles mb-num">{spans.map(n => { const to = starsAfter(from, n, p, saved)[1], r = rankAt(to); return <li key={n} className={(n === more ? 'is-on' : '') + (to < from ? ' is-down' : '')} style={glow(Math.abs(to - from) / 60)}><small>After {unit === 'days' ? plural(Math.ceil(n / day), 'day') : num(n)}</small><img src={badgeOf(r.name)} alt={brief(r.name.split(' ')[0])} width="96" height="96" loading="lazy" /><b>{to < MYTHIC ? `${r.name.split(' ')[1]} · ${r.stars}` : r.stars}</b></li>; })}</ul>}
      </Paces>}
      {!above.length && up ? <p className="lw-top99 mb-box">You are at the highest rank there is.</p> : <div className="lw-every st-every">
        {up ? tiers.map(t => (
          <table key={t} className={'mb-num' + (t === 'Mythic' ? ' is-named' : '') + (t === seen ? ' is-seen' : '')}>
            <caption><img src={badgeOf(t)} alt="" width="96" height="96" loading="lazy" />{t}<small>{word} it takes if you win</small></caption>
            <thead>{heads}</thead>
            <tbody>{inTier(t).map(s => (
              <tr key={s.at} className={s.at === goal ? 'is-on' : undefined}>
                <th scope="row"><button type="button" aria-label={'Aim for ' + s.name} aria-pressed={s.at === goal} onClick={() => aim(s.at)}>{s.at < MYTHIC ? s.name.split(' ')[1] : brief(s.name)}</button></th>
                {paces.map((p, k) => { const n = matchesTo(from, s.at, p, saved); return n === null ? <td key={k} className="is-never" aria-label="never" /> : <td key={k} style={soon(n)}>{count(n)}</td>; })}
              </tr>
            ))}</tbody>
          </table>
        )) : [spans.slice(0, half), spans.slice(half)].map((part, i) => (
          <table key={i} className="mb-num st-land">
            <caption>Your rank if you win</caption>
            <thead>{heads}</thead>
            <tbody>{part.map(n => (
              <tr key={n} className={n === more ? 'is-on' : undefined}><th scope="row">{unit === 'days' ? plural(Math.ceil(n / day), 'day') : num(n)}</th>
                {paces.map((p, k) => { const at = starsAfter(from, n, p, saved)[1], r = rankAt(at); return <td key={k} className={at < from ? 'is-down' : undefined} style={glow(Math.abs(at - from) / 60)} aria-label={full(at)}><img src={badgeOf(r.name)} alt="" width="96" height="96" loading="lazy" />{at < MYTHIC ? `${r.name.split(' ')[1]} · ${r.stars}` : r.stars}</td>; })}
              </tr>
            ))}</tbody>
          </table>
        ))}
      </div>}
    </section>
  );
});

const MOST = TOP + 399;
export function StarPage() {
  const { look, root } = useLook('mb lw st');
  const [q] = useSearchParams(), on = useHydrated(), given = on && /^\d{1,3}$/.test(q.get('stars') ?? '') ? Math.min(MOST - 1, +q.get('stars')!) : null; // the rank tracker sends your own
  const [ask, setAsk] = useState<Ask>('goal'), [typed, setFrom] = useState<number>(), [goal, setGoal] = useState(MYTHIC), [rate, setRate] = useState(54), [saved, setSaved] = useState(0), [more, setMore] = useState(100), [day, setDay] = useState(5);
  const [near, setNear] = useState(-1), [mine, setMine] = useState(false), from = typed ?? given ?? 64;
  const own = (set: (n: number) => void) => (n: number) => { set(n); setMine(true); };
  // a goal you have passed moves up to the next rank
  const stand = own(n => { setFrom(n); if (n >= goal) setGoal(STEPS.find(s => s.at > n)?.at ?? MOST); });
  const to = given != null && typed === undefined && goal <= given ? STEPS.find(s => s.at > given)?.at ?? MOST : goal;
  const n = matchesTo(from, to, rate, saved), after = starsAfter(from, more, rate, saved), up = after[1] - from, luck = n && ask === 'goal' ? luckTo(from, to, rate, saved) : [0, 0];
  const most = (x: number) => (x >= LONG ? `more than ${num(LONG)}` : num(x)), days = Math.ceil((ask === 'goal' ? n ?? 0 : more) / day);
  const [big, name, line] = ask === 'next' ? [signed(up), Math.abs(up) === 1 ? 'star' : 'stars', `After ${games(more)}.` + (after[0] === after[2] ? '' : ` Could be ${signed(after[0] - from)} to ${signed(after[2] - from)}.`)]
    : n === null ? ['Never', `at ${rate}% wins`, 'You lose as many stars as you win.']
    : n === 0 ? ['0', 'matches to go', 'You are already there.']
    : [num(n), n === 1 ? 'match' : 'matches', luck[0] === luck[1] ? `${plural(to - from, 'star')} without a loss.` : `Most players need ${num(luck[0])} to ${most(luck[1])}.`];
  const say = !mine && given == null ? 'These numbers are only an example. Set your own rank first.'
    : ask === 'next' ? (up < 0 ? 'Every one of those takes you l-lower. Light one more lamp.' : up === 0 ? 'All that, and you stand where you are now?' : `At ${games(day)} a day that is ${long(days)}.`)
    : n === null ? 'Every loss takes back what a win gives. Light one more lamp.'
    : n === 0 ? 'You are already there. C-can I put the lamps out now?'
    : days > 90 ? `That takes ${long(days)}. A season is over in three, and the next one t-takes stars away.`
    : `At ${games(day)} a day that takes ${long(days)}. Keep a lamp on for me.`;
  const [list, setList] = useState({ ask, from, goal: to, rate, saved, more, day }); // the list follows once a slider rests, so a drag never waits for it
  useEffect(() => { const t = setTimeout(() => setList({ ask, from, goal: to, rate, saved, more, day }), 120); return () => clearTimeout(t); }, [ask, from, to, rate, saved, more, day]);
  return (
    <div {...root}>
      <WarRoom title="Star calculator" sub="See how many matches lie between you and the rank you want." lamps={burning(rate / 10, near)}
        board={<><Lamps wins={rate / 10} on={own(k => setRate(k * 10))} near={setNear} /><Medal star={from} /><Out big={big} name={name}>{line}</Out><Medal star={ask === 'goal' ? to : after[1]} end /></>}>
        <form className="lw-form mb-box" aria-label="Your numbers" onSubmit={e => e.preventDefault()}>
          <Tabs label="What do you want to know" items={[['goal', 'Reach a rank'], ['next', 'Play more']]} value={ask} on={setAsk} />
          <div className="st-pick"><span>Your rank</span><RankPick label="Your rank" value={from} on={stand} /><Bar label="Your rank" value={from} min={0} max={TOP} text={full(from)} on={stand} /></div>
          {ask === 'goal' ? <div key="goal" className="st-pick st-pick--goal"><span>The rank you want</span><RankPick label="The rank you want" value={to} on={own(setGoal)} /></div>
            : <Slide key="more" label="More matches" value={more} min={1} max={500} hi={5000} on={own(setMore)} />}
          <Slide label="You win" value={rate} min={0} max={100} dec unit="%" on={own(setRate)} />
          <Slide label="Losses protected" value={saved} min={0} max={100} unit="%" on={own(setSaved)} />
          <Slide label="Matches a day" value={day} min={1} max={30} hi={99} on={own(setDay)} />
        </form>
        <Say>{say}</Say>
      </WarRoom>
      <Ladder {...list} look={look} aim={setGoal} />
      <p className="tl-note tl-note--page">A win gives one star and a loss takes one. A protected loss is one where your star protection was full, so it took nothing. Bonus stars are not counted.</p>
    </div>
  );
}
