// The lobby's three quick tools share one war room: the tab says what the board shows and what the ten lamps mean. The pages they link to have the rest.
import { useState, type ReactNode } from 'react';
import { MYTHIC, TOP } from './calc';
import { Bar, RankPick, Slide } from './Calcs';
import { H, LANES, plays, type Lane } from './data';
import { Arrow, calm, LaneIco, Say, Tabs, toolLink } from './parts';
import { any, card, laneName, One, useChase, word } from './RoulettePage';
import { aimFrom, full, Medal, starText } from './StarPage';
import { burning, Lamps, Out, WarRoom } from './WarRoom';
import { winText } from './WinRatePage';
import './quick.css';

type Tool = 'hr' | 'wr' | 'st'; // `hr` and `st` are also the classes roulette.css and stars.css go by
const ANY = 'All', PAGE: Record<Tool, [string, string]> = { hr: ['hero-roulette', 'Roll a whole team'], wr: ['win-rate-calculator', 'See every win rate'], st: ['star-calculator', 'See every rank'] };

export function QuickTools({ start }: { start: number }) {
  const [tool, setTool] = useState<Tool>('hr'), [near, setNear] = useState(-1);
  const [want, setWant] = useState(ANY), [c, setC] = useState(() => card(start, H[start].l[0])), [rolled, setRolled] = useState(false), chase = useChase(c.spin);
  const [m, setM] = useState(400), [now, setNow] = useState(48), [goal, setGoal] = useState(55), [pace, setPace] = useState(100);
  const [from, setFrom] = useState(64), [to, setTo] = useState(MYTHIC), [rate, setRate] = useState(54);

  const pool = H.map((_, i) => i).filter(i => i !== c.hero && plays(i, want));
  const roll = () => { if (c.spin) return; const i = any(pool); setRolled(true); setC({ ...card(i, want === ANY ? H[i].l[0] : (want as Lane), true), spin: !calm() }); };
  const land = () => setC(x => ({ ...x, spin: false }));
  const stand = (n: number) => { setFrom(n); setTo(aimFrom(n, to)); };

  const hr = tool === 'hr', [wins, setWins] = tool === 'wr' ? [pace, setPace] : [rate, setRate];
  const [big, name, line] = tool === 'wr' ? winText(m, Math.round((m * now) / 100), goal, pace) : starText(from, to, rate);
  // all three forms lie in one place, so the box keeps its size when the tab changes
  const form = (k: Tool, label: string, rows: ReactNode) => <form key={k} className={'qt-form' + (k === tool ? ' is-on' : '')} aria-label={label} onSubmit={e => { e.preventDefault(); if (k === 'hr') roll(); }}>{rows}</form>;
  return (
    <div className={'lw qt ' + tool}>
      <WarRoom id="try" title="Quick tools." sub="Roll a hero, or count the matches to your next goal." lamps={hr ? chase : burning(wins / 10, near)} board={hr
        ? <><One c={c} pool={pool} done={land} /><p className="sr" aria-live="polite">{!rolled || c.spin ? '' : `${H[c.hero].n}, ${laneName(c.lane)}`}</p></>
        : <><Lamps wins={wins / 10} on={k => setWins(k * 10)} near={setNear} />{tool === 'st' && <Medal star={from} />}<Out big={big} name={name}>{line}</Out>{tool === 'st' && <Medal star={to} end />}</>}>
        <div className="qt-box mb-box">
          <Tabs label="Tool" items={[['hr', 'Roulette'], ['wr', 'Win rate'], ['st', 'Stars']]} value={tool} on={setTool} />
          <div className="qt-forms">
            {form('hr', 'What to roll', <>
              <div className="qt-lanes" role="group" aria-label="Lane">{[ANY, ...LANES.map(l => l.k)].map(k => <button key={k} type="button" aria-pressed={k === want} onClick={() => setWant(k)}>{k === ANY ? 'Any lane' : <><LaneIco n={k} />{k}</>}</button>)}</div>
              <button type="submit" className="mb-key mb-key--red" aria-disabled={c.spin}>{c.spin ? 'Rolling' : 'Roll a hero'}</button>
            </>)}
            {form('wr', 'Your win rate', <>
              <Slide label="Matches played" value={m} min={10} max={5000} lo={1} hi={99999} step={10} on={setM} />
              <Slide label="Win rate now" value={now} min={20} max={90} lo={0} hi={100} dec unit="%" on={setNow} />
              <Slide label="Win rate you want" value={goal} min={20} max={95} lo={1} hi={99} dec unit="%" on={setGoal} />
              <Slide label="Wins from now on" value={pace} min={0} max={100} dec unit="%" on={setPace} />
            </>)}
            {form('st', 'Your rank', <>
              <div className="st-pick"><span>Your rank</span><RankPick label="Your rank" value={from} on={stand} /><Bar label="Your rank" value={from} min={0} max={TOP} text={full(from)} on={stand} /></div>
              <div className="st-pick st-pick--goal"><span>The rank you want</span><RankPick label="The rank you want" value={to} on={setTo} /></div>
              <Slide label="You win" value={rate} min={0} max={100} dec unit="%" on={setRate} />
            </>)}
          </div>
          <a className="qt-more" href={toolLink(PAGE[tool][0])}>{PAGE[tool][1]}<Arrow /></a>
        </div>
        <Say>{hr ? (c.spin ? 'Wait for it...' : word(c)) : 'The lit lamps are your wins in the next ten matches. Tap them to change that.'}</Say>
      </WarRoom>
    </div>
  );
}
