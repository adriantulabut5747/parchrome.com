// Genshin Impact: the small pieces the pages share (ported from genshin-core.js): a rarity tile,
// countdowns, the server tray, the player lookup box, the help
// panel's frame, stat icons, the stars, the two "More" cards and the "between versions" wish cards.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  EL, NEUTRAL, PRIMO_SRC, SERVERS, elIcon, json, NAV, navPath, now, playerHref, setServer, short, shuffle, srvEnd,
  u, uidServer, useNow, useServer, type Feed, type Server,
} from './core';
import { PageBanner } from '~/shell/PageBanner';
import { withBase } from '~/shell/paths';

/** The header of every page but the Lobby: the site's banner, with the game's name for search and screen readers. */
export const Head = ({ title, ...rest }: { title: string; icon?: ReactNode; art: ReactNode; children: ReactNode }) => (
  <PageBanner title={<><span className="gi-vh">Genshin Impact </span>{title}</>} {...rest} />
);

export const Primo = ({ size = 18 }: { size?: number }) => <img src={u(PRIMO_SRC)} alt="" width={size} height={size} />;

export const Tile = ({ icon, rarity, name }: { icon: string; rarity?: number; name?: string }) => (
  <span className={'gi-tile r' + (rarity || 4)}><img src={icon || undefined} alt={name || ''} title={name || ''} loading="lazy" decoding="async" /></span>
);

/** A countdown to `end` (seconds), or with `srv` to a wish end (feed time) moved to the picked server. "Ended" once past. */
export function Cd({ end, srv, as: Tag = 'span', className = '', ...rest }: { end: number; srv?: boolean; as?: 'span' | 'b' | 'strong' | 'time' | 'p' | 'em'; className?: string } & Record<string, unknown>) {
  const t = useNow();
  useServer();
  const at = srv ? srvEnd(end) : end;
  const left = at - t;
  const cls = [className, left > 0 && left < 86400 ? 'is-ending' : ''].filter(Boolean).join(' ');
  const attr = srv ? { 'data-end-srv': end } : { 'data-end': end };
  return <Tag {...rest} {...attr} className={cls || undefined}>{short(left)}</Tag>;
}

/** Props for one server button: lit when picked; a press picks it on every tray. */
export function useSrv() {
  const server = useServer();
  return (key: Server, base = 'gi-tab') => ({
    type: 'button' as const,
    className: base + (key === server ? ' active' : ''),
    'data-server': key,
    'aria-selected': key === server,
    onClick: () => { if (key in SERVERS) setServer(key); },
  });
}

