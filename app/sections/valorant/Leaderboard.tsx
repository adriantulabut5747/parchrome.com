// /valorant/leaderboard: Riot's ranked leaderboard (Immortal 1 and up) through
// HenrikDev v3 and our Worker. Ported from valorant-leaderboard.js (Nov 1 2026).
//   type=ladder&region=<r>&page=<n>   -> 100 places + the tier cutoffs + how many are on the board
//   type=ladder&region=<r>&name=&tag= -> where one Riot ID stands (empty when they're not on it)
// The address holds ?region=&page=, and ?rank=<n> marks one row (the player
// page's "#123" well links here). Page 1 is always loaded: the Top 3 and the RR
// bars (share of #1's RR) need it. No fallbacks: a failed call says so.
// Card art = valorant-api.com playercards.
//
// Each part of the page keeps what it last showed until the loading code
// redraws it, exactly as the old page did (a region switch keeps the old list
// in view until the new page 1 arrives, for instance), so the page state below
// is a set of "last drawn" views that the loading steps replace.

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { u, vars } from './format';
import { JettSays } from './Section';
import * as line from './line';

const API = 'https://parchrome-valorant.adriantulabut5747.workers.dev/api/valorant?type=ladder';
const REGIONS: Array<[string, string]> = [
  ['na', 'North America'],
  ['eu', 'Europe'],
  ['ap', 'Asia Pacific'],
  ['kr', 'Korea'],
  ['latam', 'Latin America'],
  ['br', 'Brazil'],
];
const TIERS: Record<number, string> = { 27: 'Radiant', 26: 'Immortal 3', 25: 'Immortal 2', 24: 'Immortal 1' };
const COLOR: Record<number, string> = { 27: '#ffe58a', 26: '#e2577f', 25: '#d34b72', 24: '#b9405f' };
const SIZE = 100;
const DASH = '–';

interface Player { rank: number; name?: string; tag?: string; card?: string; tier: number; rr: number; wins: number }
interface Board { total?: number | string; thresholds?: Array<{ tier?: { id?: number }; start_index?: number; threshold?: number }>; players: Player[]; updated_at?: string }
interface Tier { id: number; start: number; rr: number; first: number; count: number }

const num = (n: number) => (Number.isFinite(n) ? n.toLocaleString('en-US') : DASH);
const icon = (t: number) => (t >= 3 && t <= 27 ? u('/images/valorant/ranks/' + t + '.webp') : '');
const tierName = (t: number) => TIERS[t] || 'Unranked';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const art = (card: string | undefined, kind: string) => (UUID.test(card || '') ? 'https://media.valorant-api.com/playercards/' + card + '/' + kind + '.png' : '');
export const playerHref = (p: { name?: string; tag?: string }) => {
  const id = encodeURIComponent(p.name!) + '-' + encodeURIComponent(p.tag!);
  return location.hostname.endsWith('github.io') ? u('/valorant/player/?id=' + id) : u('/valorant/player/' + id);
};
// Riot shows hidden players as "Secret Agent"
const Who = ({ p }: { p: { name?: string; tag?: string } }) => (p.name ? <>{p.name}<small>#{p.tag}</small></> : <>Secret Agent</>);
/** A card picture that takes itself away when it doesn't load (the old onerror="this.remove()"). */
function Art(props: { src: string; width?: number; height?: number }) {
  const [gone, setGone] = useState(false);
  return gone ? null : <img src={props.src} alt="" width={props.width} height={props.height} loading="lazy" decoding="async" onError={() => setGone(true)} />;
}

async function getJSON(url: string): Promise<Board> {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = body.errors && body.errors[0] && body.errors[0].message;
    // the Worker's own codes (badPage, noKey) aren't sentences: show our line instead
    const text =
      res.status === 429 ? 'Too many lookups right now. Try again in a minute.'
        : msg && !/^[a-z]+[A-Z]/.test(msg) ? msg
          : "The leaderboard isn't answering right now.";
    throw Object.assign(new Error(text), { status: res.status });
  }
  return body;
}

