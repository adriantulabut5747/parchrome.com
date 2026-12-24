// Clash Royale's most useful habit: counting the other player's elixir. Cards land one after another, you say what they cost
// together. Every two right answers add a card.
import { useEffect, useState } from 'react';
import { withBase as u } from '~/shell/paths';
import { cards as loadCards, img, type Card } from '../../cr/core';
import { still, Streak, useBest } from './bits';
import { handSize, shuffled, totals } from './rules';

type Cost = Card & { elixir: number };
const sum = (list: Cost[]) => list.reduce((n, c) => n + c.elixir, 0);

export default function Elixir() {
  const [all, setAll] = useState<Cost[] | null>(), [hand, setHand] = useState<Cost[]>([]), [out, setOut] = useState(0), [mine, setMine] = useState<number>();
  const [run, setRun] = useState(0), [best, tell] = useBest('pc-home-elixir'), [ask, setAsk] = useState<number[]>([]);
  const deal = (from: Cost[], n: number, laid = 0) => {
    const list = shuffled(from).slice(0, n);
    list.forEach(c => { new Image().src = img(c.id); });
    setHand(list); setAsk(totals(sum(list))); setMine(undefined); setOut(laid);
  };
  useEffect(() => {
    let on = true;
    loadCards().then(d => { if (!on) return; const l = d.cards.filter((c): c is Cost => c.elixir != null); setAll(l); deal(l, 3, 3); } /* the first hand is on the table already */, () => on && setAll(null));
    return () => { on = false; };
  }, []);
  useEffect(() => {
    if (out >= hand.length) return;
    const t = setTimeout(() => setOut(out + 1), still() ? 0 : out ? 620 : 250);
    return () => clearTimeout(t);
  }, [out, hand]);
  if (all === null) return <p className="hq-lost">The cards didn't load. Reload the page to try again.</p>;
  const right = sum(hand), done = mine !== undefined, ready = !!hand.length && out >= hand.length;
  const say = (n: number) => { if (done || !ready) return; setMine(n); const r = n === right ? run + 1 : 0; setRun(r); tell(r); };
  return (
    <div className={'hq-elixir' + (hand.length ? '' : ' is-wait')}>
      <img className="hq-arena" src={u('/images/clash-royale/banner-battle.webp')} alt="" width={1800} height={1013} />
      <ul className="hq-hand" data-n={hand.length}>
        {hand.map((c, i) => (
          <li key={c.id} className={i < out ? 'is-out' : ''}>
            {i < out ? <img src={img(c.id)} alt={c.name} width={136} height={200} /> : <i />}
            <small>{i < out ? c.name : '\u00a0'}</small>
            {done && <b className="hq-drop hh-num" aria-label={c.elixir + ' elixir'}>{c.elixir}</b>}
          </li>
        ))}
      </ul>
      <div className="hq-ask" aria-live="polite">
        <h3>{!done ? 'How much elixir did they spend?' : mine === right ? `Right, ${right} elixir.` : `It was ${right}, not ${mine}.`}</h3>
        {done ? <><p>{hand.map(c => c.elixir).join(' + ')} = {right}. {mine === right ? 'Track this in a match and you know when they can’t defend.' : 'The streak starts over.'}</p><button type="button" className="hh-key is-red" onClick={() => deal(all!, handSize(run))}>Next round</button></>
          : <div className="hq-nums">{ask.map(n => <button key={n} type="button" className="hh-key hh-num" disabled={!ready} onClick={() => say(n)}>{n}</button>)}</div>}
        <Streak now={run} best={best} />
      </div>
    </div>
  );
}
