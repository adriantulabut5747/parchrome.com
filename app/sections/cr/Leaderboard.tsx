// /clash-royale/leaderboard (Nov 14 2026): the Path of Legends top 1,000 with the deck each one last took into ranked.
// Data = /cr-top.json (scripts/cr-meta.mjs, daily: rank, rating, clan, latest ranked deck, record, form, climb, seen) +
// /cr-cards.json (names, art, rarity) + /cr-decks.json (a player's exact deck in the meta list; optional).
// Older cr-top.json files (the lobby's top 10, Oct 30 2026) lack form / climb / level / clanTag: every one of them is optional.
// The address holds the view: ?q= (name, clan, #tag), ?sort=climb|record (rank = none), ?with=<id>,<id> (last deck has every
// card), ?clan=<tag without #> (or the clan's name when it has no tag), ?deck=<key> (players on that exact deck),
// ?elo=<lo>-<hi> (a bar of the climb), ?page=, ?player=<tag without #> (an open drawer).
// Sections: 1. The ladder (finder console, 50 rows a page, a drawer per row), 2. The climb (rating histogram + cut lines),
// 3. Clans at the top (count, best, average, a dot per member). Sections 2 + 3 need 100+ players.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import * as CR from './core';
import { CardImg, CopyKey, updated, useSaid } from './parts';

const PER = 50;
const RECORD_MIN = 5; // Best record ranks players with 5+ decided ranked games in their log
const SORTS: [string, string][] = [['rank', 'Rank'], ['climb', 'Climbing'], ['record', 'Best record']];

const PEN = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>;
const PREV = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>;
const NEXT = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>;
const DOWN = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>;
const TAG = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16" /></svg>;
const TWINS = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><circle cx="17" cy="9" r="2.6" /><path d="M15.5 14.2A4.6 4.6 0 0 1 21 18.5" /></svg>;
const CROWN = <svg viewBox="0 0 13 10" aria-hidden="true"><path d="M0 2l3 3 3.5-5L10 5l3-3-1 8H1z" /></svg>;

// the day the leaderboard was read + how long ago (the lobby's when(), same calendar rules): " on Nov 14 (today)"
function whenDay(iso: string) {
  const t = new Date(iso);
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const monday = (d: Date) => new Date(day(d).setDate(d.getDate() - ((d.getDay() + 6) % 7)));
  const now = new Date();
  const days = Math.round((+day(now) - +day(t)) / 864e5);
  const weeks = Math.round((+monday(now) - +monday(t)) / 6048e5);
  const ago = days < 1 ? 'today' : days < 2 ? 'yesterday' : weeks < 1 ? 'this week' : weeks < 2 ? 'last week' : `${weeks} weeks ago`;
  return ` on ${t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} (${ago})`;
}
// search: lower case, accents off, "#" and spaces ignored for tags
const fold = (s?: string) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const signed = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n);
const upDown = (n: number) => (n > 0 ? 'is-up' : n < 0 ? 'is-down' : '');

interface RawPlayer {
  rank: number; tag: string; name: string; elo?: number; clan?: string; clanTag?: string; deck?: CR.Deck | null; tower?: number;
  games?: number; wins?: number; form?: string; climb?: number; span?: number; seen?: string; level?: number;
}
interface Player extends RawPlayer { t: string; find: string; deck: CR.Deck | null; key?: string; ids?: Set<number>; dname?: string; avg?: number; wr: number | null }
interface TopFile { updated?: string; players?: RawPlayer[] }
interface State { q: string; sort: string; with: number[]; clan: string; deck: string; elo: [number, number] | null; page: number }
interface Data {
  players: Player[]; byId: Map<number, CR.Card>; meta: Map<string, CR.DeckRow>; twins: Map<string, number>; updated?: string;
  sorts: [string, string][]; picks: [number, number][]; noform: boolean;
}

