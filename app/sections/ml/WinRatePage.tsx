// The Win Rate Calculator: a war room with ten lamps, one for each of your next ten matches. A lamp that burns is a win.
// Under it stands every win rate at once.
import { memo, useEffect, useState } from 'react';
import { goalsFrom, rateAfter, winsNeeded } from './calc';
import { Num, Slide } from './Calcs';
import { plural } from './data';
import { Head, Say, Tabs } from './parts';
import { useLook, type Look } from './useLook';
import { burning, games, glow, Lamps, num, Out, Paces, soon, WarRoom } from './WarRoom';

const pct = (n: number) => +n.toFixed(2);
type Ask = 'goal' | 'next';

const PACES = [60, 70, 80, 90, 100, 50], SPANS = [5, 10, 20, 30, 50, 75, 100, 150, 200, 300, 500, 1000];
const short = new Intl.NumberFormat('en-US', { notation: 'compact', maximumSignificantDigits: 3 });
/** Every goal (or every number of matches) down, how often you win across. A cell is lit like the board: the sooner you get there, the brighter. */
const Every = memo(function Every({ ask, m, won, goal, pace, more, day, look }: { ask: Ask; m: number; won: number; goal: number; pace: number; more: number; day: number; look: Look }) {
  const [step, setStep] = useState<'0.5' | '1' | '5'>('1'), [unit, setUnit] = useState<'matches' | 'days'>('matches'), [whole, setWhole] = useState(false), [at, setAt] = useState(0);
  const now = (won / m) * 100, aim = ask === 'goal', mine = aim ? goal : more;
  const rows = aim ? goalsFrom(now, +step, goal) : [...new Set([...SPANS, more])].sort((a, b) => a - b);
  const tables = 2 * Math.ceil(rows.length / 26), size = Math.ceil(rows.length / tables); // short ones, so the heading is in sight on a phone too
  const paces = [pace, ...PACES.filter(p => p !== pace).slice(0, 5).sort((a, b) => a - b)]; // yours first, and never the same one twice
  const long = (n: number) => { const x = unit === 'days' ? Math.ceil(n / day) : n; return x < 1e4 ? num(x) : short.format(x); };
  const cell = (r: number, p: number, k: number) => {
    if (!aim) { const d = rateAfter(m, won, r, p) - now; return <td key={k} className={d < 0 ? 'is-down' : undefined} style={glow(Math.abs(d) / (d < 0 ? 5 : 12))}>{(now + d).toFixed(1)}<i>%</i></td>; }
    const n = winsNeeded(m, now, r, p);
    return n === null ? <td key={k} className="is-never" aria-label="never" /> : <td key={k} style={soon(n)}>{long(n)}</td>;
  };
  const Rows = (part: number[], key?: number) => (
    <table key={key} className="mb-num">
      <thead>
        <tr><th scope="col" rowSpan={2}>{aim ? 'Win rate' : 'After'}</th><th scope="colgroup" colSpan={6}>{aim ? `${unit === 'days' ? 'Days' : 'Matches'} it takes if you win` : 'Your win rate if you win'}</th></tr>
        <tr><th scope="col" className="is-you" ><small>You</small>{+pace.toFixed(1)}%</th>{paces.slice(1).map(p => <th key={p} scope="col">{p}%</th>)}</tr>
      </thead>
      <tbody>{part.map(r => <tr key={r} className={r === mine ? 'is-on' : undefined}><th scope="row">{aim ? r + '%' : long(r)}</th>{paces.map((p, k) => cell(r, p, k))}</tr>)}</tbody>
    </table>
  );
  const near = Math.max(0, Math.min(rows.length - 12, rows.indexOf(mine) - 7)), p = paces[at]; // choice A: the twelve rows round yours. B: one pace, every row a tile
  const tiles = rows.map(r => ({ r, n: aim ? winsNeeded(m, now, r, p) : r, to: rateAfter(m, won, r, p) })), never = tiles.find(x => x.n === null);
  return (
    <section className={'mb-sec lw-list' + (whole ? ' is-whole' : '')} aria-labelledby="lwE">
      <Head id="lwE" title={aim ? 'Every win rate' : 'Where it can go'}
        sub={aim ? `From ${pct(now)}% after ${games(m)}. The brighter the light, the sooner you are there. Dark means never.` : `From ${pct(now)}% after ${games(m)}. Warm light means up, red means down.`}
        action={<div className="lw-set">
          <Tabs label="Count in" items={[['matches', 'Matches'], ['days', 'Days']]} value={unit} on={setUnit} />
          {aim && <Tabs label="Steps between the win rates" items={[['0.5', '0.5%'], ['1', '1%'], ['5', '5%']]} value={step} on={setStep} />}
        </div>} />
      {look === 'a' && !whole && rows.length > 0 && <div className="lw-every lw-near ph-only">{Rows(rows.slice(near, near + 12))}{rows.length > 12 && <button type="button" className="mb-key" onClick={() => setWhole(true)}>All {rows.length} win rates</button>}</div>}
      {look === 'b' && rows.length > 0 && <Paces label="How often you win" paces={paces} at={at} on={setAt}>
        <ul className="lw-tiles mb-num">{tiles.filter(x => x.n !== null).map(x => <li key={x.r} className={(x.r === mine ? 'is-on' : '') + (!aim && x.to < now ? ' is-down' : '')} style={aim ? soon(x.n!) : glow(Math.abs(x.to - now) / 12)}><small>{aim ? x.r + '%' : 'After ' + long(x.r)}</small><b>{aim ? long(x.n!) : x.to.toFixed(1) + '%'}</b></li>)}</ul>
        {never && <p className="lw-never">Winning {+p.toFixed(1)}% of your matches never gets you to {never.r}%.</p>}
      </Paces>}
      {rows.length ? <div className="lw-every">
        {Array.from({ length: tables }, (_, i) => rows.slice(i * size, (i + 1) * size)).map((part, i) => part.length > 0 && Rows(part, i))}
      </div> : <p className="lw-top99 mb-box">You already win more than 99%. There is nothing above it.</p>}
    </section>
  );
});

