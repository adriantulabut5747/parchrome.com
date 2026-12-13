// /clash-royale/deck-builder (Oct 31 2026). Data = /cr-cards.json (every card) + /cr-decks.json (the meta, for
// "In our data" / "Decks like yours"). The deck lives in the address: ?deck=<ids>&slots=<0 | 1 evo | 2 hero>&tt=<tower>
// (CR.builderLink writes it: the Decks page's edit pen and share links land here).
// Special slots follow the battle data (cr-decks.json): at most 2 evolutions, at most 2 heroes, 3 special cards in all.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import * as CR from './core';
import { CardImg, useSaid } from './parts';

const MAX_EVO = 2;
const MAX_HERO = 2;
const MAX_SPECIAL = 3;
const TOWERS = 159000000;
const TYPES: [string, string][] = [['', 'All'], ['troop', 'Troops'], ['spell', 'Spells'], ['building', 'Buildings']];
const COSTS: [string, string][] = [['', 'Any'], ['1-2', '1-2'], ['3', '3'], ['4', '4'], ['5', '5'], ['6-99', '6+']];
const canEvo = (c: CR.Card) => ((c.evo || 0) & 1) === 1;
const canHero = (c: CR.Card) => ((c.evo || 0) & 2) === 2;
type Slot = [number, number];
type Meta = CR.DeckRow & CR.DeckName & { ids: Set<number>; key: string };
interface Data { byId: Map<number, CR.Card>; pool: CR.Card[]; towers: CR.Card[]; meta: Meta[] | null }

// why a card can't take a slot right now ('' = it can)
function blocked(deck: Slot[], id: number, slot: number) {
  const s = deck.filter(c => c[0] !== id);
  const evo = s.filter(c => c[1] === 1).length;
  const hero = s.filter(c => c[1] === 2).length;
  if (evo + hero >= MAX_SPECIAL) return 'All 3 special slots are taken';
  if (slot === 1 && evo >= MAX_EVO) return 'Both evolution slots are taken';
  if (slot === 2 && hero >= MAX_HERO) return 'Both hero slots are taken';
  return '';
}
const withSlot = (deck: Slot[], id: number, slot: number): Slot[] => {
  const s = slot && blocked(deck, id, slot) ? 0 : slot;
  return deck.map(c => (c[0] === id ? [id, s] : c));
};

