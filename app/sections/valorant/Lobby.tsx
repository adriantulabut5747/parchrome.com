// /valorant/: the Valorant lobby. Ported from valorant-lobby.js (v3, Nov 1 2026, Adrian: "upgrade it your way").
// 1. Hero: the act from /valorant-weapons.json (daily feed). Live strip: the act's weeks + NA's top 3 (the Ranked
//    leaderboard call).
// 2. Player search: opens the player page /valorant/player/<name>-<tag>.
// 3. Map pool (Worker type=queue): tall slices, the pointed one opens up (CSS).
// 4. Agents: valorant-roster.json, newest first. The hero's agent select (one agent centred, < > to step) + the
//    roster with a role filter.
// 5. Ranked: a card per rank (keys = the ranks page's ?r=) + Top of the ladder (Worker type=leaderboard).
// 6. Buy menu: valorant-weapons.json in the game's four columns. 7. Tools: the list from game-nav.json.
// 8. Pro scene: events (vlr.orlandomm.net) + news (VLR's RSS via the Worker).
// Real numbers only (Adrian): a source that fails says so, never a hand-typed stand-in.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ImgHTMLAttributes, ReactNode } from 'react';
import { u, vars } from './format';
import gameNav from '~/data/game-nav.json';
import { playerHref } from './Leaderboard';
import { JettSays } from './Section';
import './pool.css';

const API = 'https://parchrome-valorant.adriantulabut5747.workers.dev/api/valorant';
const api = (type: string, q?: Record<string, string>) => API + '?type=' + type + (q ? '&' + new URLSearchParams(q) : '');
const getJSON = <T,>(url: string, ms = 6000): Promise<T> =>
  fetch(url, { signal: AbortSignal.timeout(ms) }).then(r => (r.ok ? r.json() : Promise.reject(new Error(url + ' ' + r.status))));
const shared = <T,>(url: string): Promise<T> => (window.pcJSON ? (window.pcJSON(u(url)) as Promise<T>) : getJSON<T>(u(url)));
const rankIcon = (tier: number) => (tier >= 3 && tier <= 27 ? u(`/images/valorant/ranks/${tier}.webp`) : '');
const day = (iso: string | number, o: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) => {
  const d = new Date(iso);
  return isNaN(+d) ? '' : d.toLocaleDateString(undefined, o);
};
const en = (n: number) => n.toLocaleString('en-US');
const pad = (n: number) => String(n).padStart(2, '0');

/** A picture that takes itself away when it doesn't load (the old onerror="this.remove()"). */
function Pic(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [gone, setGone] = useState(false);
  return gone ? null : <img alt="" {...props} onError={() => setGone(true)} />;
}
/* the last pool the queue gave, so a failed check can still show real (dated) maps */
const POOL_KEY = 'vl-pool';
interface SavedPool { names: string[]; t: number }
function savedPool(): SavedPool | null {
  try {
    const s = JSON.parse(localStorage.getItem(POOL_KEY) || 'null');
    return s && Array.isArray(s.names) && s.names.length && s.names.every((n: unknown) => typeof n === 'string') && typeof s.t === 'number' ? s : null;
  } catch {
    return null;
  }
}
const Empty = ({ children }: { children: ReactNode }) => <p className="vl-empty">{children}</p>;
const Out = ({ href, children, cls }: { href: string; children: ReactNode; cls?: string }) => <a className={cls} href={href} target="_blank" rel="noopener">{children}</a>;

interface Act { name: string; ep?: string; start: string; end: string }
interface Gun { id: string; name: string; shop: string; cost: number; icon?: string }
interface Agent { slug: string; name: string; role: string; ac?: string; ac2?: string; released?: string; patch?: string; origin?: string; bio?: string; ab?: Array<[string, string]> }
interface Player { rank: number; name?: string; tag?: string; tier: number; rr: number; wins?: number; card?: string }
interface Tool { name: string; link: string; sub?: string; icon?: string; soon?: boolean }
/* the nav's Tools group, as a list like /coc/'s and /minecraft/'s */
const TOOLS = (gameNav.valorant.groups.find(g => g.name === 'Tools')?.pages as Tool[]).filter(p => p.link && !p.soon);
interface Ev { id: string; name: string; status: string; dates?: string; prizepool?: string; country?: string; img?: string }
interface News { title: string; date: string; link: string }
interface Board { rows: Array<[number, string]>; count: Record<number, number>; rr: Record<number, number>; all: number }
type Load<T> = T | null | 'fail'; // null = still loading

