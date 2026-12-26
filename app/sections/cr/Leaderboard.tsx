// /clash-royale/leaderboard, "Clean tiles" (Dec 26 2026, Adrian's pick): the best Path of Legends players, each with the deck they last took
// into ranked, on the same rows as the Decks page.
// Data = /cr-top.json (scripts/cr-meta.mjs: rank, rating, clan, latest ranked deck, record, form, climb, seen) +
// /cr-cards.json + /cr-decks.json (a player's exact deck in the meta list; optional).
// Older cr-top.json files (a top 10, Oct 30 2026) lack form / climb / level / clanTag: every one of them is optional.
// The address holds the view: ?q= (name, clan, #tag), ?sort=climb|record (rank = none), ?with=<id>,<id> (last deck has every
// card), ?clan=<tag without #> (or the clan's name when it has no tag), ?deck=<key> (players on that exact deck),
// ?elo=<lo>-<hi> (a bar of the ratings), ?page=, ?player=<tag without #> (an open player).
// The ratings and the clans need 100+ players, so a top 10 file shows neither.
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import * as CR from './core';
import { Fig } from './figures';
import { Icon } from './icons';
import { cardName, CopyKey, How, Tabs, tone, updated, useSaid } from './parts';
import './lobby.css';
import './decks.css';
import './board.css';
import './phone.css';

const PER = 50;
const RECORD_MIN = 5; // Best record ranks players with 5+ decided ranked games in their log
const SORTS: [string, string][] = [['rank', 'Rank'], ['climb', 'Climbing'], ['record', 'Best record']];
// search: lower case, accents off, "#" and spaces ignored for tags
const fold = (s?: string) => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const signed = (n: number) => (n > 0 ? '+' : n < 0 ? '\u2212' : '\u00b1') + Math.abs(n);
const upDown = (n: number) => (n > 0 ? 'is-up' : n < 0 ? 'is-down' : undefined);

interface RawPlayer {
  rank: number; tag: string; name: string; elo?: number; clan?: string; clanTag?: string; deck?: CR.Deck | null; tower?: number;
  games?: number; wins?: number; form?: string; climb?: number; span?: number; seen?: string; level?: number;
}
interface Player extends RawPlayer { t: string; find: string; deck: CR.Deck | null; key?: string; ids?: Set<number>; dname?: string; wincon?: number; avg?: number; wr: number | null }
interface TopFile { updated?: string; players?: RawPlayer[] }
interface State { q: string; sort: string; with: number[]; clan: string; deck: string; elo: [number, number] | null; page: number }
interface Data { players: Player[]; byId: Map<number, CR.Card>; meta: Map<string, CR.DeckRow>; twins: Map<string, number>; updated?: string; sorts: [string, string][]; picks: [number, number][] }

const ck = (p: RawPlayer) => (p.clanTag ? p.clanTag.replace('#', '') : p.clan || ''); // a clan's key in the address
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