export function Builder() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [deck, setDeck] = useState<Slot[]>([]);
  const [tower, setTower] = useState<number | undefined>(undefined);
  const [find, setFind] = useState('');
  const q = find.trim().toLowerCase();
  const [type, setType] = useState('');
  const [cost, setCost] = useState('');
  const [warn, setWarn] = useState<string | null>(null);
  const [popFor, setPopFor] = useState<{ id: number; rect: DOMRect } | null>(null);
  // the menu's last contents stay in it while it's shut (as the old page left them), built from the deck as it was when it opened
  const [lastPop, setLastPop] = useState<{ id: number; deck: Slot[] } | null>(null);
  const [dockHidden, setDockHidden] = useState(true);
  const [copySaid, sayCopy] = useSaid();
  const [shareSaid, setShareSaid] = useState('Share');
  const deckBox = useRef<HTMLElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const warnT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const shareT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const ready = useRef(false);

  useEffect(() => {
    let on = true;
    Promise.all([CR.cards(), CR.json<CR.DecksFile>('/cr-decks.json').catch(() => null)])
      .then(([cards, metaFile]) => {
        if (!on) return;
        const { byId } = cards;
        const pool = cards.cards.filter(c => c.id < TOWERS).sort((a, b) => (a.elixir ?? 99) - (b.elixir ?? 99) || a.name.localeCompare(b.name));
        const meta = metaFile ? metaFile.decks.map(d0 => {
          const cs = CR.order(d0.cards, byId);
          return { ...d0, cards: cs, ids: new Set(cs.map(c => c[0])), key: CR.key(cs), ...CR.name(cs, byId) };
        }) : null;
        // ---- state from the address (every value checked: it comes from a link) ----
        const url = new URL(location.href);
        const list = (k: string) => (url.searchParams.get(k) || '').split(/[,;]/).filter(Boolean).map(Number);
        let d: Slot[] = [];
        const slots = list('slots');
        list('deck').forEach((id, i) => {
          const c = byId.get(id);
          if (!c || id >= TOWERS || d.length >= 8 || d.some(x => x[0] === id)) return;
          d.push([id, 0]);
          d = withSlot(d, id, slots[i] === 1 && canEvo(c) ? 1 : slots[i] === 2 && canHero(c) ? 2 : 0);
        });
        const tt = +(url.searchParams.get('tt') || 0);
        setTower(cards.towers.some(t => t.id === tt) ? tt : cards.towers[0]?.id);
        setDeck(d);
        setData({ byId, pool, towers: cards.towers, meta });
      })
      .catch(() => on && setFailed(true));
    return () => { on = false; clearTimeout(warnT.current); clearTimeout(shareT.current); };
  }, []);

  const byId = data?.byId;
  const ordered = byId ? (CR.order(deck, byId) as Slot[]) : [];
  const full = deck.length === 8;

  // the address follows the deck
  useEffect(() => {
    if (!data) return;
    ready.current = true;
    history.replaceState(history.state, '', deck.length ? CR.builderLink(ordered, tower) : location.pathname);
  }, [data, deck, tower]); // eslint-disable-line react-hooks/exhaustive-deps

  // phones: your deck docked above the bottom bar while the deck box is off screen
  useEffect(() => {
    if (!data || !deckBox.current) return;
    const io = new IntersectionObserver(([e]) => setDockHidden(e.isIntersecting || !matchMedia('(max-width: 1100px)').matches));
    io.observe(deckBox.current);
    return () => io.disconnect();
  }, [!!data]); // eslint-disable-line react-hooks/exhaustive-deps

  // a deck card's menu shuts on a tap elsewhere, Escape or a scroll
  useEffect(() => {
    if (!popFor) return;
    const close = () => setPopFor(null);
    const click = (e: MouseEvent) => !(e.target as Element).closest?.('.crb-pop') && close();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const main = document.querySelector('.coc-main');
    document.addEventListener('click', click);
    document.addEventListener('keydown', key);
    main?.addEventListener('scroll', close, { passive: true });
    addEventListener('scroll', close, { passive: true });
    return () => {
      document.removeEventListener('click', click);
      document.removeEventListener('keydown', key);
      main?.removeEventListener('scroll', close);
      removeEventListener('scroll', close);
    };
  }, [popFor]);
  // the menu sits under the card (above it near the bottom of the screen)
  useLayoutEffect(() => {
    const p = pop.current;
    if (!p || !popFor) return;
    const r = popFor.rect;
    const w = p.offsetWidth;
    p.style.left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8) + 'px';
    const below = r.bottom + 8 + p.offsetHeight < innerHeight;
    p.style.top = (below ? r.bottom + 8 : Math.max(8, r.top - p.offsetHeight - 8)) + 'px';
  }, [popFor]);

  // a warning ("deck is full") shows for a moment in the deck's own line, under its name
  const note = (t: string) => {
    setWarn(t);
    clearTimeout(warnT.current);
    warnT.current = setTimeout(() => setWarn(null), 2400);
  };
  const tapPool = (id: number) => {
    if (deck.some(c => c[0] === id)) setDeck(deck.filter(c => c[0] !== id));
    else if (deck.length >= 8) note('Your deck is full. Tap a card in it to take it out.');
    else setDeck([...deck, [id, 0]]);
  };
  const share = () => {
    const link = location.origin + CR.builderLink(ordered, tower);
    const n = full ? CR.name(ordered, byId!).name : 'New deck';
    if (CR.touch() && navigator.share) return void navigator.share({ title: n + ' deck on Parchrome', url: link }).catch(() => {});
    navigator.clipboard?.writeText(link).then(() => setShareSaid('Link copied'), () => setShareSaid('Copy failed'));
    clearTimeout(shareT.current);
    shareT.current = setTimeout(() => setShareSaid('Share'), 1600);
  };

  // special slots: 1 = evolution, 2 = hero, 3 = either (the game's three)
  const evos = ordered.filter(c => c[1] === 1);
  const heroes = ordered.filter(c => c[1] === 2);
  const wild = evos[1] || heroes[1];
  const sock = (c: Slot | undefined, label: string) => (
    <span className={'crb-sock' + (c ? ' is-on' : '')}>{c ? <CardImg id={c[0]} evo={c[1]} w={27} h={40} lazy={false} async={false} /> : <i />}<span><small>{label}</small>{c ? byId!.get(c[0])!.name : 'Empty'}</span></span>
  );
  const avg = byId ? CR.avgElixir(ordered, byId) : 0;
  const bins = Array(7).fill(0) as number[];
  ordered.forEach(([id]) => { const e = byId?.get(id)?.elixir; if (e != null) bins[Math.min(7, Math.max(1, e)) - 1]++; });
  const topBin = Math.max(1, ...bins);
  const [lo, hi] = cost ? cost.split('-').map(Number) : [0, 99];
  const inDeck = new Set(deck.map(c => c[0]));
  const shows = (c: CR.Card) =>
    (!q || c.name.toLowerCase().includes(q)) && (!type || c.type === type) && (!cost || ((c.elixir ?? -1) >= lo && (c.elixir ?? -1) <= (hi ?? lo)));
  const anyShown = data ? data.pool.some(shows) : true;

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <div className="cb-copy">
          <p className="cb-kicker"><span>Clash Royale</span><span>Tools</span></p>
          <h1 className="cb-title" id="cbTitle">Deck Builder</h1>
          <p className="cb-text">Pick 8 cards, set your evolutions and hero, then copy the deck straight into the game.</p>
        </div>
      </header>
      {/* THE BUILDER. The deck lives in the address (?deck=<8 ids>&slots=<0 / 1 evo / 2 hero>&tt=<tower>), the same shape the
          Decks page's edit pen and share links use (CR.builderLink). */}
      <section className="crb" aria-label="Deck Builder">
        <div className="crb-side">
          <article className="crb-deck" ref={deckBox}>
            <header className="crd-head">
              <div className="crd-id">
                <h2 className="crd-name" id="crbName">{data && full ? CR.name(ordered, byId!).name : 'New deck'}</h2>
                <p className={'crd-var' + (warn ? ' is-warn' : '')} id="crbVar">
                  {warn ?? (!data ? 'Add 8 cards' : full ? CR.specials(ordered, byId!).join(' · ') || 'No evolutions' : `Add ${8 - deck.length} more card${deck.length === 7 ? '' : 's'}`)}
                </p>
              </div>
              {' '}
              <button type="button" className="crd-edit crb-clear" id="crbClear" aria-label="Clear the deck" title="Clear the deck" onClick={() => data && setDeck([])}>
                <svg viewBox="0 0 24 24" className="crd-ico" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></svg>
              </button>
            </header>
            <div className="crd-hand">
              {/* the deck in the game's order, then empty slots; a card opens its menu */}
              <ol className="crd-cards" id="crbHand" aria-label="Your deck">
                {data && ordered.map(([id, s]) => {
                  const c = byId!.get(id)!;
                  const n = (s === 1 ? 'Evo ' : s === 2 ? 'Hero ' : '') + c.name;
                  return (
                    <li key={id}>
                      <button type="button" className="crd-card" data-id={id} aria-haspopup="menu" title={n + ': evolution, hero or take it out'}
                        onClick={e => { e.nativeEvent.stopImmediatePropagation(); if (popFor?.id === id) return setPopFor(null); setPopFor({ id, rect: e.currentTarget.getBoundingClientRect() }); setLastPop({ id, deck }); }}>
                        <CardImg id={id} evo={s} alt={n} w={136} h={200} lazy={false} />
                        <span className="crd-cost">{c.elixir ?? '?'}</span>
                      </button>
                    </li>
                  );
                })}
                {data && Array.from({ length: 8 - ordered.length }, (_, i) => <li key={'e' + i}><span className="crb-empty" aria-hidden="true" /></li>)}
              </ol>
              <div className="crb-towers" role="radiogroup" aria-label="Tower troop" id="crbTowers">
                {data && <><small>Tower troop</small>{data.towers.map(t => (
                  <button key={t.id} type="button" role="radio" className="crb-tower" data-tower={t.id} title={t.name} aria-checked={t.id === tower} onClick={() => setTower(t.id)}>
                    <CardImg id={t.id} alt={t.name} w={34} h={50} async={false} />
                  </button>
                ))}</>}
              </div>
            </div>
            <div className="crb-slots" id="crbSlots">{data && <>{sock(evos[0], 'Evolution')}{sock(heroes[0], 'Hero')}{sock(wild, 'Evo or hero')}</>}</div>
            <div className="crd-curve-wrap">
              <div className="crb-curve-head">
                <small>Elixir curve</small>
                <span className="crb-nums">
                  <span title="Average elixir">
                    <svg className="crd-drop" viewBox="0 0 12 16" aria-hidden="true"><path d="M6 0C6 0 0 7 0 10.5a6 6 0 0 0 12 0C12 7 6 0 6 0z" /></svg>
                    <b id="cbAvg">{deck.length ? avg.toFixed(1) : '–'}</b>
                    <small>avg</small>
                  </span>
                  <span title="4-card cycle: what it costs to get back to the same card">
                    <b id="cbCycle">{deck.length >= 4 ? CR.cycle(ordered, byId!) : '–'}</b>
                    <small>cycle</small>
                  </span>
                </span>
              </div>
              <div className="crd-curve" id="crbCurve" aria-hidden="true">
                {data && bins.map((n, i) => <i key={i} style={{ '--h': n / topBin } as CSSProperties} data-n={n || ''}><b>{i === 6 ? '7+' : i + 1}</b></i>)}
              </div>
            </div>
            <div className="crb-act">
              <a className="cr-key cr-key--red crb-copy" id="crbCopy" href={data && full ? CR.copyLink(ordered, tower) : '#'} aria-disabled={!full}
                onClick={e => { e.preventDefault(); if (full) CR.copyDeck(ordered, tower, sayCopy); }}>
                {copySaid ?? <><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" /></svg>Copy deck</>}
              </a>
              {' '}
              <button type="button" className="cr-key" id="crbShare" disabled={!!data && !deck.length} onClick={() => data && share()}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" /></svg>
                <span>{shareSaid}</span>
              </button>
            </div>
          </article>
          {data ? <MetaList data={data} ordered={ordered} full={full} deckLen={deck.length} onLoad={d => {
            setDeck(d.cards.map(c => [c[0], c[1] || 0] as Slot));
            setTower(d.tower || tower);
            deckBox.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }} /> : (
            <article className="crb-meta"><h3 className="crb-h" id="crbMetaTitle">Top decks</h3><p className="crb-meta-sub" id="crbMetaSub" /><div className="crb-like" id="crbLike" /></article>
          )}
        </div>
        <div className="crb-pool">
          <div className="cv-say">
            <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Tap a card to add it, then tap it in your deck to make it an evolution or a hero. Pick me. Go on, I'll wait.</p>
          </div>
          {' '}
          <label className="lb-search crb-find" htmlFor="crbFind">
            <span className="crb-hide">Search cards</span>
            {' '}
            <input id="crbFind" className="lb-search-input" type="search" placeholder="Search cards" autoComplete="off" spellCheck="false" value={find} onChange={e => setFind(e.target.value)} />
            {' '}
            <span className="lb-search-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </span>
          </label>
          {' '}
          <div className="crb-filters">
            <div className="crd-styles crb-chips" id="crbType" role="group" aria-label="Card type">
              {data && TYPES.map(([v, t]) => <button key={v} type="button" className="crd-st" data-v={v} aria-pressed={v === type} onClick={() => setType(v)}>{t}</button>)}
            </div>
            <div className="crd-styles crb-chips" id="crbCost" role="group" aria-label="Elixir">
              {data && COSTS.map(([v, t]) => <button key={v} type="button" className="crd-st" data-v={v} aria-pressed={v === cost} onClick={() => setCost(v)}>{t}</button>)}
            </div>
          </div>
          <div className="crb-grid" id="crbGrid">
            {failed ? <p className="crd-fail">The cards didn't load. Refresh the page to try again.</p> : data && <>
              {data.pool.map(c => (
                <button key={c.id} type="button" className="crb-pc" data-id={c.id} aria-pressed={inDeck.has(c.id)} title={c.name} hidden={!shows(c)} onClick={() => tapPool(c.id)}>
                  <CardImg id={c.id} alt={c.name} w={136} h={200} />
                  <span className="crd-cost">{c.elixir ?? '?'}</span>
                  {(canEvo(c) || canHero(c)) && <span className="crb-tags">{canEvo(c) && <i className="crb-tag crb-tag--evo">Evo</i>}{canHero(c) && <i className="crb-tag crb-tag--hero">Hero</i>}</span>}
                </button>
              ))}
              <p className="crb-none" hidden={anyShown}>No card matches that.</p>
            </>}
          </div>
        </div>
      </section>
      {/* phones: your deck docked above the bottom bar while the deck box is off screen; a tap goes back to it */}
      {' '}
      <button type="button" className="crb-dock" id="crbDock" hidden={dockHidden} aria-label="Back to your deck" onClick={() => deckBox.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
        {data && <>
          <span className="crb-dock-cards">{ordered.map(([id, s]) => <CardImg key={id} id={id} evo={s} w={27} h={40} lazy={false} async={false} />)}{Array.from({ length: 8 - ordered.length }, (_, i) => <i key={i} />)}</span>
          <span className="crb-dock-n"><b>{deck.length}/8</b><small>{deck.length ? avg.toFixed(1) + ' avg' : 'cards'}</small></span>
        </>}
      </button>
      {' '}
      {/* a deck card's menu: Normal / Evolution / Hero / Remove */}
      <div className="crb-pop" id="crbPop" role="menu" hidden={!popFor} ref={pop}>
        {lastPop && byId && <PopMenu id={lastPop.id} deck={lastPop.deck} byId={byId} onPick={slot => {
          if (!popFor) return;
          setDeck(slot === 'out' ? deck.filter(c => c[0] !== popFor.id) : withSlot(deck, popFor.id, slot));
          setPopFor(null);
        }} />}
      </div>
      <div className="ct-sec ct-sec--last" />
    </>
  );
}

