// /clash-royale/deck-roulette (Dec 26 2026): eight reels stop on a real deck of the top 1,000 (cr-decks.json), one tap copies it.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import { calm } from '~/shell/seen';
import * as CR from './core';
import { Fig } from './figures';
import { Icon } from './icons';
import { cardName, CopyKey, Tabs, tone, updated } from './parts';
import './lobby.css';
import './decks.css';
import './tools.css';
import './phone.css';

type Row = CR.DeckRow & CR.DeckName & { key: string; avg: number };
interface Data { byId: Map<number, CR.Card>; decks: Row[]; ids: number[]; day: string }
const STYLES: [string, string][] = [['', 'Any'], ...CR.STYLES];
const TURNS = 9; // cards that rush past before a reel stops
const stop = (i: number) => 900 + i * 170; // ms until reel i stands still
const some = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export function DeckRoulette() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [style, setStyle] = useState('');
  const [spin, setSpin] = useState<{ n: number; deck: Row; reels: number[][] } | null>(null);
  const [done, setDone] = useState(false);
  const [past, setPast] = useState<Row[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    let on = true;
    Promise.all([CR.cards(), CR.json<CR.DecksFile>('/cr-decks.json')]).then(([{ byId, cards }, file]) => {
      if (!on) return;
      const decks = file.decks.map(d => { const cs = CR.order(d.cards, byId); return { ...d, cards: cs, ...CR.name(cs, byId), key: CR.key(cs), avg: CR.avgElixir(cs, byId) }; });
      setData({ byId, decks, ids: cards.map(c => c.id), day: updated(file) });
    }).catch(() => on && setFailed(true));
    return () => { on = false; clearTimeout(timer.current); };
  }, []);

  const pool = useMemo(() => data?.decks.filter(d => !style || d.style === style) || [], [data, style]);
  const show = (deck: Row, roll: boolean) => {
    if (spin && done && spin.deck !== deck) setPast([spin.deck, ...past.filter(d => d !== spin.deck && d !== deck)].slice(0, 5));
    clearTimeout(timer.current);
    const go = roll && !calm();
    setSpin({ n: (spin?.n || 0) + 1, deck, reels: go ? deck.cards.map(() => Array.from({ length: TURNS }, () => some(data!.ids))) : [] });
    setDone(!go);
    if (go) timer.current = setTimeout(() => setDone(true), stop(7) + 80);
  };
  const roll = () => { const next = pool.filter(d => d !== spin?.deck); show(some(next.length ? next : pool), true); };
  const d = spin?.deck, byId = data?.byId;

  return (
    <div className="ry rd ph yt">
      <div className="rd-in">
        <PageBanner title="Deck Roulette" art={<div className="pb-art yt-row">{[26000021, 26000107, 28000004, 26000085, 26000003].map(id => <Fig key={id} id={id} />)}</div>}>
          Spin for a deck and play whatever comes up. All of them are real{data ? `: the ${data.decks.length} decks the top 1,000 played most, ${data.day}` : ' decks from the top 1,000'}.
        </PageBanner>
        {failed ? <p className="ry-fail yt-top">The decks did not load. Refresh the page to try again.</p> : (
          <section className="yt-wheel ry-box yt-top" aria-label="Deck Roulette">
            <Tabs className="yt-styles" label="Playstyle" items={STYLES} value={style} on={setStyle} />
            <ol className="yt-reels" aria-hidden={!done}>
              {Array.from({ length: 8 }, (_, i) => {
                const c = d?.cards[i], n = c && byId ? cardName(byId, c[0], c[1]) : '';
                return (
                  <li key={i} className={done ? 'is-done' : undefined}>
                    {c ? (
                      <div key={spin!.n} style={{ '--ms': stop(i) + 'ms', '--n': spin!.reels[i]?.length || 0 } as CSSProperties}>
                        {spin!.reels[i]?.map((id, k) => <span key={k} className="ry-c"><img src={CR.img(id)} alt="" width="136" height="200" /></span>)}
                        <a className="ry-c" href={CR.u('/clash-royale/cards?card=' + c[0])} title={done ? n : undefined} aria-label={n} tabIndex={done ? 0 : -1}><img src={CR.img(c[0], c[1])} alt="" width="136" height="200" /></a>
                      </div>
                    ) : <b aria-hidden="true">?</b>}
                  </li>
                );
              })}
            </ol>
            <div className="yt-out">
              {done && d ? <Fig key={d.key} id={d.wincon} className="yt-fig" /> : <span className="yt-fig"><img src={CR.u('/images/clash-royale/nav/deck-roulette.webp')} alt="" width="96" height="96" /></span>}
              <div aria-live="polite">
                <h2>{done && d ? d.name : spin ? 'Spinning' : 'Your next deck'}</h2>
                <p>{done && d ? <><b className={tone(d.winRate)}>{d.winRate.toFixed(1)}%</b> wins in {CR.num(d.games)} games, {d.avg.toFixed(1)} elixir</> : pool.length ? `${pool.length} deck${pool.length > 1 ? 's' : ''} on the reels` : data ? 'No top deck has this playstyle' : '\u00a0'}</p>
              </div>
              <div className="yt-keys">
                <button type="button" className="ry-key ry-key--red" disabled={!pool.length || (!!spin && !done)} onClick={roll}>{spin ? 'Spin again' : 'Spin'}</button>
                {d && <><CopyKey className={'ry-key' + (done ? '' : ' is-off')} deck={d.cards} tower={d.tower}><Icon d="copy" />Copy</CopyKey>
                  <a className={'ry-key' + (done ? '' : ' is-off')} href={CR.builderLink(d.cards, d.tower)}><Icon d="pen" />Edit</a></>}
              </div>
            </div>
          </section>
        )}
        {past.length > 0 && (
          <section className="yt-past" aria-labelledby="ytPast">
            <h2 id="ytPast">The ones before</h2>
            <ul>{past.map(p => <li key={p.key}><button type="button" className="ry-box" onClick={() => show(p, false)}><b>{p.name}</b><strong className={tone(p.winRate)}>{p.winRate.toFixed(1)}%</strong><span className="ry-hand">{p.cards.map(([id, e]) => <span key={id} className="ry-c"><img src={CR.img(id, e)} alt="" width="136" height="200" /></span>)}</span></button></li>)}</ul>
          </section>
        )}
      </div>
    </div>
  );
}