export function Leaderboard() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [st, setSt] = useState<State | null>(null);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [qText, setQText] = useState('');
  const [filters, setFilters] = useState(false);
  const scrollTo = useRef(false);
  const deepTag = useRef('');
  const bar = useRef<HTMLDivElement>(null);
  const typing = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    let on = true;
    Promise.all([CR.json<TopFile>('/cr-top.json'), CR.cards(), CR.json<CR.DecksFile>('/cr-decks.json').catch(() => null)])
      .then(([top, cards, deckData]) => {
        if (!on) return;
        const { byId } = cards;
        // every player: their deck in the game's order + its name, record, search words
        const twins = new Map<string, number>();
        const players: Player[] = (top.players || []).filter(p => p && p.tag).sort((a, b) => a.rank - b.rank).map(p0 => {
          const p = { ...p0 } as Player;
          p.t = p.tag.replace('#', '');
          p.find = fold(p.name) + '\n' + fold(p.clan) + '\n' + p.t.toLowerCase();
          if (p.deck?.length === 8) {
            p.deck = CR.order(p.deck, byId);
            p.key = CR.key(p.deck);
            p.ids = new Set(p.deck.map(c => c[0]));
            const n = CR.name(p.deck, byId);
            p.dname = n.name;
            p.wincon = n.wincon;
            p.avg = CR.avgElixir(p.deck, byId);
            twins.set(p.key, (twins.get(p.key) || 0) + 1);
          } else p.deck = null;
          p.wr = p.games ? ((p.wins || 0) / p.games) * 100 : null;
          return p;
        });
        const N = players.length;
        const meta = new Map<string, CR.DeckRow>();
        for (const d of deckData?.decks || []) meta.set(CR.key(d.cards), d);
        const sorts = SORTS.filter(([k]) => k === 'rank' || (k === 'climb' ? players.some(p => p.climb != null) : players.some(p => (p.games || 0) >= RECORD_MIN)));
        // the card picker: cards in the players' last decks, most played first
        const inDecks = new Map<number, number>();
        players.forEach(p => p.ids?.forEach(id => inDecks.set(id, (inDecks.get(id) || 0) + 1)));
        const picks = [...inDecks].sort((a, b) => b[1] - a[1] || (byId.get(a[0])?.name || '').localeCompare(byId.get(b[0])?.name || ''));

        // state from the address
        const q = new URLSearchParams(location.search);
        const eloQ = (q.get('elo') || '').match(/^(\d+)-(\d+)$/);
        const s: State = {
          q: (q.get('q') || '').slice(0, 60),
          sort: sorts.some(([k]) => k === q.get('sort')) ? q.get('sort')! : 'rank',
          with: (q.get('with') || '').split(',').map(Number).filter(id => byId.has(id)),
          clan: q.get('clan') || '',
          deck: q.get('deck') || '',
          elo: eloQ ? [+eloQ[1], +eloQ[2]] : null,
          page: Math.max(1, parseInt(q.get('page') || '', 10) || 1),
        };
        setQText(s.q);
        // a deep link to a player (?player=TAG): their page, their drawer open, scrolled to
        const deep = (q.get('player') || '').toUpperCase().replace('#', '');
        const opened = new Set<string>();
        if (deep) {
          const i = players.findIndex(x => x.t === deep);
          if (i >= 0) {
            Object.assign(s, { q: '', with: [], clan: '', deck: '', elo: null, sort: 'rank', page: Math.ceil((i + 1) / PER) });
            opened.add(deep);
            deepTag.current = deep;
          }
        }
        setOpen(opened);
        setSt(s);
        setData({ players, byId, meta, twins, updated: top.updated, sorts, picks });
      })
      .catch(e => { console.error(e); if (on) setFailed(true); });
    return () => { on = false; clearTimeout(typing.current); };
  }, []);

  const N = data?.players.length ?? 0;
  const shown = useMemo(() => {
    if (!data || !st) return [];
    const q = fold(st.q).trim();
    const qt = q.replace(/^#/, '').replace(/\s+/g, '');
    const list = data.players.filter(p => {
      if (st.q && !p.find.includes(q) && !(qt.length >= 3 && p.t.toLowerCase().includes(qt))) return false;
      if (st.with.length && !(p.ids && st.with.every(id => p.ids!.has(id)))) return false;
      if (st.clan && ck(p) !== st.clan) return false;
      if (st.deck && p.key !== st.deck) return false;
      if (st.elo && !((p.elo ?? NaN) >= st.elo[0] && (p.elo ?? NaN) <= st.elo[1])) return false;
      return true;
    });
    if (st.sort === 'climb') return list.sort((a, b) => (b.climb ?? -1e9) - (a.climb ?? -1e9) || a.rank - b.rank);
    if (st.sort === 'record')
      return list.sort((a, b) => +((b.games || 0) >= RECORD_MIN) - +((a.games || 0) >= RECORD_MIN) || (b.wr ?? -1) - (a.wr ?? -1) || (b.games || 0) - (a.games || 0) || a.rank - b.rank);
    return list;
  }, [data, st]);
  const pages = Math.max(1, Math.ceil(shown.length / PER));
  const page = st ? Math.min(st.page, pages) : 1;

  // every change of the view: into the address (and the scroll to the ladder's title when asked)
  useEffect(() => {
    if (!st) return;
    const url = new URL(location.href);
    const s = url.searchParams;
    const set = (k: string, v: string | number) => (v ? s.set(k, String(v)) : s.delete(k));
    set('q', st.q);
    set('sort', st.sort === 'rank' ? '' : st.sort);
    set('with', st.with.join(','));
    set('clan', st.clan);
    set('deck', st.deck);
    set('elo', st.elo ? st.elo.join('-') : '');
    set('page', page > 1 ? page : '');
    set('player', open.size === 1 ? [...open][0] : '');
    history.replaceState(null, '', url.pathname + (s.toString() ? '?' + s : '') + url.hash);
  }, [st, open, page]);
  useEffect(() => {
    if (!st) return;
    if (scrollTo.current) bar.current?.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
    scrollTo.current = false;
  }, [st]);
  useEffect(() => {
    if (!data || !deepTag.current) return;
    const t = deepTag.current;
    deepTag.current = '';
    requestAnimationFrame(() => document.querySelector(`.yl [data-tag="${CSS.escape(t)}"]`)?.scrollIntoView({ block: 'center' }));
  }, [data]);

  const change = (f: Partial<State> | ((s: State) => Partial<State>), scroll = false) => {
    scrollTo.current = scroll;
    setSt(s => (s ? { ...s, page: 1, ...(typeof f === 'function' ? f(s) : f) } : s));
  };
  const toggle = (t: string) => setOpen(o => { const n = new Set(o); if (!n.delete(t)) n.add(t); return n; });
  const onType = (v: string) => {
    setQText(v);
    clearTimeout(typing.current);
    typing.current = setTimeout(() => change({ q: v.slice(0, 60) }), 140);
  };

  const byId = data?.byId;
  const chip = (key: string, text: ReactNode, drop: Partial<State>, pic?: number) => (
    <button key={key} type="button" className={pic ? undefined : 'rd-chip--word'} onClick={() => change(drop)}>{pic && <img src={CR.img(pic)} alt="" width="136" height="200" />}{text}<Icon d="close" /></button>
  );
  const chips = !data || !st ? [] : [
    ...st.with.map(id => chip('w' + id, cardName(byId!, id), { with: st.with.filter(x => x !== id) }, id)),
    st.clan && chip('clan', data.players.find(p => ck(p) === st.clan)?.clan || st.clan, { clan: '' }),
    st.deck && chip('deck', 'Same deck: ' + (data.players.find(p => p.key === st.deck)?.dname || 'one deck'), { deck: '' }),
    st.elo && chip('elo', `Rating ${CR.num(st.elo[0])} to ${CR.num(st.elo[1])}`, { elo: null }),
  ].filter(Boolean);
  const slice = shown.slice((page - 1) * PER, page * PER);
  const ready = !!(data && st);
  const goPage = (n: number) => { scrollTo.current = true; setSt(s => (s ? { ...s, page: n } : s)); };
  const reset = () => { clearTimeout(typing.current); setQText(''); change({ q: '', sort: 'rank', with: [], clan: '', deck: '', elo: null }); };

  return (
    <div className="ry rd ph yl">
      <div className="rd-in">
        <PageBanner title="Leaderboard" art="/images/clash-royale/lobby/throne.webp">
          The best {data ? CR.num(N) : ''} ranked players in the world, and the deck each one played last{data?.updated ? ', ' + updated({ updated: data.updated }) : ''}.
        </PageBanner>

        <div className="rd-find" ref={bar}>
          <label className="ry-field">
            <Icon d="glass" />
            <input type="search" aria-label="Find a player, a clan or a tag" placeholder="Find a player or a clan" autoComplete="off" spellCheck="false" enterKeyHint="search" value={qText} onChange={e => ready && onType(e.target.value)} />
          </label>
          <button type="button" className="ry-key rd-fkey" aria-label="Filter by card" aria-expanded={filters} aria-controls="ylFilters" onClick={() => ready && setFilters(!filters)}>
            <Icon d="filter" /><span>Cards</span>{!!st?.with.length && <b>{st.with.length}</b>}
          </button>
        </div>
        {filters && ready && (
          <section className="rd-filters ry-box" id="ylFilters" aria-label="Filter by card">
            <p>Tap cards to see who plays them. The number is how many players have it in their last deck.</p>
            <ul>
              {data.picks.map(([id, n]) => {
                const on = st!.with.includes(id), nm = cardName(byId!, id);
                return (
                  <li key={id}>
                    <button type="button" className={on ? 'is-with' : undefined} title={nm} aria-label={`${nm}, ${CR.num(n)} players`} aria-pressed={on} onClick={() => change({ with: on ? st!.with.filter(x => x !== id) : [...st!.with, id] })}>
                      <span className="ry-c"><img src={CR.img(id)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span><small>{CR.num(n)}</small>
                    </button>
                  </li>
                );
              })}
            </ul>
            <button type="button" className="ry-key rd-done" onClick={() => setFilters(false)}>{shown.length ? `Show ${CR.num(shown.length)} player${shown.length > 1 ? 's' : ''}` : 'Nobody plays that'}</button>
          </section>
        )}
        {chips.length > 0 && <div className="rd-chips yl-chips">{chips}<button type="button" className="rd-reset" onClick={reset}>Reset</button></div>}

        <div className="rd-top">
          <h2 role="status" aria-live="polite">{!ready ? 'Players' : shown.length === N ? `Top ${CR.num(N)}` : `${CR.num(shown.length)} of ${CR.num(N)} players`}</h2>
          {data && data.sorts.length > 1 && <Tabs className="yl-sorts" label="Sort players" items={data.sorts} value={st!.sort} on={sort => change({ sort })} />}
        </div>

        {failed ? <p className="ry-fail">The leaderboard did not load. Refresh the page to try again.</p>
          : ready && !shown.length ? <div className="ry-fail rd-none"><b>Nobody matches that</b><p>Take a filter off, or start over.</p><button type="button" className="ry-key" onClick={reset}>Show every player</button></div>
          : (
            <ol className="rd-list ry-box">
              {data ? slice.map(p => <Row key={p.t} p={p} data={data} open={open.has(p.t)} onToggle={() => toggle(p.t)} onClan={c => change({ clan: c }, true)} onTwins={k => change({ deck: k }, true)} />)
                : Array.from({ length: 10 }, (_, i) => <li key={i} className="rd-row" aria-hidden="true"><span className="rd-tile" /><div className="rd-id"><h3>{'\u00a0'}</h3><p>{'\u00a0'}</p></div><ul className="rd-hand ry-hand">{Array.from({ length: 8 }, (_, k) => <li key={k}><span className="ry-c" /></li>)}</ul></li>)}
            </ol>
          )}
        {ready && pages > 1 && <nav className="yl-pages" aria-label="Pages"><Pager at={page} pages={pages} total={shown.length} go={goPage} /></nav>}

        <Climb data={data} onBar={(lo, hi) => change({ elo: [lo, hi] }, true)} />
        <Clans data={data} onClan={c => change({ clan: c }, true)} />

        <How line="Straight from the game's own leaderboard and battle logs.">
          <li>Rank, rating and clan are what the global Path of Legends leaderboard showed{data?.updated ? ', ' + updated({ updated: data.updated }) : ' that day'}.</li>
          <li>The deck is the one from the player's newest ranked game among their last 30 battles. No ranked game in those 30 means no deck to show.</li>
          <li>A win rate under a deck is from the Decks page, evolutions and heroes included. A deck needs 50 games to be there.</li>
        </How>
      </div>
    </div>
  );
}

/** ‹ 1 … 4 5 6 … 20 ›, the picked page raised */
function Pager({ at, pages, total, go }: { at: number; pages: number; total: number; go: (n: number) => void }) {
  const nums = [...new Set([1, at - 1, at, at + 1, pages].filter(n => n >= 1 && n <= pages))].sort((a, b) => a - b);
  const lo = (at - 1) * PER + 1;
  return (
    <>
      <button type="button" className="ry-key ry-key--sq" disabled={at === 1} aria-label="Previous page" onClick={() => go(at - 1)}><Icon d="prev" /></button>
      {nums.map((n, i) => [
        i && n - nums[i - 1] > 1 ? <span key={'g' + n} className="yl-gap" aria-hidden="true">…</span> : null,
        <button key={n} type="button" className="yl-pg" aria-pressed={n === at} aria-label={'Page ' + n} onClick={() => go(n)}>{n}</button>,
      ])}
      <button type="button" className="ry-key ry-key--sq" disabled={at === pages} aria-label="Next page" onClick={() => go(at + 1)}><Icon d="next" /></button>
      <span className="yl-of">{CR.num(lo)}–{CR.num(Math.min(at * PER, total))} of {CR.num(total)}</span>
    </>
  );
}

/** One player on a Decks row: rank on their win condition, name and clan, rating, the deck. Tap it for the rest. */
function Row({ p, data, open, onToggle, onClan, onTwins }: { p: Player; data: Data; open: boolean; onToggle: () => void; onClan: (k: string) => void; onTwins: (k: string) => void }) {
  const { byId } = data, [said, say] = useSaid();
  const won = p.form ? [...p.form].filter(r => r === 'W').length : 0;
  const m = p.key ? data.meta.get(p.key) : undefined, same = p.key ? (data.twins.get(p.key) || 1) - 1 : 0;
  const tower = p.tower != null ? byId.get(p.tower)?.name : undefined, seen = p.seen ? new Date(p.seen) : undefined;
  const copyTag = () => navigator.clipboard?.writeText(p.tag).then(() => say('Copied'), () => say('Copy failed'));
  const fact = (k: string, v: ReactNode, cls?: string) => <div key={k}><dt>{k}</dt><dd className={cls}>{v}</dd></div>;
  return (
    <li className={'rd-row' + (open ? ' is-open' : '') + (p.deck ? '' : ' is-bare')} data-tag={p.t}>
      {p.deck ? <Fig id={p.wincon} className="rd-tile"><b>{CR.num(p.rank)}</b></Fig> : <span className="rd-tile yl-none"><Icon d="user" /><b>{CR.num(p.rank)}</b></span>}
      <div className="rd-id">
        <h3><button type="button" className="rd-tog" aria-expanded={open} onClick={onToggle}>{p.name}</button></h3>
        <p><bdi>{p.clan || 'No clan'}</bdi><Icon d="down" /></p>
      </div>
      <p className="rd-wr"><b>{p.elo ? CR.num(p.elo) : 'None'}</b>{p.climb != null ? <span className={upDown(p.climb)}>{signed(p.climb)}</span> : 'rating'}</p>
      {p.deck ? <CopyKey className="ry-key rd-copy" deck={p.deck} tower={p.tower} copyKey={p.t} label={`Copy ${p.name}'s deck`}><Icon d="copy" /><span>Copy</span></CopyKey> : <span className="rd-copy" />}
      {p.deck ? <ul className="rd-hand ry-hand" aria-label={p.dname}>{p.deck.map(([id, e]) => <li key={id}><a className="ry-c" href={CR.u('/clash-royale/decks?with=' + id)} title={cardName(byId, id, e)} aria-label={cardName(byId, id, e) + ', show every deck with it'}><img src={CR.img(id, e)} alt="" width="136" height="200" loading="lazy" decoding="async" /></a></li>)}</ul>
        : <p className="rd-hand yl-nodeck">No ranked game in their last 30 battles</p>}
      {open && (
        <div className="rd-more"><div>
          <dl>
            {p.deck && fact('Deck', p.dname)}
            {p.deck && fact('Average elixir', p.avg!.toFixed(1))}
            {m && fact('This deck’s win rate', `${m.winRate.toFixed(1)}% in ${CR.num(m.games)} games`, tone(m.winRate))}
            {tower && fact('Tower troop', tower)}
            {!!p.games && fact('Last ranked games', `${p.wins} won, ${p.games - (p.wins || 0)} lost`)}
            {p.form && fact('Newest first', <span className="yl-form" role="img" aria-label={`${won} won, ${p.form.length - won} lost`}>{[...p.form].map((r, i) => <i key={i} data-r={r} />)}</span>)}
            {seen && fact('Last ranked game', seen.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }))}
            {!!p.level && fact('King level', p.level)}
          </dl>
          <div className="rd-act yl-act">
            {p.deck && <CopyKey className="ry-key ry-key--red rd-copy2" deck={p.deck} tower={p.tower}>Copy deck</CopyKey>}
            {p.clan && <button type="button" className="ry-key" onClick={() => onClan(ck(p))}>Clanmates</button>}
            {same > 0 && <button type="button" className="ry-key" onClick={() => onTwins(p.key!)}>Same deck, {CR.num(same)} more</button>}
            <button type="button" className="ry-key" title={p.tag} onClick={copyTag}>{said ?? 'Copy tag'}</button>
            {p.deck && <a className="ry-key rd-edit" href={CR.builderLink(p.deck, p.tower)} title="Edit in the Deck Builder" aria-label="Edit in the Deck Builder"><Icon d="pen" /><span>Edit in the Deck Builder</span></a>}
          </div>
        </div></div>
      )}
    </li>
  );
}

