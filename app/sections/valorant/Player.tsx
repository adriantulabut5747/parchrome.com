// /valorant/player/: one page for every player (ported from valorant-player.js, Oct 30 2026; Adrian: "add
// everything", agent-page look). The Riot ID comes from the address: /valorant/player/<name>-<tag>, or
// ?id=<name>-<tag> on GitHub Pages. Data = HenrikDev through our Worker: account (card, level, region), then in
// parallel rank (mmr3, or v2 mmr if it fails), RR per ranked game (rr + rrstored, merged by match), the last 50
// games with rounds + kills (5 pages) and 100 older one-line games (stored).
// Every source can fail alone: its sections go away (Adrian: no "isn't available" boxes) and the rest still draw.
// The page shows once every source has answered. Address: ?tab=overview|matches|agents|maps|weapons|acts,
// ?m=<match id> opens that game, ?mode= filters the games.
import { Fragment, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { useLocation } from 'react-router';
import { u, vars } from './format';
import { playerHref } from './Leaderboard';
import * as line from './line';
import type { Wait } from './line';
import {
  ago, agentOf, agentStats, acts, actName, avg, boardNumbers, clock, day, deep, dist, eloTier, fromMatch, fromStored, gunIcon, idFromAddress,
  mapCard, mapStats, mins, num, okName, okTag, params, pct, plus, rankNow, ratio, readRecent, remember, REGIONS, roundKills, setParam, sign, slug,
  sum, TABS, tierName, weaponStats, NO_ROUNDS,
} from './player';
import type { Act, Agent, Game, Recent, Roster } from './player';

const API = 'https://parchrome-valorant.adriantulabut5747.workers.dev/api/valorant';
const api = (type: string, q: Record<string, string | number>) => API + '?type=' + type + '&' + new URLSearchParams(q as Record<string, string>);
const COUNT = 50; // recent games with full data, always (Adrian): 5 Worker pages of 10
// a profile takes up to 11 Henrik calls (account, rank + its fallback, 2 RR, 5 match pages, stored), so it waits for
// a pass of 11 when the key is busy; the loader shows the place in line
const PROFILE_CALLS = 11;
const STEPS: Array<[string, string]> = [['account', 'Account'], ['rank', 'Rank'], ['rr', 'RR history'], ['matches', 'Matches'], ['stored', 'Older games']];
const BAD_ID = 'A Riot ID is a name of 3-16 characters and a tag of 3-5 letters or numbers.';
const resWord = (r: string) => ({ w: 'Win', l: 'Loss', d: 'Draw' })[r];

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const getJSON = async (url: string, ms = 20000): Promise<Any> => {
  const res = await fetch(url, { signal: AbortSignal.timeout(ms) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const e = body?.errors?.[0] || {};
    throw Object.assign(
      new Error(e.code === 24 ? "That account has no recent matches, so it can't be looked up yet."
        : res.status === 404 ? 'No player with that Riot ID.'
        : res.status === 429 ? 'Too many lookups right now. Try again in a minute.'
        : e.message || `The tracker isn't answering (${res.status}).`),
      { status: res.status },
    );
  }
  return body;
};

// The old tracker logged each opened player to a Firestore project. Its web config isn't kept in this repo: set
// VITE_SEARCH_LOG (that config as JSON) when building to turn the log back on. Logging never blocks the page.
function log(name: string, tag: string, region: string) {
  const raw = import.meta.env.VITE_SEARCH_LOG as string | undefined;
  if (!raw) return;
  const fb = 'https://www.gstatic.com/firebasejs/10.13.0/';
  Promise.all([import(/* @vite-ignore */ fb + 'firebase-app.js'), import(/* @vite-ignore */ fb + 'firebase-firestore.js')])
    .then(([app, fs]) => fs.addDoc(fs.collection(fs.getFirestore(app.initializeApp(JSON.parse(raw))), 'searches'), { name, tag, region, page: 'valorant-player', timestamp: fs.serverTimestamp() }))
    .catch(err => console.warn('Search log failed:', err));
}

/* ---- small parts ---- */
const RankImg = ({ id, size = 40 }: { id?: number; size?: number }) =>
  id! >= 3 && id! <= 27 ? <img src={u(`/images/valorant/ranks/${id}.webp`)} alt="" width={size} height={size} loading="lazy" decoding="async" /> : null;
const hasRank = (id?: number) => id! >= 3 && id! <= 27;
function AgIcon({ a, size = 36 }: { a: Agent; size?: number }) {
  const src = a.slug ? u(`/images/valorant/agents/${a.slug}-icon.webp`) : a.id ? `https://media.valorant-api.com/agents/${encodeURIComponent(a.id)}/displayicon.png` : '';
  return src ? <img className="vp-ag" src={src} alt="" width={size} height={size} loading="lazy" decoding="async" style={vars({ '--ac': a.ac })} /> : <span className="vp-ag vp-ag--none" style={{ width: size, height: size }} />;
}
const Tile = ({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) => (
  <div className="vp-tile"><small>{label}</small><b>{value}</b>{sub ? <em>{sub}</em> : null}</div>
);
const Name = ({ name, tag }: { name: string; tag: string }) => <>{name}<i>#{tag}</i></>;
const Loading = () => <p className="vp-empty">Loading...</p>;
function Sec({ id, title, hidden, cls, children }: { id: string; title: ReactNode; hidden?: boolean; cls?: string; children: ReactNode }) {
  return (
    <section className={cls || 'ct-sec'} aria-labelledby={id} hidden={hidden}>
      <header className="ct-head"><h2 className="ct-title" id={id}>{title}</h2></header>
      {children}
    </section>
  );
}

/* ---- the model ---- */
type Src<T> = T | 'fail' | null; // null = still loading
interface Model {
  state: 'loading' | 'ok' | 'error' | 'empty';
  who: { name: string; tag: string } | null;
  title: { name: string; tag: string } | null;
  steps: Record<string, 'done' | 'fail'>;
  wait: Wait | null;
  acc: Any;
  region: string;
  sub: string;
  err: string;
  roster: Roster;
  rank: Src<{ mmr3: Any; mmr: Any }>;
  rr: Src<Any[]>;
  recent: Src<Game[]>;
  storedOk: boolean | null; // null until the recent games and the older ones have both answered
  stored: Game[];
  games: Game[];
  noGames: boolean;
  tab: string;
  tabsHidden: Set<string> | null; // set when the page shows: tabs whose sections all went away
  mode: string;
  match: string | null;
  openN: number;
  round: number;
}

// which sections have gone away (the old drop()), by the id of their box
function dropped(m: Model): Set<string> {
  const d = new Set<string>();
  if (m.rank === 'fail') d.add('vpRank').add('vpActs');
  else if (m.rank && !acts(m.rank.mmr3, m.rank.mmr).some(a => a.games)) d.add('vpActs');
  if (m.rr === 'fail' || (m.rr && m.rr.length < 2)) d.add('vpRR');
  if (m.recent === 'fail') ['vpForm', 'vpHits', 'vpMates', 'vpMatchList', 'vpGuns', 'vpBuys', 'vpDist'].forEach(x => d.add(x));
  else if (m.recent) {
    const G = m.recent;
    if (!G.length) ['vpForm', 'vpHits', 'vpMates', 'vpGuns', 'vpBuys', 'vpDist', 'vpMatchList'].forEach(x => d.add(x));
    else {
      if (!sum(G, g => g.hs + g.bs + g.ls)) d.add('vpHits');
      if (!mates(G, m.roster).length) d.add('vpMates');
      const w = weaponStats(G);
      if (!w.kills) d.add('vpGuns').add('vpDist');
      else if (!w.dist.length) d.add('vpDist');
      if (!w.rounds) d.add('vpBuys');
    }
  }
  if (m.storedOk !== null) {
    const ids = new Set(recentOf(m).map(g => g.id));
    if (!m.storedOk || !m.stored.some(g => !ids.has(g.id))) d.add('vpOld');
    const P = playable(m);
    if (!P.length) d.add('vpAgents').add('vpAgentRows').add('vpMaps').add('vpMain').add('vpRoles');
    else if (!P.some(g => g.ag.role in ROLE_N)) d.add('vpRoles');
  }
  return d;
}
const PANELS: Record<string, string[]> = {
  overview: ['vpRank', 'vpRR', 'vpForm', 'vpMain', 'vpHits', 'vpRoles', 'vpMates'],
  matches: ['vpMatchList', 'vpOld'],
  acts: ['vpActs'],
  agents: ['vpAgents', 'vpAgentRows'],
  maps: ['vpMaps'],
  weapons: ['vpGuns', 'vpDist', 'vpBuys'],
};
const ROLE_N = { Duelist: 0, Initiator: 0, Controller: 0, Sentinel: 0 };
const recentOf = (m: Model) => (Array.isArray(m.recent) ? m.recent : []);
const playable = (m: Model) => m.games.filter(g => !NO_ROUNDS.includes(g.mk));

// party mates: same party_id as the player in a game
function mates(G: Game[], roster: Roster) {
  const by: Record<string, { name: string; tag: string; n: number; w: number; ag: Record<string, Agent> }> = {};
  G.forEach(g => (g.m.players || []).forEach((p: Any) => {
    if (p.puuid === g.me.puuid || !p.party_id || p.party_id !== g.me.party_id) return;
    const e = (by[p.puuid] ||= { name: p.name, tag: p.tag, n: 0, w: 0, ag: {} });
    e.n++;
    if (g.res === 'w') e.w++;
    const a = agentOf(roster, p.agent?.id, p.agent?.name);
    e.ag[a.slug || a.name] = a;
  }));
  return Object.values(by).sort((a, b) => b.n - a.n).slice(0, 8);
}

/** A new address (another player) is a new page. */
export function Player() {
  const loc = useLocation();
  return <PlayerPage key={loc.pathname + loc.search} />;
}

function PlayerPage() {
  const ref = useRef<Model>(null as unknown as Model);
  if (!ref.current) {
    ref.current = {
      state: 'loading', who: null, title: null, steps: {}, wait: null, acc: null, region: 'ap', sub: '', err: 'Something went wrong.', roster: {},
      rank: null, rr: null, recent: null, storedOk: null, stored: [], games: [], noGames: false, tab: 'overview', tabsHidden: null, mode: '', match: null, openN: 0, round: 0,
    };
  }
  const m = ref.current;
  const [, redraw] = useReducer((x: number) => x + 1, 0);
  const [recents, setRecents] = useState<Recent[]>([]);
  const [find, setFind] = useState('');
  const [copied, setCopied] = useState(false);
  const dlgRef = useRef<HTMLDialogElement>(null);

  const showTab = (t: string | null, push: boolean) => {
    m.tab = t && TABS.includes(t) ? t : 'overview';
    if (push) setParam('tab', m.tab === 'overview' ? '' : m.tab);
    redraw();
  };
  const openMatch = (id: string, push = true) => {
    const g = recentOf(m).find(x => x.id === id);
    if (!g) return;
    m.match = id;
    m.round = 0;
    m.openN++;
    redraw();
    if (push) setParam('m', id);
  };

  useEffect(() => {
    let live = true;
    const alive = () => live;
    setRecents(readRecent());
    const who = idFromAddress();
    if (!who) {
      m.state = 'empty';
      document.title = 'Valorant Player Tracker | Parchrome';
      redraw();
      return () => void (live = false);
    }
    document.title = `${who.name}#${who.tag} | Valorant Player | Parchrome`;
    m.who = m.title = who;
    m.tab = TABS.includes(params().get('tab') || '') ? params().get('tab')! : 'overview';
    redraw();

    const set = (f: () => void) => {
      if (!live) return;
      f();
      redraw();
    };
    // the loader's steps: each source ticks one off, failed or not; the page shows once all five have
    const track = <T,>(k: string, p: Promise<T>) =>
      p.then(v => (set(() => (m.steps[k] ||= 'done')), v), e => (set(() => (m.steps[k] ||= 'fail')), Promise.reject(e)));
    const showLine = (t: Wait | null) => set(() => (m.wait = t));
    let pass = '';
    const lined = (url: string) => line.get(url, getJSON, pass, showLine, alive);
    const rosterP = fetch(u('/valorant-roster.json')).then(r => r.json()).then((list: Array<Agent & { id: string }>) => (m.roster = Object.fromEntries(list.map(a => [a.id.toLowerCase(), a])))).catch(() => {});

    line
      .ticket(PROFILE_CALLS, showLine, alive)
      .then(p => ((pass = p), track('account', lined(api('account', who)))))
      .then(async j => {
        const acc = j.data || {};
        const region = REGIONS.includes(acc.region) ? acc.region : 'ap';
        const name = acc.name || who.name, tag = acc.tag || who.tag;
        // the Riot ID's real casing goes in the address, so shared links all look the same
        if (name !== who.name || tag !== who.tag) {
          const a = new URL(playerHref({ name, tag }), location.origin);
          params().forEach((v, k) => k !== 'id' && a.searchParams.set(k, v));
          history.replaceState(history.state, '', a.pathname + a.search + location.hash);
        }
        const last = acc.last_update_raw ? acc.last_update_raw * 1000 : Date.parse(acc.updated_at || '');
        set(() => {
          m.acc = acc;
          m.region = region;
          m.title = { name, tag };
          m.sub = [`Level ${acc.account_level ?? '?'}`, region.toUpperCase(), Number.isFinite(last) ? 'Updated ' + ago(last) : ''].filter(Boolean).join(' · ');
        });
        remember(name, tag, acc.card?.small || '');
        log(name, tag, region);
        const q = { region, name, tag };
        await rosterP;
        const rank = track('rank', lined(api('mmr3', q)).then(r => ({ mmr3: r.data, mmr: null })).catch(() => lined(api('mmr', q)).then(r => ({ mmr3: null, mmr: r.data }))));
        const rr = track('rr', Promise.allSettled([lined(api('rr', q)), lined(api('rrstored', q))]).then(([a, b]) => {
          const seen = new Map();
          const add = (h: Any) => h && !seen.has(h.match_id || h.date) && seen.set(h.match_id || h.date, h);
          (a.status === 'fulfilled' ? a.value.data?.history || [] : []).forEach(add);
          (b.status === 'fulfilled' ? b.value.data || [] : []).forEach(add);
          if (a.status === 'rejected' && b.status === 'rejected') throw a.reason;
          return [...seen.values()].filter(h => Number.isFinite(h.elo)).sort((x, y) => Date.parse(x.date) - Date.parse(y.date));
        }));
        const pages = Array.from({ length: COUNT / 10 }, (_, i) => lined(api('matches', { ...q, start: i * 10 })));
        const recent = track('matches', Promise.allSettled(pages).then(res => {
          const ms = res.flatMap(r => (r.status === 'fulfilled' ? r.value.data || [] : []));
          if (res.every(r => r.status === 'rejected')) throw (res[0] as PromiseRejectedResult).reason;
          const ids = new Set();
          const G = ms.filter((x: Any) => x?.metadata && !ids.has(x.metadata.match_id) && ids.add(x.metadata.match_id))
            .map((x: Any) => fromMatch(x, acc.puuid, m.roster)).filter((g): g is Game => !!g).sort((x, y) => y.t - x.t);
          G.forEach(g => g.m.rounds?.length && (g.x = deep(g)));
          return G;
        }));
        const stored = track('stored', lined(api('stored', q)).then(r => (r.data || []).map((x: Any) => fromStored(x, m.roster)).filter((g: Game) => g.id) as Game[]));

        // every section draws (or goes away) while the loader is still up; the page then shows them all at once
        const drawn = [
          rank.then(r => set(() => (m.rank = r)), e => (set(() => (m.rank = 'fail')), console.warn(e))),
          rr.then(r => set(() => (m.rr = r)), e => (set(() => (m.rr = 'fail')), console.warn(e))),
          recent.then(G => set(() => {
            m.recent = G;
            const modes = new Set(G.map(g => g.mk));
            const pick = params().get('mode') || '';
            m.mode = modes.has(pick) ? pick : '';
          }), e => (set(() => (m.recent = 'fail')), console.warn(e))),
          // agents + maps use every game we have: the recent ones + Henrik's stored copies (recent wins a tie)
          Promise.allSettled([recent, stored]).then(([, st]) => set(() => {
            m.stored = st.status === 'fulfilled' ? st.value : [];
            const ids = new Set(recentOf(m).map(g => g.id));
            m.games = [...recentOf(m), ...m.stored.filter(g => !ids.has(g.id))].sort((x, y) => y.t - x.t);
            if (st.status === 'rejected') console.warn(st.reason);
            m.storedOk = st.status === 'fulfilled';
            m.noGames = !m.games.length;
          })),
        ];
        await Promise.allSettled(drawn);
        // reveal: tabs left with no section go too, then everything shows at once
        set(() => {
          const d = dropped(m);
          const hide = new Set(TABS.filter(t => PANELS[t].every(id => d.has(id))));
          m.tabsHidden = hide;
          if (hide.size === TABS.length) {
            m.state = 'error';
            m.err = 'We found the account, but none of its rank or match data is available right now. Try again in a few minutes.';
            return;
          }
          if (hide.has(m.tab)) m.tab = TABS.find(t => !hide.has(t))!;
          m.state = 'ok';
        });
        if (live && m.state === 'ok' && params().get('m')) openMatch(params().get('m')!, false);
      })
      .catch(err => {
        set(() => {
          m.state = 'error';
          m.sub = err.message;
          m.err = err.message;
        });
        console.warn(err);
      })
      .finally(() => line.done(pass));
    return () => void (live = false);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // a game opens in the dialog: up it comes, scrolled to the top
  useLayoutEffect(() => {
    const dlg = dlgRef.current;
    if (!m.openN || !dlg) return;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }, [m.openN]); // eslint-disable-line react-hooks/exhaustive-deps

  function onFind(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const name = (f.elements.namedItem('n') as HTMLInputElement).value.trim();
    const tag = (f.elements.namedItem('t') as HTMLInputElement).value.trim().replace(/^#/, '');
    if (!okName(name) || !okTag(tag)) return setFind(BAD_ID);
    location.href = playerHref({ name, tag });
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* no clipboard: nothing happens, as before */
    }
  }

  const d = dropped(m);
  const G = recentOf(m);
  const rank = m.rank && m.rank !== 'fail' ? m.rank : null;
  const acc = m.acc;
  const wide = acc ? acc.card?.wide || (acc.card?.id ? `https://media.valorant-api.com/playercards/${encodeURIComponent(acc.card.id)}/wideart.png` : '') : '';
  const stepsDone = Object.keys(m.steps).length;
  const games = m.storedOk !== null;

  return (
    <>
      <div className="vp-root" id="vpRoot" data-state={m.state}>
        <div className="vp-load" role="status" aria-live="polite">
          <span className="vp-load-mark" aria-hidden="true"><i /><i /></span>
          <p className="vp-load-k" id="vpLoadK">{m.wait ? 'In line' : 'Looking up'}</p>
          <p className="vp-load-name" id="vpLoadName">{m.who ? <Name {...m.who} /> : 'Player'}</p>
          <p className="vp-load-line" id="vpLoadLine" hidden={!m.wait}>
            {m.wait && <>Lots of players right now. You're <b>#{m.wait.place}</b> in line{m.wait.line > 1 ? ` of ${m.wait.line}` : ''}, {line.eta(m.wait.wait)}. Keep this tab open.</>}
          </p>
          <span className="vp-load-bar" aria-hidden="true"><i id="vpLoadBar" style={stepsDone ? { transform: `scaleX(${stepsDone / 5})` } : undefined} /></span>
          <ol className="vp-load-steps" id="vpLoadSteps">
            {STEPS.map(([k, n]) => <li key={k} data-step={k} data-s={m.steps[k]}>{n}</li>)}
          </ol>
        </div>
        <header className="cb vp-cb" aria-labelledby="cbTitle">
          <span className="cb-art vp-art" id="vpArt" aria-hidden="true" style={/^https:\/\//.test(wide) ? vars({ '--art': `url("${wide.replace(/"/g, '')}")` }) : undefined} />
          <span className="cb-ico vp-ico" id="vpIco" aria-hidden="true">
            {/^https:\/\//.test(acc?.card?.small || '')
              ? <img src={acc.card.small} alt="" width={128} height={128} decoding="async" />
              : <img className="vp-ico-pic" src={u('/icons/valorant-nav/player-tracker.webp')} alt="" width={128} height={128} decoding="async" />}
          </span>
          <div className="cb-copy">
            <p className="cb-kicker">Valorant player</p>
            <h1 className="cb-title" id="cbTitle">{m.title ? <Name {...m.title} /> : 'Player tracker'}</h1>
            <p className="cb-text" id="vpSub">{(m.sub || 'Look up any Riot ID: rank, RR, every match, agents, maps and guns.') + (m.noGames && m.state !== 'error' ? ' · no games found' : '')}</p>
            <div className="vp-wells" id="vpWells">{rank && <Wells m={m} />}</div>
          </div>
          <div className="vp-top">
            <button type="button" className="vp-copy" id="vpCopy" data-done={copied ? '' : undefined} onClick={copy}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
              <span>Copy link</span>
              <span className="vp-copied">Copied</span>
            </button>
          </div>
        </header>
        <div className="cb-tabs cb-tabs--many vp-tabs" id="vpTabs" role="tablist" aria-label="Player sections">
          {TAB_BUTTONS.map(([t, label, icon]) => (
            <button key={t} type="button" role="tab" data-tab={t} aria-selected={m.tab === t} hidden={m.tabsHidden?.has(t)} onClick={() => showTab(t, true)}>{icon}{label}</button>
          ))}
        </div>
        <section className="ct-sec vp-err-box" aria-live="polite">
          <div className="vp-err">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5h.01" /></svg>
            <p id="vpErr">{m.err}</p>
          </div>
        </section>
        {/* OVERVIEW */}
        <div className="vp-panel" data-tab="overview" hidden={m.tab !== 'overview'}>
          <Sec id="vpRankTitle" title="Rank" hidden={d.has('vpRank')}>
            <div id="vpRank">{rank ? <RankBox m={m} /> : <Loading />}</div>
          </Sec>
          <Sec id="vpRRTitle" title="RR over time" hidden={d.has('vpRR')}>
            <div id="vpRR">{Array.isArray(m.rr) && m.rr.length >= 2 ? <RRChart H={m.rr} /> : <Loading />}</div>
          </Sec>
          <Sec id="vpFormTitle" title={G.length ? `Last ${G.length} game${G.length > 1 ? 's' : ''}` : 'Last 20 games'} hidden={d.has('vpForm')}>
            <div id="vpForm">
              {G.length ? (
                <div className="vp-strip">
                  {G.slice().reverse().map(g => (
                    <button key={g.id} type="button" className="vp-sq" data-r={g.res} data-m={g.id} title={resWord(g.res) + ' · ' + g.map + ' · ' + g.mode + ' · ' + ago(g.t)} onClick={() => openMatch(g.id)}>
                      <AgIcon a={g.ag} size={30} /><span className="vl-sr">{resWord(g.res)} on {g.map}</span>
                    </button>
                  ))}
                </div>
              ) : <Loading />}
            </div>
            <div className="vp-tiles" id="vpNums">{G.length > 0 && <Numbers G={G} />}</div>
          </Sec>
          <Sec id="vpMainTitle" title="Main agent" hidden={d.has('vpMain')}>
            <div id="vpMain">{games && playable(m).length ? <Main m={m} /> : <Loading />}</div>
          </Sec>
          <div className="vp-duo">
            <Sec id="vpHitsTitle" title="Hit zones" hidden={d.has('vpHits')}>
              <div className="vp-box" id="vpHits">{G.length && !d.has('vpHits') ? <Hits G={G} /> : <Loading />}</div>
            </Sec>
            <Sec id="vpRolesTitle" title="Roles" hidden={d.has('vpRoles')}>
              <div className="vp-box" id="vpRoles">{games && !d.has('vpRoles') ? <Roles G={playable(m)} /> : <Loading />}</div>
            </Sec>
          </div>
          <Sec id="vpMatesTitle" title="Plays with" hidden={d.has('vpMates')}>
            <div id="vpMates">
              {G.length && !d.has('vpMates') ? (
                <div className="vp-mates">
                  {mates(G, m.roster).map((e, i) => {
                    const inner = (
                      <>
                        <span className="vp-mate-ags">{Object.values(e.ag).slice(0, 3).map((a, j) => <AgIcon key={j} a={a} size={28} />)}</span>
                        <span className="vp-mate-txt"><b><Name name={e.name} tag={e.tag} /></b><small>{e.n} game{e.n > 1 ? 's' : ''} together · {pct(e.w, e.n)} won</small></span>
                      </>
                    );
                    return okName(e.name) && okTag(e.tag) ? <a key={i} className="vp-mate" href={playerHref(e)}>{inner}</a> : <div key={i} className="vp-mate">{inner}</div>;
                  })}
                </div>
              ) : <Loading />}
            </div>
          </Sec>
        </div>
        {/* MATCHES */}
        <div className="vp-panel" data-tab="matches" hidden={m.tab !== 'matches'}>
          <Sec id="vpMatchTitle" title="Recent games" hidden={d.has('vpMatchList')}>
            <div className="gs-seg vp-modes" id="vpModes" role="group" aria-label="Modes">
              {G.length > 0 && [['', 'All'] as [string, string], ...new Map(G.map(g => [g.mk, g.mode])).entries()].map(([k, n]) => (
                <button key={k} type="button" data-mode={k} aria-pressed={k === m.mode} onClick={() => { m.mode = k; setParam('mode', k); redraw(); }}>
                  {n}<span className="cb-n">{k ? G.filter(g => g.mk === k).length : G.length}</span>
                </button>
              ))}
            </div>
            <ol className="vp-list" id="vpMatchList">
              {G.length ? G.filter(g => !m.mode || g.mk === m.mode).map(g => (
                <li key={g.id}><button type="button" className="vp-row" data-r={g.res} data-m={g.id} onClick={() => openMatch(g.id)}><Row g={g} rr={m.rr} /></button></li>
              )) : <li><Loading /></li>}
            </ol>
          </Sec>
          <OldGames m={m} hidden={d.has('vpOld')} />
        </div>
        {/* ACTS */}
        <div className="vp-panel" data-tab="acts" hidden={m.tab !== 'acts'}>
          <Sec id="vpActsTitle" title="Ranked acts" hidden={d.has('vpActs')}>
            <div id="vpActs">{rank && !d.has('vpActs') ? <Acts list={acts(rank.mmr3, rank.mmr).filter(a => a.games).reverse()} /> : <Loading />}</div>
          </Sec>
        </div>
        {/* AGENTS */}
        <AgentsTab m={m} d={d} />
        {/* MAPS */}
        <div className="vp-panel" data-tab="maps" hidden={m.tab !== 'maps'}>
          <Sec id="vpMapsTitle" title="Maps" hidden={d.has('vpMaps')}>
            <div className="vp-maps" id="vpMaps">{games && !d.has('vpMaps') ? <Maps list={mapStats(playable(m))} recentN={G.length} /> : <Loading />}</div>
          </Sec>
        </div>
        {/* WEAPONS */}
        <Weapons G={G} d={d} tab={m.tab} />
      </div>
      <section className="ct-sec ct-sec--last vp-find-sec" aria-labelledby="vpFindTitle">
        <header className="ct-head"><h2 className="ct-title" id="vpFindTitle">Find a player</h2></header>
        <div className="vp-find">
          <form className="lb-search vp-form" data-vp-find="" role="search" noValidate onSubmit={onFind}>
            <label className="vl-sr" htmlFor="vpName">Riot ID</label>
            <input className="lb-search-input" id="vpName" name="n" type="text" placeholder="Riot ID" maxLength={16} autoComplete="off" autoCapitalize="none" spellCheck="false" />
            <span className="vp-hash" aria-hidden="true">#</span>
            <label className="vl-sr" htmlFor="vpTag">Tag</label>
            <input className="lb-search-input vp-tag" id="vpTag" name="t" type="text" placeholder="Tag" maxLength={6} autoComplete="off" autoCapitalize="none" spellCheck="false" />
            <button className="lb-search-btn" type="submit">Search</button>
          </form>
          <p className="vh-status" role="status" aria-live="polite" data-err={find ? '' : undefined}>{find}</p>
          <div className="vp-recents" data-vp-recent="">
            {recents.length > 0 && (
              <>
                <small className="vp-recent-l">Opened lately</small>
                {recents.map((x, i) => (
                  <a key={i} className="vp-recent" href={playerHref({ name: x.n, tag: x.t })}>
                    {/^https:\/\//.test(x.card) && <img src={x.card} alt="" width={28} height={28} loading="lazy" />}<span><Name name={x.n} tag={x.t} /></span>
                  </a>
                ))}
              </>
            )}
          </div>
        </div>
      </section>
      {/* one game (?m=<match id>). Desktop = a centred panel, phones = a bottom sheet. */}
      <dialog
        className="vp-dlg"
        id="vpDlg"
        ref={dlgRef}
        aria-labelledby={m.match ? 'vpDlgTitle' : undefined}
        onClose={() => setParam('m', '')}
        onClick={e => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {m.match && <Match key={m.openN} g={recentOf(m).find(x => x.id === m.match)!} roster={m.roster} close={() => dlgRef.current?.close()} />}
      </dialog>
    </>
  );
}

const TAB_BUTTONS: Array<[string, string, ReactNode]> = [
  ['overview', 'Overview', <svg key="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="4" rx="1" /><rect x="13" y="10" width="7" height="10" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /></svg>],
  ['matches', 'Matches', <svg key="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9" /></svg>],
  ['acts', 'Acts', <svg key="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 21 8v8l-9 5-9-5V8z" /><path d="M12 8v8M8 10.5v3M16 10.5v3" /></svg>],
  ['agents', 'Agents', <svg key="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4.5 21c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7" /></svg>],
  ['maps', 'Maps', <svg key="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3.5" width="7" height="7" rx="1" /><rect x="14" y="3.5" width="7" height="7" rx="1" /><rect x="8" y="15" width="8" height="5.5" rx="1" /><path d="M6.5 10.5v7H8M17.5 10.5v7H16M10 7h4" /><path className="vp-ico-fill" d="M6.5 5.3 8.2 7 6.5 8.7 4.8 7z" /></svg>],
  ['weapons', 'Weapons', <svg key="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20v-5q0-3 2-4.5q2 1.5 2 4.5v5zM10 20v-9q0-3 2-4.5q2 1.5 2 4.5v9zM17 20V7q0-3 2-4.5Q21 4 21 7v13z" /><path d="M3 15h4M10 11h4M17 7h4" /></svg>],
];

/* ---- the banner's wells: rank / peak / this act / leaderboard ---- */
function Well({ label, tier, title, children }: { label: string; tier?: number; title: string; children: ReactNode }) {
  return <div className="vp-well"><span className="vp-well-ico"><RankImg id={tier} size={44} /></span><span><small>{label}</small><b>{title}</b><em>{children}</em></span></div>;
}
function Wells({ m }: { m: Model }) {
  const { mmr3, mmr } = m.rank as { mmr3: Any; mmr: Any };
  const r = rankNow(mmr3, mmr);
  const list = acts(mmr3, mmr);
  const cur = list[list.length - 1];
  return (
    <>
      <Well label="Rank" tier={r.tier} title={tierName(r.tier)}>
        {r.tier >= 3 ? <>{num(r.rr)} RR{Number.isFinite(r.change) && r.change ? <> · <i data-sign={r.change > 0 ? 'up' : 'down'}>{plus(r.change)}</i> last game</> : ''}</> : 'No rank this act'}
      </Well>
      {r.peak >= 3 && <Well label="Peak" tier={r.peak} title={tierName(r.peak)}>{actName(r.peakSeason)}</Well>}
      {cur?.games ? <div className="vp-well"><span className="vp-well-ico vp-well-n">{num(cur.wins)}</span><span><small>This act</small><b>{num(cur.wins)}W {num(cur.games - cur.wins)}L</b><em>{pct(cur.wins, cur.games)} won · {num(cur.games)} games</em></span></div> : null}
      {Number.isFinite(r.lb) && r.lb > 0 && (
        <a className="vp-well vp-well--link" href={u(`/valorant/leaderboard?region=${m.region}&rank=${r.lb}`)}><span className="vp-well-ico vp-well-n">#</span><span><small>Leaderboard</small><b>#{num(r.lb)}</b><em>{m.region.toUpperCase()} ranked</em></span></a>
      )}
    </>
  );
}

/* ---- rank: the progress bar to the next rank + the act's best wins ---- */
function RankBox({ m }: { m: Model }) {
  const { mmr3, mmr } = m.rank as { mmr3: Any; mmr: Any };
  const r = rankNow(mmr3, mmr);
  const list = acts(mmr3, mmr);
  const cur = list[list.length - 1];
  const toNext = r.tier >= 3 && r.tier < 24 ? Math.max(0, Math.min(100, r.rr)) : null;
  return (
    <div className="vp-rank">
      <div className="vp-rank-now">
        <span className="vp-rank-pic">{hasRank(r.tier) ? <RankImg id={r.tier} size={120} /> : <i>?</i>}</span>
        <div className="vp-rank-txt">
          <small>Current rank</small><b>{tierName(r.tier)}</b>
          {r.tier >= 3 ? <span className="vp-rr"><b>{num(r.rr)}</b> RR{Number.isFinite(r.elo) ? ` · ${num(r.elo)} Elo` : ''}</span> : <span className="vp-rr">Plays placements or hasn't played ranked this act</span>}
          {toNext != null && (
            <>
              <span className="vp-bar" role="img" aria-label={`${toNext} of 100 RR to ${tierName(r.tier + 1)}`}><i style={{ width: toNext + '%' }} /></span>
              <span className="vp-bar-ends"><span>{tierName(r.tier)}</span><span>{100 - toNext} RR to {tierName(r.tier + 1)}</span></span>
            </>
          )}
        </div>
      </div>
      <div className="vp-rank-side">
        <Tile label="Peak rank" value={r.peak >= 3 ? <><RankImg id={r.peak} size={28} /> {tierName(r.peak)}</> : '-'} sub={r.peak >= 3 ? actName(r.peakSeason) : ''} />
        <Tile label="Last game" value={Number.isFinite(r.change) ? <span data-sign={sign(r.change)}>{plus(r.change)} RR</span> : '-'} sub="Ranked" />
        {cur?.games ? <Tile label="This act" value={`${num(cur.wins)}W ${num(cur.games - cur.wins)}L`} sub={pct(cur.wins, cur.games) + ' won'} /> : null}
        {cur?.best?.length ? <div className="vp-tile vp-tile--wide"><small>Best wins this act</small><span className="vp-best">{cur.best.slice(0, 9).map((t, i) => <RankImg key={i} id={t} size={26} />)}</span></div> : null}
      </div>
    </div>
  );
}

/* ---- RR over time: Elo line + the change per game, one crosshair (one series, no legend, a table view) ---- */
function RRChart({ H }: { H: Any[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(0);
  const [pick, setPick] = useState(H.length - 1);
  const [tipOn, setTipOn] = useState(false);
  const [seen, setSeen] = useState(false); // the tip keeps its last game when it hides
  useEffect(() => {
    const ro = new ResizeObserver(() => setW(Math.max(280, boxRef.current!.clientWidth)));
    ro.observe(boxRef.current!);
    return () => ro.disconnect();
  }, []);
  const top = 12, h1 = 190, gap = 18, h2 = 64, L = 84, R = 12, Htot = top + h1 + gap + h2 + 6;
  const lo = Math.floor(Math.min(...H.map(h => h.elo)) / 100) * 100, hi = Math.ceil((Math.max(...H.map(h => h.elo)) + 1) / 100) * 100;
  const X = (i: number) => L + (H.length === 1 ? 0 : (i / (H.length - 1)) * (W - L - R));
  const Y = (e: number) => top + h1 - ((e - lo) / (hi - lo)) * h1;
  const big = Math.max(10, ...H.map(h => Math.abs(h.last_change || 0)));
  const Y2 = (c: number) => top + h1 + gap + h2 / 2 - (c / big) * (h2 / 2);
  const bw = Math.max(2, Math.min(14, ((W - L - R) / H.length) * 0.6));
  const h = H[pick];
  const show = (i: number) => {
    setPick(Math.max(0, Math.min(H.length - 1, i)));
    setTipOn(true);
    setSeen(true);
  };
  // the tip sits over the point, kept inside the chart
  useLayoutEffect(() => {
    const tip = tipRef.current;
    if (!tipOn || !tip || !W) return;
    const x = X(pick), y = Y(h.elo);
    const left = Math.min(Math.max(0, x - tip.offsetWidth / 2), boxRef.current!.clientWidth - tip.offsetWidth);
    tip.style.transform = `translate(${left}px, ${Math.max(0, y - tip.offsetHeight - 14)}px)`;
  });
  const grid: number[] = [];
  for (let e = lo; e <= hi; e += 100) grid.push(e);
  return (
    <>
      <div
        className="vp-chart"
        tabIndex={0}
        aria-label={`RR over the last ${H.length} ranked games. Use the arrow keys to read each game.`}
        onPointerMove={e => {
          const rx = e.clientX - boxRef.current!.getBoundingClientRect().left;
          let best = 0;
          H.forEach((_, i) => Math.abs(X(i) - rx) < Math.abs(X(best) - rx) && (best = i));
          show(best);
        }}
        onPointerLeave={() => setTipOn(false)}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            show(pick + (e.key === 'ArrowLeft' ? -1 : 1));
          }
        }}
        onBlur={() => setTipOn(false)}
      >
        <div className="vp-chart-svg" ref={boxRef}>
          {W > 0 && (
            <svg width={W} height={Htot} viewBox={`0 0 ${W} ${Htot}`} aria-hidden="true">
              {grid.map(e => (
                <Fragment key={e}>
                  <line className="vp-grid" x1={L} x2={W - R} y1={Y(e)} y2={Y(e)} />
                  <text className="vp-axis" x={L - 8} y={Y(e) + 4} textAnchor="end">{eloTier(e)}</text>
                </Fragment>
              ))}
              <line className="vp-grid vp-grid--zero" x1={L} x2={W - R} y1={Y2(0)} y2={Y2(0)} />
              <text className="vp-axis" x={L - 8} y={Y2(0) + 4} textAnchor="end">RR change</text>
              {H.map((g, i) => {
                const c = g.last_change || 0, y = Y2(Math.max(c, 0)), hh = Math.max(1, Math.abs(Y2(c) - Y2(0)));
                return <rect key={i} className="vp-chg" data-sign={c >= 0 ? 'up' : 'down'} x={X(i) - bw / 2} y={c >= 0 ? y : Y2(0)} width={bw} height={hh} rx={Math.min(2, bw / 2)} />;
              })}
              <path className="vp-line" d={H.map((g, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(g.elo).toFixed(1)).join('')} />
              <line className="vp-cross" x1="0" x2="0" y1={top} y2={Htot - 4} transform={`translate(${X(pick)},0)`} />
              <circle className="vp-dot" r="5" cx={X(pick)} cy={Y(h.elo)} />
            </svg>
          )}
        </div>
        <div className="vp-tip" ref={tipRef} hidden={!tipOn}>
          {seen && (
            <>
              <b>{h.tier?.name || tierName(h.tier?.id)} · {num(h.rr)} RR</b>
              <span data-sign={sign(h.last_change)}>{h.last_change > 0 ? '+' : ''}{num(h.last_change)} RR</span>
              <small>{h.map?.name || ''} · {day(Date.parse(h.date))}{h.was_derank_protected ? ' · derank shield' : ''}</small>
            </>
          )}
        </div>
      </div>
      <details className="vp-table-toggle">
        <summary>Show as a table</summary>
        <div className="gs-table-wrap">
          <table className="gs-table vp-rr-table">
            <thead><tr><th>Date</th><th>Map</th><th>Rank</th><th>Change</th><th>Elo</th></tr></thead>
            <tbody>
              {H.slice().reverse().map((g, i) => (
                <tr key={i}>
                  <td>{day(Date.parse(g.date))}</td><td>{g.map?.name || ''}</td><td>{g.tier?.name || tierName(g.tier?.id)} · {num(g.rr)} RR</td>
                  <td data-sign={sign(g.last_change)}>{g.last_change > 0 ? '+' : ''}{num(g.last_change)}</td><td>{num(g.elo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}

/* ---- the recent games' numbers ---- */
function Numbers({ G }: { G: Game[] }) {
  const R = G.filter(g => g.rounds && !NO_ROUNDS.includes(g.mk));
  const rounds = sum(R, g => g.rounds), shots = sum(G, g => g.hs + g.bs + g.ls);
  const D = R.filter(g => g.x);
  const dr = sum(D, g => g.rounds);
  const played = R.length, wins = R.filter(g => g.res === 'w').length;
  const plusMinus = rounds ? (sum(R, g => g.dmg) - sum(R, g => g.dmgIn)) / rounds : NaN;
  return (
    <>
      <Tile label="Win %" value={pct(wins, played)} sub={`${wins}W ${played - wins}L`} />
      <Tile label="K/D" value={ratio(sum(G, g => g.k), sum(G, g => g.d))} sub={`${num(sum(G, g => g.k))} kills`} />
      <Tile label="KDA" value={ratio(sum(G, g => g.k + g.a), sum(G, g => g.d))} sub={`${num(sum(G, g => g.a))} assists`} />
      <Tile label="ACS" value={num(rounds ? sum(R, g => g.acs) / rounds : NaN)} sub="Combat score a round" />
      <Tile label="ADR" value={num(rounds ? sum(R, g => g.dmg) / rounds : NaN)} sub="Damage a round" />
      <Tile label="Headshot %" value={pct(sum(G, g => g.hs), shots, 1)} sub={`${num(shots)} hits`} />
      <Tile label="KAST" value={pct(sum(D, g => g.x!.kast), dr)} sub="Kill, assist, survive or trade" />
      <Tile label="Kills a round" value={num(rounds ? sum(R, g => g.k) / rounds : NaN, 2)} sub={`${num(rounds)} rounds`} />
      <Tile label="First kills" value={num(sum(D, g => g.x!.fk))} sub={`${num(sum(D, g => g.x!.fd))} first deaths`} />
      <Tile label="Multi-kills" value={num(sum(D, g => g.x!.k3 + g.x!.k4 + g.x!.k5))} sub={`${sum(D, g => g.x!.k3)} × 3K · ${sum(D, g => g.x!.k4)} × 4K · ${sum(D, g => g.x!.k5)} aces`} />
      <Tile label="Damage +/-" value={Number.isFinite(plusMinus) ? (plusMinus > 0 ? '+' : '') + num(plusMinus) : '-'} sub="Dealt minus taken, a round" />
      <Tile label="Average game" value={num(G.length ? sum(G, g => g.k) / G.length : NaN, 1) + ' kills'} sub={mins(G.length ? sum(G, g => g.len || 0) / G.length : 0)} />
    </>
  );
}

// hit zones: the Weapons page's body, each zone lit by its share
function Hits({ G }: { G: Game[] }) {
  const z = { head: sum(G, g => g.hs), body: sum(G, g => g.bs), leg: sum(G, g => g.ls) };
  const shots = z.head + z.body + z.leg;
  const share = (k: keyof typeof z) => (shots ? z[k] / shots : 0);
  return (
    <div className="vp-hits">
      <svg className="vp-body" viewBox="0 0 120 236" aria-hidden="true" style={vars({ '--h': share('head'), '--b': share('body'), '--l': share('leg') })}>
        <circle data-z="head" cx="60" cy="24" r="17" />
        <path data-z="body" d="M36 48h48a8 8 0 0 1 8 8v74a6 6 0 0 1-6 6H34a6 6 0 0 1-6-6V56a8 8 0 0 1 8-8zM14 54a6 6 0 0 1 11 0v62a5.5 5.5 0 0 1-11 0zM95 54a6 6 0 0 1 11 0v62a5.5 5.5 0 0 1-11 0z" />
        <path data-z="leg" d="M34 140h24v86a7 7 0 0 1-7 7h-10a7 7 0 0 1-7-7zM62 140h24v86a7 7 0 0 1-7 7H69a7 7 0 0 1-7-7z" />
      </svg>
      <ol className="vp-zones">
        {([['head', 'Head'], ['body', 'Body'], ['leg', 'Legs']] as const).map(([k, n]) => (
          <li key={k}><span>{n}</span><span className="vp-zbar"><i style={{ width: share(k) * 100 + '%' }} /></span><b>{pct(z[k], shots, 1)}</b><small>{num(z[k])} hits</small></li>
        ))}
      </ol>
    </div>
  );
}

/* ---- main agent: the agent page's stage + file ---- */
function Main({ m }: { m: Model }) {
  const P = playable(m);
  const e = agentStats(P)[0], a = e.ag;
  const top = Object.entries(e.maps).sort((x, y) => y[1] - x[1])[0];
  return (
    <div className="va-dossier vp-dossier" style={vars({ '--ac': a.ac, '--ac2': a.ac2 })}>
      <figure className="va-stage vp-stage">
        {a.slug && (
          <>
            <img className="va-stage-bg" src={u(`/images/valorant/agents/${a.slug}-bg.webp`)} alt="" width={420} height={614} loading="lazy" decoding="async" />
            <img className="va-stage-por" src={u(`/images/valorant/agents/${a.slug}.webp`)} alt={a.name} width={1000} height={908} loading="lazy" decoding="async" />
          </>
        )}
        <figcaption>{a.role && <span className="va-role"><img src={u(`/images/valorant/agents/role-${a.role.toLowerCase()}.webp`)} alt="" width={22} height={22} loading="lazy" decoding="async" /></span>}{a.name}</figcaption>
      </figure>
      <div className="va-file">
        <div className="va-roleline">
          <AgIcon a={a} size={40} />
          <p><b>{a.name}</b>Picked in {e.n} of their last {P.length} games ({pct(e.n, P.length)}){a.slug ? <>. <a href={u(`/valorant/agents/${a.slug}`)}>{a.name}'s abilities and history</a></> : ''}.</p>
        </div>
        <dl className="va-facts">
          <div><dt>Record</dt><dd>{e.w}W {e.n - e.w}L</dd></div>
          <div><dt>Win %</dt><dd>{pct(e.w, e.n)}</dd></div>
          <div><dt>K/D</dt><dd>{ratio(e.k, e.d)}</dd></div>
          <div><dt>KDA</dt><dd>{ratio(e.k + e.a, e.d)}</dd></div>
          <div><dt>ACS</dt><dd>{num(e.r ? e.acs / e.r : NaN)}</dd></div>
          <div><dt>ADR</dt><dd>{num(e.r ? e.dmg / e.r : NaN)}</dd></div>
          <div><dt>Headshot %</dt><dd>{pct(e.hs, e.sh, 1)}</dd></div>
          <div><dt>Top map</dt><dd title={top ? `${top[1]} game${top[1] > 1 ? 's' : ''} there` : ''}>{top ? top[0] : '-'}</dd></div>
        </dl>
        {e.ct && a.slug ? (
          <div className="vp-casts">
            <small>Abilities a round (last {recentOf(m).length} games)</small>
            <div>
              {['c', 'q', 'e', 'x'].map((k, i) => (
                <span key={k}><img src={u(`/images/valorant/agents/${a.slug}-${k}.webp`)} alt="" width={36} height={36} loading="lazy" decoding="async" /><kbd>{k.toUpperCase()}</kbd><b>{num(e.casts[i] / e.ct, 2)}</b></span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Roles({ G }: { G: Game[] }) {
  const n: Record<string, number> = { ...ROLE_N };
  G.forEach(g => g.ag.role in n && n[g.ag.role]++);
  const all = Object.values(n).reduce((a, b) => a + b, 0);
  const most = Math.max(...Object.values(n));
  return (
    <ol className="vp-roles">
      {Object.entries(n).sort((a, b) => b[1] - a[1]).map(([r, v]) => (
        <li key={r}><img src={u(`/images/valorant/agents/role-${r.toLowerCase()}.webp`)} alt="" width={26} height={26} loading="lazy" decoding="async" /><span>{r}</span><span className="vp-zbar"><i style={{ width: (v / most) * 100 + '%' }} /></span><b>{pct(v, all)}</b><small>{v} game{v === 1 ? '' : 's'}</small></li>
      ))}
    </ol>
  );
}

/* ---- matches: one row per game ---- */
function Row({ g, rr }: { g: Game; rr?: Src<Any[]> }) {
  const r = Array.isArray(rr) ? rr.find(h => h.match_id === g.id) : null;
  const kd = g.d ? g.k / g.d : g.k;
  return (
    <>
      <span className="vp-row-map" style={vars({ '--map': `url('${u(mapCard(g.map))}')` })}><b>{g.map}</b><small>{g.mode}</small></span>
      <span className="vp-row-ag"><AgIcon a={g.ag} size={40} /></span>
      <span className="vp-row-res" data-r={g.res}><b>{resWord(g.res)}</b><small>{g.score.length && Number.isFinite(g.score[0]) ? `${g.score[0]}-${g.score[1]}` : g.place ? `#${g.place[0]} of ${g.place[1]}` : ''}</small></span>
      <span className="vp-row-kda"><b>{g.k} / {g.d} / {g.a}</b><small data-kd={kd >= 1 ? 'up' : 'down'}>{num(kd, 2)} K/D</small></span>
      <span className="vp-row-n vp-hide-s"><b>{g.rounds ? num(g.acs / g.rounds) : '-'}</b><small>ACS</small></span>
      <span className="vp-row-n vp-hide-s"><b>{pct(g.hs, g.hs + g.bs + g.ls)}</b><small>HS</small></span>
      <span className="vp-row-n vp-hide-m"><b>{g.rounds ? num(g.dmg / g.rounds) : '-'}</b><small>ADR</small></span>
      <span className="vp-row-rr">{r ? <><b data-sign={sign(r.last_change)}>{plus(r.last_change)}</b><RankImg id={r.tier?.id} size={24} /></> : g.tier! >= 3 ? <RankImg id={g.tier} size={24} /> : null}</span>
      <span className="vp-row-when"><b>{ago(g.t)}</b><small>{mins(g.len || 0)}</small></span>
    </>
  );
}
function OldGames({ m, hidden }: { m: Model; hidden: boolean }) {
  const ids = new Set(recentOf(m).map(g => g.id));
  const G = m.storedOk ? m.stored.filter(g => !ids.has(g.id)) : [];
  return (
    <Sec id="vpOldTitle" title={<>Older games <small id="vpOldN">{G.length ? `${G.length} games` : ''}</small></>} hidden={hidden}>
      <ol className="vp-list" id="vpOld">
        {G.length ? G.map((g, i) => <li key={g.id + i} className="vp-row vp-row--old" data-r={g.res}><Row g={g} /></li>) : <li><Loading /></li>}
      </ol>
    </Sec>
  );
}

/* ---- one game: header, scoreboard, rounds + their kills ---- */
const RES: Record<string, string> = { Elimination: 'Elim', Eliminated: 'Elim', Defuse: 'Defuse', Defused: 'Defuse', Detonate: 'Spike', Detonated: 'Spike', Surrendered: 'FF' };
function Match({ g, roster, close }: { g: Game; roster: Roster; close: () => void }) {
  const [at, setAt] = useState(0);
  const m = g.m, rounds = m.rounds || [], players = m.players || [];
  const rn = rounds.length || 1;
  const { per, byRound } = boardNumbers(m);
  const teams = [...new Set(players.map((p: Any) => p.team_id))].sort((a, b) => (a === g.me.team_id ? -1 : b === g.me.team_id ? 1 : 0)) as string[];
  const teamObj = (t: string) => (m.teams || []).find((x: Any) => x.team_id === t);
  const byId = Object.fromEntries(players.map((p: Any) => [p.puuid, p]));
  const board = (list: Any[], title: string) => (
    <div key={title} className="gs-table-wrap vp-board-wrap">
      <table className="gs-table vp-board">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Player</th><th scope="col">ACS</th><th scope="col">K</th><th scope="col">D</th><th scope="col">A</th><th scope="col">+/-</th>
            {rounds.length ? <th scope="col">KAST</th> : null}<th scope="col">ADR</th><th scope="col">HS%</th>
            {rounds.length ? <><th scope="col">FK</th><th scope="col">MK</th></> : null}
          </tr>
        </thead>
        <tbody>
          {list.sort((a, b) => (b.stats?.score || 0) - (a.stats?.score || 0)).map(p => {
            const s = p.stats || {}, a = agentOf(roster, p.agent?.id, p.agent?.name), sh = (s.headshots || 0) + (s.bodyshots || 0) + (s.legshots || 0);
            const diff = (s.kills || 0) - (s.deaths || 0);
            return (
              <tr key={p.puuid} className={p.puuid === g.me.puuid ? 'is-me' : undefined}>
                <th scope="row">
                  <span className="vp-pl">
                    <AgIcon a={a} size={32} />
                    <span className="vp-pl-txt">
                      {okName(p.name) && okTag(p.tag) && p.puuid !== g.me.puuid ? <a href={playerHref(p)}><Name name={p.name} tag={p.tag} /></a> : <span><Name name={p.name} tag={p.tag} /></span>}
                      <small>{a.name}</small>
                    </span>
                    <RankImg id={p.tier?.id} size={22} />
                  </span>
                </th>
                <td>{num((s.score || 0) / rn)}</td><td>{s.kills ?? 0}</td><td>{s.deaths ?? 0}</td><td>{s.assists ?? 0}</td><td data-sign={sign(diff)}>{plus(diff)}</td>
                {rounds.length ? <td>{pct(per[p.puuid].kast, rn)}</td> : null}<td>{num((s.damage?.dealt || 0) / rn)}</td><td>{pct(s.headshots || 0, sh)}</td>
                {rounds.length ? <><td>{per[p.puuid].fk}</td><td>{per[p.puuid].mk}</td></> : null}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
  const boards = teams.length > 2
    ? board(players.slice(), 'Everyone')
    : teams.map(t => board(players.filter((p: Any) => p.team_id === t), `${t === g.me.team_id ? 'Their team' : 'Enemy team'} · ${t} · ${teamObj(t)?.rounds?.won ?? ''} rounds${teamObj(t)?.won ? ' · won' : ''}`));
  const who = (x: Any) => {
    const p = byId[x?.puuid] || {};
    const a = agentOf(roster, p.agent?.id, p.agent?.name);
    return <span className="vp-k-who" data-side={p.team_id === g.me.team_id ? 'us' : 'them'}><AgIcon a={a} size={26} /><b>{p.name || '?'}</b></span>;
  };
  const r = rounds[at];
  const ks = r ? roundKills(byRound, r, at) : [];
  const mine = r && (r.stats || []).find((s: Any) => s.player?.puuid === g.me.puuid);
  return (
    <div className="vp-dlg-in">
      <header className="vp-dlg-head" style={vars({ '--map': `url('${u(mapCard(g.map))}')` })}>
        <button type="button" className="vw-x vp-x" data-close aria-label="Close" onClick={close}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        <p className="cb-kicker">{g.mode} · {new Date(g.t).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })} · {mins(g.len || 0)}</p>
        <h2 className="vp-dlg-title" id="vpDlgTitle">{g.map}</h2>
        <p className="vp-dlg-score" data-r={g.res}><b>{resWord(g.res)}</b>{g.score.length && Number.isFinite(g.score[0]) ? <> <span>{g.score[0]} - {g.score[1]}</span></> : g.place ? <> <span>#{g.place[0]} of {g.place[1]}</span></> : ''}</p>
        <p className="vp-dlg-me"><AgIcon a={g.ag} size={32} /><span>{g.ag.name} · {g.k} / {g.d} / {g.a}{g.rounds ? ` · ${num(g.acs / g.rounds)} ACS` : ''}</span></p>
      </header>
      <div className="vp-dlg-body">
        {rounds.length > 0 && (
          <>
            <h3 className="vp-h">Rounds</h3>
            <div className="vp-rounds" role="group" aria-label="Rounds">
              {rounds.map((x: Any, i: number) => (
                <Fragment key={i}>
                  {i === 12 ? <span className="vp-half" aria-hidden="true">Half</span> : i === 24 ? <span className="vp-half" aria-hidden="true">OT</span> : null}
                  <button type="button" className="vp-rd" data-i={i} data-r={x.winning_team === g.me.team_id ? 'w' : 'l'} aria-pressed={i === at} title={`Round ${i + 1}: ${x.result || ''}${x.plant ? ' · planted ' + (x.plant.site || '') : ''}`} onClick={() => setAt(i)}>
                    <b>{i + 1}</b><small>{RES[x.result] || (x.result || '').slice(0, 6)}</small>
                  </button>
                </Fragment>
              ))}
            </div>
            <div className="vp-feed" id="vpFeed">
              <p className="vp-feed-head">
                <b>Round {at + 1}</b> · {r.winning_team === g.me.team_id ? 'Won' : 'Lost'} by {(r.result || '').toLowerCase()}
                {r.plant ? ` · spike planted on ${r.plant.site} at ${clock(r.plant.round_time_in_ms)}` : ''}
                {r.defuse ? ` · defused at ${clock(r.defuse.round_time_in_ms)}` : ''}
                {mine?.economy ? ` · their buy: ${mine.economy.weapon?.name || 'nothing'}${mine.economy.armor?.name ? ' + ' + mine.economy.armor.name : ''} (${num(mine.economy.loadout_value)} credits)` : ''}
              </p>
              {ks.length ? (
                <ol className="vp-kills">
                  {ks.map((k: Any, i: number) => {
                    const far = dist(k);
                    return (
                      <li key={i} className={k.killer?.puuid === g.me.puuid || k.victim?.puuid === g.me.puuid ? 'is-me' : undefined}>
                        <span className="vp-k-t">{clock(k.time_in_round_in_ms)}</span>
                        {who(k.killer)}
                        <span className="vp-k-gun">
                          {gunIcon(k.weapon) ? <img src={gunIcon(k.weapon)} alt={k.weapon.name} loading="lazy" decoding="async" /> : <small>{k.weapon?.name || ''}</small>}
                          {Number.isFinite(far) ? <small>{num(far!, 0)} m</small> : null}
                        </span>
                        {who(k.victim)}
                      </li>
                    );
                  })}
                </ol>
              ) : <p className="vp-empty">No kills this round.</p>}
            </div>
          </>
        )}
        <h3 className="vp-h">Scoreboard</h3>
        {boards}
      </div>
    </div>
  );
}

/* ---- agents tab: the agent pages' cards, their numbers on the plate ---- */
function AgentsTab({ m, d }: { m: Model; d: Set<string> }) {
  const P = playable(m);
  const list = m.storedOk !== null ? agentStats(P) : [];
  return (
    <div className="vp-panel" data-tab="agents" hidden={m.tab !== 'agents'}>
      <Sec id="vpAgentsTitle" title={<>Agents played <small id="vpAgentsN">{list.length ? `${P.length} games` : ''}</small></>} hidden={d.has('vpAgents')}>
        <div className="va-grid vp-agents" id="vpAgents">
          {list.length ? list.map((e, i) => {
            const a = e.ag;
            const body = (
              <>
                <span className="va-pic">
                  {a.slug && (
                    <>
                      <img className="va-bgtxt" src={u(`/images/valorant/agents/${a.slug}-bg.webp`)} alt="" width={420} height={614} loading="lazy" decoding="async" />
                      <img className="va-por" src={u(`/images/valorant/agents/${a.slug}-card.webp?v=20261030c`)} alt="" width={480} height={640} loading="lazy" decoding="async" />
                    </>
                  )}
                  {a.role && <span className="va-role" title={a.role}><img src={u(`/images/valorant/agents/role-${a.role.toLowerCase()}.webp`)} alt="" width={20} height={20} loading="lazy" decoding="async" /></span>}
                  <span className="vp-card-n">{e.n} game{e.n > 1 ? 's' : ''}</span>
                </span>
                <span className="va-plate">
                  <span className="va-head"><span className="va-name"><b>{a.name}</b><small>{a.role || 'Agent'}</small></span><span className="va-date"><b>{pct(e.w, e.n)}</b>won</span></span>
                  <span className="vp-card-stats"><span><b>{ratio(e.k, e.d)}</b><small>K/D</small></span><span><b>{num(e.r ? e.acs / e.r : NaN)}</b><small>ACS</small></span><span><b>{pct(e.hs, e.sh)}</b><small>HS</small></span></span>
                </span>
              </>
            );
            const style = vars({ '--ac': a.ac, '--ac2': a.ac2 });
            return a.slug ? <a key={i} className="va-card vp-card" href={u(`/valorant/agents/${a.slug}`)} style={style}>{body}</a> : <div key={i} className="va-card vp-card" style={style}>{body}</div>;
          }) : <Loading />}
        </div>
      </Sec>
      <Sec id="vpAgentTblTitle" title="Every number" hidden={d.has('vpAgentRows')}>
        <div className="gs-table-wrap">
          <table className="gs-table vp-atable">
            <thead><tr><th scope="col">Agent</th><th scope="col">Games</th><th scope="col">W-L</th><th scope="col">Win %</th><th scope="col">K/D</th><th scope="col">KDA</th><th scope="col">ACS</th><th scope="col">ADR</th><th scope="col">HS %</th></tr></thead>
            <tbody id="vpAgentRows">
              {list.map((e, i) => (
                <tr key={i}>
                  <th scope="row"><span className="vp-pl"><AgIcon a={e.ag} size={28} /><span className="vp-pl-txt"><span>{e.ag.name}</span><small>{e.ag.role}</small></span></span></th>
                  <td>{e.n}</td><td>{e.w}-{e.n - e.w}</td><td>{pct(e.w, e.n)}</td><td>{ratio(e.k, e.d)}</td><td>{ratio(e.k + e.a, e.d)}</td><td>{num(e.r ? e.acs / e.r : NaN)}</td><td>{num(e.r ? e.dmg / e.r : NaN)}</td><td>{pct(e.hs, e.sh, 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>
    </div>
  );
}

/* ---- maps tab: every map they've played, with sides from the recent games ---- */
function MapPic({ src }: { src: string }) {
  const [gone, setGone] = useState(false);
  return gone ? null : <img src={src} alt="" width={720} height={405} loading="lazy" decoding="async" onError={() => setGone(true)} />;
}
function Maps({ list, recentN }: { list: ReturnType<typeof mapStats>; recentN: number }) {
  const side = (lbl: string, s: number[]) => (
    <span className="vp-side"><small>{lbl}</small><span className="vp-zbar"><i style={{ width: (s[1] ? (s[0] / s[1]) * 100 : 0) + '%' }} /></span><b>{s[1] ? pct(s[0], s[1]) : '-'}</b></span>
  );
  return (
    <>
      {list.map(e => (
        <a key={e.map} className="vp-map" href={u(`/valorant/maps/${slug(e.map)}`)}>
          <span className="vp-map-pic"><MapPic src={u(mapCard(e.map))} /><b>{e.map}</b><span className="vp-map-wr" data-good={String(e.w / e.n >= 0.5)}>{pct(e.w, e.n)}</span></span>
          <span className="vp-map-body">
            <span className="vp-map-line"><span>{e.n} game{e.n > 1 ? 's' : ''} · {e.w}W {e.n - e.w}L</span><span>{ratio(e.k, e.d)} K/D · {num(e.r ? e.acs / e.r : NaN)} ACS</span></span>
            {e.atk[1] || e.def[1] ? <>{side('Attack rounds', e.atk)}{side('Defense rounds', e.def)}</> : <span className="vp-map-note">Sides come from the last {recentN} games</span>}
            <span className="vp-map-ags">{Object.values(e.ags).sort((a, b) => b.n - a.n).slice(0, 3).map((b, i) => <AgIcon key={i} a={b.ag} size={28} />)}<small>most played here</small></span>
          </span>
        </a>
      ))}
    </>
  );
}

/* ---- weapons tab: kills per gun, kill distances, buys ---- */
function Weapons({ G, d, tab }: { G: Game[]; d: Set<string>; tab: string }) {
  const w = G.length ? weaponStats(G) : null;
  const most = w ? Math.max(...w.list.map(e => e.n)) : 0;
  const B = [0, 5, 10, 15, 20, 25, 30, 40];
  const cnt = w ? B.map((b, i) => w.dist.filter(x => x >= b && (i === B.length - 1 || x < B[i + 1])).length) : [];
  const top = Math.max(0, ...cnt);
  return (
    <div className="vp-panel" data-tab="weapons" hidden={tab !== 'weapons'}>
      <Sec id="vpGunsTitle" title="Kills by gun" hidden={d.has('vpGuns')}>
        <div className="vp-box" id="vpGuns">
          {w?.kills ? (
            <ol className="vp-guns">
              {w.list.map((e, i) => (
                <li key={i}>
                  <span className="vp-gun-pic">{gunIcon(e.w) && <img src={gunIcon(e.w)} alt="" loading="lazy" decoding="async" />}</span>
                  <span className="vp-gun-name"><b>{e.w.name || 'Other'}</b><small>{e.w.type === 'Weapon' ? '' : e.w.type || ''}</small></span>
                  <span className="vp-zbar"><i style={{ width: (e.n / most) * 100 + '%' }} /></span><b className="vp-gun-n">{e.n}</b>
                  <small className="vp-gun-s">{pct(e.n, w.kills)} of kills{e.dist.length ? ` · ${num(avg(e.dist), 0)} m avg` : ''}</small>
                </li>
              ))}
            </ol>
          ) : <Loading />}
        </div>
      </Sec>
      <div className="vp-duo">
        <Sec id="vpDistTitle" title="Kill distance" hidden={d.has('vpDist')}>
          <div className="vp-box" id="vpDist">
            {w?.kills && w.dist.length ? (
              <>
                <div className="vp-hist" role="img" aria-label="Kills by distance">
                  {cnt.map((c, i) => (
                    <span key={i} className="vp-hist-col" title={`${c} kills at ${B[i]}${i === B.length - 1 ? '+' : '-' + B[i + 1]} m`}><b>{c}</b><i style={{ height: (top ? (c / top) * 100 : 0) + '%' }} /><small>{B[i]}{i === B.length - 1 ? '+' : ''}</small></span>
                  ))}
                </div>
                <p className="vp-hist-foot">Metres from the killer to the victim, flat on the map. Average <b>{num(avg(w.dist), 1)} m</b>, longest <b>{num(Math.max(...w.dist), 0)} m</b>.</p>
              </>
            ) : <Loading />}
          </div>
        </Sec>
        <Sec id="vpBuysTitle" title="Buys" hidden={d.has('vpBuys')}>
          <div className="vp-box" id="vpBuys">
            {w?.rounds ? (
              <>
                <div className="vp-tiles vp-tiles--3">
                  <Tile label="Average loadout" value={num(w.value / w.rounds)} sub="Credits on them a round" />
                  <Tile label="Heavy shields" value={pct(w.armor.Heavy, w.rounds)} sub={`${w.armor.Heavy} of ${w.rounds} rounds`} />
                  <Tile label="No shields" value={pct(w.armor.None, w.rounds)} sub="Saves and pistol rounds" />
                </div>
                <ol className="vp-guns vp-guns--buys">
                  {w.buys.map(([n, e]) => (
                    <li key={n}>
                      <span className="vp-gun-pic">{e.w?.id && <img src={`https://media.valorant-api.com/weapons/${encodeURIComponent(e.w.id)}/killstreamicon.png`} alt="" loading="lazy" decoding="async" />}</span>
                      <span className="vp-gun-name"><b>{n}</b></span><span className="vp-zbar"><i style={{ width: (e.n / w.buys[0][1].n) * 100 + '%' }} /></span><b className="vp-gun-n">{pct(e.n, w.rounds)}</b><small className="vp-gun-s">{e.n} rounds</small>
                    </li>
                  ))}
                </ol>
              </>
            ) : <Loading />}
          </div>
        </Sec>
      </div>
    </div>
  );
}

/* ---- acts tab ---- */
function Acts({ list }: { list: Act[] }) {
  const most = Math.max(...list.map(a => a.games));
  return (
    <ol className="vp-acts">
      {list.map((a, i) => (
        <li key={i} className={i === 0 ? 'is-now' : undefined}>
          <span className="vp-act-ico">{hasRank(a.end) ? <RankImg id={a.end} size={52} /> : <i>?</i>}</span>
          <span className="vp-act-txt"><small>{actName(a.act)}{i === 0 ? ' · latest' : ''}</small><b>{tierName(a.end)}</b>{a.lb ? <em>#{num(a.lb)} on the leaderboard</em> : null}</span>
          <span className="vp-act-rec"><b>{num(a.wins)}W {num(a.games - a.wins)}L</b><small>{pct(a.wins, a.games)} won</small><span className="vp-zbar"><i style={{ width: (a.games / most) * 100 + '%' }} /></span></span>
          <span className="vp-best">{(a.best || []).slice(0, 9).map((t, j) => <RankImg key={j} id={t} size={24} />)}</span>
        </li>
      ))}
    </ol>
  );
}
