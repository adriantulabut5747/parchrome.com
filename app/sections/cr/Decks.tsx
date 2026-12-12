// /clash-royale/decks (Oct 30 2026; v2 Oct 31 2026: decks drawn as real hands; v3 the same day: the finder console;
// cleanup the same day: sort in the finder). Data = /cr-decks.json + /cr-cards.json, both written daily by scripts/cr-meta.mjs.
// The address holds the view: ?sort=wr|elixir, ?style=cycle, ?q=hog, ?with=<ids>&without=<ids>. Each deck: name (CR.name),
// the 8 cards 4 x 2, tower + elixir, win rate with its 95% range on hover, games / wins / usage, the CoC card bar
// (flame like / Copy deck / share) and a pen into the Deck Builder.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import * as CR from './core';
import { CardImg, CopyKey, updated, verdict } from './parts';
import { LikeKey, SharePanel, useLikes, useShare, type Likes } from './social';

// the liked flame's ember fill (the CoC cards' gradient): in the document's body as on the old page, outside the page itself
const FLAME = <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false"><defs><linearGradient id="crdFlameFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd36b" /><stop offset=".55" stopColor="#ff8a3d" /><stop offset="1" stopColor="#e2531f" /></linearGradient></defs></svg>;

const PAGE = 20; // decks drawn per "Show more"
const SORTS: [string, string][] = [['games', 'Most played'], ['wr', 'Best win rate'], ['elixir', 'Cheapest']];
const STYLES: [string, string][] = [['beatdown', 'Beatdown'], ['cycle', 'Cycle'], ['bridge', 'Bridge Spam'], ['siege', 'Siege'], ['bait', 'Bait'], ['control', 'Control']];
// search: "P.E.K.K.A" / "X-Bow" / "2.6" squash to pekka / xbow / 26; every query word must start a word of the deck's text
const words = (t: string) => t.toLowerCase().replace(/[.'\-]/g, '').split(/[^a-z0-9]+/).filter(Boolean);

const DROP = <svg className="crd-drop" viewBox="0 0 12 16" aria-hidden="true"><path d="M6 0C6 0 0 7 0 10.5a6 6 0 0 0 12 0C12 7 6 0 6 0z" /></svg>;
const CYCLE = <svg className="crd-cyc" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 3v5h5" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 21v-5h-5" /></svg>;
// the CoC card bar's icons (th-layouts.js): Lucide flame, share, pencil-line (ISC)
const SHARE = <svg viewBox="0 0 24 24" className="crd-ico" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" /></svg>;
const CROWN = <svg className="crd-crown" viewBox="0 0 13 10" aria-hidden="true"><path d="M0 2l3 3 3.5-5L10 5l3-3-1 8H1z" /></svg>;
const PEN = <svg viewBox="0 0 24 24" className="crd-ico" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>;

type Row = CR.DeckRow & CR.DeckName & { i: number; ids: Set<number>; key: string; avg: number; margin: number; verdict: string; words: string[]; rank: number };
interface Data { file: CR.DecksFile; byId: Map<number, CR.Card>; decks: Row[]; playable: CR.Card[] }
interface State { sort: string; style: string; q: string; with: number[]; without: number[]; shown: number }

const pickOf = (q: URLSearchParams, k: string, list: [string, string][]) => (list.some(([v]) => v === q.get(k)) ? q.get(k)! : '');
const idsOf = (q: URLSearchParams, k: string) => (q.get(k) || '').split(',').map(Number).filter(Boolean);
const fromAddress = (): State => {
  const q = new URLSearchParams(location.search);
  return { sort: pickOf(q, 'sort', SORTS) || 'games', style: pickOf(q, 'style', STYLES), q: (q.get('q') || '').slice(0, 60), with: [...new Set(idsOf(q, 'with'))], without: [...new Set(idsOf(q, 'without'))], shown: PAGE };
};

export function Decks() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [st, setSt] = useState<State | null>(null);
  const [filters, setFilters] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const bar = useRef<HTMLDivElement>(null);
  const scrollTo = useRef(false);
  const likes = useLikes('cr-decks', !!data);
  const share = useShare();
  const [flame, setFlame] = useState(false);
  useEffect(() => setFlame(true), []);

  useEffect(() => {
    let on = true;
    Promise.all([CR.json<CR.DecksFile>('/cr-decks.json'), CR.cards()])
      .then(([file, cards]) => {
        if (!on) return;
        const { byId } = cards;
        const decks = file.decks.map((d0, i) => {
          const cs = CR.order(d0.cards, byId);
          const n = CR.name(cs, byId);
          const v = verdict(d0.winRate, d0.games);
          return {
            ...d0, i, cards: cs, ids: new Set(cs.map(c => c[0])), key: CR.key(cs), ...n, avg: CR.avgElixir(cs, byId), ...v, rank: 0,
            words: words([n.name, n.style, ...CR.specials(cs, byId), ...cs.map(([id]) => byId.get(id)?.name || '')].join(' ')),
          };
        });
        // usage rank = the "#" on each deck, whatever the sort
        [...decks].sort((a, b) => b.games - a.games).forEach((d, n) => (d.rank = n + 1));
        setSt(fromAddress());
        setData({ file, byId, decks, playable: cards.cards.filter(c => c.games).sort((a, b) => (b.games || 0) - (a.games || 0)) });
      })
      .catch(() => on && setFailed(true));
    return () => { on = false; };
  }, []);

  // every change of the view: into the address, share panel shut, the open numbers folded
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
    share.reset();
    setOpen(new Set());
    if (scrollTo.current) bar.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    scrollTo.current = false;
  }, [st]); // eslint-disable-line react-hooks/exhaustive-deps

  const change = (f: (s: State) => Partial<State>) => setSt(s => (s ? { ...s, shown: PAGE, ...f(s) } : s));
  const cycleCard = (id: number) => change(s =>
    s.with.includes(id) ? { with: s.with.filter(x => x !== id), without: [...s.without, id] }
      : s.without.includes(id) ? { without: s.without.filter(x => x !== id) } : { with: [...s.with, id] });
  // "every deck with this card" (a card in a deck)
  const withCard = (id: number) => { scrollTo.current = true; change(s => ({ with: s.with.includes(id) ? s.with : [...s.with, id], without: s.without.filter(x => x !== id) })); };

  const list = useMemo(() => {
    if (!data || !st) return [];
    const qw = words(st.q);
    return data.decks
      .filter(d => (!st.style || d.style === st.style) && qw.every(w => d.words.some(x => x.startsWith(w))) && st.with.every(id => d.ids.has(id)) && !st.without.some(id => d.ids.has(id)))
      .sort((a, b) => (st.sort === 'wr' ? b.winRate - a.winRate || b.games - a.games : st.sort === 'elixir' ? a.avg - b.avg || b.games - a.games : b.games - a.games));
  }, [data, st]);

  const byId = data?.byId;
  const count = (s: string) => (data ? data.decks.filter(d => !s || d.style === s).length : 0);
  const any = st ? st.with.length + st.without.length : 0;
  const narrowed = !!st && !!(any || st.style || st.q.trim());
  const chip = (id: number, kind: 'with' | 'without') => (
    <button key={kind + id} type="button" className={'crd-chip crd-chip--' + kind} data-off={id} aria-label={'Remove ' + (byId!.get(id)?.name || '')} onClick={() => change(s => ({ with: s.with.filter(x => x !== id), without: s.without.filter(x => x !== id), shown: s.shown }))}>
      <CardImg id={id} w={20} h={29} lazy={false} async={false} />{kind === 'without' ? 'No ' : ''}{byId!.get(id)?.name || id}<span aria-hidden="true">×</span>
    </button>
  );

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <div className="cb-copy">
          <p className="cb-kicker"><span>Clash Royale</span><span>Path of Legends top 1,000</span><span id="cbWhen">{data ? updated(data.file.updated) : 'Updated daily'}</span></p>
          <h1 className="cb-title" id="cbTitle">Top decks</h1>
          <p className="cb-text">The decks the top 1,000 players are winning with right now, counted from <b id="cbBattles">{data ? CR.num(data.file.battles) : 'thousands of'}</b> ranked battles. Copy any of them straight into your game.</p>
        </div>
      </header>
      {/* THE LIST: data = /cr-decks.json + /cr-cards.json (scripts/cr-meta.mjs, daily). The finder console: search (?q=, deck
          names + card names), card filter (?with=<ids>&without=<ids>), sort (?sort=wr|elixir; Most played = none), playstyle (?style=). */}
      <section className="ct-sec" aria-labelledby="crdTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="crdTitle">This week's decks</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Search a card or a deck name, then tap a card in any deck to see all its decks. I'll be stretching over here.</p>
          </div>
        </header>
        <div className="crd-find" id="crdBar" ref={bar}>
          <div className="crd-find-top">
            <label className="lb-search crd-search" htmlFor="crdQ">
              <span className="crd-sr">Search decks and cards</span>
              {' '}
              <input id="crdQ" className="lb-search-input" type="search" placeholder="Hog, Log Bait, Mega Knight" autoComplete="off" spellCheck="false" enterKeyHint="search"
                value={st?.q ?? ''} onChange={e => { const v = e.target.value.slice(0, 60); change(() => ({ q: v })); }} />
              {' '}
              <span className="lb-search-btn" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
              </span>
            </label>
            {' '}
            {/* the Filters key (Nov 13 2026): Sort, Playstyle and the card picker fold away under it */}
            <button type="button" className="cr-key crd-fbtn" id="crdPickBtn" aria-expanded={filters} aria-controls="crdFilters" onClick={() => data && setFilters(!filters)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" /></svg>
              <span className="crd-fbtn-t">Filters</span>
              <span id="crdPickN">{st ? any + +!!st.style || '' : ''}</span>
            </button>
          </div>
          {/* the filters stay folded away until the Filters key opens them (Nov 13 2026, Adrian, like the Cards page) */}
          <div className="crd-filters" id="crdFilters" hidden={!filters}>
            <div className="crd-find-row">
              <span className="crd-find-l">Sort</span>
              {' '}
              <div className="crd-styles" id="crdSort" role="group" aria-label="Sort decks">
                {st && SORTS.map(([k, t]) => <button key={k} type="button" className="crd-st" data-sort={k} aria-pressed={st.sort === k} onClick={() => change(() => ({ sort: k }))}>{t}</button>)}
              </div>
            </div>
            <div className="crd-find-row">
              <span className="crd-find-l">Playstyle</span>
              {' '}
              {/* counts = every deck, not the filtered list, so they don't jump around */}
              <div className="crd-styles" id="crdStyles" role="group" aria-label="Playstyle">
                {st && ([['', 'All'], ...STYLES] as [string, string][]).filter(([k]) => count(k)).map(([k, t]) => (
                  <button key={k} type="button" className="crd-st" data-style={k} aria-pressed={st.style === k} onClick={() => change(() => ({ style: k }))}>{t}<span>{count(k)}</span></button>
                ))}
              </div>
            </div>
            <div className="crd-find-row crd-find-row--pick">
              <span className="crd-find-l">Cards</span>
              {' '}
              <div className="crd-pick" id="crdPick">
                <p className="crd-pick-note">Tap a card once to keep only the decks with it, twice to hide every deck with it.</p>
                {/* tap = must have, tap again = must not have, again = off */}
                <div className="crd-pick-grid" id="crdPickGrid">
                  {st && data!.playable.map(c => {
                    const s = st.with.includes(c.id) ? 'with' : st.without.includes(c.id) ? 'without' : '';
                    return (
                      <button key={c.id} type="button" className="crd-pc" data-id={c.id} title={c.name} data-s={s} aria-pressed={!!s} onClick={() => cycleCard(c.id)}>
                        <CardImg id={c.id} alt={c.name} w={68} h={100} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          {/* the foot (chips, count, Reset) only while something narrows the list */}
          <div className="crd-find-foot" id="crdFoot" hidden={!narrowed}>
            <div className="crd-chips" id="crdChips">{st && any > 0 && [...st.with.map(id => chip(id, 'with')), ...st.without.map(id => chip(id, 'without'))]}</div>
            {' '}
            <span className="crd-count" id="crdCount" role="status" aria-live="polite">
              {data && st ? (list.length === data.decks.length ? CR.num(list.length) + ' decks' : CR.num(list.length) + ' of ' + CR.num(data.decks.length) + ' decks') : ''}
            </span>
            {' '}
            <button type="button" className="crd-reset" id="crdReset" hidden={!narrowed} onClick={() => change(s => ({ style: '', q: '', with: [], without: [], sort: s.sort }))}>Reset</button>
          </div>
        </div>
        <div className="crd-empty" id="crdEmpty" hidden={!st || list.length > 0}>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face-shock.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Oh no! No deck here matches all of that. Take a filter off, or hit Reset to see every deck again.</p>
          </div>
        </div>
        <div className="crd-list" id="crdList">
          {failed ? <p className="crd-fail">The decks didn't load. Refresh the page to try again.</p>
            : st && byId && list.slice(0, st.shown).map(d => (
              <DeckCard key={d.key} d={d} byId={byId} open={open.has(d.key)} likes={likes} share={share}
                onStats={() => setOpen(o => { const n = new Set(o); if (!n.delete(d.key)) n.add(d.key); return n; })} onCard={withCard} />
            ))}
        </div>
        {' '}
        <button type="button" className="cr-key crd-more" id="crdMore" hidden={!st || list.length <= st.shown} onClick={() => setSt(s => (s ? { ...s, shown: s.shown + PAGE } : s))}>Show more decks</button>
      </section>
      <section className="ct-sec ct-sec--last" aria-labelledby="crdHowTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="crdHowTitle">How it's counted</h2>
          <div className="cv-say">
            <img className="cv-face cr-knight" src={CR.u('/images/clash-royale/knight/face-laugh.webp')} alt="" width="44" height="44" loading="lazy" decoding="async" />
            <p><b>Goldie</b>Every number here is a real ranked battle from the top 1,000 players, counted fresh every morning. As real as my hair!</p>
          </div>
        </header>
        <ol className="ct-steps">
          <li>Every morning we read the last 30 battles of each player in the Path of Legends top 1,000 and keep only the ranked 1v1 games played since the last count.</li>
          <li>Both decks in a battle count. A battle between two top 1,000 players shows up in both their logs but is counted once, and draws are left out.</li>
          <li>A deck is its 8 cards, and an evolution or hero counts as part of it: a deck with Evo Knight and the same deck with plain Knight are two decks.</li>
          <li>Numbers cover the last 7 days. A deck needs 50 games in that time to be listed, so a lucky 5-0 can't top the board.</li>
          <li>Win rate = wins out of games. Usage = the share of all decks played in those battles.</li>
          <li>A win rate is only as sure as its game count: with fewer games, the real number could be further either way (hover a win rate to see its range). A green edge on a deck means even the low end of that range is above 50%, a red edge means even the high end is below it, and no colour means it's too close to call.</li>
        </ol>
      </section>
      {flame && createPortal(FLAME, document.body)}
    </>
  );
}

function DeckCard({ d, byId, open, likes, share, onStats, onCard }: {
  d: Row; byId: Map<number, CR.Card>; open: boolean; likes: Likes; share: ReturnType<typeof useShare>; onStats: () => void; onCard: (id: number) => void;
}) {
  const tower = d.tower != null ? byId.get(d.tower) : undefined;
  const specials = CR.specials(d.cards, byId);
  // the win rate's 95% range, shown on hover
  const lo = d.winRate - d.margin;
  const hi = d.winRate + d.margin;
  const link = () => location.origin + CR.builderLink(d.cards, d.tower);
  return (
    <article className={'crd-deck' + (open ? ' is-open' : '')} data-i={d.i} data-style={d.style} data-v={d.verdict}>
      <header className="crd-head" style={{ '--art': `url('${CR.img(d.wincon!)}')` } as CSSProperties}>
        <span className={'crd-rank' + (d.rank <= 3 ? ' crd-rank--top' : '')} title={'Most played #' + d.rank}>{d.rank <= 3 && CROWN}#{d.rank}</span>
        <div className="crd-id"><h3 className="crd-name">{d.name}</h3><p className="crd-var">{specials.join(' · ') || 'No evolutions'}</p></div>
        <a className="crd-edit" href={CR.builderLink(d.cards, d.tower)} aria-label={'Edit ' + d.name + ' in the Deck Builder'} title="Edit in the Deck Builder">{PEN}</a>
      </header>
      <div className="crd-body">
        <div className="crd-hand">
          <ol className="crd-cards" aria-label="Cards">
            {d.cards.map(([id, evo], i) => {
              const c = byId.get(id);
              const n = (evo === 1 ? 'Evo ' : evo === 2 ? 'Hero ' : '') + (c?.name || id);
              return (
                <li key={i}>
                  <button type="button" className="crd-card" data-act="card" data-id={id} title={n + ': show every deck with it'} onClick={() => onCard(id)}>
                    <CardImg id={id} evo={evo} alt={n} w={136} h={200} />
                    <span className="crd-cost">{c?.elixir ?? '?'}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="crd-foot">
            {tower && <span className="crd-tower" title="Tower troop"><CardImg id={tower.id} w={34} h={50} async={false} />{tower.name}</span>}
            <span className="crd-fact" title="Average elixir">{DROP}<b>{d.avg.toFixed(1)}</b><small>avg</small></span>
            <span className="crd-fact" title="4-card cycle: what it costs to get back to the same card">{CYCLE}<b>{CR.cycle(d.cards, byId)}</b><small>cycle</small></span>
            <button type="button" className={'crd-stats-key crd-stats-key--' + d.verdict} data-act="stats" aria-expanded={open} title="Win rate and numbers" onClick={onStats}>
              <b>{d.winRate.toFixed(1)}%</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </div>
        </div>
        <div className="crd-stats">
          <div className="crd-wr" title={`95% sure the real win rate is between ${lo.toFixed(1)}% and ${hi.toFixed(1)}%`}>
            <small>Win rate</small>
            <b>{d.winRate.toFixed(1)}<i>%</i></b>
          </div>
          <dl className="crd-rows">
            <div><dt>Games</dt><dd>{CR.num(d.games)}</dd></div>
            <div><dt>Wins</dt><dd>{CR.num(d.wins ?? 0)}</dd></div>
            <div><dt>Usage</dt><dd>{(d.usage ?? 0).toFixed(2)}%</dd></div>
          </dl>
        </div>
        <div className="crd-bar">
          <LikeKey likes={likes} k={d.key} />
          <CopyKey className="crd-key crd-copy" act="copy" deck={d.cards} tower={d.tower}>Copy deck</CopyKey>
          <button type="button" className="crd-key crd-share" data-act="share" aria-expanded={share.isOpen(d.key)} aria-label="Share this deck" title="Share this deck"
            onClick={() => share.toggle(d.key, link(), d.name + ' deck on Parchrome')}>{SHARE}</button>
        </div>
      </div>
      {share.at === d.key && <SharePanel share={share} />}
    </article>
  );
}