function PopMenu({ id, deck, byId, onPick }: { id: number; deck: Slot[]; byId: Map<number, CR.Card>; onPick: (s: number | 'out') => void }) {
  const c = byId.get(id)!;
  const slot = deck.find(x => x[0] === id)?.[1] ?? 0;
  const opt = (v: number, label: string, why = '') => (
    <button type="button" role="menuitemradio" aria-checked={slot === v} data-slot={v} disabled={!!why} title={why || undefined} onClick={() => onPick(v)}>
      <CardImg id={id} evo={v} w={27} h={40} lazy={false} async={false} /><span>{label}{why && <small>{why}</small>}</span>
    </button>
  );
  return (
    <>
      <p className="crb-pop-h">{c.name}</p>
      {opt(0, 'Normal')}
      {canEvo(c) && opt(1, 'Evolution', slot === 1 ? '' : blocked(deck, id, 1))}
      {canHero(c) && opt(2, 'Hero', slot === 2 ? '' : blocked(deck, id, 2))}
      {!canEvo(c) && !canHero(c) && <p className="crb-pop-note">No evolution or hero for this card yet.</p>}
      <button type="button" role="menuitem" data-slot="out" className="crb-pop-out" onClick={() => onPick('out')}>Take it out</button>
    </>
  );
}

