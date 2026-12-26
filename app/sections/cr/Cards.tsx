// /clash-royale/cards, "Clean tiles" (Dec 26 2026, Adrian's pick of three): every card's usage and win rate at the top of Path of Legends.
// Data = /cr-cards.json (games, winRate, usage, evoGames, heroGames) + /cr-decks.json (each card's partners and its best listed
// decks; the page still works without it), both written by scripts/cr-meta.mjs.
// The address holds the view: ?q=, ?sort=usage|wr|name (Cheapest = none, Adrian's default), ?rarity=, ?type=troop|building|spell|evo|hero,
// ?elixir=1..7 (7 = 7+), ?card=<id> (the open panel; it gets its own history entry, so Back closes it).
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import * as CR from './core';
import { CardMap } from './CardMap';
import { find, flat } from './find';
import { Icon } from './icons';
import { cardName, CopyKey, counted, How, Tabs, tone } from './parts';
import './lobby.css';
import './decks.css';
import './cards.css';
import './phone.css';

const MIN = 100; // a win rate needs this many games before it is coloured, ranked or on the map
const SORTS: [string, string][] = [['elixir', 'Cheapest'], ['usage', 'Most played'], ['wr', 'Best win rate'], ['name', 'A to Z']];
const SORT0 = 'elixir'; // Nov 13 2026, Adrian: Cheapest first
const RARITIES: [string, string][] = [['common', 'Common'], ['rare', 'Rare'], ['epic', 'Epic'], ['legendary', 'Legendary'], ['champion', 'Champion']];
const TYPES: [string, string][] = [['troop', 'Troops'], ['building', 'Buildings'], ['spell', 'Spells'], ['evo', 'Evolutions'], ['hero', 'Heroes']];
const COSTS: [string, string][] = [1, 2, 3, 4, 5, 6, 7].map(n => [String(n), n === 7 ? '7+' : String(n)]);
const RAR1: Record<string, string> = Object.fromEntries(RARITIES);
const TOWERS = 159000000; // ids from here on are tower troops: no panel
const pct = (n: number, d = 1) => n.toFixed(d) + '%';

type C = CR.Card & { names: string[]; rank: number; games: number; winRate: number; usage: number };
type D = CR.DeckRow & CR.DeckName & { avg: number };
interface Data { file: CR.CardsFile; byId: Map<number, CR.Card>; all: C[]; top: number; decks: CR.DecksFile | null; decksWith: Map<number, D[]> }
interface Filters { sort: string; rarity: string; type: string; elixir: string; q: string }
const BLANK = { rarity: '', type: '', elixir: '', q: '' };

const ranked = (c: C) => c.games >= MIN;
const matches = (c: C, s: Filters) =>
  (!s.rarity || c.rarity === s.rarity) &&
  (s.type === 'evo' ? !!((c.evo || 0) & 1) : s.type === 'hero' ? !!((c.evo || 0) & 2) : !s.type || c.type === s.type) &&
  (!s.elixir || (c.elixir != null && (s.elixir === '7' ? c.elixir >= 7 : c.elixir === +s.elixir)));
const orderBy = (sort: string) => (a: C, b: C) =>
  sort === 'wr' ? +ranked(b) - +ranked(a) || b.winRate - a.winRate || b.games - a.games
    : sort === 'elixir' ? (a.elixir ?? 99) - (b.elixir ?? 99) || b.games - a.games
      : sort === 'name' ? a.name.localeCompare(b.name) : b.games - a.games;
const pickOf = (q: URLSearchParams, k: string, list: [string, string][]) => (list.some(([v]) => v === q.get(k)) ? q.get(k)! : '');