const ck = (p: RawPlayer) => (p.clanTag ? p.clanTag.replace('#', '') : p.clan || ''); // a clan's key in the address
const cardName = (byId: Map<number, CR.Card>, id: number, e?: number) => (e === 1 ? 'Evo ' : e === 2 ? 'Hero ' : '') + (byId.get(id)?.name || id);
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
            p.dname = CR.name(p.deck, byId).name;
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
        setData({ players, byId, meta, twins, updated: top.updated, sorts, picks, noform: !players.some(p => p.form) });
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
    if (scrollTo.current) document.getElementById('clbT')?.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
    scrollTo.current = false;
  }, [st]);
  useEffect(() => {
    if (!data || !deepTag.current) return;
    const t = deepTag.current;
    deepTag.current = '';
    requestAnimationFrame(() => document.querySelector(`.clb-row[data-tag="${CSS.escape(t)}"]`)?.scrollIntoView({ block: 'center' }));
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
  const chips: React.ReactNode[] = [];
  if (data && st) {
    st.with.forEach(id => chips.push(
      <button key={'w' + id} type="button" className="crd-chip" data-drop={'with:' + id} title={`Take ${byId!.get(id)?.name || ''} off`} onClick={() => change(s => ({ with: s.with.filter(x => x !== id) }))}>
        <CardImg id={id} w={136} h={200} lazy={false} async={false} />{byId!.get(id)?.name || id}<span aria-hidden="true">×</span>
      </button>));
    if (st.clan) {
      const c = data.players.find(p => ck(p) === st.clan);
      chips.push(<button key="clan" type="button" className="crd-chip clb-chip" data-drop="clan" title="Show every clan" onClick={() => change({ clan: '' })}>Clan: {c?.clan || st.clan}<span aria-hidden="true">×</span></button>);
    }
    if (st.deck) {
      const c = data.players.find(p => p.key === st.deck);
      chips.push(<button key="deck" type="button" className="crd-chip clb-chip" data-drop="deck" title="Show every deck" onClick={() => change({ deck: '' })}>Same deck: {c?.dname || 'one deck'}<span aria-hidden="true">×</span></button>);
    }
    if (st.elo) chips.push(<button key="elo" type="button" className="crd-chip clb-chip" data-drop="elo" title="Show every rating" onClick={() => change({ elo: null })}>Rating {CR.num(st.elo[0])}–{CR.num(st.elo[1])}<span aria-hidden="true">×</span></button>);
  }
  const narrowed = !!st && !!(st.q || chips.length || st.sort !== 'rank');
  const fn = st ? st.with.length + +(st.sort !== 'rank') : 0;
  const slice = shown.slice((page - 1) * PER, page * PER);
  const ready = !!(data && st);
  const goPage = (n: number) => { scrollTo.current = true; setSt(s => (s ? { ...s, page: n } : s)); };
  const face = (f: string) => CR.u('/images/clash-royale/knight/' + f + '.webp');

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <div className="cb-copy">
          <p className="cb-kicker"><span>Clash Royale</span><span>Path of Legends</span><span id="cbWhen">{data?.updated ? updated(data.updated) : 'Updated daily'}</span></p>
          <h1 className="cb-title" id="cbTitle">Leaderboard</h1>
          <p className="cb-text">The Path of Legends top <b id="cbCount">{data ? CR.num(N) : '1,000'}</b> this season, each with the deck they played last. Find a player, see who at the top runs your card, and copy a deck straight into your game.</p>
        </div>
      </header>
      {/* THE LADDER: data = /cr-top.json + /cr-cards.json + /cr-decks.json (optional). The finder = the Decks / Cards console:
          search ?q= (name, clan, tag) + a Filters key (Sort ?sort=climb|record, Cards ?with=<id>,<id>). A clan ?clan= and
          "same deck" ?deck= come from the rows / the clans below and show as chips in the foot. 50 a page (?page=); a row opens
          its drawer (?player=<tag>). */}
      <section className={'ct-sec' + (data?.noform ? ' clb-noform' : '')} aria-labelledby="clbT">
        <header className="ct-head">
          <h2 className="ct-title" id="clbT">The ladder</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={face('face')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Every player at the top and the deck they last took into a ranked game<span className="cr-when" data-when="">{data?.updated ? whenDay(data.updated) : ''}</span>. Tap one for the whole hand. I'd be number one if they let me stretch between games.</p>
          </div>
        </header>
        <div className="crd-find clb-find" id="clbBar">
          <div className="crd-find-top">
            <label className="lb-search crd-search" htmlFor="clbQ">
              <span className="crd-sr">Search players, clans or tags</span>{' '}
              <input id="clbQ" className="lb-search-input" type="search" placeholder="Search players, clans or #tags" autoComplete="off" spellCheck="false" enterKeyHint="search" value={qText} onChange={e => ready && onType(e.target.value)} />{' '}
              <span className="lb-search-btn" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
              </span>
            </label>{' '}
            <button type="button" className="cr-key crd-fbtn" id="clbFBtn" aria-expanded={filters} aria-controls="clbFilters" onClick={() => ready && setFilters(f => !f)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" /></svg>
              <span className="crd-fbtn-t">Filters</span>
              <span className="clb-fn" id="clbFN">{fn ? fn : ''}</span>
            </button>
          </div>
          <div className="crd-filters" id="clbFilters" hidden={!filters}>
            <div className="crd-find-row" id="clbSortRow" hidden={!!data && data.sorts.length < 2}>
              <span className="crd-find-l">Sort</span>{' '}
              <div className="crd-styles" id="clbSort" role="group" aria-label="Sort players">
                {data && st && data.sorts.length > 1 && data.sorts.map(([k, t]) => (
                  <button key={k} type="button" className="crd-st" data-sort={k} aria-pressed={k === st.sort} onClick={() => change({ sort: k })}>{t}</button>
                ))}
              </div>
            </div>
            <div className="crd-find-row crd-find-row--pick">
              <span className="crd-find-l">Plays</span>{' '}
              <div>
                <p className="crd-pick-note">Pick cards to see only the players whose last deck has every one. Most played at the top first.</p>
                <div className="crd-pick-grid clb-pick" id="clbPick" role="group" aria-label="Cards">
                  {data && st && data.picks.map(([id, n]) => {
                    const nm = byId!.get(id)?.name || id;
                    return (
                      <button key={id} type="button" className="crd-pc" data-pick={id} data-s={st.with.includes(id) ? 'with' : ''} title={`${nm}: in ${CR.num(n)} of ${CR.num(N)} players' last deck`} aria-label={`${nm}, ${CR.num(n)} players`}
                        onClick={() => change(s => ({ with: s.with.includes(id) ? s.with.filter(x => x !== id) : [...s.with, id] }))}>
                        <CardImg id={id} w={136} h={200} /><span className="clb-pc-n">{CR.num(n)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="crd-find-foot" id="clbFoot" hidden={!narrowed}>
            <span className="crd-chips" id="clbChips">{chips}</span>{' '}
            <span className="crd-count" id="clbCount" role="status" aria-live="polite">{ready ? `${CR.num(shown.length)} of ${CR.num(N)} players` : ''}</span>{' '}
            <button type="button" className="crd-reset" id="clbReset" onClick={() => { if (!ready) return; clearTimeout(typing.current); setQText(''); change({ q: '', sort: 'rank', with: [], clan: '', deck: '', elo: null }); }}>Reset</button>
          </div>
        </div>
        <div className="crd-empty" id="clbEmpty" hidden={!ready || shown.length > 0}>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={face('face-shock')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Oh no! Nobody at the top matches all of that. Take a filter off, or hit Reset to see the whole ladder again.</p>
          </div>
        </div>
        <div className="clb-head" aria-hidden="true" hidden={ready && !shown.length}>
          <span>#</span><span>Player</span><span className="clb-h-form">Form</span><span className="clb-h-elo">Rating</span><span className="clb-h-deck">Last deck</span>
        </div>
        <ol className="clb-list" id="clbList" aria-label="Players" hidden={ready && !shown.length} data-sort={ready ? st!.sort : undefined}>
          {failed && <li className="clb-fail">The leaderboard didn't load. Refresh the page to try again.</li>}
          {data && slice.map(p => (
            <Row key={p.t} p={p} data={data} open={open.has(p.t)} onToggle={() => toggle(p.t)}
              onClan={c => change({ clan: c }, true)} onTwins={k => change({ deck: k }, true)} />
          ))}
        </ol>
        <nav className="clb-pager" id="clbPager" aria-label="Ladder pages" hidden={pages < 2}>
          {ready && pages > 1 && <Pager at={page} pages={pages} total={shown.length} go={goPage} />}
        </nav>
      </section>
      {/* THE CLIMB: how many players sit at each rating (bars of 10 or 20 rating), with the line where the top 10 / 100 /
          1,000 start. Tap a bar = those players in the ladder. Hidden under 100 players. */}
      <Climb data={data} onBar={(lo, hi) => change({ elo: [lo, hi] }, true)} />
      {/* CLANS AT THE TOP: the clans with the most players in the top 1,000. Each box = its count, best rank + average rating,
          and a dot for every member along #1 → #last. Tap = its players in the ladder (?clan=). Hidden under 100 players. */}
      <Clans data={data} onClan={c => change({ clan: c }, true)} count={data ? CR.num(N) : '1,000'} />
      <section className="ct-sec ct-sec--last" aria-labelledby="clhT">
        <header className="ct-head">
          <h2 className="ct-title" id="clhT">How it's counted</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={face('face-mew')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Straight from the game's own leaderboard and battle logs, read fresh every morning. Nothing made up, just like this jawline.</p>
          </div>
        </header>
        <ol className="ct-steps">
          <li>Every morning we read the global Path of Legends leaderboard for the current season. Rank, rating and clan are as they stood at that moment.</li>
          <li>The deck is the one each player took into their newest ranked 1v1 game among their last 30 battles. No ranked game in those 30 means no deck to show.</li>
          <li>Form is their newest 10 ranked games that had a winner, newest on the left: up for a win, down for a loss. Draws are left out.</li>
          <li>Climb is their rating now minus their rating just before the oldest ranked game in those 30 battles.</li>
          <li>"In our data" is that exact deck, evolution and hero slots included, on the Decks page: every ranked game the top 1,000 played over the last 7 days. A deck needs 50 games to be listed.</li>
          <li>Clans count each player under the clan the leaderboard showed for them.</li>
        </ol>
      </section>
    </>
  );
}

/** ‹ 1 … 4 5 6 … 20 ›, the picked page raised */
function Pager({ at, pages, total, go }: { at: number; pages: number; total: number; go: (n: number) => void }) {
  const nums = [...new Set([1, at - 1, at, at + 1, pages].filter(n => n >= 1 && n <= pages))].sort((a, b) => a - b);
  const lo = (at - 1) * PER + 1;
  return (
    <>
      <button type="button" className="clb-pg clb-pg--arrow" data-page={at - 1} disabled={at === 1} aria-label="Previous page" onClick={() => go(at - 1)}>{PREV}</button>
      {nums.map((n, i) => [
        i && n - nums[i - 1] > 1 ? <span key={'g' + n} className="clb-pg-gap" aria-hidden="true">…</span> : null,
        <button key={n} type="button" className="clb-pg" data-page={n} aria-pressed={n === at} aria-label={'Page ' + n} onClick={() => go(n)}>{n}</button>,
      ])}
      <button type="button" className="clb-pg clb-pg--arrow" data-page={at + 1} disabled={at === pages} aria-label="Next page" onClick={() => go(at + 1)}>{NEXT}</button>
      <span className="clb-pg-of">{CR.num(lo)}–{CR.num(Math.min(at * PER, total))} of {CR.num(total)}</span>
    </>
  );
}

/** One row: rank, name + clan, form, rating + climb, the deck as 8 thumbnails; the drawer under it. */
function Row({ p, data, open, onToggle, onClan, onTwins }: { p: Player; data: Data; open: boolean; onToggle: () => void; onClan: (k: string) => void; onTwins: (k: string) => void }) {
  const { byId } = data;
  const N = data.players.length;
  const wins = p.form ? [...p.form].filter(r => r === 'W').length : 0;
  return (
    <li className={'clb-row' + (open ? ' is-open' : '')} data-tag={p.t}>
      <div className="clb-line">
        <button type="button" className="clb-hit" aria-expanded={open} aria-controls={'clbD-' + p.t} onClick={onToggle}><span className="crd-sr">{p.name}, rank {p.rank}</span></button>
        <span className={'clb-rank' + (p.rank <= 3 ? ' is-top' : '')}>{p.rank <= 3 ? CROWN : null}<b>{CR.num(p.rank)}</b></span>
        <span className="clb-who">
          <b className="clb-name">{p.name}</b>
          {p.clan
            ? <button type="button" className="clb-clanl" data-clan={ck(p)} title={`Every ${p.clan} player in the top ${CR.num(N)}`} onClick={() => onClan(ck(p))}>{p.clan}</button>
            : <small className="clb-noclan">No clan</small>}
        </span>
        {p.form
          ? <span className="clb-form" title={`Newest first: ${wins} won, ${p.form.length - wins} lost of their last ${p.form.length} ranked games`} aria-label={`Last ${p.form.length} ranked games: ${wins} won, ${p.form.length - wins} lost`}>
              {[...p.form].map((r, i) => <i key={i} className={r === 'W' ? 'is-w' : 'is-l'} />)}
            </span>
          : <span className="clb-form clb-nil" aria-hidden="true" />}
        <span className="clb-elo">
          <b>{p.elo ? CR.num(p.elo) : '–'}</b>
          {p.climb != null && <small className={'clb-climb' + (p.climb > 0 ? ' is-up' : p.climb < 0 ? ' is-down' : '')} title={`Rating change over their last ${p.span || ''} ranked games`}>{signed(p.climb)}</small>}
        </span>
        {p.deck
          ? <span className="clb-strip" aria-label={p.dname}>{p.deck.map(([id, e], i) => <img key={i} {...CR.src(id, e)} alt="" title={cardName(byId, id, e)} width="136" height="200" loading="lazy" decoding="async" />)}</span>
          : <span className="clb-strip clb-strip--none">No ranked game in their last 30 battles</span>}
        <span className="clb-chev" aria-hidden="true">{DOWN}</span>
      </div>
      {open && <Drawer p={p} data={data} onTwins={onTwins} />}
    </li>
  );
}

/** The drawer: the whole hand (each card = every deck with it), what the deck is, how it does in our data, the player's log. */
function Drawer({ p, data, onTwins }: { p: Player; data: Data; onTwins: (k: string) => void }) {
  const { byId } = data;
  const N = data.players.length;
  const [said, say] = useSaid();
  const facts: React.ReactNode[] = [];
  if (p.games) facts.push(<div key="rec"><dt>Ranked record</dt><dd><b>{p.wins}–{p.games - (p.wins || 0)}</b><small>{p.wr!.toFixed(0)}% of their last {p.games} decided</small></dd></div>);
  if (p.climb != null) facts.push(<div key="climb"><dt>Climb</dt><dd><b className={upDown(p.climb)}>{signed(p.climb)}</b><small>over {p.span} ranked game{p.span === 1 ? '' : 's'}</small></dd></div>);
  if (p.seen) {
    const d = new Date(p.seen);
    facts.push(<div key="seen"><dt>Last ranked game</dt><dd><b>{d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</b><small>{d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}, your time</small></dd></div>);
  }
  if (p.level) facts.push(<div key="lvl"><dt>King level</dt><dd><b>{p.level}</b></dd></div>);
  const head = <div className="clb-d-who"><span className="clb-d-tag">{p.tag}</span>{p.clan ? <span>{p.clan}</span> : null}</div>;
  const copyTag = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(p.tag); ok = true; } catch { /* no clipboard */ }
    say(ok ? 'Tag copied' : 'Copy failed');
  };
  const tagKey = <button type="button" className="cr-key clb-tagkey" data-tagcopy={p.tag} title={'Copy ' + p.tag} onClick={copyTag}>{said ?? <>{TAG}<span>Copy tag</span></>}</button>;
  const dl = facts.length ? <dl className="clb-facts">{facts}</dl> : null;
  const id = 'clbD-' + p.t;
  if (!p.deck)
    return <div className="clb-drawer" id={id}>{head}<p className="clb-d-none">{p.name} played no ranked 1v1 game in their last 30 battles, so there's no deck to show yet.</p>{dl}<div className="clb-d-keys">{tagKey}</div></div>;
  const m = data.meta.get(p.key!);
  const tw = (data.twins.get(p.key!) || 1) - 1;
  const tower = p.tower != null ? byId.get(p.tower)?.name : undefined;
  return (
    <div className="clb-drawer" id={id}>
      {head}
      <div className="clb-d-body">
        <ol className="clb-hand" aria-label={p.name + "'s deck"}>
          {p.deck.map(([cid, e], i) => (
            <li key={i} style={vars({ '--i': i })}>
              <a className="crd-card" href={CR.u('/clash-royale/decks?with=' + cid)} title={cardName(byId, cid, e) + ': every deck with it'}>
                <CardImg id={cid} evo={e} alt={cardName(byId, cid, e)} w={136} h={200} /><span className="crd-cost">{byId.get(cid)?.elixir ?? '?'}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="clb-d-side">
          <h3 className="clb-d-name">{p.dname}</h3>
          <p className="clb-d-var">{[...CR.specials(p.deck, byId), p.avg!.toFixed(1) + ' elixir', tower].filter(Boolean).join(' · ')}</p>
          {m
            ? <p className="clb-d-meta"><b className={m.winRate >= 50 ? 'is-up' : 'is-down'}>{m.winRate.toFixed(1)}%</b> win rate over {CR.num(m.games)} games on the Decks list. <a href={CR.u('/clash-royale/decks?q=' + encodeURIComponent(p.dname!))}>See it on Decks</a></p>
            : <p className="clb-d-meta clb-d-meta--off">This exact deck isn't on the Decks list: it had fewer than 50 games across the top this week.</p>}
          {tw ? <button type="button" className="clb-twins" data-deck={p.key} onClick={() => onTwins(p.key!)}>{TWINS}<span><b>{CR.num(tw)} other{tw === 1 ? '' : 's'}</b> in the top {CR.num(N)} played this exact deck</span></button> : null}
          {dl}
        </div>
        <div className="clb-d-keys">
          <CopyKey deck={p.deck} tower={p.tower} className="cr-key cr-key--red clb-copy" copyKey={p.t}>Copy deck</CopyKey>
          <a className="cr-key clb-pen" href={CR.builderLink(p.deck, p.tower)} aria-label={`Edit ${p.name}'s deck in the Deck Builder`} title="Edit in the Deck Builder">{PEN}</a>
          {tagKey}
        </div>
      </div>
    </div>
  );
}

/** 2. The climb: players per rating band (10 or 20 wide), the top 10 / 100 / 1,000 lines over it. */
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
  const face = CR.u('/images/clash-royale/knight/face-laugh.webp');
  return (
    <section className="ct-sec" aria-labelledby="clmT" id="clmSec" hidden={!chart}>
      <header className="ct-head">
        <h2 className="ct-title" id="clmT">The climb</h2>
        <div className="cv-say">
          <img className="cv-face cr-knight" src={face} alt="" width="44" height="44" loading="lazy" decoding="async" />
          <p><b>Goldie</b>How many players sit at each rating. The lines mark where the top 10, 100 and 1,000 start. Tap a bar to see who's on it.</p>
        </div>
      </header>
      <div className="clm" id="clmChart">
        {chart && <>
          <div className="clm-y" aria-hidden="true"><span className="clm-unit">Players</span>{chart.ticks.map(v => <span key={v} style={{ bottom: chart.y(v) }}>{v}</span>)}</div>
          <div className="clm-area">
            <div className="clm-grid" aria-hidden="true">{chart.ticks.map(v => <i key={v} style={{ bottom: chart.y(v) }} />)}</div>
            <ol className="clm-bars" style={vars({ '--n': chart.n })}>
              {chart.bins.map(b => (
                <li key={b.lo}>
                  <button type="button" className="clm-bar" data-lo={b.lo} data-hi={b.hi} disabled={!b.n} style={vars({ '--h': chart.y(b.n) })}
                    title={`${CR.num(b.lo)}–${CR.num(b.hi)} rating: ${b.n} player${b.n === 1 ? '' : 's'}${b.n ? ` (#${CR.num(b.best)}${b.worst !== b.best ? `–${CR.num(b.worst)}` : ''})` : ''}`}
                    aria-label={`${CR.num(b.lo)} to ${CR.num(b.hi)} rating, ${b.n} players`} onClick={() => onBar(b.lo, b.hi)}><i /></button>
                </li>
              ))}
            </ol>
            <div className="clm-cuts" aria-hidden="true">
              {chart.cuts.map((c, i) => (
                <span key={c.r} className={'clm-cut' + (chart.at(c) < 0.1 ? ' is-start' : chart.at(c) > 0.9 ? ' is-end' : '') + (c.r === 1 ? ' is-one' : '')} style={vars({ left: (chart.at(c) * 100).toFixed(3) + '%', '--row': i % 2 })}>
                  <b>{c.r === 1 ? 'No. 1' : 'Top ' + CR.num(c.r)}</b><small>{CR.num(c.elo)}</small>
                </span>
              ))}
            </div>
            <div className="clm-x" aria-hidden="true">{chart.xt.map(v => <span key={v} style={{ left: chart.x(v) }}>{CR.num(v)}</span>)}</div>
          </div>
        </>}
      </div>
    </section>
  );
}

/** 3. Clans at the top: most players first (then best rank), a dot per member along #1 → #N. */
function Clans({ data, onClan, count }: { data: Data | null; onClan: (k: string) => void; count: string }) {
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
  const pos = (r: number) => (((r - 1) / Math.max(1, (clans?.last || 1) - 1)) * 100).toFixed(2) + '%';
  return (
    <section className="ct-sec" aria-labelledby="clcT" id="clcSec" hidden={!clans}>
      <header className="ct-head">
        <h2 className="ct-title" id="clcT">Clans at the top</h2>
        <div className="cv-say">
          <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face-mew.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
          <p><b>Goldie</b>The clans with the most players in the top <span data-count="">{count}</span>. Each dot is one member, further left means higher up. Tap a clan to see its players.</p>
        </div>
      </header>
      <ol className="clc" id="clcGrid">
        {clans?.top.map((c, i) => (
          <li key={c.k}>
            <button type="button" className="clc-box" data-clan={c.k} title={`Every ${c.name} player in the ladder`} onClick={() => onClan(c.k)}>
              <span className="clc-n"><b>{c.ranks.length}</b><small>players</small></span>
              <span className="clc-id"><small>#{i + 1} clan</small><b>{c.name}</b><span>Best #{CR.num(c.ranks[0])}{c.n ? ` · Avg ${CR.num(Math.round(c.elo / c.n))}` : ''}</span></span>
              <span className="clc-spread" aria-hidden="true"><span className="clc-track">{c.ranks.map((r, j) => <i key={j} style={{ left: pos(r) }} />)}</span><span className="clc-ends"><small>#1</small><small>#{CR.num(clans.last)}</small></span></span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