// thresholds[].start_index = the place a tier starts at (Radiant first; 0- or 1-based, same maths as the ranks page)
function tiersOf(j: Board): Tier[] {
  const th = (Array.isArray(j.thresholds) ? j.thresholds : [])
    .map(t => ({ id: Number(t.tier && t.tier.id), start: Number(t.start_index), rr: Number(t.threshold) }))
    .filter(t => TIERS[t.id] && Number.isFinite(t.start))
    .sort((a, b) => a.start - b.start);
  const base = th.length ? th[0].start : 1;
  return th.map((t, i) => ({
    ...t,
    first: t.start - base + 1, // 1-based place
    count: Math.max(0, th[i + 1] ? th[i + 1].start - t.start : Number(j.total) - (t.start - base)),
  }));
}

type Fact = { b: string; em: string; hidden: boolean };
type ListView =
  | { kind: 'start' } // as built: empty and busy
  | { kind: 'ghost' }
  | { kind: 'rows'; j: Board; best: number; mark: number; page: number }
  | { kind: 'msg'; text: string };
interface View {
  region: string | null; // the tray, once drawn
  facts: Record<'total' | 'rad' | 'top' | 'when', Fact>;
  podium: 'start' | 'ghost' | { j: Board | null };
  split: { hidden: boolean; tiers: Tier[]; total: number };
  tiers: 'empty' | { j: Board | null };
  list: ListView;
  note: string;
  pager: { page: number; total: number } | null;
  status: { msg: ReactNode; err: boolean } | null;
  line: line.Wait | null; // the newest place in line while any call waits
  waiting: boolean;
  finding: boolean;
  scroll: { place: number; smooth: boolean; title: boolean; n: number } | null;
}
const noFact: Fact = { b: '', em: '', hidden: true };
const START: View = {
  region: null,
  facts: { total: noFact, rad: noFact, top: noFact, when: noFact },
  podium: 'start',
  split: { hidden: false, tiers: [], total: 0 },
  tiers: 'empty',
  list: { kind: 'start' },
  note: '',
  pager: null,
  status: null,
  line: null,
  waiting: false,
  finding: false,
  scroll: null,
};

