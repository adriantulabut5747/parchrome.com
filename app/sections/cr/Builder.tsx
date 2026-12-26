// /clash-royale/deck-builder, "Clean tiles" (Dec 26 2026, Adrian's pick). Data = /cr-cards.json (every card) + /cr-decks.json (the meta, for
// "Decks like yours"). The deck lives in the address: ?deck=<ids>&slots=<0 | 1 evo | 2 hero>&tt=<tower>
// (CR.builderLink writes it: the edit pens on the other pages and share links land here).
// Special slots follow the battle data (cr-decks.json): at most 2 evolutions, at most 2 heroes, 3 special cards in all.
import { useEffect, useMemo, useRef, useState } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import * as CR from './core';
import { blocked, canEvo, canHero, readDeck, withSlot, type Slot } from './deck';
import { Icon } from './icons';
import { cardName, CopyKey, tone, updated, useSaid } from './parts';
import { Pool } from './Pool';
import './lobby.css';
import './decks.css';
import './cards.css';
import './builder.css';
import './phone.css';

type Meta = CR.DeckRow & CR.DeckName & { ids: Set<number>; key: string };
interface Data { byId: Map<number, CR.Card>; pool: CR.Card[]; towers: CR.Card[]; meta: Meta[] | null; day: string }

export function Builder() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [deck, setDeck] = useState<Slot[]>([]);
  const [tower, setTower] = useState<number | undefined>(undefined);
  const [at, setAt] = useState(0); // the deck card whose keys are out (0 = none)
  const [away, setAway] = useState(false); // the deck is off screen
  const [warn, say] = useSaid();
  const [shared, sayShared] = useSaid();
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    let on = true;
    Promise.all([CR.cards(), CR.json<CR.DecksFile>('/cr-decks.json').catch(() => null)])
      .then(([cards, metaFile]) => {
        if (!on) return;
        const { byId } = cards;
        const meta = metaFile ? metaFile.decks.map(d0 => {
          const cs = CR.order(d0.cards, byId);
          return { ...d0, cards: cs, ids: new Set(cs.map(c => c[0])), key: CR.key(cs), ...CR.name(cs, byId) };
        }) : null;
        const at = readDeck(location.search, byId);
        setTower(at.tower ?? cards.towers[0]?.id);
        setDeck(at.deck);
        setData({ byId, pool: cards.cards, towers: cards.towers, meta, day: updated(metaFile || cards) });
      })
      .catch(() => on && setFailed(true));
    return () => { on = false; };
  }, []);

  const byId = data?.byId;
  const ordered = useMemo(() => (byId ? (CR.order(deck, byId) as Slot[]) : []), [deck, byId]);
  const inDeck = useMemo(() => new Set(deck.map(c => c[0])), [deck]);
  const full = deck.length === 8;

  // the address follows the deck
  useEffect(() => {
    if (data) history.replaceState(history.state, '', deck.length ? CR.builderLink(ordered, tower) : location.pathname);
  }, [data, deck, tower]); // eslint-disable-line react-hooks/exhaustive-deps

  // a small copy of the deck follows you while the deck itself is off screen
  useEffect(() => {
    if (!data || !box.current) return;
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, [!!data]); // eslint-disable-line react-hooks/exhaustive-deps
  const back = () => box.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });

  const out = (id: number) => { setDeck(deck.filter(c => c[0] !== id)); setAt(0); };
  const tap = (id: number) => {
    if (inDeck.has(id)) out(id);
    else if (full) say('Your deck is full. Tap one of its cards to take it out.');
    else setDeck([...deck, [id, 0]]);
  };
  const share = () => {
    const url = location.origin + CR.builderLink(ordered, tower);
    if (CR.touch() && navigator.share) return void navigator.share({ title: (full ? CR.name(ordered, byId!).name : 'New deck') + ' on Parchrome', url }).catch(() => {});
    navigator.clipboard?.writeText(url).then(() => sayShared('Link copied'), () => sayShared('Copy failed'));
  };

  const avg = byId ? CR.avgElixir(ordered, byId) : 0;
  const bins = [1, 2, 3, 4, 5, 6, 7].map(n => ordered.filter(([id]) => { const e = byId!.get(id)?.elixir; return e != null && Math.min(7, e) === n; }).length);
  const top = Math.max(1, ...bins);
  const evos = ordered.filter(c => c[1] === 1), heroes = ordered.filter(c => c[1] === 2);
  const slot = (c: Slot | undefined, label: string) => <li><span className={'ry-c' + (c ? '' : ' is-free')}>{c && <img src={CR.img(c[0], c[1])} alt="" width="136" height="200" />}</span><span>{label}<b>{c ? byId!.get(c[0])!.name : 'Free'}</b></span></li>;
  const now = deck.find(c => c[0] === at), card = now && byId!.get(at)!;
  const form = (v: number, label: string) => {
    const why = v && now![1] !== v ? blocked(deck, at, v) : '';
    return <button type="button" key={v} aria-pressed={now![1] === v} disabled={!!why} title={why || undefined} onClick={() => setDeck(withSlot(deck, at, v))}>{label}</button>;
  };

  return (
    <div className="ry rd ph yb">
      <div className="rd-in">
        <PageBanner title="Deck Builder" art="/images/clash-royale/banner-chess.webp">Pick 8 cards, choose your evolutions and heroes, then copy the deck straight into the game.</PageBanner>
        <div className="yb-w">
          <div className="yb-side">
            <article className="yb-deck ry-box" ref={box} aria-label="Your deck">
              <header>
                <div>
                  <h2>{full && data ? CR.name(ordered, byId!).name : 'Your deck'}</h2>
                  <p role="status" className={warn ? 'is-warn' : undefined}>{warn ?? (full ? 'Ready to copy' : deck.length ? `${8 - deck.length} more card${deck.length === 7 ? '' : 's'} to go` : 'Tap 8 cards to add them')}</p>
                </div>
                <button type="button" className="ry-key ry-key--sq" aria-label="Clear the deck" title="Clear the deck" disabled={!deck.length} onClick={() => { setDeck([]); setAt(0); }}><Icon d="bin" /></button>
              </header>
              <ol className="yb-hand">
                {Array.from({ length: 8 }, (_, i) => {
                  const c = ordered[i];
                  if (!c) return <li key={'e' + i}><span className="ry-c is-free" /></li>;
                  const n = cardName(byId!, c[0], c[1]);
                  return (
                    <li key={c[0]}>
                      <button type="button" aria-pressed={at === c[0]} title={n} aria-label={n + ', change it or take it out'} onClick={() => setAt(at === c[0] ? 0 : c[0])}>
                        <span className="ry-c"><img src={CR.img(c[0], c[1])} alt="" width="136" height="200" /></span><i className="yc-e">{byId!.get(c[0])!.elixir ?? '?'}</i>
                      </button>
                    </li>
                  );
                })}
              </ol>
              {card ? (
                <div className="yb-card">
                  <b>{card.name}</b>
                  {canEvo(card) || canHero(card) ? <div className="ry-tabs" role="group" aria-label={card.name}>{form(0, 'Normal')}{canEvo(card) && form(1, 'Evolution')}{canHero(card) && form(2, 'Hero')}</div> : <span>No evolution or hero</span>}
                  <button type="button" className="ry-key ry-key--sm" onClick={() => out(at)}>Take out</button>
                </div>
              ) : <ul className="yb-slots">{slot(evos[0], 'Evolution')}{slot(heroes[0], 'Hero')}{slot(evos[1] || heroes[1], 'Evo or hero')}</ul>}
              <div className="yb-num">
                <dl><div><dt>Average elixir</dt><dd>{deck.length ? avg.toFixed(1) : '0.0'}</dd></div><div title="What the four cheapest cards cost together"><dt>Four card cycle</dt><dd>{deck.length > 3 ? CR.cycle(ordered, byId!) : 0}</dd></div></dl>
                <ol className="yb-curve" aria-label="Cards at each cost">{bins.map((n, i) => <li key={i} aria-label={`${i + 1}${i === 6 ? ' or more' : ''} elixir: ${n}`}><i style={{ height: (n / top) * 100 + '%' }} /><span>{i === 6 ? '7+' : i + 1}</span></li>)}</ol>
              </div>
              <div className="yb-tow" role="radiogroup" aria-label="Tower troop">
                <span>Tower troop<b>{tower ? byId?.get(tower)?.name : '\u00a0'}</b></span>
                {data?.towers.map(t => <button key={t.id} type="button" role="radio" aria-checked={t.id === tower} title={t.name} aria-label={t.name} onClick={() => setTower(t.id)}><span className="ry-c"><img src={CR.img(t.id)} alt="" width="136" height="200" /></span></button>)}
              </div>
              <footer>
                {full ? <CopyKey className="ry-key ry-key--red" deck={ordered} tower={tower}>Copy deck</CopyKey> : <button type="button" className="ry-key ry-key--red" disabled>Copy deck</button>}
                <button type="button" className="ry-key" disabled={!deck.length} onClick={share}><Icon d="share" />{shared ?? 'Share'}</button>
                <a className="ry-key" href={CR.builderLink(ordered, tower).replace('deck-builder', 'deck-check')} aria-disabled={!deck.length}>Check it</a>
              </footer>
            </article>
            {data && <Like data={data} ordered={ordered} onLoad={d => { setDeck(d.cards.map(c => [c[0], c[1] || 0])); setTower(d.tower || tower); setAt(0); back(); }} />}
          </div>
          {failed ? <p className="ry-fail">The cards did not load. Refresh the page to try again.</p> : <Pool cards={data?.pool} picked={inDeck} onTap={tap} />}
        </div>
        <button type="button" className={'yb-dock' + (away && deck.length ? '' : ' is-off')} aria-label="Back to your deck" tabIndex={away ? 0 : -1} onClick={back}>
          <span>{Array.from({ length: 8 }, (_, i) => <span key={i} className={'ry-c' + (ordered[i] ? '' : ' is-free')}>{ordered[i] && <img src={CR.img(...(ordered[i] as [number, number]))} alt="" width="136" height="200" />}</span>)}</span>
          <b>{deck.length}/8</b>
        </button>
      </div>
    </div>
  );
}