const COLUMNS = [['Sidearms'], ['SMGs', 'Shotguns'], ['Assault Rifles', 'Rifles'], ['Sniper Rifles', 'Heavy Weapons']];
const KEY_NAME: Record<string, string> = { C: 'Ability', Q: 'Ability', E: 'Signature', X: 'Ultimate' };
const ROLES = ['Duelist', 'Initiator', 'Controller', 'Sentinel'];
const STAIRS: Array<[string, string, number, string]> = [
  ['iron', 'Iron', 3, '#a7aaa7'],
  ['bronze', 'Bronze', 6, '#c19a6b'],
  ['silver', 'Silver', 9, '#cfd5d5'],
  ['gold', 'Gold', 12, '#eccf56'],
  ['platinum', 'Platinum', 15, '#5fc0cf'],
  ['diamond', 'Diamond', 18, '#c69ad6'],
  ['ascendant', 'Ascendant', 21, '#6ae2af'],
  ['immortal', 'Immortal', 24, '#e2577f'],
  ['radiant', 'Radiant', 27, '#ffffaa'],
];
const TIERS: Array<[number, string]> = [[27, 'Radiant'], [26, 'Immortal 3'], [25, 'Immortal 2'], [24, 'Immortal 1']];
const BIG = /^(VCT|Valorant (Masters|Champions))\b/; // Riot's own circuit, as VLR names it
const EV = 'https://vlr.orlandomm.net/api/v1/events?page=1&region=all&status=';