// "In our data": this exact deck's numbers, else the meta decks that share the most cards with it
function MetaList({ data, ordered, full, deckLen, onLoad }: { data: Data; ordered: Slot[]; full: boolean; deckLen: number; onLoad: (d: Meta) => void }) {
  const meta = data.meta;
  if (!meta) return <article className="crb-meta"><h3 className="crb-h" id="crbMetaTitle">Top decks</h3><p className="crb-meta-sub" id="crbMetaSub">The meta decks didn't load.</p><div className="crb-like" id="crbLike" /></article>;
  const key = CR.key(ordered);
  const exact = full ? meta.find(d => d.key === key) : undefined;
  const ids = new Set(ordered.map(c => c[0]));
  const shared = (d: Meta) => [...d.ids].filter(id => ids.has(id)).length;
  const rows = (deckLen ? meta.filter(d => d !== exact && shared(d) >= Math.min(3, deckLen)) : meta)
    .map(d => ({ d, n: shared(d) }))
    .sort((a, b) => b.n - a.n || b.d.games - a.d.games)
    .slice(0, exact ? 3 : 4);
  const margin = (d: Meta) => 196 * Math.sqrt((d.winRate / 100) * (1 - d.winRate / 100) / d.games);
  return (
    <article className="crb-meta">
      <h3 className="crb-h" id="crbMetaTitle">{exact ? 'In our data' : deckLen ? 'Decks like yours' : 'Top decks'}</h3>
      <p className="crb-meta-sub" id="crbMetaSub">
        {exact ? <>The top 1,000 played this exact deck <b>{CR.num(exact.games)}</b> times and won <b>{exact.winRate.toFixed(1)}%</b> (±{margin(exact).toFixed(1)}).</>
          : deckLen ? (rows.length ? 'The meta decks that share the most cards with yours. Tap one to load it.' : 'No meta deck shares 3 of these cards yet.')
            : 'What the top 1,000 play most this week. Tap one to load it and make it your own.'}
      </p>
      <div className="crb-like" id="crbLike">
        {rows.map(({ d, n }) => (
          <button key={d.key} type="button" className="crb-row" data-load={meta.indexOf(d)} onClick={() => onLoad(d)}>
            <span className="crb-row-cards">{d.cards.map(([id, e], i) => <CardImg key={i} id={id} evo={e} w={27} h={40} async={false} />)}</span>
            <span className="crb-row-name"><b>{d.name}</b><small>{deckLen ? n + ' of 8 cards · ' : ''}{CR.num(d.games)} games</small></span>
            <span className={'crb-row-wr' + (d.winRate >= 50 ? ' is-up' : '')}>{d.winRate.toFixed(1)}%</span>
          </button>
        ))}
      </div>
    </article>
  );
}
