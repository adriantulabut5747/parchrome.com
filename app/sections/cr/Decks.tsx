// /clash-royale/decks, "The ranking" (Dec 23 2026, Adrian's pick of three designs): one row a deck, tap it for the rest.
// Data = /cr-decks.json + /cr-cards.json, both written by scripts/cr-meta.mjs. The lobby, Cards and Leaderboard link into it,
// so the address holds the view: ?sort=wr|elixir, ?style=cycle, ?q=hog, ?with=<ids>&without=<ids>.
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageBanner } from '~/shell/PageBanner';
import war from './art/war.webp';
import * as CR from './core';
import { STYLES } from './core';
import { find, flat } from './find';
import { CopyKey, days, Rest, verdict } from './parts';
import { BALANCE } from './season';
import { LikeKey, SharePanel, useLikes, useShare, type Likes } from './social';
import './lobby.css';
import './decks.css';
import './phone.css';

const PAINT = import.meta.glob<string>('./art/paint/*.webp', { eager: true, query: '?url', import: 'default' });
// the liked flame's ember fill (the CoC cards' gradient), in the document's body so every flame finds it
const FLAME = <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false"><defs><linearGradient id="crdFlameFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd36b" /><stop offset=".55" stopColor="#ff8a3d" /><stop offset="1" stopColor="#e2531f" /></linearGradient></defs></svg>;

const SORTS: [string, string][] = [['games', 'Most played'], ['wr', 'Best win rate'], ['elixir', 'Cheapest']];

// Lucide (ISC)
const Icon = ({ d }: { d: keyof typeof PATHS }) => <svg viewBox="0 0 24 24" className="rd-i" aria-hidden="true">{PATHS[d]}</svg>;
const PATHS = {
  glass: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.500 4.500" /></>,
  filter: <path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" />,
  down: <path d="m6 9 6 6 6-6" />,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1" /></>,
  pen: <><path d="M12 20h9" /><path d="M16.500 3.500a2.120 2.120 0 0 1 3 3L7 19l-4 1 1-4Z" /></>,
  share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.590 13.510l6.830 3.980M15.410 6.510l-6.820 3.980" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
};

type Row = CR.DeckRow & CR.DeckName & { ids: Set<number>; key: string; avg: number; margin: number; names: string[]; label: string };
interface Data { file: CR.DecksFile; byId: Map<number, CR.Card>; decks: Row[]; pool: CR.Card[] }
interface State { sort: string; style: string; q: string; with: number[]; without: number[] }

const cardName = (byId: Map<number, CR.Card>, id: number, evo?: number) => (evo === 1 ? 'Evo ' : evo === 2 ? 'Hero ' : '') + (byId.get(id)?.name || 'Card');
const pickOf = (q: URLSearchParams, k: string, list: [string, string][]) => (list.some(([v]) => v === q.get(k)) ? q.get(k)! : '');
const idsOf = (q: URLSearchParams, k: string) => [...new Set((q.get(k) || '').split(',').map(Number).filter(Boolean))];
const fromAddress = (): State => {
  const q = new URLSearchParams(location.search);
  return { sort: pickOf(q, 'sort', SORTS) || 'games', style: pickOf(q, 'style', STYLES), q: (q.get('q') || '').slice(0, 60), with: idsOf(q, 'with'), without: idsOf(q, 'without') };
};

function read(file: CR.DecksFile, { byId }: CR.CardsFile): Data {
  const decks = file.decks.map(d => {
    const cards = CR.order(d.cards, byId), n = CR.name(cards, byId), label = STYLES.find(([k]) => k === n.style)?.[1] ?? '';
    return {
      ...d, ...n, cards, label, ids: new Set(cards.map(c => c[0])), key: CR.key(cards), avg: CR.avgElixir(cards, byId), margin: verdict(d.winRate, d.games).margin,
      names: [n.name, label, ...cards.map(([id, evo]) => cardName(byId, id, evo))].map(flat),
    };
  });
  const used = new Set(decks.flatMap(d => [...d.ids]));
  const pool = [...used].map(id => byId.get(id)).filter((c): c is CR.Card => !!c).sort((a, b) => (a.elixir ?? 99) - (b.elixir ?? 99) || a.name.localeCompare(b.name));
  return { file, byId, decks, pool };
}