export function Lobby() {
  const [act, setAct] = useState<Act | null>(null);
  const [now, setNow] = useState(0);
  const [patch, setPatch] = useState('');
  const [guns, setGuns] = useState<Load<{ cols: string[][]; shops: Record<string, Gun[]> }>>(null);
  const [shop, setShop] = useState('');
  const [status, setStatus] = useState<{ msg: string; err: boolean }>({ msg: '', err: false });
  const [pool, setPool] = useState<Load<string[]>>(null);
  const [poolTry, setPoolTry] = useState(0);
  const [poolBusy, setPoolBusy] = useState(false);
  const [poolSaved, setPoolSaved] = useState<SavedPool | null>(null);
  const [roster, setRoster] = useState<Load<Agent[]>>(null);
  const [board, setBoard] = useState<Load<Board>>(null);
  const [top3, setTop3] = useState<Player[]>([]);
  const [role, setRole] = useState(''); // '' = all
  const [events, setEvents] = useState<Load<Ev[]>>(null);
  const [news, setNews] = useState<Load<News[]>>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const tagRef = useRef<HTMLInputElement>(null);

  /* 3. map pool (the Maps pages ask the same queue); its own effect so Try again can ask again */
  useEffect(() => {
    let live = true;
    setPoolBusy(true);
    getJSON<{ data?: Array<{ mode_id: string; maps?: Array<{ enabled: boolean; map: { name: string } }> }> }>(api('queue', { region: 'na' }))
      .then(j => {
        const comp = (j.data || []).find(m => m.mode_id === 'competitive');
        const names = (comp?.maps || []).filter(m => m.enabled).map(m => m.map.name).sort();
        if (!names.length) throw new Error('no competitive queue');
        if (!live) return;
        setPool(names);
        try { localStorage.setItem(POOL_KEY, JSON.stringify({ names, t: Date.now() })); } catch { /* private mode: no memory, still fine */ }
      })
      .catch(err => {
        if (!live) return;
        setPool('fail');
        setPoolSaved(savedPool());
        console.warn('Map pool unavailable:', err);
      })
      .finally(() => live && setPoolBusy(false));
    return () => {
      live = false;
    };
  }, [poolTry]);

  useEffect(() => {
    let live = true;
    const fail = (what: string) => (err: unknown) => console.warn(what + ' unavailable:', err);

    /* sections rise in as they scroll into view (Nov 1 2026, Adrian: "more alive"); no observer or reduced motion = shown as is */
    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      io = new IntersectionObserver(
        es => es.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io!.unobserve(e.target);
          }
        }),
        { rootMargin: '0px 0px -60px 0px' },
      );
      document.querySelectorAll('.vl-sec').forEach(s => {
        s.classList.add('vl-rise');
        io!.observe(s);
      });
    }

    /* 1. the act clock + 6. buy menu (one file) */
    shared<{ acts?: Act[]; patch?: { branch?: string }; guns?: Gun[] }>('/valorant-weapons.json')
      .then(d => {
        if (!live) return;
        const t = Date.now();
        const a = (d.acts || []).find(x => Date.parse(x.start) <= t && t < Date.parse(x.end));
        if (a) {
          setAct(a);
          setNow(t);
        }
        if (d.patch && d.patch.branch) setPatch('· Patch ' + d.patch.branch);
        const list = d.guns || [];
        if (!list.length) throw new Error('no guns');
        // the game's buy screen: a shop the file adds later joins the last column
        const shops: Record<string, Gun[]> = {};
        list.forEach(g => (shops[g.shop] = shops[g.shop] || []).push(g));
        const cols = COLUMNS.map(c => c.filter(s => shops[s]));
        Object.keys(shops).filter(s => !COLUMNS.flat().includes(s)).forEach(s => cols[cols.length - 1].push(s));
        setGuns({ cols, shops });
        setShop(cols.flat()[0]);
      })
      .catch(err => {
        if (!live) return;
        setGuns('fail');
        fail('Act / patch / guns')(err);
      });

    /* 4. agents (valorant-roster.json, release order) */
    shared<Agent[]>('/valorant-roster.json')
      .then(r => {
        if (!r.length) throw new Error('empty roster');
        if (!live) return;
        setRoster(r.slice().reverse()); // the file is in release order: newest first
      })
      .catch(err => {
        if (!live) return;
        setRoster('fail');
        fail('Agents')(err);
      });

    /* 5. Top of the ladder: thresholds[].start_index = the place a tier starts at (Radiant first), so the gap to the
       next one is that tier's size; the last runs to the end of the board. Same maths as the ranks page. */
    getJSON<{ thresholds?: Array<{ tier?: { id: number }; start_index: number; threshold: number }>; total: number; players?: Player[] }>(api('leaderboard', { region: 'na' }))
      .then(j => {
        if (!live) return;
        const th = (j.thresholds || [])
          .map(t => ({ id: Number(t.tier && t.tier.id), start: Number(t.start_index), rr: Number(t.threshold) }))
          .filter(t => Number.isFinite(t.id) && Number.isFinite(t.start))
          .sort((a, b) => a.start - b.start);
        const base = th.length ? th[0].start : 1;
        const count: Record<number, number> = {};
        const rr: Record<number, number> = {};
        th.forEach((t, i) => {
          count[t.id] = Math.max(0, th[i + 1] ? th[i + 1].start - t.start : Number(j.total) - (t.start - base));
          rr[t.id] = t.rr;
        });
        setTop3((j.players || []).filter(p => Number.isFinite(p.rank)).slice(0, 3));
        const rows = TIERS.filter(([id]) => Number.isFinite(count[id]));
        if (!rows.length) throw new Error('no tiers');
        setBoard({ rows, count, rr, all: rows.reduce((n, [id]) => n + count[id], 0) || 1 });
      })
      .catch(err => {
        if (!live) return;
        setBoard('fail');
        fail('Top of the ladder')(err);
      });

    /* 8. pro scene: events + news */
    Promise.all([getJSON<{ data?: Ev[] }>(EV + 'ongoing', 5000), getJSON<{ data?: Ev[] }>(EV + 'upcoming', 5000)])
      .then(([on, up]) => {
        // Riot's circuit first, then what's running now: the feed alone fills the list with small cups
        const evs = [...(on.data || []), ...(up.data || [])].sort((a, b) => +BIG.test(b.name) - +BIG.test(a.name)).slice(0, 5);
        if (!evs.length) throw new Error('no events');
        if (live) setEvents(evs);
      })
      .catch(err => {
        if (!live) return;
        setEvents('fail');
        fail('Events')(err);
      });
    // news: VLR sends no CORS header, so the Worker fetches the feed
    fetch(api('news'), { signal: AbortSignal.timeout(6000) })
      .then(r => (r.ok ? r.text() : Promise.reject(new Error('news ' + r.status))))
      .then(xml => {
        const doc = new DOMParser().parseFromString(xml, 'text/xml');
        const items = [...doc.querySelectorAll('item')].slice(0, 3);
        if (!items.length) throw new Error('empty feed');
        const txt = (el: Element, t: string) => el.querySelector(t)?.textContent?.trim() || '';
        const list = items.map(it => {
          const link = txt(it, 'link');
          return { title: txt(it, 'title'), date: day(txt(it, 'pubDate')), link: /^https:\/\//.test(link) ? link : 'https://www.vlr.gg/news' };
        });
        if (live) setNews(list);
      })
      .catch(err => {
        if (!live) return;
        setNews('fail');
        fail('News')(err);
      });

    return () => {
      live = false;
      io?.disconnect();
    };
  }, []);

  // the live card's clock ticks once a second until the act ends
  useEffect(() => {
    if (!act) return;
    const end = Date.parse(act.end);
    const t = setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (n >= end) clearInterval(t);
    }, 1000);
    return () => clearInterval(t);
  }, [act]);

  function find(e: React.FormEvent) {
    e.preventDefault();
    const name = nameRef.current!.value.trim();
    const tag = tagRef.current!.value.trim().replace(/^#/, '');
    if (!/^[\p{L}\p{N} _.-]{3,16}$/u.test(name) || !/^[\p{L}\p{N}]{3,5}$/u.test(tag)) {
      setStatus({ msg: 'A Riot ID is a name of 3-16 characters and a tag of 3-5 letters or numbers.', err: true });
      return;
    }
    location.href = playerHref({ name, tag });
  }

  const actName = act ? (act.ep ? act.ep + ' ' : '') + act.name : '';
  const list = Array.isArray(roster) ? roster : null;
  const ladder = board && board !== 'fail' ? board : null;

  return (
    <>
      <Hero roster={roster} patch={patch} actName={actName} status={status} nameRef={nameRef} tagRef={tagRef} find={find}>
        <LiveStrip act={act} name={actName} now={now} top3={top3} wait={board === null} />
      </Hero>
      <Sec id="vlPoolTitle" title="Competitive map pool" more={['/valorant/maps/', 'Every map']} jett={pool !== 'fail' ? "These are the maps in ranked right now, checked live. Open one for its callouts and site guides. Learn them fast, I won't wait."
        : poolSaved ? "Riot's not picking up, so this is the last pool I saw. Probably still right. Probably."
        : "Riot's not picking up. Doesn't matter, every map's still open. Go learn them."}>
        {pool === 'fail' && poolSaved && (
          <p className="vl-pool-note" role="status">
            <span>Live check failed. Showing the ranked pool as of <b>{day(poolSaved.t, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</b>.</span>
            <button type="button" className="vl-pool-retry" onClick={() => setPoolTry(n => n + 1)} disabled={poolBusy}>{poolBusy ? 'Checking…' : 'Try again'}</button>
          </p>
        )}
        <div className="vl-pool" id="vlPool" aria-busy={poolBusy}>
          {pool === 'fail' && !poolSaved ? (
            <div className="vl-pool-down" role="status">
              <div className="vl-pool-ghost" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map(i => <i key={i} />)}</div>
              <div className="vl-pool-msg">
                <p className="vl-pool-tag">Offline</p>
                <h3>The live map pool isn't answering</h3>
                <p>Riot's queue didn't reply, so we can't say which maps are in ranked right now. Every map still has its callouts and site guides.</p>
                <div className="vl-pool-acts">
                  <button type="button" className="vl-key vl-key--red" onClick={() => setPoolTry(n => n + 1)} disabled={poolBusy}>{poolBusy ? 'Checking…' : 'Try again'}</button>
                  <a className="vl-key" href={u('/valorant/maps/')}>Every map</a>
                </div>
              </div>
            </div>
          ) : (
            (pool === 'fail' ? poolSaved?.names : pool)?.map((n, i) => {
              const slug = n.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return (
                <a key={n} className="vl-map" href={u('/valorant/maps/' + slug)} style={vars({ '--i': i })}>
                  <img src={u(`/images/valorant/maps/${slug}-card.webp`)} alt="" width={720} height={405} loading={i ? 'lazy' : undefined} decoding="async" />
                  <Pic className="vl-map-mini" src={u(`/images/valorant/maps/${slug}-minimap.webp`)} width={160} height={160} loading="lazy" decoding="async" />
                  <span className="vl-map-n">{pad(i + 1)}</span>
                  <span className="vl-map-txt"><b>{n}</b><span>Callouts and site guides</span></span>
                </a>
              );
            })
          )}
        </div>
      </Sec>
      <Sec id="vlRosterTitle" title="Agents guides and lineups" more={['/valorant/agents/', 'Every agent']} jett="All agents, newest first. Pick a role to narrow it down. Open one for abilities and lore. Start with me, obviously.">
        {roster === 'fail' ? (
          <Empty>The agent list didn't load. <a href={u('/valorant/agents/')}>Every agent</a></Empty>
        ) : (
          <div className="va">
            <div className="va-f" id="vlRoleTabs" role="group" aria-label="Role">
              {['', ...ROLES].map(r => (
                <button key={r} type="button" aria-pressed={r === role} data-role={r} onClick={() => setRole(r)}>
                  {r && <img src={u(`/images/valorant/agents/role-${r.toLowerCase()}.webp`)} alt="" width={16} height={16} />}
                  {r ? r + 's' : 'All'}<small>{list?.filter(a => !r || a.role === r).length}</small>
                </button>
              ))}
            </div>
            <div className="vl-roster" id="vlRoster" key={role} aria-busy={!list}>
              {list?.filter(a => !role || a.role === role).map(a => (
                <a key={a.slug} href={u('/valorant/agents/' + a.slug)} style={vars({ '--ac': a.ac ?? '#2a2c35' })}>
                  <span><img src={u(`/images/valorant/agents/${a.slug}-icon.webp`)} alt="" width={160} height={160} loading="lazy" decoding="async" />{a === list[0] && <i>New</i>}<img className="vl-role" src={u(`/images/valorant/agents/role-${a.role.toLowerCase()}.webp`)} alt={a.role} width={16} height={16} loading="lazy" /></span>
                  <b>{a.name}</b>
                </a>
              ))}
            </div>
          </div>
        )}
      </Sec>
      <Sec id="vlRankedTitle" title="Ranked ladder" more={['/valorant/ranks', 'How ranks work']} jett="Tap a rank to see how RR works and who you can queue with. Radiant's the top step. Come find me there.">
        <div className="vk">
          <ol className="vk-ranks" id="vlStairs">
            {STAIRS.map(([key, name, t, c]) => (
              <li key={key}>
                <a className="vl-box" href={u('/valorant/ranks?r=' + key)} style={vars({ '--rc': c })}>
                  <img src={rankIcon(t)} alt="" width={128} height={128} loading="lazy" decoding="async" />
                  <b>{name}</b>
                  <small>{t === 27 ? 'Top 500' : '3 tiers'}</small>
                </a>
              </li>
            ))}
          </ol>
          <div className="vl-box vk-board">
            <header>
              <h3>Top of the ladder</h3>
              {ladder && <p><Live /> NA, <b id="vlBoardN">{en(ladder.all)}</b> players</p>}
              <a className="vl-key" href={u('/valorant/leaderboard')}>Full leaderboard</a>
            </header>
            {board === 'fail' ? (
              <Empty>The live leaderboard isn't answering right now.</Empty>
            ) : (
              <>
                <div className="vk-split" id="vlSplit" aria-hidden="true">{ladder?.rows.map(([id]) => <i key={id} data-t={id} style={{ flexGrow: ladder.count[id] }} />)}</div>
                <ol className="vk-tiers" id="vlLadder">
                  {(ladder?.rows || TIERS).map(([id, name]) => (
                    <li key={id}>
                      <img src={rankIcon(id)} alt="" width={128} height={128} loading="lazy" decoding="async" />
                      <span>
                        <b>{name}</b>
                        <small>{ladder ? `${en(ladder.count[id])} players` : '\u00a0'}{ladder && <em> · {((ladder.count[id] / ladder.all) * 100).toFixed(1)}%</em>}</small>
                        <small>{ladder && Number.isFinite(ladder.rr[id]) ? `From ${ladder.rr[id]} RR` : '\u00a0'}</small>
                      </span>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        </div>
      </Sec>
      <Sec id="vlGunsTitle" title="Buy menu" more={['/valorant/weapons', 'Compare guns']} jett="Every gun with its price. Open one for damage, kill times and every skin it has. Don't save all round for an Op and die first.">
        {/* phones: the shops become tabs over one grid */}
        <div className="vl-tabs vl-shop-tabs" id="vlShopTabs" role="tablist" aria-label="Shop">
          {guns && guns !== 'fail' && guns.cols.flat().map(s => (
            <button key={s} type="button" className="vl-tab" role="tab" aria-selected={s === shop} data-shop={s} onClick={() => setShop(s)}>{s}<i>{guns.shops[s].length}</i></button>
          ))}
        </div>
        <div className="vl-buy" id="vlGuns">
          {guns === 'fail' ? (
            <Empty>The weapon list didn't load. <a href={u('/valorant/weapons')}>Weapons</a></Empty>
          ) : (
            guns?.cols.filter(c => c.length).map((c, i) => (
              <div key={i} className="vl-col">
                {c.map(s => (
                  <div key={s} className={s === shop ? 'vl-shop is-on' : 'vl-shop'} data-shop={s} style={vars({ '--n': guns.shops[s].length })}>
                    <h3 className="vl-label">{s}</h3>
                    {guns.shops[s].map(g => (
                      <a key={g.id} className="vl-gun" href={u('/valorant/weapons?w=' + encodeURIComponent(g.id))}>
                        <span className="vl-gun-pic">{/^https:\/\//.test(g.icon || '') && <Pic src={g.icon} loading="lazy" decoding="async" />}</span>
                        <b>{g.name}</b><span className="vl-cost">{g.cost ? en(Number(g.cost)) : 'Free'}</span>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </Sec>
      <Sec id="vlToolsTitle" title="Valorant tools" jett="Design your crosshair, convert your sens, or draw art for chat. A new crosshair won't fix your aim, though.">
        <ol className="vl-tl" id="vlTools">
          {TOOLS.map(p => (
            <li key={p.link}>
              <a className="vl-tl-row" href={u(p.link)}>
                {p.icon && <img src={u(p.icon)} alt="" width={40} height={40} loading="lazy" decoding="async" />}
                <b>{p.name}</b><span>{p.sub || ''}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </li>
          ))}
        </ol>
      </Sec>
      <Sec id="vlSceneTitle" title="Pro scene" last jett="The big events come first, then the newest stories from VLR.gg. Open one to catch up. One day they'll all be about me.">
        <div className="vn">
          <div className="vl-box ve">
            <div className="ve-row ve-head" aria-hidden="true"><span>Event</span><span>Country</span><span>Dates</span><span>Prize pool</span><span>Status</span></div>
            <ol id="vlEvents" aria-busy={!events}>
              {events === 'fail' ? (
                <Empty>The events list isn't answering right now. <Out href="https://www.vlr.gg/events">VLR.gg events</Out></Empty>
              ) : (
                events?.map((ev, i) => <EventRow key={i} ev={ev} />)
              )}
            </ol>
            <Out cls="vl-key" href="https://www.vlr.gg/events">All events</Out>
          </div>
          <header className="vn-head"><h3>Latest news</h3><Out cls="vl-key" href="https://www.vlr.gg/news">More news</Out></header>
          <div className="vn-news" id="vlNews" aria-busy={!news}>
            {news === 'fail' ? (
              <Empty>The news feed isn't answering right now. <Out href="https://www.vlr.gg/news">VLR.gg news</Out></Empty>
            ) : (
              news?.map((n, i) => <Out key={n.link + i} cls="vl-box" href={n.link}><b>{n.title}</b><small>VLR.gg{n.date && ' · ' + n.date}</small></Out>)
            )}
          </div>
        </div>
      </Sec>
    </>
  );
}

/** A lobby band: the title with Jett's line, and its "see all" key. */
function Sec({ id, title, jett, more, last, children }: { id: string; title: string; jett: string; more?: [string, string]; last?: boolean; children: ReactNode }) {
  return (
    <section className={last ? 'vl-sec vl-sec--last' : 'vl-sec'} aria-labelledby={id}>
      <header className="vl-sh">
        <div>
          <h2 className="ct-title" id={id}>{title}</h2>
          <JettSays>{jett}</JettSays>
        </div>
        {more && <a className="vl-key" href={u(more[0])}>{more[1]}</a>}
      </header>
      {children}
    </section>
  );
}

/* ---- 1 + 2 + 4: the hero ---- */
// One agent centred over their own name art; < > (or the arrow keys, or a swipe) step through the roster newest
// first, and the card on the right + the hero's light follow. No autoplay: it only moves when you ask.
function Hero({ roster, patch, actName, status, nameRef, tagRef, find, children }: {
  roster: Load<Agent[]>; patch: string; actName: string; status: { msg: string; err: boolean };
  nameRef: React.RefObject<HTMLInputElement | null>; tagRef: React.RefObject<HTMLInputElement | null>; find: (e: React.FormEvent) => void; children: ReactNode;
}) {
  const [view, setView] = useState({ at: 0, dir: '', n: 0 }); // n counts the steps, so the figure enters again each time
  const heroRef = useRef<HTMLElement>(null);
  const figRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLElement>(null);
  const x0 = useRef<number | null>(null);
  const list = Array.isArray(roster) ? roster : null;
  const n = list?.length || 0;
  const show = (i: number, dir: string) => setView(v => ({ at: (i + n) % n, dir, n: v.n + 1 }));
  const art = (a: Agent, kind: string) => u(`/images/valorant/agents/${a.slug}${kind}.webp`);
  const at = view.at;
  const a = list?.[at];
  const prev = list?.[(at - 1 + n) % n];
  const next = list?.[(at + 1) % n];

  // the contour lines sit behind the name art: hand its box to their mask. Layout size + the drawn centre, so the
  // name's entrance zoom doesn't skew it.
  const cutName = () => {
    const t = figRef.current?.querySelector<HTMLElement>('.vh-bgtxt');
    const lines = linesRef.current;
    if (!t || !lines) return;
    const f = lines.getBoundingClientRect();
    const r = t.getBoundingClientRect();
    const w = t.offsetWidth;
    const h = t.offsetHeight;
    lines.style.cssText = `--nm:${t.style.getPropertyValue('--m')};--nx:${r.left + r.width / 2 - f.left - w / 2}px;--ny:${r.top + r.height / 2 - f.top - h / 2}px;--nw:${w}px;--nh:${h}px`;
  };
  useLayoutEffect(() => {
    if (!prev || !next) return;
    [prev, next].forEach(x => (new Image().src = art(x, ''))); // warm the neighbours so the next press is instant
    cutName();
  }, [view, list]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!list) return;
    const ro = new ResizeObserver(cutName);
    ro.observe(heroRef.current!);
    return () => ro.disconnect();
  }, [list]); // eslint-disable-line react-hooks/exhaustive-deps

  const facts = a ? ([['Joined', day(a.released || '')], ['Patch', a.patch]] as Array<[string, string | undefined]>).filter(([, v]) => v) : [];
  const slot = Object.fromEntries(a?.ab || []);
  return (
    <header
      className={roster === 'fail' ? 'vh is-bare' : 'vh'}
      id="vlHero"
      aria-labelledby="vlTitle"
      ref={heroRef}
      style={a ? vars({ '--ac': a.ac || '#3d2c44', '--ac2': a.ac2 || '#15161a' }) : undefined}
      onKeyDown={e => {
        if (!list || (e.target as Element).closest('input') || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
        e.preventDefault();
        show(at + (e.key === 'ArrowRight' ? 1 : -1), e.key === 'ArrowRight' ? 'next' : 'prev');
      }}
    >
      {/* the contour lines + motes behind everything */}
      <div className="vh-fx" aria-hidden="true"><i ref={linesRef} /><i /></div>
      {/* .vh-main: nothing on desktop (display: contents); phones: the stage + copy fill one screen */}
      <div className="vh-main">
        <div
          className="vh-stage"
          id="vlStage"
          aria-roledescription="carousel"
          aria-label="Agents, newest first"
          // touch: swipe the stage sideways (a mouse drag is left alone)
          onPointerDown={e => { if (list) x0.current = e.pointerType === 'mouse' ? null : e.clientX; }}
          onPointerUp={e => {
            if (x0.current === null) return;
            const dx = e.clientX - x0.current;
            x0.current = null;
            if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1), dx < 0 ? 'next' : 'prev');
          }}
        >
          <div className="vh-fig" id="vlFig" ref={figRef} data-dir={a ? view.dir : undefined}>
            {a && (
              <div key={view.n} className="vh-agent">
                <span className="vh-bgtxt" style={vars({ '--m': `url('${art(a, '-bg')}')` })} />
                <img className="vh-render" src={art(a, '')} alt="" width={1000} height={908} decoding="async" fetchPriority={at ? undefined : 'high'} />
              </div>
            )}
          </div>
          <div className="vh-pager">
            <button type="button" className="vh-step" id="vlPrev" aria-label={prev ? `Previous agent: ${prev.name}` : 'Previous agent'} title={prev?.name} onClick={() => list && show(at - 1, 'prev')}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <p className="vh-count" id="vlCount" aria-live="polite">{a && <><b>{pad(at + 1)}</b><i>/ {pad(n)}</i></>}</p>
            <button type="button" className="vh-step" id="vlNext" aria-label={next ? `Next agent: ${next.name}` : 'Next agent'} title={next?.name} onClick={() => list && show(at + 1, 'next')}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
        <div className="vh-copy">
          <p className="cb-kicker">Valorant <span id="vlKickAct">{actName && '· ' + actName}</span><span id="vlKickPatch">{patch}</span></p>
          <h1 className="cb-title vh-title" id="vlTitle"><span className="vh-t-big">Clutch</span><span className="vh-or">or</span><em>get carried</em></h1>
          <p className="vl-sub vh-sub">Type a Riot ID and its tag to see their rank, top agents and last 50 matches. Find out which one they are.</p>
          <form className="lb-search vh-find" id="vlFind" role="search" noValidate onSubmit={find}>
            <label className="vl-sr" htmlFor="vlName">Riot ID</label>
            <input className="lb-search-input" id="vlName" ref={nameRef} type="text" placeholder="Riot ID" maxLength={16} autoComplete="off" autoCapitalize="none" spellCheck="false" />
            <span className="vh-hash" aria-hidden="true">#</span>
            <label className="vl-sr" htmlFor="vlTag">Tag</label>
            <input className="lb-search-input vh-tag" id="vlTag" ref={tagRef} type="text" placeholder="Tag" maxLength={6} autoComplete="off" autoCapitalize="none" spellCheck="false" />
            <button className="lb-search-btn" type="submit">Search</button>
          </form>
          <p className="vh-status" id="vlStatus" role="status" aria-live="polite" data-err={status.err ? '' : undefined}>{status.msg}</p>
        </div>
      </div>
      {/* the agent on the stage: role, bio, facts, kit */}
      <aside className="vh-card" id="vlCard" aria-live="polite" aria-label="Agent on the stage" hidden={!a}>
        {a && (
          <>
            <p className="vl-label">{at ? null : <i className="vl-new">Newest</i>}<img src={u(`/images/valorant/agents/role-${a.role.toLowerCase()}.webp`)} alt="" width={14} height={14} />{a.role}<span>· Agent {n - at} of {n}</span></p>
            <p className="vh-card-name">{a.name}</p>
            {a.bio && <p className="vh-card-bio">{a.bio}</p>}
            {facts.length > 0 && <dl className="vh-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            {(a.ab || []).length > 0 && (
              <ul className="vh-kit">
                {['C', 'Q', 'E', 'X'].filter(k => slot[k]).map(k => (
                  <li key={k}>
                    <span className="vh-kit-ico"><img src={art(a, '-' + k.toLowerCase())} alt="" width={96} height={96} decoding="async" /></span>
                    <span className="vh-kit-txt"><small><kbd>{k}</kbd>{KEY_NAME[k]}</small><b>{slot[k]}</b></span>
                  </li>
                ))}
              </ul>
            )}
            <a className="vl-key vh-card-key" href={u('/valorant/agents/' + a.slug)}>Open {a.name}'s file</a>
          </>
        )}
      </aside>
      {/* LIVE STRIP (a card under the search below 1100px): the act's weeks + NA's top 3; each half hides on its own */}
      {children}
    </header>
  );
}

const Live = () => <span className="vq-live">Live</span>;

// the strip under the hero: the act as a line of weeks with today on it, and NA's top 3; each half hides on its own.
// wait = the board is still loading: empty halves hold the room so the page doesn't jump
function LiveStrip({ act, name, now, top3, wait }: { act: Act | null; name: string; now: number; top3: Player[]; wait: boolean }) {
  const start = act ? Date.parse(act.start) : 0;
  const end = act ? Date.parse(act.end) : 0;
  const left = Math.max(0, end - now);
  const days = Math.floor(left / 864e5);
  const done = act ? Math.min(100, ((now - start) / (end - start)) * 100) : 0;
  const weeks = Math.round((end - start) / 6048e5);
  const short = (t: number) => day(t, { month: 'short', day: 'numeric' });
  return (
    <aside className="vh-live vq" id="vlLive" aria-label="Live now" aria-busy={wait} hidden={!wait && !act && !top3.length}>
      {wait && !act && <div className="vq-act" />}
      {act && (
        <section className="vq-act" id="vlActBox">
          <header>
            <div><p>{name} · {weeks} weeks</p><h2>{days > 1 ? days + ' days' : `${Math.floor(left / 36e5)}h ${pad(Math.floor(left / 6e4) % 60)}m`} left in the act</h2></div>
            <Live />
          </header>
          <div className="vq-line" style={vars({ '--w': weeks })}>
            <span className={done < 40 ? 'is-early' : undefined} style={{ width: done.toFixed(1) + '%' }}><b>Today, {short(now)}</b></span>
          </div>
          <p className="vq-ends"><span>{short(start)}, act starts</span><span>{short(end)}, act ends</span></p>
        </section>
      )}
      {wait && !top3.length && <div className="vq-top" />}
      {top3.length > 0 && (
        <section className="vq-top" id="vlTopBox">
          <h3>Top of NA</h3>
          <ol id="vlTop3">{top3.map(p => <TopOne key={p.rank} p={p} />)}</ol>
          <a className="vl-key" href={u('/valorant/leaderboard')}>Full leaderboard</a>
        </section>
      )}
    </aside>
  );
}

// a top 3 player with their own player card (anonymized = Riot's "Secret Agent", no link)
function TopOne({ p }: { p: Player }) {
  const inner = (
    <>
      <i>{p.rank}</i>
      <span className="vq-pic">{/^[0-9a-f-]{36}$/i.test(p.card || '') && <Pic src={`https://media.valorant-api.com/playercards/${p.card}/smallart.png`} width={128} height={128} />}</span>
      <span><b>{p.name || 'Secret Agent'}</b><small>{en(Number(p.rr))} RR{Number.isFinite(p.wins) && ` · ${en(p.wins!)} wins`}</small></span>
    </>
  );
  return <li>{p.name ? <a href={playerHref(p)}>{inner}</a> : <div>{inner}</div>}</li>;
}

// VLR gives a two-letter country; "un" is its worldwide flag
const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
const country = (c = '') => (c === 'un' ? 'Worldwide' : /^[a-z]{2}$/.test(c) ? countryNames.of(c.toUpperCase()) : '');

function EventRow({ ev }: { ev: Ev }) {
  const prize = parseInt(String(ev.prizepool).replace(/[^0-9]/g, ''), 10) || 0;
  const on = ev.status === 'ongoing';
  return (
    <li>
      <Out cls="ve-row" href={/^\d+$/.test(ev.id) ? 'https://www.vlr.gg/event/' + ev.id : 'https://www.vlr.gg/events'}>
        <span className="ve-name"><span>{/^https:\/\//.test(ev.img || '') && <Pic src={ev.img} width={40} height={40} loading="lazy" />}</span><b>{ev.name}</b></span>
        <span className="ve-where">{country(ev.country) || '–'}</span>
        <span className="ve-when">{String(ev.dates || '').replace(/^([A-Za-z]{3} \d+) ((?:[A-Za-z]{3} )?\d+)$/, '$1 - $2') || '–'}</span>
        <span className="ve-prize" data-tba={!prize || undefined}>{prize ? '$' + en(prize) : 'TBA'}</span>
        <span className="ve-status"><em data-on={on || undefined}>{on ? 'Live now' : 'Upcoming'}</em></span>
      </Out>
    </li>
  );
}