/** Players per rating (bars 10 or 20 wide) with the lines the top 10, 100 and 1,000 start at. A bar shows its players. */
function Climb({ data, onBar }: { data: Data | null; onBar: (lo: number, hi: number) => void }) {
  const chart = useMemo(() => {
    if (!data || data.players.length < 100) return null;
    const { players } = data;
    const N = players.length;
    const elos = players.map(p => p.elo).filter((e): e is number => Number.isFinite(e));
    if (elos.length < 100) return null;
    const lo0 = Math.min(...elos);
    const hi0 = Math.max(...elos);
    const bin = hi0 - lo0 > 500 ? 20 : 10;
    const lo = Math.floor(lo0 / bin) * bin;
    const n = Math.floor(hi0 / bin) - lo / bin + 1;
    const bins = Array.from({ length: n }, (_, i) => ({ lo: lo + i * bin, hi: lo + i * bin + bin - 1, n: 0, best: Infinity, worst: 0 }));
    players.forEach(p => {
      if (!Number.isFinite(p.elo)) return;
      const b = bins[Math.floor((p.elo! - lo) / bin)];
      b.n++;
      b.best = Math.min(b.best, p.rank);
      b.worst = Math.max(b.worst, p.rank);
    });
    const peak = Math.max(...bins.map(b => b.n));
    const step = peak <= 20 ? 5 : peak <= 50 ? 10 : peak <= 120 ? 25 : 50;
    const ceil = Math.ceil(peak / step) * step;
    const ticks = Array.from({ length: ceil / step + 1 }, (_, k) => k * step);
    const span = n * bin;
    const x = (v: number) => (((v - lo) / span) * 100).toFixed(3) + '%';
    const y = (v: number) => ((v / ceil) * 100).toFixed(2) + '%';
    // the cut lines: #1's rating, then the rating of the last player inside the top 10 / 100 / 1,000
    const cuts = [1, 10, 100, 1000].filter(r => r <= N).map(r => ({ r, elo: players[r - 1]?.elo as number })).filter(c => Number.isFinite(c.elo));
    const at = (c: { elo: number }) => (c.elo - lo + bin / 2) / span; // the middle of its band
    const every = span > 400 ? 100 : 50;
    const xt: number[] = [];
    for (let v = Math.ceil(lo / every) * every; v <= lo + span; v += every) xt.push(v);
    return { n, bins, ticks, cuts, at, x, y, xt };
  }, [data]);
  if (!chart) return null;
  return (
    <section className="yl-sec" aria-labelledby="ylClimb">
      <h2 id="ylClimb">How high they are</h2>
      <p>Players at each rating. The lines are where the top 10, 100 and 1,000 start. Tap a bar to see who is on it.</p>
      <div className="yl-climb ry-box">
        <div className="yl-plot">
          {chart.ticks.map(v => <span key={v} className="yl-y" style={{ bottom: chart.y(v) }}><i>{v}</i></span>)}
          <ol>{chart.bins.map(b => (
            <li key={b.lo}><button type="button" disabled={!b.n} aria-label={`${CR.num(b.lo)} to ${CR.num(b.hi)} rating, ${b.n} players`} title={`${CR.num(b.lo)} to ${CR.num(b.hi)}: ${b.n} player${b.n === 1 ? '' : 's'}`} onClick={() => onBar(b.lo, b.hi)}><i style={{ height: chart.y(b.n) }} /></button></li>
          ))}</ol>
          {chart.cuts.map((c, i) => <span key={c.r} className={'yl-cut' + (chart.at(c) < 0.1 ? ' is-start' : chart.at(c) > 0.9 ? ' is-end' : '')} style={vars({ left: (chart.at(c) * 100).toFixed(2) + '%', '--row': i % 2 })} aria-hidden="true"><b>{c.r === 1 ? 'Number 1' : 'Top ' + CR.num(c.r)}</b></span>)}
          {chart.xt.map(v => <span key={v} className="yl-x" style={{ left: chart.x(v) }} aria-hidden="true">{CR.num(v)}</span>)}
        </div>
      </div>
    </section>
  );
}