export function Cards() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [f, setF] = useState<Filters | null>(null);
  const [filters, setFilters] = useState(false);
  const [card, setCard] = useState(0); // the open card (0 = none)
  const [shownCard, setShownCard] = useState(0); // what the panel shows (it keeps the last card once shut)
  const [form, setForm] = useState(0); // the big picture: 0 normal, 1 evolution, 2 hero
  const dlg = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const cardRef = useRef(0);
  cardRef.current = card;

  useEffect(() => {
    let on = true;
    Promise.all([CR.cards(), CR.json<CR.DecksFile>('/cr-decks.json').catch(() => null)])
      .then(([file, deckFile]) => {
        if (!on) return;
        const { byId } = file;
        const all = file.cards.map(c => ({ ...c, games: c.games || 0, winRate: c.winRate || 0, usage: c.usage || 0, names: [flat(c.name)], rank: 0 }) as C);
        [...all].sort((a, b) => b.games - a.games || a.name.localeCompare(b.name)).forEach((c, i) => (c.rank = i + 1));
        // the listed decks, by card id (partners + top decks in the panel)
        const decksWith = new Map<number, D[]>();
        for (const d0 of deckFile?.decks || []) {
          const cs = CR.order(d0.cards, byId);
          const d: D = { ...d0, cards: cs, ...CR.name(cs, byId), avg: CR.avgElixir(cs, byId) };
          for (const [id] of cs) (decksWith.get(id) || decksWith.set(id, []).get(id)!).push(d);
        }
        const q = new URLSearchParams(location.search);
        setF({ sort: pickOf(q, 'sort', SORTS) || SORT0, rarity: pickOf(q, 'rarity', RARITIES), type: pickOf(q, 'type', TYPES), elixir: pickOf(q, 'elixir', COSTS), q: (q.get('q') || '').slice(0, 60) });
        setData({ file, byId, all, top: Math.max(1, ...all.map(c => c.usage)), decks: deckFile, decksWith });
      })
      .catch(e => { console.error(e); if (on) setFailed(true); });
    return () => { on = false; };
  }, []);

  // ---- the address (filters replace the entry; the open card gets its own, see open) ----
  const addr = (fl: Filters, c: number) => {
    const u = new URL(location.href);
    const set = (k: string, v: string) => (v ? u.searchParams.set(k, v) : u.searchParams.delete(k));
    set('q', fl.q.trim());
    set('sort', fl.sort === SORT0 ? '' : fl.sort);
    set('rarity', fl.rarity);
    set('type', fl.type);
    set('elixir', fl.elixir);
    set('card', c ? String(c) : '');
    return u.pathname + u.search + u.hash;
  };
  const fRef = useRef(f);
  fRef.current = f;
  const started = useRef(false);
  useEffect(() => {
    if (!f || !data) return;
    if (!started.current) {
      // first draw: opened from a link with ?card= puts the page without the card under it, so Back / close lands on the list
      started.current = true;
      const id = +(new URLSearchParams(location.search).get('card') || 0);
      history.replaceState(history.state, '', addr(f, 0));
      if (id && data.byId.has(id) && id < TOWERS) open(id);
      return;
    }
    history.replaceState(history.state, '', addr(f, cardRef.current));
  }, [f]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- the card panel ----
  const pending = useRef<{ push: boolean } | null>(null);
  function open(id: number) {
    if (!data || !data.byId.get(id) || id >= TOWERS) return;
    if (cardRef.current !== id) setForm(0);
    pending.current = { push: !dlg.current?.open };
    cardRef.current = id;
    setCard(id);
    setShownCard(id);
  }
  // once the panel holds the card: open the dialog (its close key has autofocus) and write the address
  useLayoutEffect(() => {
    const p = pending.current;
    if (!p || !card) return;
    pending.current = null;
    const to = addr(fRef.current!, card);
    if (p.push) {
      dlg.current?.showModal();
      // its own history entry, so a phone's Back closes the sheet instead of leaving the page
      history.pushState({ ...(history.state || {}), crc: 1 }, '', to);
    } else history.replaceState(history.state, '', to);
    if (dlg.current) dlg.current.scrollTop = 0;
  }, [card, shownCard]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onClose = () => {
      d.style.transform = '';
      d.classList.remove('is-shutting', 'is-dragging');
      setCard(0);
      cardRef.current = 0;
      if (history.state?.crc) history.back();
      else if (fRef.current) history.replaceState(history.state, '', addr(fRef.current, 0));
    };
    const onPop = () => { if (d.open && !new URL(location.href).searchParams.get('card')) d.close(); };
    d.addEventListener('close', onClose);
    addEventListener('popstate', onPop);
    return () => { d.removeEventListener('close', onClose); removeEventListener('popstate', onPop); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useSheetDrag(dlg);

  const openIt = useRef(open);
  openIt.current = open;
  const onOpen = useCallback((id: number) => openIt.current(id), []); // the same one every time, so typing does not redraw every tile

  const shown = useMemo(() => (f && data ? find(data.all, f.q).filter(c => matches(c, f)).sort(orderBy(f.sort)) : []), [data, f]);
  const onMap = useMemo(() => shown.filter(ranked), [shown]);
  // prev / next walk the cards in the order the list shows them (all of them if the open card is filtered out)
  const ring = () => (shown.some(c => c.id === card) ? shown : [...data!.all].sort(orderBy(f!.sort)));
  const step = (n: number) => {
    const r = ring();
    open(r[(r.findIndex(c => c.id === card) + n + r.length) % r.length].id);
  };
  const set = (patch: Partial<Filters>) => setF(x => (x ? { ...x, ...patch } : x));
  const types = (className: string, phone = false) => (
    <Tabs className={className} label="Card type" value={f?.type ?? ''} on={type => { if (phone && bar.current!.getBoundingClientRect().top < 0) bar.current!.scrollIntoView(); set({ type }); }}
      items={[['', 'All'] as [string, string], ...TYPES].map(([k, t]) => [k, phone ? t.replace('Evolutions', 'Evos') : t])} />
  );
  const on = f ? +!!f.rarity + +!!f.elixir : 0;
  const pc = shownCard ? data?.all.find(c => c.id === shownCard) : undefined;

  return (
    <div className="ry rd ph yc">
      <div className="rd-in">
        <PageBanner title="Cards" art="/images/clash-royale/banner-battle.webp">
          How often the top 1,000 players use each card, and its win rate{data ? ', ' + counted(data.file) : ''}.
        </PageBanner>

        <div className="rd-find" ref={bar}>
          <label className="ry-field">
            <Icon d="glass" />
            <input type="search" aria-label="Search cards" placeholder="Search cards" autoComplete="off" spellCheck="false" enterKeyHint="search" value={f?.q ?? ''} onChange={e => set({ q: e.target.value.slice(0, 60) })} />
          </label>
          {types('rd-styles')}
          <button type="button" className="ry-key rd-fkey" aria-label="Filters" aria-expanded={filters} aria-controls="ycFilters" onClick={() => data && setFilters(!filters)}>
            <Icon d="filter" /><span>Filters</span>{on > 0 && <b>{on}</b>}
          </button>
        </div>
        {types('rd-by', true)}
        {filters && f && (
          <section className="rd-filters yc-fil ry-box" id="ycFilters" aria-label="Filters">
            <h3>Rarity</h3><Tabs className="ry-tabs--wrap" label="Rarity" items={[['', 'All'], ...RARITIES]} value={f.rarity} on={rarity => set({ rarity })} />
            <h3>Elixir</h3><Tabs label="Elixir" items={[['', 'All'], ...COSTS]} value={f.elixir} on={elixir => set({ elixir })} />
          </section>
        )}

        <div className="rd-top">
          <h2 role="status" aria-live="polite">{!data ? 'Cards' : shown.length === data.all.length ? `${shown.length} cards` : `${shown.length} of ${data.all.length} cards`}</h2>
          <Tabs className="rd-sorts" label="Sort cards" items={SORTS} value={f?.sort ?? SORT0} on={sort => set({ sort })} />
          <label className="rd-sort">
            <select aria-label="Sort cards" value={f?.sort ?? SORT0} onChange={e => set({ sort: e.target.value })}>{SORTS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>
            <Icon d="down" />
          </label>
        </div>

        {failed ? <p className="ry-fail">The cards did not load. Refresh the page to try again.</p>
          : data && !shown.length ? <div className="ry-fail rd-none"><b>No card matches that</b><p>Take a filter off, or start over.</p><button type="button" className="ry-key" onClick={() => set(BLANK)}>Show every card</button></div>
          : (
            <ol className="yc-g">
              {data ? shown.map(c => <Tile key={c.id} c={c} top={data.top} onOpen={onOpen} />)
                : Array.from({ length: 24 }, (_, i) => <li key={i}><div className="yc-t ry-box"><span className="ry-c" /><b>{'\u00a0'}</b><span className="yc-n">{'\u00a0'}<strong>{'\u00a0'}</strong></span><span className="yc-m" /></div></li>)}
            </ol>
          )}

        {!failed && onMap.length > 1 && (
          <section className="yc-map" aria-labelledby="ycMap">
            <h2 id="ycMap">{onMap.length < data!.all.filter(ranked).length ? 'These cards on the map' : 'The card map'}</h2>
            <p>Further right is played more, higher up has a better win rate. Tap a card to open it.</p>
            <CardMap cards={onMap} onOpen={onOpen} />
          </section>
        )}

        <How line="From real ranked battles at the very top.">
          <li>We read the last 30 battles of every player in the top 1,000 and keep the ranked ones{data?.file.battles ? <>. That gave {CR.num(data.file.battles)} battles</> : null}. Both decks in a battle count.</li>
          <li>Used is the share of those decks that had the card. Win rate is how often those decks won, even if the card never left the hand.</li>
          <li>A card needs {MIN} games before it gets a win rate, so “Few” means too few to tell. Green is a win rate of 52% or more, red is 48% or less.</li>
        </How>
      </div>

      {/* one <dialog> for the open card; phones: a sheet from the bottom */}
      <dialog className="yc-p" aria-labelledby="ycName" ref={dlg}
        onClick={e => { if (e.target === dlg.current) dlg.current!.close(); }}
        onKeyDown={e => { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); }}>
        {pc && data && <Panel c={pc} data={data} form={form} setForm={setForm} onOpen={onOpen} onStep={step} onClose={() => dlg.current?.close()} />}
      </dialog>
    </div>
  );
}

const wins = (c: C) => (ranked(c) ? tone(c.winRate) : 'is-few');
const Tile = memo(function Tile({ c, top, onOpen }: { c: C; top: number; onOpen: (id: number) => void }) {
  return (
    <li>
      <button type="button" className="yc-t ry-box" onClick={() => onOpen(c.id)}>
        <i className="yc-e" title={`${c.elixir ?? 'Any'} elixir`}>{c.elixir ?? '?'}</i>
        <span className="ry-c"><img src={CR.img(c.id)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span>
        <b>{c.name}</b>
        <span className="yc-n"><span>Used<strong>{pct(c.usage)}</strong></span><span>Win rate<strong className={wins(c)}>{ranked(c) ? pct(c.winRate) : c.games ? 'Few' : 'None'}</strong></span></span>
        <span className="yc-m" aria-hidden="true"><u style={{ width: Math.max(2, (c.usage / top) * 100) + '%' }} /></span>
      </button>
    </li>
  );
});

function Panel({ c, data, form: form0, setForm, onOpen, onStep, onClose }: { c: C; data: Data; form: number; setForm: (f: number) => void; onOpen: (id: number) => void; onStep: (n: number) => void; onClose: () => void }) {
  const { byId } = data, evo = c.evo || 0;
  const forms: [string, string][] = [['0', 'Normal'], ...(evo & 1 ? [['1', 'Evolution'] as [string, string]] : []), ...(evo & 2 ? [['2', 'Hero'] as [string, string]] : [])];
  const form = forms.some(([x]) => +x === form0) ? form0 : 0;
  const margin = c.games ? 196 * Math.sqrt(((c.winRate / 100) * (1 - c.winRate / 100)) / c.games) : 0;
  const played: Record<string, number> = { 0: Math.max(0, c.games - (c.evoGames || 0) - (c.heroGames || 0)), 1: c.evoGames || 0, 2: c.heroGames || 0 };
  const ds = [...(data.decksWith.get(c.id) || [])].sort((a, b) => b.games - a.games), all = ds.reduce((s, d) => s + d.games, 0);
  const mates = new Map<number, number>();
  for (const d of ds) for (const [id] of d.cards) if (id !== c.id) mates.set(id, (mates.get(id) || 0) + d.games);
  const autofocus = (el: HTMLButtonElement | null) => el?.setAttribute('autofocus', '');
  return (
    <>
      <header className="yc-ph">
        <div><h2 id="ycName">{c.name}</h2><p>{RAR1[c.rarity] || c.rarity} {c.type}, {c.elixir ?? 'any'} elixir</p></div>
        <button type="button" className="ry-key ry-key--sq" aria-label="Previous card" onClick={() => onStep(-1)}><Icon d="prev" /></button>
        <button type="button" className="ry-key ry-key--sq" aria-label="Next card" onClick={() => onStep(1)}><Icon d="next" /></button>
        <button type="button" className="ry-key ry-key--sq" ref={autofocus} aria-label="Close" onClick={onClose}><Icon d="close" /></button>
      </header>
      <div className="yc-pb">
        <div className="yc-pic">
          <span className="ry-c" key={c.id + '-' + form}><img src={CR.img(c.id, form)} alt={cardName(byId, c.id, form)} width="136" height="200" decoding="async" /></span>
          {forms.length > 1 && <Tabs label="Card form" items={forms} value={String(form)} on={v => setForm(+v)} />}
        </div>
        <dl className="yc-st">
          <div><dt>Win rate</dt><dd className={wins(c)}>{c.games ? pct(c.winRate) : 'None'}</dd><dd>{ranked(c) ? `Likely ${Math.round(c.winRate - margin)} to ${Math.round(c.winRate + margin)}%` : c.games ? 'Too few games to be sure' : 'Nobody played it'}</dd></div>
          <div><dt>Used</dt><dd>{pct(c.usage)}</dd><dd>{c.usage > 0 ? `About 1 in ${CR.num(Math.max(1, Math.round(100 / c.usage)))} decks` : 'In no deck'}</dd></div>
          <div><dt>Games</dt><dd>{CR.num(c.games)}</dd><dd>Number {c.rank} of {data.all.length}</dd></div>
        </dl>
        <div className="yc-pm">
          {forms.length > 1 && c.games > 0 && (
            <section>
              <h3>How it is played</h3>
              <div className="yc-sp" aria-hidden="true">{forms.filter(([k]) => played[k]).map(([k]) => <i key={k} data-f={k} style={{ flex: played[k] }} />)}</div>
              <ul className="yc-sk">{forms.map(([k, n]) => <li key={k} data-f={k}>{n} <b>{pct((played[k] / c.games) * 100, 0)}</b></li>)}</ul>
            </section>
          )}
          {!ds.length ? <p className="yc-no">{data.decks ? `No deck with ${c.name} was played ${data.decks.floor || 50} times, so there is no deck to show.` : 'The decks did not load. Refresh the page to see its best ones.'}</p> : <>
            <section>
              <h3>Played most with</h3>
              <ol className="yc-mt">
                {[...mates].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id, g]) => (
                  <li key={id}><button type="button" title={cardName(byId, id)} aria-label={`${cardName(byId, id)}, ${pct((g / all) * 100, 0)}`} onClick={() => onOpen(id)}><span className="ry-c"><img src={CR.img(id)} alt="" width="136" height="200" decoding="async" /></span>{pct((g / all) * 100, 0)}</button></li>
                ))}
              </ol>
            </section>
            <section>
              <h3>Its most played decks</h3>
              {ds.slice(0, 3).map(d => (
                <article key={CR.key(d.cards)} className="yc-d">
                  <h4>{d.name}</h4><p>{d.avg.toFixed(1)} elixir, {CR.num(d.games)} games</p><b className={tone(d.winRate)}>{pct(d.winRate)}</b>
                  <ul className="ry-hand">{d.cards.map(([id, e]) => <li key={id} className={id === c.id ? 'is-me' : undefined}><button type="button" title={cardName(byId, id, e)} aria-label={cardName(byId, id, e)} onClick={() => onOpen(id)}><span className="ry-c"><img src={CR.img(id, e)} alt="" width="136" height="200" decoding="async" /></span></button></li>)}</ul>
                  <CopyKey className="ry-key ry-key--sm" deck={d.cards} tower={d.tower} label={`Copy ${d.name}`}>Copy</CopyKey>
                </article>
              ))}
            </section>
          </>}
          <div className="yc-pk">
            <a className="ry-key ry-key--red" href={CR.u('/clash-royale/decks?with=' + c.id)}>Every deck with it</a>
            <a className="ry-key" href={CR.u(`/clash-royale/deck-builder?deck=${c.id}&slots=${form}`)}>Build with it</a>
          </div>
        </div>
      </div>
    </>
  );
}