export function WinRatePage() {
  const { look, root } = useLook('mb lw');
  const [ask, setAsk] = useState<Ask>('goal'), [m, setM] = useState(400), [now, setNow] = useState(48), [goal, setGoal] = useState(55), [more, setMore] = useState(50), [pace, setPace] = useState(100), [day, setDay] = useState(5);
  const [near, setNear] = useState(-1), [mine, setMine] = useState(false);
  const own = (set: (n: number) => void) => (n: number) => { set(n); setMine(true); };
  const won = Math.round((m * now) / 100), real = (won / m) * 100, lost = m - won;
  const record = (w: number, l: number) => { setM(w + l); setNow((w / (w + l)) * 100); setMine(true); };
  const n = winsNeeded(m, real, goal, pace), row = pace === 100, after = rateAfter(m, won, more, pace), up = after - real;
  const days = Math.ceil((ask === 'goal' ? n ?? 0 : more) / day), wait = days > 365 ? 'more than a year' : plural(days, 'day');
  const [big, name, line] = ask === 'next' ? [after.toFixed(1) + '%', `after ${num(more)} more ${more === 1 ? 'match' : 'matches'}`, `${num(Math.round((after * (m + more)) / 100))} wins in ${num(m + more)} matches, ${Math.abs(up) < 0.05 ? 'the same as now' : `${up > 0 ? 'up' : 'down'} ${Math.abs(up).toFixed(1)}%`}.`]
    : n === null ? ['Never', `at ${pace}% from now on`, `You have to win more than ${goal}% of your matches.`]
    : n === 0 ? ['0', 'matches to go', `You already win ${goal}% or more.`]
    : row ? [num(n), n === 1 ? 'win' : 'wins in a row', `That makes ${num(won + n)} wins in ${num(m + n)} matches.`]
    : [num(n), n === 1 ? 'match' : 'matches', `Win ${num(Math.ceil((goal / 100) * (m + n) - won - 1e-9))} of them and you are at ${goal}%.`];
  const say = !mine ? 'These numbers are only an example. Yours are on your profile in the game.'
    : ask === 'next' ? (Math.abs(up) < 0.05 ? 'All that, and you stand where you are now?' : up < 0 ? 'Every one of those takes you l-lower. Light one more lamp.' : `At ${games(day)} a day you are there in ${wait}.`)
    : n === null ? 'Like this you n-never get there. Light one more lamp.'
    : n === 0 ? 'You are already there. C-can I put the lamps out now?'
    : !row ? `At ${games(day)} a day that takes ${wait}.`
    : n > 12 ? `${num(n)} in a row? N-nobody does that. Put out a lamp for every match you might lose.`
    : 'That sounds... possible. Go, before the lamps burn down.';
  const [list, setList] = useState({ ask, m, won, goal, pace, more, day }); // the long list follows once a slider rests, so a drag never waits for it
  useEffect(() => { const t = setTimeout(() => setList({ ask, m, won, goal, pace, more, day }), 120); return () => clearTimeout(t); }, [ask, m, won, goal, pace, more, day]);
  return (
    <div {...root}>
      <WarRoom title="Win rate calculator" sub="See what your goal takes, or where you end up." lamps={burning(pace / 10, near)}
        board={<><Lamps wins={pace / 10} on={own(k => setPace(k * 10))} near={setNear} /><Out big={big} name={name}>{line}</Out></>}>
        <form className="lw-form mb-box" aria-label="Your numbers" onSubmit={e => e.preventDefault()}>
          <Tabs label="What do you want to know" items={[['goal', 'Reach a goal'], ['next', 'Play more']]} value={ask} on={setAsk} />
          <Slide label="Matches played" value={m} min={10} max={5000} lo={1} hi={99999} step={10} on={own(setM)} />
          <Slide label="Win rate now" value={pct(now)} min={20} max={90} lo={0} hi={100} dec unit="%" on={own(setNow)} />
          <div className="lw-rec"><span>Wins<Num label="Wins so far" value={won} min={lost ? 0 : 1} max={99999 - lost} on={w => record(w, lost)} /></span><span>Losses<Num label="Losses so far" value={lost} min={won ? 0 : 1} max={99999 - won} on={l => record(won, l)} /></span></div>
          {ask === 'goal' ? <Slide key="goal" label="Win rate you want" value={goal} min={20} max={95} lo={1} hi={99} dec unit="%" on={own(setGoal)} />
            : <Slide key="more" label="More matches" value={more} min={1} max={500} hi={9999} on={own(setMore)} />}
          <Slide label="You win from now on" value={pace} min={0} max={100} dec unit="%" on={own(setPace)} />
          <Slide label="Matches a day" value={day} min={1} max={30} hi={99} on={own(setDay)} />
        </form>
        <Say>{say}</Say>
      </WarRoom>
      <Every {...list} look={look} />
    </div>
  );
}
