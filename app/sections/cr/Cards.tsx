// /clash-royale/cards (Nov 13 2026): every card's usage + win rate at the top of Path of Legends.
// Data = /cr-cards.json (every card: games, winRate, usage, evoGames, heroGames) + /cr-decks.json (each card's partners and its
// best listed decks; the page still works without it), both written daily by scripts/cr-meta.mjs.
// The address holds the view: ?q=, ?sort=usage|wr|name (Cheapest = none: the default since Nov 13 2026, Adrian), ?rarity=,
// ?type=troop|building|spell|evo|hero, ?elixir=1..7 (7 = 7+), ?view=table, ?card=<id> (the open panel; it gets its own history
// entry, so Back closes it). Sections: 1. Every card (finder console + grid / table), 2. Usage vs win rate (follows the finder's
// filters), 3. the card panel (<dialog>): numbers, how it's played (normal / evo / hero), played most with, its top decks, links out.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as CR from './core';
import { CardImg, CopyKey, updated, verdict as deckVerdict, when } from './parts';

const MIN = 100; // a win rate needs this many games to be ranked / placed on the chart (same as the lobby's Card Wall)
const SORTS: [string, string][] = [['elixir', 'Cheapest'], ['usage', 'Most used'], ['wr', 'Best win rate'], ['name', 'A to Z']];
const SORT0 = 'elixir'; // the default sort (Nov 13 2026, Adrian: Cheapest first)
const RARITIES: [string, string][] = [['common', 'Common'], ['rare', 'Rare'], ['epic', 'Epic'], ['legendary', 'Legendary'], ['champion', 'Champion']];
const TYPES: [string, string][] = [['troop', 'Troops'], ['building', 'Buildings'], ['spell', 'Spells'], ['evo', 'Evolutions'], ['hero', 'Heroes']];
const COSTS: [string, string][] = [1, 2, 3, 4, 5, 6, 7].map(n => [String(n), n === 7 ? '7+' : String(n)]);
const TYPE1: Record<string, string> = { troop: 'Troop', building: 'Building', spell: 'Spell' };
const RAR1: Record<string, string> = Object.fromEntries(RARITIES);
const TOWERS = 159000000; // ids from here on are tower troops: no panel
// search: "P.E.K.K.A" / "X-Bow" squash to pekka / xbow; every query word must start a word of the name
const words = (t: string) => t.toLowerCase().replace(/[.'\-]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
const pct = (n: number | null | undefined, d = 1) => (Number.isFinite(n) ? n!.toFixed(d) + '%' : '–');

const ICO = {
  prev: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>,
  next: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>,
  close: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>,
  decks: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3.5" width="11" height="15" rx="1.5" /><path d="M19 7v12.5a1 1 0 0 1-1 1H9" /></svg>,
  pen: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>,
};

type C = CR.Card & { words: string[]; margin: number; verdict: string; evoShare: number | null; heroShare: number | null; rank: number; games: number; winRate: number; usage: number };
type D = CR.DeckRow & CR.DeckName & { verdict: string; avg: number };
interface Data { file: CR.CardsFile; byId: Map<number, CR.Card>; all: C[]; decks: CR.DecksFile | null; decksWith: Map<number, D[]> }
interface Filters { sort: string; rarity: string; type: string; elixir: string; q: string; view: 'grid' | 'table' }
const BLANK = { rarity: '', type: '', elixir: '', q: '' };

const ranked = (c: C) => c.games >= MIN;
function matches(c: C, s: Pick<Filters, 'rarity' | 'type' | 'elixir' | 'q'>) {
  const evo = c.evo || 0;
  if (s.rarity && c.rarity !== s.rarity) return false;
  if (s.type === 'evo' ? !(evo & 1) : s.type === 'hero' ? !(evo & 2) : s.type && c.type !== s.type) return false;
  if (s.elixir && (c.elixir == null || (s.elixir === '7' ? c.elixir < 7 : c.elixir !== +s.elixir))) return false;
  const qw = words(s.q);
  return qw.every(x => c.words.some(y => y.startsWith(x)));
}
const orderBy = (sort: string) => (a: C, b: C) =>
  sort === 'wr' ? +ranked(b) - +ranked(a) || b.winRate - a.winRate || b.games - a.games
    : sort === 'elixir' ? (a.elixir ?? 99) - (b.elixir ?? 99) || b.games - a.games
      : sort === 'name' ? a.name.localeCompare(b.name) : b.games - a.games;
const wrText = (c: C) => (!c.games ? 'Unplayed' : pct(c.winRate));
const label = (c: C) => `${c.name}: in ${pct(c.usage)} of decks, ${c.games ? pct(c.winRate) + ' win rate over ' + CR.num(c.games) + ' games' : 'no games yet'}`;
const pickOf = (q: URLSearchParams, k: string, list: [string, string][]) => (list.some(([v]) => v === q.get(k)) ? q.get(k)! : '');

export function Cards() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [f, setF] = useState<Filters | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [card, setCard] = useState(0); // the open card (0 = none)
  const [shownCard, setShownCard] = useState(0); // what the panel shows (it keeps the last card once shut)
  const [form, setForm] = useState(0); // the big picture: 0 normal, 1 evolution, 2 hero
  const dlg = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const cardRef = useRef(0);
  cardRef.current = card;
  // the grid and the table keep what they last showed while the other view is on (as today's page did)
  const lastGrid = useRef<C[] | null>(null);
  const lastRows = useRef<C[] | null>(null);

  useEffect(() => {
    let on = true;
    Promise.all([CR.cards(), CR.json<CR.DecksFile>('/cr-decks.json').catch(() => null)])
      .then(([file, deckFile]) => {
        if (!on) return;
        const { byId } = file;
        const all = file.cards.map(c0 => {
          const c = { ...c0, games: c0.games || 0, winRate: c0.winRate || 0, usage: c0.usage || 0 } as C;
          const evo = c.evo || 0;
          c.words = words(c.name);
          const p = c.winRate / 100;
          c.margin = c.games ? 196 * Math.sqrt((p * (1 - p)) / c.games) : 0;
          c.verdict = !c.games ? 'none' : c.games < MIN ? 'few' : c.winRate - c.margin > 50 ? 'win' : c.winRate + c.margin < 50 ? 'loss' : 'flip';
          c.evoShare = evo & 1 && c.games ? ((c.evoGames || 0) / c.games) * 100 : null;
          c.heroShare = evo & 2 && c.games ? ((c.heroGames || 0) / c.games) * 100 : null;
          return c;
        });
        [...all].sort((a, b) => b.games - a.games || a.name.localeCompare(b.name)).forEach((c, i) => (c.rank = i + 1));
        // the listed decks, by card id (partners + top decks in the panel)
        const decksWith = new Map<number, D[]>();
        for (const d0 of deckFile?.decks || []) {
          const cs = CR.order(d0.cards, byId);
          const d: D = { ...d0, cards: cs, ...CR.name(cs, byId), verdict: deckVerdict(d0.winRate, d0.games).verdict, avg: CR.avgElixir(cs, byId) };
          for (const [id] of cs) (decksWith.get(id) || decksWith.set(id, []).get(id)!).push(d);
        }
        const q = new URLSearchParams(location.search);
        setF({ sort: pickOf(q, 'sort', SORTS) || SORT0, rarity: pickOf(q, 'rarity', RARITIES), type: pickOf(q, 'type', TYPES), elixir: pickOf(q, 'elixir', COSTS), q: (q.get('q') || '').slice(0, 60), view: q.get('view') === 'table' ? 'table' : 'grid' });
        setData({ file, byId, all, decks: deckFile, decksWith });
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
    set('view', fl.view === 'table' ? 'table' : '');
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

  // ---- 3. THE CARD PANEL ----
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
    if (box.current) box.current.scrollTop = 0;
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

  const all = data?.all || [];
  const shown = f && data ? all.filter(c => matches(c, f)).sort(orderBy(f.sort)) : [];
  // prev / next walk the cards in the order the grid shows them (the whole set if the open card is filtered out)
  const ring = () => (shown.some(c => c.id === card) ? shown : [...all].sort(orderBy(f!.sort)));
  const step = (n: number) => {
    const r = ring();
    const i = r.findIndex(c => c.id === card);
    open(r[(i + n + r.length) % r.length].id);
  };
  const table = f?.view === 'table';
  if (f && !table) lastGrid.current = shown;
  if (f && table) lastRows.current = shown;
  const set = (patch: Partial<Filters>) => setF(x => (x ? { ...x, ...patch } : x));
  const narrowed = !!f && !!(f.rarity || f.type || f.elixir || f.q.trim());
  const count = (k: keyof typeof BLANK, v: string) => all.filter(c => matches(c, { ...BLANK, [k]: v })).length;
  const chips = (key: 'sort' | 'rarity' | 'type' | 'elixir', list: [string, string][], withAll: boolean) =>
    f && (withAll ? [['', 'All'] as [string, string], ...list] : list).map(([v, t]) => (
      <button key={v} type="button" className="crd-st" data-k={key} data-v={v} aria-pressed={(f[key] || (key === 'sort' ? SORT0 : '')) === v}
        onClick={() => set({ [key]: v || (key === 'sort' ? SORT0 : '') })}>
        {key === 'rarity' && v && <i className="crc-gem" data-r={v} aria-hidden="true" />}{t}{withAll && key !== 'elixir' && key !== 'sort' && <span>{count(key, v)}</span>}
      </button>
    ));
  const sortTh = (k: string) => (f ? (k === f.sort ? (f.sort === 'elixir' || f.sort === 'name' ? 'ascending' : 'descending') : 'none') : undefined);
  const th = (k: string, t: string, cls?: string) => (
    <th scope="col" className={cls} aria-sort={sortTh(k)}><button type="button" data-sort={k} onClick={() => data && set({ sort: k })}>{t}</button></th>
  );
  const pc = shownCard ? (all.find(c => c.id === shownCard) as C | undefined) : undefined;

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <div className="cb-copy">
          <p className="cb-kicker"><span>Clash Royale</span><span>Path of Legends top 1,000</span><span id="cbWhen">{data ? updated(data.file.updated) : 'Updated daily'}</span></p>
          <h1 className="cb-title" id="cbTitle">Card stats</h1>
          <p className="cb-text">How often the top 1,000 players use every card and how often it wins, counted from <b id="cbBattles">{data ? CR.num(data.file.battles || 0) : 'thousands of'}</b> ranked battles. Tap a card to see what it's played with and its best decks.</p>
        </div>
      </header>
      {/* EVERY CARD (Nov 13 2026): data = /cr-cards.json (+ /cr-decks.json for each card's partners + decks). The finder console
          = the Decks page's (.crd-find). A card opens its panel (?card=<id>). Styles: cr-cards.css. */}
      <section className="ct-sec" aria-labelledby="crcTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="crcTitle">Every card</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Tap any card for its win rate, the cards it's played with and its best decks<span className="cr-when" data-when="">{data?.file.from && data.file.to ? when(data.file.from, data.file.to) : ''}</span>. Spoiler: I'm a 10.</p>
          </div>
        </header>
        <div className="crd-find crc-find" id="crcBar">
          <div className="crd-find-top">
            <label className="lb-search crd-search" htmlFor="crcQ">
              <span className="crd-sr">Search cards</span>
              {' '}
              <input id="crcQ" className="lb-search-input" type="search" placeholder="Search cards" autoComplete="off" spellCheck="false" enterKeyHint="search"
                value={f?.q ?? ''} onChange={e => set({ q: e.target.value.slice(0, 60) })} />
              {' '}
              <span className="lb-search-btn" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
              </span>
            </label>
            {' '}
            {/* the Filters key: the sort + filter rows fold away under it */}
            <button type="button" className="cr-key crc-fbtn" id="crcFBtn" aria-expanded={filtersOpen} aria-controls="crcFilters" onClick={() => data && setFiltersOpen(!filtersOpen)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" /></svg>
              <span className="crc-fbtn-t">Filters</span>
              {/* counts what's on (sort isn't a filter) */}
              <span id="crcFN">{f ? [f.rarity, f.type, f.elixir].filter(Boolean).length || '' : ''}</span>
            </button>
            {' '}
            {/* phones: one tick key for the table view instead of the Grid / Table pair */}
            {' '}
            <button type="button" className="cr-key crc-vt" id="crcVT" aria-pressed={table} aria-label="Table view" title="Table view" onClick={() => f && set({ view: table ? 'grid' : 'table' })}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
              <i className="crc-vt-tick" aria-hidden="true" />
            </button>
            {' '}
            <div className="crc-view" role="group" aria-label="View">
              <button type="button" className="crc-vk" data-view="grid" aria-pressed={!table} onClick={() => f && set({ view: 'grid' })}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" /></svg>
                <span>Grid</span>
              </button>
              {' '}
              <button type="button" className="crc-vk" data-view="table" aria-pressed={table} onClick={() => f && set({ view: 'table' })}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                <span>Table</span>
              </button>
            </div>
          </div>
          {/* the filters stay folded away until the Filters key opens them (Nov 13 2026, Adrian) */}
          <div className="crc-filters" id="crcFilters" hidden={!filtersOpen}>
            <div className="crd-find-row"><span className="crd-find-l">Sort</span>{' '}<div className="crd-styles" id="crcSort" role="group" aria-label="Sort cards">{chips('sort', SORTS, false)}</div></div>
            <div className="crd-find-row"><span className="crd-find-l">Rarity</span>{' '}<div className="crd-styles" id="crcRarity" role="group" aria-label="Rarity">{chips('rarity', RARITIES, true)}</div></div>
            <div className="crd-find-row"><span className="crd-find-l">Type</span>{' '}<div className="crd-styles" id="crcType" role="group" aria-label="Card type">{chips('type', TYPES, true)}</div></div>
            <div className="crd-find-row"><span className="crd-find-l">Elixir</span>{' '}<div className="crd-styles crc-cost" id="crcCost" role="group" aria-label="Elixir cost">{chips('elixir', COSTS, true)}</div></div>
          </div>
          {/* the count + Reset only while something narrows the list */}
          <div className="crd-find-foot" id="crcFoot" hidden={!narrowed}>
            <span className="crd-count" id="crcCount" role="status" aria-live="polite">{f ? (shown.length === all.length ? CR.num(all.length) + ' cards' : CR.num(shown.length) + ' of ' + CR.num(all.length) + ' cards') : ''}</span>
            {' '}
            <button type="button" className="crd-reset" id="crcReset" hidden={!narrowed} onClick={() => set(BLANK)}>Reset</button>
          </div>
        </div>
        <div className="crd-empty" id="crcEmpty" hidden={!f || shown.length > 0}>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face-shock.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Oh no! No card matches all of that. Take a filter off, or hit Reset to see every card again.</p>
          </div>
        </div>
        <ol className="crc-grid" id="crcGrid" aria-label="Cards" hidden={!!f && (table || !shown.length)}>
          {failed ? <li className="crc-fail">The cards didn't load. Refresh the page to try again.</li> : lastGrid.current?.map(c => <Tile key={c.id} c={c} onOpen={open} />)}
        </ol>
        <div className="crc-tabwrap" id="crcTabWrap" hidden={!f || !table || !shown.length}>
          <table className="crc-tab">
            <thead>
              <tr>
                <th scope="col" className="crc-th-n">#</th>
                {th('name', 'Card')}
                {th('elixir', 'Elixir', 'crc-th-num')}
                {th('usage', 'Usage', 'crc-th-num')}
                {th('wr', 'Win rate', 'crc-th-num')}
                {th('usage', 'Games', 'crc-th-num crc-opt')}
                <th scope="col" className="crc-th-num crc-opt">Evo</th>
                <th scope="col" className="crc-th-num crc-opt">Hero</th>
              </tr>
            </thead>
            <tbody id="crcRows">{lastRows.current?.map(c => <Row key={c.id} c={c} onOpen={open} />)}</tbody>
          </table>
        </div>
      </section>
      {/* USAGE VS WIN RATE (Nov 13 2026): every card with 100+ games, placed by how often it's played (x, square-root scale so the
          crowd of rarer cards spreads out) and how often it wins (y). Split at 50% and at the average card's usage. It follows the
          finder's filters above, so "Spells" shows only the spells. Tap a card = its panel. */}
      <section className="ct-sec" aria-labelledby="crmTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="crmTitle">Usage vs win rate</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face-laugh.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Further right means more played, higher up means more wins. The top-left corner hides the gems nobody uses yet. Like my stretching routine.</p>
          </div>
        </header>
        {failed ? (
          <><div className="crm" id="crmChart"><p className="crc-fail">This didn't load. Refresh the page to try again.</p></div><p className="crm-note" id="crmNote" /></>
        ) : (
          <Chart all={all} list={f ? shown : null} byId={data?.byId} onOpen={open} />
        )}
      </section>
      <section className="ct-sec ct-sec--last" aria-labelledby="crcHowTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="crcHowTitle">How it's counted</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face-mew.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Every number comes from real ranked battles at the very top, counted fresh every morning. Nothing made up, just like this jawline.</p>
          </div>
        </header>
        <ol className="ct-steps">
          <li>Every morning we read the last 30 battles of each player in the Path of Legends top 1,000 and keep only the ranked 1v1 games played since the last count.</li>
          <li>Both decks in a battle count, so every battle adds two decks. A card's games = the decks it was in; its usage = the share of all those decks.</li>
          <li>Win rate = the games its deck won. A card in a winning deck gets the win, even if it never left the hand.</li>
          <li>Evolution and hero games are the times a card was played in its evolution or hero slot, out of all its games.</li>
          <li>A win rate needs 100 games before it's ranked or placed on the chart, so a lucky handful can't top the list.</li>
          <li>Green means even the low end of the win rate's 95% range is above 50%, red means even the high end is below it, and grey means it's too close to call.</li>
        </ol>
      </section>
      {/* THE CARD PANEL: one <dialog> for the open card (?card=<id>); phones = a sheet from the bottom */}
      <dialog className="crc-dlg" id="crcDlg" aria-labelledby="crcDlgName" ref={dlg}
        onClick={e => { if (e.target === dlg.current) dlg.current!.close(); }}
        onKeyDown={e => {
          if ((e.target as Element).matches('input, textarea')) return;
          if (e.key === 'ArrowRight') step(1);
          else if (e.key === 'ArrowLeft') step(-1);
        }}>
        <div className="crc-dlg-in" id="crcDlgIn" ref={box}>
          {pc && data && <Panel c={pc} data={data} form={form} setForm={setForm} pos={ring().findIndex(x => x.id === pc.id) + 1} of={ring().length} total={all.length} onOpen={open} onStep={step} onClose={() => dlg.current?.close()} />}
        </div>
      </dialog>
    </>
  );
}

const tags = (c: C) => <>{(c.evo || 0) & 1 ? <span className="crc-tag crc-tag--evo">Evo</span> : null}{(c.evo || 0) & 2 ? <span className="crc-tag crc-tag--hero">Hero</span> : null}</>;

function Tile({ c, onOpen }: { c: C; onOpen: (id: number) => void }) {
  return (
    <li>
      <button type="button" className="crc-c" data-card={c.id} data-v={c.verdict} aria-label={label(c)} onClick={() => onOpen(c.id)}>
        <span className="crc-art"><span className="crc-pic"><CardImg id={c.id} w={150} h={200} /><span className="crd-cost">{c.elixir ?? '?'}</span></span><span className="crc-tags">{tags(c)}</span></span>
        <span className="crc-row"><span className="crc-name">{c.name}</span><span className="crc-rank">#{c.rank}</span></span>
        <span className="crc-nums"><span><small>Usage</small><b>{pct(c.usage)}</b></span><span className="crc-wr"><small>Win rate</small><b>{wrText(c)}</b></span></span>
      </button>
    </li>
  );
}

function Row({ c, onOpen }: { c: C; onOpen: (id: number) => void }) {
  const share = (v: number | null, has: number) => (has ? (v == null ? '–' : pct(v, 0)) : <span className="crc-nil">–</span>);
  const evo = c.evo || 0;
  return (
    <tr data-v={c.verdict}>
      <td className="crc-td-n">{c.rank}</td>
      <td><button type="button" className="crc-tc" data-card={c.id} aria-label={label(c)} onClick={() => onOpen(c.id)}><CardImg id={c.id} w={30} h={40} /><span><b>{c.name}</b><small>{RAR1[c.rarity] || c.rarity} · {TYPE1[c.type!] || c.type}</small></span></button></td>
      <td className="crc-td-num"><span className="crc-drop">{c.elixir ?? '?'}</span></td>
      <td className="crc-td-num crc-td-use">{pct(c.usage)}</td>
      <td className="crc-td-num crc-td-wr">{wrText(c)}</td>
      <td className="crc-td-num crc-opt">{CR.num(c.games)}</td>
      <td className="crc-td-num crc-opt">{share(c.evoShare, evo & 1)}</td>
      <td className="crc-td-num crc-opt">{share(c.heroShare, evo & 2)}</td>
    </tr>
  );
}

// ---- 2. Usage vs win rate: x = usage on a square-root scale (the long tail of rare cards spreads out), y = win rate.
// The domain is every ranked card's, so a filter never rescales the axes; split at 50% and the average card's usage. ----
function Chart({ all, list, byId, onOpen }: { all: C[]; list: C[] | null; byId?: Map<number, CR.Card>; onOpen: (id: number) => void }) {
  const plot = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState<{ id: number; left: string; bottom: string } | null>(null);
  const [tipFor, setTipFor] = useState<{ id: number; left: string; bottom: string } | null>(null); // the tip keeps its last card once hidden
  const show = (b: HTMLElement | null) => {
    if ((b ? +b.dataset.card! : null) === (hot?.id ?? null)) return;
    if (!b) return setHot(null);
    const h = { id: +b.dataset.card!, left: b.style.left, bottom: b.style.bottom };
    setHot(h);
    setTipFor(h);
  };
  if (!list) return <><div className="crm" id="crmChart" /><p className="crm-note" id="crmNote" /></>;
  const rk = all.filter(ranked);
  const avgUse = all.reduce((s, c) => s + (c.usage || 0), 0) / all.length;
  const xTop = Math.ceil(Math.max(...rk.map(c => c.usage), 1) / 5) * 5;
  const yLo = Math.floor(Math.min(48, ...rk.map(c => c.winRate)) / 2) * 2;
  const yHi = Math.ceil(Math.max(52, ...rk.map(c => c.winRate)) / 2) * 2;
  const X = (v: number) => Math.sqrt(Math.max(0, v) / xTop) * 100;
  const Y = (v: number) => ((v - yLo) / (yHi - yLo)) * 100;
  const xTicks = [0, 1, 2.5, 5, 10, 20, 30, 40, 50].filter(v => v <= xTop);
  const yTicks = Array.from({ length: (yHi - yLo) / 2 + 1 }, (_, k) => yLo + k * 2);
  const pts = list.filter(ranked).sort((a, b) => a.games - b.games); // most played drawn last = on top
  const filtered = list.length !== all.length;
  const few = list.length - pts.length;
  const note = `${CR.num(pts.length)} ${pts.length === 1 ? 'card' : 'cards'} with ${MIN}+ games` + (filtered ? ', matching your filters above' : '') +
    `. ${CR.num(few)} with fewer ${few === 1 ? "isn't" : "aren't"} placed. Usage runs on a square-root scale.`;
  // nearest point within 36px of the pointer (the dots are 30px, so the crowd near 0% stays reachable)
  const near = (e: React.PointerEvent) => {
    let best: HTMLElement | null = null;
    let bd = 36 * 36;
    for (const b of plot.current!.querySelectorAll<HTMLElement>('.crm-pt')) {
      const r = b.getBoundingClientRect();
      const dx = r.left + r.width / 2 - e.clientX;
      const dy = r.top + r.height / 2 - e.clientY;
      const d = dx * dx + dy * dy;
      if (d < bd) (bd = d), (best = b);
    }
    return best;
  };
  const tc = tipFor ? (byId?.get(tipFor.id) as C | undefined) : undefined;
  const tv = tc ? all.find(c => c.id === tc.id) : undefined;
  return (
    <>
      <div className="crm" id="crmChart">
        {!pts.length ? <p className="crc-fail">No card with 100+ games matches your filters. Take one off to fill the chart.</p> : (
          <>
            <div className="crm-y" aria-hidden="true"><span className="crm-unit">Win rate</span>{yTicks.map(v => <span key={v} style={{ bottom: Y(v).toFixed(2) + '%' }}>{v}%</span>)}</div>
            <div className="crm-plot" id="crmPlot" ref={plot}
              onPointerMove={e => e.pointerType === 'mouse' && show(near(e))}
              onPointerLeave={() => show(null)}
              onFocus={e => (e.target as Element).matches('.crm-pt') && show(e.target as HTMLElement)}
              onBlur={() => show(null)}
              onClick={e => {
                const b = (e.target as Element).closest<HTMLElement>('.crm-pt');
                const id = b ? +b.dataset.card! : hot?.id;
                if (id) onOpen(id);
              }}>
              <div className="crm-grid" aria-hidden="true">
                {yTicks.map(v => <i key={'y' + v} className={v === 50 ? 'is-50' : ''} style={{ bottom: Y(v).toFixed(2) + '%' }} />)}
                {xTicks.map(v => <i key={'x' + v} className="is-x" style={{ left: X(v).toFixed(2) + '%' }} />)}
                <i className="is-avg" style={{ left: X(avgUse).toFixed(2) + '%' }}><span>Average card {pct(avgUse)}</span></i>
              </div>
              <span className="crm-q crm-q--tl" aria-hidden="true">Hidden gems</span><span className="crm-q crm-q--tr" aria-hidden="true">Meta staples</span>
              <span className="crm-q crm-q--bl" aria-hidden="true">Off-meta</span><span className="crm-q crm-q--br" aria-hidden="true">Overplayed</span>
              {pts.map(c => (
                <button key={c.id} type="button" className={'crm-pt' + (hot?.id === c.id ? ' is-hot' : '')} data-card={c.id} data-v={c.verdict} data-r={c.rarity}
                  style={{ left: X(c.usage).toFixed(2) + '%', bottom: Y(c.winRate).toFixed(2) + '%' }} aria-label={label(c)}>
                  <img src={CR.img(c.id)} alt="" width="30" height="40" decoding="async" />
                </button>
              ))}
              <div className={'crm-tip' + (tipFor && parseFloat(tipFor.left) > 62 ? ' is-left' : '') + (tipFor && parseFloat(tipFor.bottom) > 70 ? ' is-down' : '')}
                hidden={!hot} role="tooltip" data-v={tv?.verdict} style={tipFor ? { left: tipFor.left, bottom: tipFor.bottom } : undefined}>
                {tv && <><b>{tv.name}</b><span><strong>{pct(tv.winRate)}</strong> win rate</span><span><strong>{pct(tv.usage)}</strong> usage</span><span><strong>{CR.num(tv.games)}</strong> games</span></>}
              </div>
            </div>
            <div className="crm-x" aria-hidden="true">{xTicks.map(v => <span key={v} style={{ left: X(v).toFixed(2) + '%' }}>{v}%</span>)}<span className="crm-unit">Usage, share of decks</span></div>
          </>
        )}
      </div>
      <p className="crm-note" id="crmNote">{note}</p>
    </>
  );
}

function Panel({ c, data, form: form0, setForm, pos, of, total, onOpen, onStep, onClose }: {
  c: C; data: Data; form: number; setForm: (f: number) => void; pos: number; of: number; total: number;
  onOpen: (id: number) => void; onStep: (n: number) => void; onClose: () => void;
}) {
  const { byId } = data;
  const evo = c.evo || 0;
  const forms: [number, string][] = [[0, 'Normal'] as [number, string]].concat(evo & 1 ? [[1, 'Evolution']] : [], evo & 2 ? [[2, 'Hero']] : []);
  const form = forms.some(([x]) => x === form0) ? form0 : 0;
  const lo = c.winRate - c.margin;
  const hi = c.winRate + c.margin;
  const oneIn = c.usage > 0 ? Math.max(1, Math.round(100 / c.usage)) : 0;
  const verdictText = ({ win: 'Winning', loss: 'Losing', flip: 'Too close to call', few: `Under ${MIN} games`, none: 'No games yet' } as Record<string, string>)[c.verdict];
  const ds = (data.decksWith.get(c.id) || []).slice().sort((a, b) => b.games - a.games);
  const dGames = ds.reduce((s, d) => s + d.games, 0);
  const autofocus = (el: HTMLButtonElement | null) => el?.setAttribute('autofocus', '');

  // how it's played: normal / evolution / hero share of its games
  let split = null;
  if (forms.length > 1 && c.games) {
    const parts: [number, string, number][] = [
      [0, 'Normal', Math.max(0, c.games - (c.evoGames || 0) - (c.heroGames || 0))],
      ...(evo & 1 ? [[1, 'Evolution', c.evoGames || 0] as [number, string, number]] : []),
      ...(evo & 2 ? [[2, 'Hero', c.heroGames || 0] as [number, string, number]] : []),
    ];
    split = (
      <section className="crc-p-sec">
        <h3 className="crc-p-h">How it's played</h3>
        <div className="crc-split" role="img" aria-label={parts.map(([, n, g]) => `${n} ${pct((g / c.games) * 100, 0)}`).join(', ')}>
          {parts.filter(([, , g]) => g > 0).map(([fm, , g]) => <i key={fm} data-f={fm} style={{ flex: g }} />)}
        </div>
        <ul className="crc-split-key">
          {parts.map(([fm, n, g]) => <li key={fm} data-f={fm}><CardImg id={c.id} evo={fm} w={30} h={40} /><span><b>{pct((g / c.games) * 100, 0)}</b>{n}</span><small>{CR.num(g)} games</small></li>)}
        </ul>
      </section>
    );
  }

  // played most with + its top decks: the listed decks (50+ games each) that run it
  let partners = null;
  let top = null;
  if (!data.decks) partners = <p className="crc-p-none">The decks didn't load, so partners and top decks are missing. Refresh the page to try again.</p>;
  else if (!ds.length) partners = <p className="crc-p-none">No deck with {c.name} made the list this time (a deck needs {data.decks.floor || 50} games). Its numbers above still count every game.</p>;
  else {
    const mates = new Map<number, number>();
    for (const d of ds) for (const [id] of d.cards) if (id !== c.id) mates.set(id, (mates.get(id) || 0) + d.games);
    const best = [...mates].sort((a, b) => b[1] - a[1]).slice(0, 8);
    partners = (
      <section className="crc-p-sec">
        <h3 className="crc-p-h">Played most with<small>{CR.num(ds.length)} listed {ds.length === 1 ? 'deck' : 'decks'}, {CR.num(dGames)} games</small></h3>
        <ol className="crc-mates">
          {best.map(([id, g]) => {
            const m = byId.get(id);
            return <li key={id}><button type="button" className="crc-mate" data-card={id} title={`${m?.name || ''}: in ${pct((g / dGames) * 100, 0)} of these games`} onClick={() => onOpen(id)}><CardImg id={id} alt={m?.name || ''} w={60} h={80} /><b>{pct((g / dGames) * 100, 0)}</b></button></li>;
          })}
        </ol>
      </section>
    );
    top = (
      <section className="crc-p-sec">
        <h3 className="crc-p-h">Its top decks<small>Most played first</small></h3>
        <div className="crc-p-decks">
          {ds.slice(0, 3).map(d => (
            <article key={CR.key(d.cards)} className="crc-pd" data-v={d.verdict}>
              <header><div><h4>{d.name}</h4><p>{CR.num(d.games)} games · {d.avg.toFixed(1)} elixir</p></div><b className="crc-pd-wr">{pct(d.winRate)}</b></header>
              <ol className="crc-pd-hand">
                {d.cards.map(([id, fm], i) => {
                  const n = (fm === 1 ? 'Evo ' : fm === 2 ? 'Hero ' : '') + (byId.get(id)?.name || id);
                  return <li key={i} className={id === c.id ? 'is-me' : undefined}><button type="button" data-card={id} title={n} onClick={() => onOpen(id)}><CardImg id={id} evo={fm} alt={n} w={60} h={80} /></button></li>;
                })}
              </ol>
              <footer>
                <CopyKey className="cr-key crc-pd-copy" act="copy" dataKey={CR.key(d.cards)} deck={d.cards} tower={d.tower}>Copy deck</CopyKey>
                <a className="cr-key crc-pd-pen" href={CR.builderLink(d.cards, d.tower)} aria-label={'Edit ' + d.name + ' in the Deck Builder'} title="Edit in the Deck Builder">{ICO.pen}</a>
              </footer>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <>
      <header className="crc-p-head">
        <span className="crc-p-rank" title={`Most used #${c.rank} of ${total}`}>#{c.rank}</span>
        <div className="crc-p-id"><small><i className="crc-gem" data-r={c.rarity} aria-hidden="true" />{RAR1[c.rarity] || c.rarity} · {TYPE1[c.type!] || c.type} · {c.elixir ?? '?'} elixir</small><h2 id="crcDlgName">{c.name}</h2></div>
        <div className="crc-p-nav">
          <button type="button" className="crd-edit" data-act="prev" aria-label="Previous card" title="Previous card (←)" onClick={() => onStep(-1)}>{ICO.prev}</button>
          <span className="crc-p-pos">{pos} / {of}</span>
          <button type="button" className="crd-edit" data-act="next" aria-label="Next card" title="Next card (→)" onClick={() => onStep(1)}>{ICO.next}</button>
          <button type="button" className="crd-edit crc-p-x" data-act="close" ref={autofocus} aria-label="Close" title="Close (Esc)" onClick={onClose}>{ICO.close}</button>
        </div>
      </header>
      <div className="crc-p-body">
        <div className="crc-p-side">
          <div className="crc-p-art" data-f={form}><span className="crc-pic"><CardImg id={c.id} evo={form} alt={(form === 1 ? 'Evo ' : form === 2 ? 'Hero ' : '') + c.name} w={300} h={400} lazy={false} /><span className="crd-cost">{c.elixir ?? '?'}</span></span></div>
          {forms.length > 1 && (
            <div className="crc-p-forms" role="group" aria-label="Card form">
              {forms.map(([fm, n]) => <button key={fm} type="button" className="crd-st" data-act="form" data-f={fm} aria-pressed={fm === form} onClick={() => setForm(fm)}>{n}</button>)}
            </div>
          )}
        </div>
        <div className="crc-p-main">
          <dl className="crc-p-stats">
            <div className="crc-p-wr" data-v={c.verdict} title={c.games ? `95% sure the real win rate is between ${lo.toFixed(1)}% and ${hi.toFixed(1)}%` : ''}><dt>Win rate</dt><dd><b>{wrText(c)}</b><small>{verdictText}{c.games >= MIN ? ` · ${lo.toFixed(1)}–${hi.toFixed(1)}%` : ''}</small></dd></div>
            <div><dt>Usage</dt><dd><b>{pct(c.usage)}</b><small>{oneIn ? `About 1 in ${CR.num(oneIn)} decks` : 'Not played'}</small></dd></div>
            <div><dt>Games</dt><dd><b>{CR.num(c.games)}</b><small>{CR.num(Math.round((c.games * c.winRate) / 100))} wins</small></dd></div>
          </dl>
          {split}
          {partners}
          {top}
          <div className="crc-p-keys">
            <a className="cr-key cr-key--red" href={CR.u('/clash-royale/decks?with=' + c.id)}>{ICO.decks}Every deck with it</a>
            <a className="cr-key" href={CR.u(`/clash-royale/deck-builder?deck=${c.id}&slots=${form}`)}>{ICO.pen}Build with it</a>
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
      last = e.touches.length === 1 && phone() ? { x: t.clientX, y: t.clientY, head: !!el.closest('.crc-p-head') && !el.closest('button') } : null;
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