// ---- phones: pull the sheet down to close it, like the Genshin / Valorant weapon sheets: drag its head down, or pull the
// content down once it's scrolled to the top (also mid-gesture). Touch events, not pointer: the browser cancels pointers on a scroller. ----
function useSheetDrag(ref: React.RefObject<HTMLDialogElement | null>) {
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const phone = () => matchMedia('(max-width: 970px)').matches;
    let drag: { y: number; dy: number; t: number } | null = null;
    let last: { x: number; y: number; head: boolean } | null = null;
    const shut = () => {
      dlg.classList.add('is-shutting');
      dlg.style.transform = 'translateY(100%)';
      setTimeout(() => dlg.open && dlg.close(), 220);
    };
    const start = (e: TouchEvent) => {
      const t = e.touches[0];
      const el = e.target as Element;
      last = e.touches.length === 1 && phone() ? { x: t.clientX, y: t.clientY, head: !!el.closest('.yc-ph') && !el.closest('button') } : null;
    };
    const move = (e: TouchEvent) => {
      if (!last) return;
      const { clientX: x, clientY: y } = e.touches[0];
      if (!drag && (last.head || dlg.scrollTop <= 0) && y - last.y > Math.abs(x - last.x)) {
        drag = { y, dy: 0, t: performance.now() };
        dlg.classList.add('is-dragging');
      }
      last = { ...last, x, y };
      if (!drag) return;
      if (e.cancelable) e.preventDefault();
      drag.dy = Math.max(0, y - drag.y);
      dlg.style.transform = `translateY(${drag.dy}px)`;
    };
    const end = () => {
      last = null;
      if (!drag) return;
      const fast = drag.dy / (performance.now() - drag.t) > 0.6;
      dlg.classList.remove('is-dragging');
      if (drag.dy > 120 || (fast && drag.dy > 30)) shut();
      else dlg.style.transform = '';
      drag = null;
    };
    dlg.addEventListener('touchstart', start, { passive: true });
    dlg.addEventListener('touchmove', move, { passive: false });
    dlg.addEventListener('touchend', end);
    dlg.addEventListener('touchcancel', end);
    return () => {
      dlg.removeEventListener('touchstart', start);
      dlg.removeEventListener('touchmove', move);
      dlg.removeEventListener('touchend', end);
      dlg.removeEventListener('touchcancel', end);
    };
  }, [ref]);
}