/** The clans with the most players here, a dot for each one from number 1 on the left to the last on the right. */
function Clans({ data, onClan }: { data: Data | null; onClan: (k: string) => void }) {
  const clans = useMemo(() => {
    if (!data || data.players.length < 100) return null;
    const { players } = data;
    const map = new Map<string, { k: string; name: string; ranks: number[]; elo: number; n: number }>();
    players.forEach(p => {
      if (!p.clan) return;
      const k = ck(p);
      const c = map.get(k) || map.set(k, { k, name: p.clan, ranks: [], elo: 0, n: 0 }).get(k)!;
      c.ranks.push(p.rank);
      if (Number.isFinite(p.elo)) { c.elo += p.elo!; c.n++; }
    });
    const top = [...map.values()].filter(c => c.ranks.length >= 2).sort((a, b) => b.ranks.length - a.ranks.length || a.ranks[0] - b.ranks[0]).slice(0, 9);
    return top.length >= 3 ? { top, last: players[players.length - 1].rank } : null;
  }, [data]);
  if (!clans) return null;
  return (
    <section className="yl-sec" aria-labelledby="ylClans">
      <h2 id="ylClans">Clans with the most players</h2>
      <p>Each dot is a member, the best on the left. Tap a clan to see its players.</p>
      <ol className="yl-clans">
        {clans.top.map(c => (
          <li key={c.k}>
            <button type="button" className="ry-box" onClick={() => onClan(c.k)}>
              <b>{c.name}</b><strong>{c.ranks.length}</strong>
              <span>Best is number {CR.num(c.ranks[0])}</span><span>players</span>
              <i className="yl-dots" aria-hidden="true">{c.ranks.map((r, j) => <u key={j} style={{ left: (((r - 1) / Math.max(1, clans.last - 1)) * 100).toFixed(2) + '%' }} />)}</i>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