/** A [data-copy] key: copies, then reads "Copied" for a moment. */
export function CopyKey({ code, className = 'gi-key', label, children }: { code: string; className?: string; label?: string; children?: ReactNode }) {
  const [done, setDone] = useState(false);
  const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <button type="button" className={className + (done ? ' is-done' : '')} data-copy={code} aria-label={label ?? 'Copy ' + code}
      onClick={() => {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(code).then(() => {
          setDone(true);
          clearTimeout(t.current);
          t.current = window.setTimeout(() => setDone(false), 1500);
        }, () => {});
      }}>
      {children ?? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1" /></svg>}
      <span>{done ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

/** An Abyss floor in the feed: each chamber's star times and both halves' waves (n = 0: how many isn't known). */
export interface Floor { floor: number; disorders: string[]; chambers: { level: number; target: string; halves: { name: string; n: number }[][][]; spawns?: string[] }[] }

// ---- PLAYER LOOKUP BOX (Lobby + the player page): letters are dropped as they're typed (and it says why). ----
const LOOK_WARN = 'UIDs are numbers only, like 800123456. Player names can’t be searched.';
export function useLookup(hint: string, go?: (uid: string) => void) {
  const [uid, setUid] = useState('');
  const [msg, setMsg] = useState<{ text: string; warn: boolean }>({ text: hint, warn: false });
  return {
    uid, setUid, msg, setMsg,
    say: (text: string, warn: boolean) => setMsg({ text, warn }),
    chip: uid ? uidServer(uid) : '',
    input: {
      value: uid,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        const typed = e.target.value;
        setUid(typed.replace(/\D/g, '').slice(0, 10));
        if (/\D/.test(typed)) setMsg({ text: LOOK_WARN, warn: true });
        else if (msg.warn) setMsg({ text: hint, warn: false });
      },
    },
    onSubmit: (e: React.FormEvent) => {
      e.preventDefault();
      if (!/^\d{9,10}$/.test(uid)) return setMsg({ text: 'A UID is 9 or 10 digits.', warn: true });
      if (go) go(uid);
      else location.href = withBase(playerHref(uid));
    },
  };
}

/** The quiet frame of the help panel and the weapon panel's hero: a hairline + a red tick in each corner. */
export const Tbf = () => <span className="gi-tbf" aria-hidden="true">{['tl', 'tr', 'bl', 'br'].map(k => <i key={k} className={'gi-tbf-c gi-tbf-c--' + k} />)}</span>;

// Stat icons: the player page's drawn set, the ones a weapon can show.
export const SI: Record<string, string> = {
  atk: '<path d="M20.8 2.2l1 1-1 4.4-8.7 8.7-3.4-3.4 8.7-8.7zM7.6 13.8l3 3-1.5 1.5 1.1 1.1-1.4 1.4-1.6-1.6-2.7 2.7-1.4-1.4 2.7-2.7-1.6-1.6 1.4-1.4 1.1 1.1z"/>',
  hp: '<path d="M12 2.6c3.7 4.7 6.6 8.3 6.6 11.8a6.6 6.6 0 0 1-13.2 0c0-3.5 2.9-7.1 6.6-11.8z"/>',
  def: '<path d="M12 2.4l8 2.9v6.1c0 5-3.4 8.7-8 10.2-4.6-1.5-8-5.2-8-10.2V5.3z"/>',
  em: '<path d="M12 3.2a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6zM6.4 12.6a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6zM17.6 12.6a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6z"/>',
  cr: '<path d="M12 3.5l1.9 6.6 6.6 1.9-6.6 1.9-1.9 6.6-1.9-6.6L3.5 12l6.6-1.9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  cd: '<path d="M12 2.5l2.2 7.3 7.3 2.2-7.3 2.2-2.2 7.3-2.2-7.3L2.5 12l7.3-2.2z"/>',
  er: '<path d="M12 3.8a8.2 8.2 0 0 1 7.6 5.1h-2.4A6.2 6.2 0 0 0 6.9 9.6L9.2 12H3V5.8l2.3 2.3A8.2 8.2 0 0 1 12 3.8zM4.4 15.1h2.4a6.2 6.2 0 0 0 10.3.7L14.8 13.4H21v6.2l-2.3-2.3A8.2 8.2 0 0 1 4.4 15.1z"/>',
  phys: '<path d="M12 2.5l2.6 6.9 6.9 2.6-6.9 2.6-2.6 6.9-2.6-6.9L2.5 12l6.9-2.6z"/>',
};
export const SUB_ICON: Record<string, string> = {
  ATK: 'atk', HP: 'hp', DEF: 'def', 'Elemental Mastery': 'em', 'CRIT Rate': 'cr', 'CRIT DMG': 'cd', 'Energy Recharge': 'er', 'Physical DMG Bonus': 'phys',
};
/** An svg whose insides are markup from a fixed table (the stat icons, the nav icons). */
export const Svg = ({ inner, ...p }: { inner: string } & React.SVGProps<SVGSVGElement>) => <svg {...p} dangerouslySetInnerHTML={{ __html: inner }} />;

// ---- STARS: dots drifting up and twinkling on a canvas filling the host (the Lobby's wish card). ----
export function useStars(host: React.RefObject<HTMLElement | null>, on = true) {
  useEffect(() => {
    const h0 = host.current;
    if (!h0 || !on) return;
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    if (!ctx) return;
    c.className = 'gi-stars';
    c.setAttribute('aria-hidden', 'true');
    h0.prepend(c);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const TINT = ['226,228,232', '226,228,232', '226,228,232', '190,196,206', '196,108,112'];
    let w = 0, h = 0, run = false, dead = false;
    let list: { x: number; y: number; r: number; a: number; tw: number; ph: number; vy: number; vx: number; rgb: string }[] = [];
    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of list) {
        let a = s.a;
        if (move) {
          s.ph += s.tw;
          a *= 0.55 + 0.45 * Math.sin(s.ph);
          s.y += s.vy;
          s.x += s.vx;
          if (s.y < -6) { s.y = h + 6; s.x = Math.random() * w; }
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, 6.283);
        ctx.fillStyle = `rgba(${s.rgb},${a.toFixed(3)})`;
        ctx.fill();
      }
    };
    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = h0.clientWidth, ch = h0.clientHeight;
      w = c.width = Math.floor(cw * dpr);
      h = c.height = Math.floor(ch * dpr);
      list = Array.from({ length: Math.min(70, Math.floor((cw * ch) / 9000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: (Math.random() * 1.2 + 0.4) * dpr, a: Math.random() * 0.5 + 0.15,
        tw: Math.random() * 0.016 + 0.003, ph: Math.random() * 6.28, vy: -(Math.random() * 0.22 + 0.06) * dpr,
        vx: (Math.random() - 0.5) * 0.05 * dpr, rgb: TINT[(Math.random() * TINT.length) | 0],
      }));
      draw(false);
    };
    const loop = () => { if (!run || dead) return; draw(true); requestAnimationFrame(loop); };
    const ro = new ResizeObserver(setup);
    ro.observe(h0);
    const io = still ? null : new IntersectionObserver(([e]) => {
      const was = run;
      run = e.isIntersecting;
      if (run && !was) requestAnimationFrame(loop);
    });
    io?.observe(h0);
    return () => { dead = true; ro.disconnect(); io?.disconnect(); c.remove(); };
  }, [host, on]);
}

