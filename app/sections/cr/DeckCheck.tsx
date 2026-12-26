// /clash-royale/deck-check (Dec 26 2026): what your deck has and what it is missing, each line measured against the top decks (check.ts).
// The deck lives in the address like the Deck Builder's (?deck=&slots=&tt=), or comes from a link pasted from the game.
import { useEffect, useMemo, useState } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import champs from './art/champs.webp';
import { check } from './check';
import * as CR from './core';
import { readDeck, type Slot } from './deck';
import { Icon } from './icons';
import { cardName, updated, useSaid } from './parts';
import { Pool } from './Pool';
import './lobby.css';
import './decks.css';
import './cards.css';
import './builder.css';
import './tools.css';
import './phone.css';

interface Data { cards: CR.CardsFile; decks: CR.DecksFile }
const link = (deck: CR.Deck, tower?: number) => CR.builderLink(deck, tower).replace('deck-builder', 'deck-check');

export function DeckCheck() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [deck, setDeck] = useState<Slot[]>([]);
  const [tower, setTower] = useState<number>();
  const [paste, setPaste] = useState('');
  const [warn, say] = useSaid();
  const [fullAt, sayFull] = useSaid(); // the line whose card you tapped with 8 cards in already

  useEffect(() => {
    let on = true;
    Promise.all([CR.cards(), CR.json<CR.DecksFile>('/cr-decks.json')]).then(([cards, decks]) => {
      if (!on) return;
      const at = readDeck(location.search, cards.byId);
      setDeck(at.deck); setTower(at.tower); setData({ cards, decks });
    }).catch(() => on && setFailed(true));
    return () => { on = false; };
  }, []);

  const byId = data?.cards.byId, n = deck.length, full = n === 8;
  const ordered = useMemo(() => (byId ? CR.order(deck, byId) : []), [deck, byId]);
  const inDeck = useMemo(() => new Set(deck.map(c => c[0])), [deck]);
  const list = useMemo(() => (data ? check(deck.map(c => c[0]), data.cards.byId, data.decks.decks.map(d => d.cards)) : []), [deck, data]);
  const range = useMemo(() => { const a = data?.decks.decks.map(d => CR.avgElixir(d.cards, data.cards.byId)) || [0]; return [Math.min(...a), Math.max(...a)].map(x => x.toFixed(1)); }, [data]);
  useEffect(() => { if (data) history.replaceState(history.state, '', n ? link(ordered, tower) : location.pathname); }, [data, deck, tower]); // eslint-disable-line react-hooks/exhaustive-deps

  const tap = (id: number, need = '') => {
    if (inDeck.has(id)) setDeck(deck.filter(c => c[0] !== id));
    else if (full) { sayFull(need); say('Your deck is full. Tap one of its cards to take it out.'); }
    else setDeck([...deck, [id, 0]]);
  };
  const onPaste = (text: string) => {
    const got = byId && readDeck(text, byId);
    if (got?.deck.length) { setDeck(got.deck); setTower(got.tower); setPaste(''); } else setPaste(text);
  };
  const missing = list.filter(r => r.must && !r.ok).length, tops = data?.decks.decks.length;

  return (
    <div className="ry rd ph yb yt">
      <div className="rd-in">
        <PageBanner title="Deck Check" art={<div className="pb-art yt-champs"><img src={champs} alt="" width="800" height="653" decoding="async" fetchPriority="high" /></div>}>
          Put your deck in and see what it is missing. Every line is measured on the {tops ?? ''} decks the top 1,000 played most{data ? ', ' + updated(data.decks) : ''}.
        </PageBanner>
        {failed ? <p className="ry-fail yt-top">The cards did not load. Refresh the page to try again.</p> : (
          <div className="yb-w yt-w">
            <article className="yb-deck yt-deck ry-box" aria-label="Your deck">
              <header>
                <div>
                  <h2>{full && data ? CR.name(ordered, byId!).name : 'Your deck'}</h2>
                  <p role="status" className={warn ? 'is-warn' : undefined}>{warn ?? (full ? 'Tap a card to take it out' : n ? `${8 - n} more card${n === 7 ? '' : 's'} to go` : 'Tap 8 cards, or paste a deck')}</p>
                </div>
                <button type="button" className="ry-key ry-key--sq" aria-label="Clear the deck" title="Clear the deck" disabled={!n} onClick={() => setDeck([])}><Icon d="bin" /></button>
              </header>
              <ol className="yb-hand">
                {Array.from({ length: 8 }, (_, i) => {
                  const c = ordered[i];
                  if (!c) return <li key={'e' + i}><span className="ry-c is-free" /></li>;
                  const name = cardName(byId!, c[0], c[1]);
                  return <li key={c[0]}><button type="button" title={name} aria-label={`Take out ${name}`} onClick={() => tap(c[0])}><span className="ry-c"><img src={CR.img(c[0], c[1])} alt="" width="136" height="200" /></span><i className="yc-e">{byId!.get(c[0])!.elixir ?? '?'}</i></button></li>;
                })}
              </ol>
              <label className="ry-field yt-paste"><input value={paste} onChange={e => onPaste(e.target.value)} placeholder="Paste a deck link from the game" aria-label="Paste a deck link from the game" autoComplete="off" spellCheck="false" /></label>
              {paste && <p className="yt-bad">That is not a deck link. A deck link starts with link.clashroyale.com and has the cards in it.</p>}
              {n > 0 && <a className="ry-key yt-edit" href={CR.builderLink(ordered, tower)}><Icon d="pen" />Edit in the Deck Builder</a>}
            </article>

            <section className="yt-res ry-box" aria-labelledby="ytRes">
              <header>
                <h2 id="ytRes" aria-live="polite">{!full ? 'What a deck needs' : missing ? `${missing} thing${missing > 1 ? 's' : ''} missing` : 'Nothing is missing'}</h2>
                <p>{n ? <>It costs <b>{CR.avgElixir(ordered, byId!).toFixed(1)}</b> elixir on average. The top decks run from {range[0]} to {range[1]}.</> : 'Tap a card on any line to start with it.'}</p>
              </header>
              <ul>
                {(list.length ? list : Array.from({ length: 8 }, () => null)).map((r, i) => r ? (
                  <li key={r.need.key} className={r.ok ? 'is-ok' : r.must && full ? 'is-bad' : undefined}>
                    <i className="yt-mark"><Icon d={r.ok ? 'check' : full && r.must ? 'close' : 'dot'} /></i>
                    <div>
                      <h3>{r.need.name}{!r.must && <span>Optional</span>}</h3>
                      <p>{fullAt === r.need.key ? <b>Take a card out first.</b> : <>{!r.ok && r.need.why + ' '}{r.share > 0.99 ? `All ${tops} top decks have ${r.need.count > 1 ? 'them' : 'one'}.` : `${Math.round(r.share * tops!)} of the ${tops} top decks have one.`}</>}</p>
                    </div>
                    <ul aria-label={r.ok ? 'In your deck' : 'Cards that bring it'}>
                      {(r.ok ? r.mine : [...r.mine, ...r.tips].slice(0, 5)).map(c => {
                        const on = inDeck.has(c.id);
                        return <li key={c.id}>{on ? <span className="ry-c" title={c.name}><img src={CR.img(c.id)} alt={c.name} width="136" height="200" /></span> : <button type="button" title={'Add ' + c.name} aria-label={'Add ' + c.name} onClick={() => tap(c.id, r.need.key)}><span className="ry-c"><img src={CR.img(c.id)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span></button>}</li>;
                      })}
                    </ul>
                  </li>
                ) : <li key={i} aria-hidden="true"><i className="yt-mark" /><div><h3>{'\u00a0'}</h3><p>{'\u00a0'}</p></div></li>)}
              </ul>
            </section>
            <Pool cards={data?.cards.cards} picked={inDeck} onTap={tap} />
          </div>
        )}
      </div>
    </div>
  );
}
