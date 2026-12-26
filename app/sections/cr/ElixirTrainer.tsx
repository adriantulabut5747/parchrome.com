// /clash-royale/elixir-trainer (Dec 26 2026): one card at a time, tap what it costs. A right answer lights the card on the wall below,
// a wrong one brings it back after three others (queue.ts). What you know is kept in this browser.
import { useEffect, useRef, useState } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import { calm } from '~/shell/seen';
import { useBest } from '~/sections/home/play/bits';
import { shuffled } from '~/sections/home/play/rules';
import * as CR from './core';
import { Fig } from './figures';
import { after } from './queue';
import './lobby.css';
import './decks.css';
import './cards.css';
import './tools.css';
import './phone.css';

type Cost = CR.Card & { elixir: number };
const KEY = 'pc-cr-elixir';
const known = (): number[] => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.map(Number) : []; } catch { return []; } };

export function ElixirTrainer() {
  const [cards, setCards] = useState<Cost[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [queue, setQueue] = useState<number[]>([]);
  const [mine, setMine] = useState<number>();
  const [run, setRun] = useState(0);
  const [best, tell] = useBest('pc-cr-elixir-best');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    let on = true;
    CR.cards().then(f => {
      if (!on) return;
      const list = f.cards.filter((c): c is Cost => c.elixir != null).sort((a, b) => a.elixir - b.elixir || a.name.localeCompare(b.name)), old = new Set(known());
      setCards(list); setDone(new Set(list.filter(c => old.has(c.id)).map(c => c.id))); setQueue(shuffled(list.filter(c => !old.has(c.id)).map(c => c.id)));
    }).catch(() => on && setFailed(true));
    return () => { on = false; clearTimeout(timer.current); };
  }, []);

  const card = cards?.find(c => c.id === queue[0]), right = mine !== undefined && mine === card?.elixir;
  const keep = (s: Set<number>) => { setDone(s); try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch { /* private mode: it lasts for this visit */ } };
  const say = (n: number) => {
    if (!card || mine !== undefined) return;
    const ok = n === card.elixir, r = ok ? run + 1 : 0;
    setMine(n); setRun(r); tell(r);
    if (ok) keep(new Set(done).add(card.id));
    timer.current = setTimeout(() => { setQueue(q => after(q, ok)); setMine(undefined); }, ok ? 650 : 1700);
  };
  const again = () => { clearTimeout(timer.current); setMine(undefined); setRun(0); keep(new Set()); setQueue(shuffled(cards!.map(c => c.id))); };
  const press = useRef(say);
  press.current = say;
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !(e.target as Element).closest?.('input, textarea, select, [contenteditable]')) press.current(+e.key); };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, []);
  // the next pictures are ready before they are asked
  useEffect(() => { queue.slice(1, 4).forEach(id => { new Image().src = CR.img(id); }); }, [queue]);

  const all = cards?.length || 0;
  return (
    <div className="ry rd ph yt">
      <div className="rd-in">
        <PageBanner title="Elixir Trainer" art={<div className="pb-art yt-golem"><Fig id={26000067} /></div>}>Learn what every card costs, so you always know how much elixir they have left.</PageBanner>
        {failed ? <p className="ry-fail yt-top">The cards did not load. Refresh the page to try again.</p> : <>
          <section className={'yt-game ry-box yt-top' + (mine === undefined ? '' : right ? ' is-right' : ' is-wrong')} aria-label="Elixir Trainer">
            <div className="yt-card">{card ? <span key={card.id + '-' + done.size} className={'ry-c' + (calm() ? '' : ' is-in')}><img src={CR.img(card.id)} alt="" width="136" height="200" /></span> : <span className="ry-c" />}</div>
            <div className="yt-ask">
              <h2>{card ? card.name : all && !queue.length ? 'You know every card' : '\u00a0'}</h2>
              <p role="status">{!card ? (all && !queue.length ? `All ${all} of them. Start over to do it again.` : '\u00a0') : mine === undefined ? 'What does it cost?' : right ? 'Right' : `It costs ${card.elixir}. It comes back in a moment.`}</p>
              <dl><div><dt>In a row</dt><dd>{run}</dd></div><div><dt>Your best</dt><dd>{best}</dd></div><div><dt>Learned</dt><dd>{done.size}<small> of {all || 122}</small></dd></div></dl>
            </div>
            {card || !all ? (
              <div className="yt-pad" role="group" aria-label="Elixir">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => <button key={n} type="button" className="ry-key" data-is={mine === undefined || !card ? undefined : n === card.elixir ? 'yes' : n === mine ? 'no' : undefined} aria-label={n + ' elixir'} onClick={() => say(n)}>{n}</button>)}
              </div>
            ) : <button type="button" className="ry-key ry-key--red yt-again" onClick={again}>Start over</button>}
            <span className="yt-bar" aria-hidden="true"><u style={{ width: all ? (done.size / all) * 100 + '%' : 0 }} /></span>
          </section>
          <section className="yt-wall" aria-labelledby="ytWall">
            <header><h2 id="ytWall">Your cards</h2>{done.size > 0 && queue.length > 0 && <button type="button" className="ry-key ry-key--sm" onClick={again}>Start over</button>}</header>
            <p>A card lights up once you know its cost.</p>
            <ul>{cards?.map(c => { const on = done.has(c.id); return <li key={c.id} className={on ? 'is-on' : undefined} title={on ? `${c.name}, ${c.elixir} elixir` : c.name}><span className="ry-c"><img src={CR.img(c.id)} alt={on ? `${c.name}, ${c.elixir} elixir` : c.name + ', not learned yet'} width="136" height="200" loading="lazy" decoding="async" /></span>{on && <i className="yc-e">{c.elixir}</i>}</li>; })}</ul>
          </section>
        </>}
      </div>
    </div>
  );
}