// ---- MORE CARDS: 2 random pages from the nav, each with its nav icon and "desc". Never this page, a group
// page or a "soon" one. The page's own two cards (children) stay if the list doesn't load.
const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export function More({ here, className = 'gi-more', children, ...rest }: { here: string; className?: string; children?: ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  const [pick, setPick] = useState<{ name: string; link: string; icon: string; desc?: string }[] | null>(null);
  useEffect(() => {
    const hubs = NAV.map(g => navPath(g.link || ''));
    setPick(shuffle(NAV.flatMap(g => g.pages || [])
      .filter(p => !p.soon && !hubs.includes(navPath(p.link)) && navPath(p.link) !== here && !(p.activePrefix && here.startsWith(p.activePrefix)))).slice(0, 2));
  }, [here]);
  return (
    <div className={className} {...rest}>
      {pick ? pick.map(p => (
        <a key={p.link} className="gi-box gi-card" href={u(p.link)}><img className="gi-more-ico" src={u(p.icon)} alt="" width="44" height="44" loading="lazy" />
          <div><b>{p.name}</b><p>{p.desc || ''}</p></div>
          {ARROW}</a>
      )) : children}
    </div>
  );
}

// ---- BETWEEN VERSIONS: no event wish is live. The next wishes' countdown (feed `next`) and the Standard wish
// (genshin-wishpool.json), which never closes. Times are the reader's own clock. ----
interface WishPool { pool?: Record<string, string[]>; chars?: Record<string, { splash?: string }> }
const at = (s: number) => new Date(s * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
export function useWishPool() {
  const [wp, setWp] = useState<WishPool | null | undefined>(undefined);
  useEffect(() => { json<WishPool>('/genshin-wishpool.json').then(setWp, () => setWp(null)); }, []);
  return wp;
}
export function BetweenWishes({ feed, wp }: { feed: Feed; wp: WishPool | null }) {
  const t = now();
  const icons: Record<string, string> = {};
  (feed.characters || []).forEach(c => (icons[c.name] = c.icon));
  const els = (list: { element: string }[]) => [...new Set(list.map(c => c.element))].map(e => <img key={e} src={elIcon(e.toLowerCase())} alt={e} />);
  const nx = feed.next;
  const out: ReactNode[] = [];
  if (nx && nx.start > t - 86400) {
    const fives: { name: string; element: string }[] = nx.fives || [];
    const fours: string[] = (nx.fours || []).map((c: { name: string }) => c.name);
    const open = nx.start <= t;
    out.push(
      <a key="next" className="gi-box gwl-card gwl-card--next" href={nx.url} target="_blank" rel="noopener" style={{ '--gi-el': EL[(fives[0] || {}).element] || NEUTRAL } as CSSProperties}>
        <span className="gwl-art"><span className="gwl-clock">{open
          ? <><span className="gi-label">Version {nx.version} is out</span><b>Any moment</b></>
          : <><span className="gi-label">New wishes in about</span><Cd as="b" role="timer" aria-live="off" end={+nx.start} /></>}</span></span>
        <span className="gwl-body"><span className="gi-label gwl-tag">Next wishes · Version {nx.version}</span>
          <b className="gwl-name">{fives.length ? fives.flatMap((c, i) => [...(i ? [' ', <small key={i}>&amp;</small>, ' '] : []), c.name]) : 'Version ' + nx.version}</b>
          <span className="gwl-meta">{els(fives)}{open ? 'The new wishes show up here within three hours.' : `Maintenance from ${at(nx.maint)}, about ${Math.round((nx.start - nx.maint) / 3600)} hours`}</span>
          <span className="gwl-foot"><span className="gwl-with">{fours.length ? 'With ' + fours.slice(0, -1).join(', ') + (fours.length > 1 ? ' & ' : '') + fours.slice(-1) : 'Official notice'}</span>
            {open ? null : <span className="gwl-end"><span className="gi-label">Opens, your time</span><b>{at(nx.start)}</b></span>}</span></span>
      </a>,
    );
  }
  const std = wp && wp.pool && wp.pool['5c'];
  if (std) {
    const mona = (wp.chars && wp.chars.Mona) || {};
    out.push(
      <a key="std" className="gi-box gwl-card gwl-card--std" href={u('/genshin-impact/wish-simulator')} style={{ '--gi-el': EL.Hydro } as CSSProperties}>
        <span className="gwl-art">{mona.splash ? <img src={mona.splash} alt="" loading="lazy" decoding="async" /> : null}</span>
        <span className="gwl-body"><span className="gi-label gwl-tag">Wanderlust Invocation · always open</span><b className="gwl-name">Standard wish</b>
          <span className="gwl-meta">{std.length} 5-star characters, paid with Acquaint Fates</span>
          <span className="gwl-foot"><span className="gwl-four">{std.filter(n => icons[n]).map(n => <Tile key={n} icon={icons[n]} rarity={5} name={n} />)}</span></span></span>
      </a>,
    );
  }
  return <>{out}</>;
}