/** This exact deck's numbers, else the top decks that share the most cards with it. */
function Like({ data, ordered, onLoad }: { data: Data; ordered: Slot[]; onLoad: (d: Meta) => void }) {
  const { meta, day } = data, n = ordered.length;
  if (!meta) return <article className="yb-like ry-box"><h2>Top decks</h2><p>The top decks did not load. Refresh the page to see them.</p></article>;
  const key = CR.key(ordered), exact = n === 8 ? meta.find(d => d.key === key) : undefined;
  const same = (d: Meta) => ordered.filter(c => d.ids.has(c[0])).length;
  const rows = meta.map(d => ({ d, n: same(d) })).filter(r => r.d !== exact && (!n || r.n >= Math.min(3, n))).sort((a, b) => b.n - a.n || b.d.games - a.d.games).slice(0, 4);
  return (
    <article className="yb-like ry-box">
      <h2>{exact ? 'The top 1,000 play this deck' : n ? 'Decks like yours' : 'Start from a top deck'}</h2>
      <p>
        {exact ? <>It has a <b className={tone(exact.winRate)}>{exact.winRate.toFixed(1)}%</b> win rate in {CR.num(exact.games)} games, {day}.</>
          : !n ? `The most played decks, ${day}. Tap one to load it.` : rows.length ? 'Tap one to load it.' : 'No top deck shares 3 of these cards.'}
      </p>
      <ul>
        {rows.map(({ d, n: k }) => (
          <li key={d.key}>
            <button type="button" onClick={() => onLoad(d)}>
              <b>{d.name}</b><strong className={tone(d.winRate)}>{d.winRate.toFixed(1)}%</strong>
              <span>{n ? `${k} of 8 cards the same` : `${CR.num(d.games)} games`}</span>
              <span className="ry-hand">{d.cards.map(([id, e]) => <span key={id} className={'ry-c' + (n && !ordered.some(c => c[0] === id) ? ' is-new' : '')}><img src={CR.img(id, e)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span>)}</span>
            </button>
          </li>
        ))}
      </ul>
    </article>
  );
}