export function Decks() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [st, setSt] = useState<State | null>(null);
  const [filters, setFilters] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const scrollTo = useRef(false);
  const likes = useLikes('cr-decks', !!data);
  const share = useShare();
  const [flame, setFlame] = useState(false);
  useEffect(() => setFlame(true), []);

  useEffect(() => {
    let on = true;
    Promise.all([CR.json<CR.DecksFile>('/cr-decks.json'), CR.cards()])
      .then(([file, cards]) => { if (on) { setSt(fromAddress()); setData(read(file, cards)); } })
      .catch(() => on && setFailed(true));
    return () => { on = false; };
  }, []);

  // every change of the view goes into the address
  useEffect(() => {
    if (!st) return;
    const url = new URL(location.href);
    const set = (k: string, v: string) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k));
    set('sort', st.sort === 'games' ? '' : st.sort);
    set('style', st.style);
    set('q', st.q.trim());
    set('with', st.with.join(','));
    set('without', st.without.join(','));
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    if (scrollTo.current) bar.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    scrollTo.current = false;
  }, [st]);

  const change = (f: (s: State) => Partial<State>) => { share.reset(); setSt(s => (s ? { ...s, ...f(s) } : s)); };
  const drop = (id: number) => change(s => ({ with: s.with.filter(x => x !== id), without: s.without.filter(x => x !== id) }));
  // the card picker: once = must have it, twice = must not, again = off
  const cycleCard = (id: number) => change(s =>
    s.with.includes(id) ? { with: s.with.filter(x => x !== id), without: [...s.without, id] }
      : s.without.includes(id) ? { without: s.without.filter(x => x !== id) } : { with: [...s.with, id] });
  // a card in a deck = every deck with it
  const withCard = (id: number) => { scrollTo.current = true; change(s => ({ with: s.with.includes(id) ? s.with : [...s.with, id], without: s.without.filter(x => x !== id) })); };
  const reset = () => change(() => ({ style: '', q: '', with: [], without: [] }));

  const list = useMemo(() => {
    if (!data || !st) return [];
    return find(data.decks, st.q)
      .filter(d => (!st.style || d.style === st.style) && st.with.every(id => d.ids.has(id)) && !st.without.some(id => d.ids.has(id)))
      .sort((a, b) => (st.sort === 'wr' ? b.winRate - a.winRate : st.sort === 'elixir' ? a.avg - b.avg : 0) || b.games - a.games);
  }, [data, st]);

  const view = st ? [st.sort, st.style, st.q, st.with, st.without].join('|') : '';
  const picked = st ? [...st.with, ...st.without] : [];
  const byId = data?.byId;
  const old = data && Date.parse(data.file.to || data.file.updated) < Date.parse(BALANCE.day);
  // on phones the keys stay under the top bar, so a pick far down the list goes back up to its start
  const styles = (className: string, phone = false) => (
    <div className={'ry-tabs ' + className} role="group" aria-label="Playstyle">
      {[['', 'All'], ...STYLES].map(([k, t]) => <button key={k} type="button" aria-pressed={(st?.style ?? '') === k} onClick={() => { scrollTo.current = phone && bar.current!.getBoundingClientRect().top < 0; change(() => ({ style: k })); }}>{phone ? t.split(' ')[0] : t}</button>)}
    </div>
  );

  return (
    <div className="ry rd ph">
      <div className="rd-in">
        <PageBanner title="Decks" art={<img className="pb-art" src={war} alt="" decoding="async" fetchPriority="high" />}>
          What the top 1,000 players used{data ? ` on ${days(data.file)}${old ? `, before the ${BALANCE.date.replace(' ', '\u00a0')} balance changes` : ''}` : ' in ranked battles'}.
        </PageBanner>

        <div className="rd-find" ref={bar}>
          <label className="ry-field">
            <Icon d="glass" />
            <input type="search" aria-label="Find a card or a deck" placeholder="Find a card or a deck" autoComplete="off" spellCheck="false" enterKeyHint="search"
              value={st?.q ?? ''} onChange={e => { const q = e.target.value.slice(0, 60); change(() => ({ q })); }} />
          </label>
          {styles('rd-styles')}
          <button type="button" className="ry-key rd-fkey" aria-label="Filters" aria-expanded={filters} aria-controls="rdFilters" onClick={() => data && setFilters(!filters)}>
            <Icon d="filter" /><span>Cards</span>
            {picked.length > 0 && <b>{picked.length}</b>}
          </button>
        </div>
        {styles('rd-by', true)}
        {filters && st && (
          <section className="rd-filters ry-box" id="rdFilters" aria-label="Filters">
            {styles('ry-tabs--wrap rd-tabs-in')}
            <p>Tap a card to see the decks with it. Tap it again to see the decks without it.</p>
            <ul>
              {data!.pool.map(c => {
                const s = st.with.includes(c.id) ? 'with' : st.without.includes(c.id) ? 'without' : '';
                return (
                  <li key={c.id}>
                    <button type="button" className={s && 'is-' + s} title={c.name} aria-label={(s === 'without' ? 'No ' : '') + c.name} aria-pressed={!!s} onClick={() => cycleCard(c.id)}>
                      <span className="ry-c"><img src={CR.img(c.id)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <button type="button" className="ry-key rd-done" onClick={() => setFilters(false)}>{list.length ? `Show ${list.length} deck${list.length > 1 ? 's' : ''}` : 'No deck matches'}</button>
          </section>
        )}
        {(picked.length > 0 || st?.style) && (
          <div className="rd-chips">
            {st!.style && <button type="button" className="rd-chip--style" aria-label={'Remove ' + STYLES.find(([k]) => k === st!.style)![1]} onClick={() => change(() => ({ style: '' }))}>{STYLES.find(([k]) => k === st!.style)![1]}<Icon d="close" /></button>}
            {picked.map(id => (
              <button key={id} type="button" aria-label={'Remove ' + cardName(byId!, id)} onClick={() => drop(id)}>
                <img src={CR.img(id)} alt="" width="136" height="200" />{st!.without.includes(id) ? 'No ' : ''}{cardName(byId!, id)}<Icon d="close" />
              </button>
            ))}
            <button type="button" className="rd-reset" onClick={reset}>Reset</button>
          </div>
        )}

        <div className="rd-top">
          <h2 role="status" aria-live="polite">{!st ? 'Decks' : list.length === data!.decks.length ? `${list.length} decks` : `${list.length} of ${data!.decks.length} decks`}</h2>
          <div className="ry-tabs rd-sorts" role="group" aria-label="Sort decks">
            {SORTS.map(([k, t]) => <button key={k} type="button" aria-pressed={(st?.sort ?? 'games') === k} onClick={() => change(() => ({ sort: k }))}>{t}</button>)}
          </div>
          <label className="rd-sort">
            <select aria-label="Sort decks" value={st?.sort ?? 'games'} onChange={e => { const sort = e.target.value; change(() => ({ sort })); }}>
              {SORTS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
            </select>
            <Icon d="down" />
          </label>
        </div>

        {failed ? <p className="ry-fail">The decks did not load. Refresh the page to try again.</p>
          : st && !list.length ? (
            <div className="ry-fail rd-none"><b>No deck matches that</b><p>Take a filter off, or start over.</p><button type="button" className="ry-key" onClick={reset}>Show every deck</button></div>
          ) : (
            <ol className="rd-list ry-box">
              {st ? list.map((d, i) => (
                <Deck key={d.key} d={d} no={i + 1} byId={byId!} view={view} likes={likes} share={share} onCard={withCard} />
              )) : Array.from({ length: 8 }, (_, i) => <Empty key={i} />)}
            </ol>
          )}
        {list.length > 12 && <Rest key={view}>All {list.length} decks</Rest>}

        <details className="rd-how ry-box">
          <summary><img src={CR.u('/images/clash-royale/knight/face-laugh.webp')} alt="Goldie the Golden Knight" width="44" height="44" loading="lazy" decoding="async" /><span><b>How this is counted</b>Every one is a real ranked battle. As real as my hair.</span><Icon d="down" /></summary>
          <ul>
            <li>We read the last 30 battles of every player in the top 1,000 and keep the ranked ones{data && <>. That gave {CR.num(data.file.battles)} battles</>}.</li>
            <li>A deck needs {data?.file.floor ?? 50} games to be listed. With so few games a win rate can still move by a few percent, so open a deck to see its likely range.</li>
            <li>An evolution or a hero counts as its own card. The same deck with a plain Knight is another deck.</li>
          </ul>
        </details>
      </div>
      {flame && createPortal(FLAME, document.body)}
    </div>
  );
}

/** The room a deck takes until the numbers load. */
const Empty = () => (
  <li className="rd-row" aria-hidden="true">
    <span className="rd-tile" /><div className="rd-id"><h3>{'\u00a0'}</h3><p>{'\u00a0'}</p></div>
    <ul className="rd-hand ry-hand">{Array.from({ length: 8 }, (_, i) => <li key={i}><span className="ry-c" /></li>)}</ul>
  </li>
);

function Deck({ d, no, byId, view, likes, share, onCard }: {
  d: Row; no: number; byId: Map<number, CR.Card>; view: string; likes: Likes; share: ReturnType<typeof useShare>; onCard: (id: number) => void;
}) {
  // null = never opened. After that its panel stays drawn, so it can close smoothly. Its own state, so opening one does not redraw the list
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => setOpen(o => o && false), [view]); // another sort or filter shuts it
  const tower = d.tower != null ? byId.get(d.tower) : undefined;
  const link = CR.builderLink(d.cards, d.tower);
  const cards = (big?: boolean) => d.cards.map(([id, evo]) => {
    const n = cardName(byId, id, evo);
    return (
      <li key={id}>
        <button type="button" title={big ? undefined : n} aria-label={n + ', show every deck with it'} onClick={() => onCard(id)}>
          <span className="ry-c"><img src={CR.img(id, evo)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span>{big && <small>{n}</small>}
        </button>
      </li>
    );
  });
  return (
    <li className={'rd-row' + (open ? ' is-open' : '')}>
      <span className="rd-tile"><img src={PAINT[`./art/paint/${d.wincon}.webp`] ?? CR.img(d.wincon!)} alt="" width="260" height="300" loading="lazy" decoding="async" /><b>{no}</b></span>
      <div className="rd-id">
        <h3><button type="button" className="rd-tog" aria-expanded={!!open} onClick={() => { share.close(); setOpen(!open); }}>{d.name}</button></h3>
        <p><span>{d.label}, </span>{d.avg.toFixed(1)} elixir<Icon d="down" /></p>
      </div>
      <p className="rd-wr"><b>{d.winRate.toFixed(1)}%</b>{CR.num(d.games)} games</p>
      <CopyKey className="ry-key rd-copy" deck={d.cards} tower={d.tower} label={`Copy ${d.name}`}><Icon d="copy" /><span>Copy</span></CopyKey>
      <ul className="rd-hand ry-hand" aria-label="Cards">{cards()}</ul>
      {open !== null && (
        <div className="rd-more"><div>
          <ul className="rd-big" aria-label="Cards">{cards(true)}</ul>
          <dl>
            <div className="rd-sp"><dt>Evolutions and heroes</dt><dd>{CR.specials(d.cards, byId).join(', ') || 'None'}</dd></div>
            <div className="rd-ps"><dt>Playstyle</dt><dd>{d.label}</dd></div>
            {tower && <div><dt>Tower troop</dt><dd>{tower.name}</dd></div>}
            <div><dt>Four card cycle</dt><dd>{CR.cycle(d.cards, byId)} elixir</dd></div>
            <div><dt>Likely win rate</dt><dd>{Math.round(d.winRate - d.margin)} to {Math.round(d.winRate + d.margin)}%</dd></div>
          </dl>
          <div className="rd-act">
            <CopyKey className="ry-key ry-key--red rd-copy2" deck={d.cards} tower={d.tower}>Copy deck</CopyKey>
            <a className="ry-key rd-edit" href={link} title="Edit in the Deck Builder" aria-label="Edit in the Deck Builder"><Icon d="pen" /><span>Edit in the Deck Builder</span></a>
            <button type="button" className="ry-key ry-key--sq" data-act="share" aria-expanded={share.isOpen(d.key)} aria-label="Share this deck" title="Share this deck"
              onClick={() => share.toggle(d.key, location.origin + link, d.name + ' deck on Parchrome')}><Icon d="share" /></button>
            <LikeKey likes={likes} k={d.key} />
          </div>
        </div></div>
      )}
      {share.at === d.key && <SharePanel share={share} />}
    </li>
  );
}