export function Leaderboard() {
  const [v, setV] = useState<View>(START);
  const draw = (p: Partial<View> | ((v: View) => Partial<View>)) => setV(o => ({ ...o, ...(typeof p === 'function' ? p(o) : p) }));
  // the loading steps' own state, as the old page kept it
  const S = useRef({ region: 'na', page: 1, mark: 0, top: null as Board | null, total: 0, ticket: 0, live: true, scrolls: 0 });
  const pages = useRef<Record<string, Promise<Board>>>({}); // 'na/3' -> promise of the Worker's answer
  const waiting = useRef(new Set<object>());
  const regionName = () => REGIONS.find(([r]) => r === S.current.region)![1];
  const live = () => S.current.live;

  // THE LINE: each call waits for a 1-call pass when Henrik's key is busy; #lbdLine shows the place
  function showLine(t: line.Wait | null, key: object) {
    if (t) waiting.current.add(key);
    else waiting.current.delete(key);
    draw(o => ({ waiting: waiting.current.size > 0, line: t || o.line }));
  }
  async function lined(url: string) {
    const key = {};
    const onWait = (t: line.Wait | null) => showLine(t, key);
    const pass = await line.ticket(1, onWait, live);
    try {
      return await line.get(url, getJSON, pass, onWait, live);
    } finally {
      line.done(pass);
    }
  }
  function getPage(region: string, page: number) {
    const k = region + '/' + page;
    if (!pages.current[k]) pages.current[k] = lined(API + '&region=' + region + '&page=' + page).catch(e => (delete pages.current[k], Promise.reject(e)));
    return pages.current[k];
  }

  function saveAddress() {
    const s = S.current;
    const p = new URLSearchParams();
    if (s.region !== 'na') p.set('region', s.region);
    if (s.page > 1) p.set('page', String(s.page));
    if (s.mark) p.set('rank', String(s.mark));
    const q = p.toString();
    history.replaceState(history.state, '', location.pathname + (q ? '?' + q : ''));
  }

  const status = (msg: ReactNode, err?: boolean) => draw({ status: { msg, err: !!err } });
  const scrollTo = (place: number, smooth: boolean, title: boolean) => draw({ scroll: { place, smooth, title, n: ++S.current.scrolls } });
  const drawPager = () => draw({ pager: { page: S.current.page, total: S.current.total } });
  function drawList(j: Board) {
    const s = S.current;
    const rows = (j.players || []).slice().sort((a, b) => a.rank - b.rank);
    if (!rows.length) {
      draw({ list: { kind: 'msg', text: s.page > 1 ? 'This page is past the end of the board.' : 'Nobody is on this board yet.' } });
      return;
    }
    const best = (s.top && s.top.players[0] && s.top.players[0].rr) || rows[0].rr || 1;
    draw({
      list: { kind: 'rows', j, best, mark: s.mark, page: s.page },
      note: `Places ${num(rows[0].rank)} to ${num(rows[rows.length - 1].rank)} of ${num(s.total)} on the ${regionName()} board. Only Immortal 1 and up are ranked here; players who haven't played for a while drop off until they play again.`,
    });
  }
  function drawFacts(j: Board | null) {
    const tiers = j ? tiersOf(j) : [];
    const rad = tiers.find(t => t.id === 27);
    const first = j && j.players && j.players[0];
    const when = j && new Date(j.updated_at!);
    const ok = when && !isNaN(+when);
    const set = (o: Fact, b: string, em: string): Fact => (b ? { b, em: em || '', hidden: false } : { ...o, hidden: true });
    draw(o => ({
      facts: {
        total: set(o.facts.total, j && Number.isFinite(Number(j.total)) ? num(Number(j.total)) : '', 'Players in ' + S.current.region.toUpperCase()),
        rad: set(o.facts.rad, rad && Number.isFinite(rad.rr) ? num(rad.rr) + ' RR' : '', rad ? num(rad.count) + ' Radiants' : ''),
        top: set(o.facts.top, first && first.rank === 1 ? num(first.rr) + ' RR' : '', first ? first.name || 'Secret Agent' : ''),
        when: set(o.facts.when, ok ? when!.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '', ok ? when!.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''),
      },
    }));
  }
  function drawTiers(j: Board | null) {
    const tiers = j ? tiersOf(j) : [];
    const total = tiers.reduce((s, t) => s + t.count, 0);
    draw(o => ({ tiers: { j }, split: !tiers.length || !total ? { ...o.split, hidden: true } : { hidden: false, tiers, total } }));
  }

  async function showPage(page: number, scroll: boolean) {
    const s = S.current;
    const mine = ++s.ticket;
    s.page = page;
    saveAddress();
    draw({ list: { kind: 'ghost' } });
    drawPager();
    try {
      const j = await getPage(s.region, page);
      if (mine !== s.ticket) return;
      s.total = Number(j.total) || s.total;
      drawList(j);
      drawPager();
      scrollTo(s.mark, true, scroll);
    } catch (e) {
      if (mine !== s.ticket) return;
      draw({ list: { kind: 'msg', text: (e as Error).message }, note: '' });
      console.warn('Leaderboard page unavailable:', e);
    }
  }
  function goPlace(n: number) {
    S.current.mark = n;
    showPage(Math.min(999, Math.ceil(n / SIZE)), true);
  }

  async function loadRegion() {
    const s = S.current;
    draw({ region: s.region, status: { msg: '', err: false }, podium: 'ghost', tiers: 'empty' });
    s.top = null;
    s.total = 0;
    const region = s.region;
    drawFacts(null);
    const list1 = getPage(region, 1);
    if (s.page !== 1) showPage(s.page, false);
    try {
      const j = await list1;
      if (region !== s.region) return;
      s.top = j;
      s.total = Number(j.total) || 0;
      drawFacts(j);
      draw({ podium: { j } });
      drawTiers(j);
      if (s.page === 1) {
        ++s.ticket;
        drawList(j);
        drawPager();
        scrollTo(s.mark, false, false);
      } else drawPager();
    } catch (e) {
      if (region !== s.region) return;
      draw({ podium: { j: null } });
      drawTiers(null);
      if (s.page === 1) draw({ list: { kind: 'msg', text: (e as Error).message } });
      console.warn('Leaderboard unavailable:', e);
    }
  }

  // start: the address picks the region, the page and a place to mark
  useEffect(() => {
    const s = S.current;
    s.live = true;
    const q = new URLSearchParams(location.search);
    s.region = REGIONS.some(([r]) => r === q.get('region')) ? q.get('region')! : 'na';
    s.page = Math.max(1, Math.min(999, parseInt(q.get('page')!, 10) || 1));
    s.mark = parseInt(q.get('rank')!, 10) || 0;
    if (s.mark > 0 && !q.get('page')) s.page = Math.min(999, Math.ceil(s.mark / SIZE));
    loadRegion();
    return () => { s.live = false; };
  }, []);

  // after a list draws: the marked row to the middle, else (on a jump) the list's title to the top
  useLayoutEffect(() => {
    const sc = v.scroll;
    if (!sc) return;
    const row = sc.place && document.querySelector(`#lbdList [data-place="${sc.place}"]`);
    if (row) row.scrollIntoView(sc.smooth ? { block: 'center', behavior: 'smooth' } : { block: 'center' });
    else if (sc.title) document.getElementById('lbdListTitle')!.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [v.scroll?.n]);

  const pickRegion = (r: string) => {
    const s = S.current;
    if (r === s.region) return;
    s.region = r;
    s.page = 1;
    s.mark = 0;
    loadRegion();
  };

  /* ---------- find a Riot ID / go to a place ---------- */
  const okName = (x: string) => /^[\p{L}\p{N} _.-]{3,16}$/u.test(x);
  const okTag = (x: string) => /^[\p{L}\p{N}]{3,5}$/u.test(x);
  const notOnBoard = (name: string, tag: string) =>
    status(<>{name}#{tag} isn't on the {regionName()} board. It only holds Immortal 1 and up, so try another region or <a href={playerHref({ name, tag })}>open their profile</a>.</>, true);
  async function find(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = (document.getElementById('lbdName') as HTMLInputElement).value.trim();
    const tag = (document.getElementById('lbdTag') as HTMLInputElement).value.trim().replace(/^#/, '');
    if (!okName(name) || !okTag(tag)) {
      status('A Riot ID is a name of 3-16 characters and a tag of 3-5 letters or numbers.', true);
      return;
    }
    draw({ finding: true });
    status('Looking for ' + name + '#' + tag + '…');
    try {
      const j = await lined(API + '&region=' + S.current.region + '&name=' + encodeURIComponent(name) + '&tag=' + encodeURIComponent(tag));
      const p = (j.players || []).find(x => x.rank > 0);
      if (p) {
        status(<><Who p={p} /> is <b>#{num(p.rank)}</b> in {regionName()} with {num(p.rr)} RR.</>);
        goPlace(p.rank);
      } else notOnBoard(name, tag);
    } catch (err) {
      if ((err as { status?: number }).status === 404) notOnBoard(name, tag);
      else status((err as Error).message, true);
    } finally {
      draw({ finding: false });
    }
  }
  function jump(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const n = parseInt((document.getElementById('lbdPlace') as HTMLInputElement).value, 10);
    const total = S.current.total;
    if (!(n >= 1) || (total && n > total)) {
      status(`Pick a place from 1 to ${num(total || 1)}.`, true);
      return;
    }
    status('');
    goPlace(n);
  }

  const f = v.facts;
  const FactBox = ({ k, label }: { k: keyof View['facts']; label: string }) => (
    <span className="cb-fact" data-f={k} hidden={f[k].hidden}>
      <small>{label}</small>
      <b>{f[k].b}</b>
      <em>{f[k].em}</em>
    </span>
  );
  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <span className="cb-art" aria-hidden="true" />
        {' '}
        <span className="cb-ico" aria-hidden="true">
          <img src={u('/icons/valorant-nav/leaderboards.webp')} alt="" width="128" height="128" decoding="async" />
        </span>
        {' '}
        <div className="cb-copy">
          <p className="cb-kicker">Valorant</p>
          <h1 className="cb-title" id="cbTitle">Leaderboard</h1>
          <p className="cb-text">Every ranked player from Immortal 1 to Radiant in six regions, live from Riot's leaderboard. Find anyone and open their profile.</p>
          <div className="cb-strip" id="lbdFacts">
            <FactBox k="total" label="On the board" />
            {' '}
            <FactBox k="rad" label="Radiant" />
            {' '}
            <FactBox k="top" label="#1 has" />
            {' '}
            <FactBox k="when" label="Updated" />
          </div>
        </div>
      </header>
      <section className="ct-sec" aria-labelledby="lbdTopTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="lbdTopTitle">Top 3</h2>
          <JettSays>The three highest players in the region right now, by RR. Click a card to see their matches. One day that middle spot is mine.</JettSays>
        </header>
        <div className="cb-tabs lbd-tray" id="lbdRegions" role="tablist" aria-label="Region">
          {v.region && REGIONS.map(([r, name]) => (
            <button key={r} type="button" role="tab" data-region={r} aria-selected={v.region === r ? 'true' : 'false'} onClick={() => pickRegion(r)}>
              <b>{r.toUpperCase()}</b><span>{name}</span>
            </button>
          ))}
        </div>
        {/* shown only while this visit waits in line for Henrik */}
        <p className="lbd-line" id="lbdLine" role="status" aria-live="polite" hidden={!v.waiting}>
          {v.line && <>Lots of players right now. You're <b>#{v.line.place}</b> in line{v.line.line > 1 ? ` of ${v.line.line}` : ''}, {line.eta(v.line.wait)}. Keep this tab open.</>}
        </p>
        <div className="lbd-podium" id="lbdPodium" aria-busy={v.podium === 'start' || v.podium === 'ghost' ? 'true' : undefined}>
          {v.podium === 'ghost' ? [0, 1, 2].map(i => <div key={i} className="lbd-pod lbd-pod--ghost" />) : v.podium !== 'start' && <Podium j={v.podium.j} />}
        </div>
      </section>
      <section className="ct-sec" aria-labelledby="lbdTiersTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="lbdTiersTitle">Radiant and Immortal</h2>
          <JettSays>The RR you need for each Immortal division and Radiant here, and how many players hold each one. Pick a tier to jump to it. Radiant, obviously.</JettSays>
        </header>
        <div className="lbd-split" id="lbdSplit" aria-hidden="true" hidden={v.split.hidden}>
          {/* every tier stays visible, even when it holds 1% of the board */}
          {v.split.tiers.map(t => <i key={t.id} style={vars({ '--c': COLOR[t.id], flexGrow: Math.max(t.count / v.split.total, 0.03) })} />)}
        </div>
        <div className="lbd-tiers" id="lbdTiers">{v.tiers !== 'empty' && <Tiers j={v.tiers.j} go={goPlace} />}</div>
      </section>
      <section className="ct-sec ct-sec--last" aria-labelledby="lbdListTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="lbdListTitle">The ladder</h2>
          <JettSays>Every player on the board, 100 a page. Type a Riot ID to find their place, or jump to any number. Try not to blink.</JettSays>
        </header>
        <div className="lbd-tools">
          <form className="lb-search lbd-find" id="lbdFind" role="search" noValidate onSubmit={find}>
            <label className="vl-sr" htmlFor="lbdName">Riot ID</label>
            {' '}
            <input className="lb-search-input" id="lbdName" type="text" placeholder="Riot ID" maxLength={16} autoComplete="off" autoCapitalize="none" spellCheck="false" />
            {' '}
            <span className="lbd-hash" aria-hidden="true">#</span>
            {' '}
            <label className="vl-sr" htmlFor="lbdTag">Tag</label>
            {' '}
            <input className="lb-search-input lbd-tag" id="lbdTag" type="text" placeholder="Tag" maxLength={6} autoComplete="off" autoCapitalize="none" spellCheck="false" />
            {' '}
            <button className="lb-search-btn" type="submit" disabled={v.finding}>Find</button>
          </form>
          <form className="lb-search lbd-jump" id="lbdJump" noValidate onSubmit={jump}>
            <label className="lbd-jump-l" htmlFor="lbdPlace">Go to place</label>
            {' '}
            <input className="lb-search-input" id="lbdPlace" type="number" inputMode="numeric" min="1" placeholder="1" autoComplete="off" />
            {' '}
            <button className="lb-search-btn" type="submit" aria-label="Go">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
        <p className="lbd-status" id="lbdStatus" role="status" aria-live="polite" data-err={v.status?.err ? '' : undefined}>{v.status?.msg}</p>
        <div className="lbd-board">
          <div className="lbd-head" aria-hidden="true">
            <span>#</span>
            <span>Player</span>
            <span>Rank</span>
            <span>RR</span>
            <span>Wins</span>
          </div>
          <ol className="lbd-list" id="lbdList" aria-busy={v.list.kind === 'start' || v.list.kind === 'ghost' ? 'true' : undefined}>
            {v.list.kind === 'ghost' ? Array.from({ length: 10 }, (_, i) => <li key={i} className="lbd-row lbd-row--ghost" />)
              : v.list.kind === 'msg' ? <li className="lbd-empty">{v.list.text}</li>
                : v.list.kind === 'rows' && <Rows {...v.list} />}
          </ol>
        </div>
        <nav className="lbd-pager" id="lbdPager" aria-label="Leaderboard pages">
          {v.pager && <Pager {...v.pager} go={n => { S.current.mark = 0; showPage(n, true); }} />}
        </nav>
        <p className="lbd-note" id="lbdNote">{v.note}</p>
      </section>
    </>
  );
}

/* ---------- top 3: second, first, third, like a podium ---------- */
function Podium({ j }: { j: Board | null }) {
  const top = j ? j.players.filter(p => p.rank <= 3).sort((a, b) => a.rank - b.rank) : [];
  if (!top.length) return <p className="lbd-empty">{j ? 'Nobody is on this board yet.' : "The leaderboard isn't answering right now."}</p>;
  return [top[1], top[0], top[2]].filter(Boolean).map(p => {
    const pic = art(p.card, 'largeart');
    const inner = (
      <>
        <span className="lbd-pod-art">{pic && <Art src={pic} />}</span>
        <span className="lbd-pod-n" aria-hidden="true">{p.rank}</span>
        <span className="lbd-pod-body">
          <span className="lbd-pod-name"><span className="vl-sr">Place {p.rank}: </span><Who p={p} /></span>
          <span className="lbd-pod-rank">{icon(p.tier) && <img src={icon(p.tier)} alt="" width="22" height="22" decoding="async" />}{tierName(p.tier)}</span>
          <span className="lbd-pod-wells">
            <span><small>RR</small><b>{num(p.rr)}</b></span>
            <span><small>Wins</small><b>{num(p.wins)}</b></span>
          </span>
        </span>
      </>
    );
    return p.name
      ? <a key={p.rank} className="lbd-pod" data-place={p.rank} href={playerHref(p)}>{inner}</a>
      : <div key={p.rank} className="lbd-pod" data-place={p.rank}>{inner}</div>;
  });
}

/* ---------- tiers: one card per tier ---------- */
function Tiers({ j, go }: { j: Board | null; go: (n: number) => void }) {
  const tiers = j ? tiersOf(j) : [];
  const total = tiers.reduce((s, t) => s + t.count, 0);
  if (!tiers.length || !total) return <p className="lbd-empty">{j ? 'This board has no tier cutoffs yet.' : "The tier cutoffs aren't answering right now."}</p>;
  return tiers.map(t => (
    <button key={t.id} type="button" className="lbd-tier" style={vars({ '--c': COLOR[t.id] })} data-place={t.first} onClick={() => go(t.first)}>
      <span className="lbd-tier-ico"><img src={icon(t.id)} alt="" width="56" height="56" loading="lazy" decoding="async" /></span>
      <span className="lbd-tier-txt">
        <b>{TIERS[t.id]}</b>
        <span className="lbd-tier-rows">
          <span><small>Cutoff</small><em>{t.id === 24 ? 'Reach it' : Number.isFinite(t.rr) ? num(t.rr) + ' RR' : DASH}</em></span>
          <span><small>Players</small><em>{num(t.count)}</em></span>
          <span><small>Places</small><em>{num(t.first)}–{num(t.first + t.count - 1)}</em></span>
        </span>
        <span className="lbd-tier-bar"><i style={{ width: `${((t.count / total) * 100).toFixed(1)}%` }} /></span>
        <small className="lbd-tier-share">{((t.count / total) * 100).toFixed(1)}% of the board</small>
      </span>
      <span className="lbd-tier-go">Go to #{num(t.first)}</span>
    </button>
  ));
}

/* ---------- the list ---------- */
function Rows({ j, best, mark }: { j: Board; best: number; mark: number }) {
  const rows = (j.players || []).slice().sort((a, b) => a.rank - b.rank);
  const cuts = tiersOf(j);
  let last: number | null = null;
  return rows.map(p => {
    // a divider where a new tier starts (and at the top of each page)
    let head: ReactNode = null;
    if (p.tier !== last) {
      const c = cuts.find(t => t.id === p.tier);
      head = (
        <li className="lbd-band" style={vars({ '--c': COLOR[p.tier] || '#888' })}>
          {icon(p.tier) && <img src={icon(p.tier)} alt="" width="20" height="20" decoding="async" />}
          <b>{tierName(p.tier)}</b>
          {c && p.tier > 24 && Number.isFinite(c.rr) && <span>from {num(c.rr)} RR</span>}
        </li>
      );
      last = p.tier;
    }
    const pic = art(p.card, 'smallart');
    return (
      <Fragment key={p.rank}>
        {head}
        <li className={'lbd-row' + (p.rank === mark ? ' is-mark' : '') + (p.rank <= 3 ? ' is-top' : '')} data-place={p.rank} style={vars({ '--c': COLOR[p.tier] || '#888' })}>
          <span className="lbd-n">{num(p.rank)}</span>
          <span className="lbd-who">
            <span className="lbd-card">{pic && <Art src={pic} width={36} height={36} />}</span>
            <span className="lbd-name">{p.name ? <a href={playerHref(p)}><Who p={p} /></a> : <span className="lbd-anon"><Who p={p} /></span>}</span>
          </span>
          <span className="lbd-rank">{icon(p.tier) && <img src={icon(p.tier)} alt="" width="24" height="24" loading="lazy" decoding="async" />}<span>{tierName(p.tier)}</span></span>
          <span className="lbd-rr"><b>{num(p.rr)}</b><span className="lbd-rr-bar"><i style={{ width: `${Math.max(2, Math.min(100, (p.rr / best) * 100)).toFixed(1)}%` }} /></span></span>
          <span className="lbd-w">{num(p.wins)}</span>
        </li>
      </Fragment>
    );
  });
}

/* ---------- pager: first, a window around this page, last ---------- */
function Pager({ page, total, go }: { page: number; total: number; go: (n: number) => void }) {
  const last = Math.max(1, Math.ceil(total / SIZE));
  if (last <= 1) return null;
  const want = new Set([1, last, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach(n => want.add(n));
  if (page >= last - 2) [last - 1, last - 2, last - 3].forEach(n => want.add(n));
  const nums = [...want].filter(n => n >= 1 && n <= last).sort((a, b) => a - b);
  return (
    <>
      <button type="button" data-page={page - 1} disabled={page === 1} aria-label="Previous page" onClick={() => go(page - 1)}><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
      {nums.map((n, i) => (
        <Fragment key={n}>
          {i > 0 && n - nums[i - 1] > 1 && <span className="lbd-gap" aria-hidden="true">…</span>}
          <button type="button" data-page={n} aria-current={n === page ? 'page' : undefined} onClick={() => go(n)}>{n}</button>
        </Fragment>
      ))}
      <button type="button" data-page={page + 1} disabled={page === last} aria-label="Next page" onClick={() => go(page + 1)}><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
    </>
  );
}
