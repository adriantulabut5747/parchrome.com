// /genshin-impact/farm (ported from genshin-farm.js): the daily domains. Day tabs (today on the picked
// server, ?day= in the address), one panel per tab (a card per nation: its talent book and weapon
// material, with who uses them), the week grid, the header dial, and "My characters" (character ids
// in localStorage gi-farm-mine, picked in a dialog or imported from a UID's showcase).
// Data: the feed's `farm` + /genshin-weapons.json (each weapon's forge = [day group, city, domain]).
// Thursday / Friday / Saturday repeat Monday / Tuesday / Wednesday; Sunday opens every domain.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { EL, NATIONS, SERVERS, api, elIcon, feed as getFeed, json, nextReset, pad, parts, u, useNow, useServer, type Feed, type FeedChar, type Nation } from './core';
import { More, Svg, Tile, useLookup, useSrv } from './parts';
import { GiMain } from './skeleton';

const GROUPS = ['monday', 'tuesday', 'wednesday'];
const TABS: Record<string, { short: string; days: number[] }> = {
  monday: { short: 'Mon · Thu', days: [1, 4] },
  tuesday: { short: 'Tue · Fri', days: [2, 5] },
  wednesday: { short: 'Wed · Sat', days: [3, 6] },
  sunday: { short: 'Sunday', days: [0] },
};
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SERVER: Record<string, string> = { asia: 'Asia', america: 'America', europe: 'Europe' };
const tabOf = (wd: number) => Object.keys(TABS).find(k => TABS[k].days.includes(wd))!;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); // = the Weapons page's ?w=
const natIcon = (n: Nation) => (n.el ? elIcon(n.el) : u(n.icon!));
const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const plural = (n: number, w: string) => n + ' ' + w + (n === 1 ? '' : 's');
const ERR: Record<string, string> = {
  notFound: 'No player has this UID. Check the number and try again.',
  maintenance: 'Genshin is under maintenance. Try again once it’s over.',
  busy: 'Too many lookups right now. Try again in a minute.',
  enka5xx: 'Enka.Network isn’t answering. Try again in a few minutes.',
};
const HINT = 'Adds the characters on show in that profile (Enka.Network shares up to 12). Add the rest below.';

interface Book { city: string; series: string; icon: string; domain?: string; tiers?: [string, string][]; users?: { name: string; rarity: number; icon: string }[] }
interface Mat { city: string; name: string; icon: string; domain?: string; tiers?: [string, string][]; series?: string }
type Farm = Record<string, { books: Book[]; weapons: Mat[] }>;
interface Wep { name: string; rarity: number; icon: string; forge?: [number, string, string] }

/** The week as a ring, Monday at the top: paired days share a shade, today is red, the hand shows the time. */
function dialSvg(wd: number, at: Date, hover: number | null) {
  const C = 110;
  const seg = 360 / 7;
  const pt = (a: number, r: number) => [(C + r * Math.cos((a * Math.PI) / 180)).toFixed(1), (C + r * Math.sin((a * Math.PI) / 180)).toFixed(1)];
  const arc = (a0: number, a1: number, r1: number, r0: number) => {
    const [x0, y0] = pt(a0, r1), [x1, y1] = pt(a1, r1), [x2, y2] = pt(a1, r0), [x3, y3] = pt(a0, r0);
    return `M${x0} ${y0}A${r1} ${r1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`;
  };
  const mid = (i: number) => -90 + i * seg + seg / 2;
  const order = [1, 2, 3, 4, 5, 6, 0];
  const shade: Record<string, string> = { monday: 'a', tuesday: 'b', wednesday: 'c', sunday: 's' };
  const segs = order.map((d, i) => {
    const t = tabOf(d);
    const cls = d === wd ? ' is-today' : t === tabOf(wd) && d !== 0 ? ' is-twin' : '';
    const [tx, ty] = pt(mid(i), 87);
    return `<g class="fm-seg fm-seg--${shade[t]}${cls}${hover === d ? ' is-hover' : ''}" data-day="${d}"><path d="${arc(-90 + i * seg + 1, -90 + (i + 1) * seg - 1, 98, 76)}"/><text x="${tx}" y="${ty}">${DAY[d][0]}</text></g>`;
  }).join('');
  const links = [[0, 3], [1, 4], [2, 5]].map(([i, j]) => {
    const [x0, y0] = pt(mid(i), 70), [x1, y1] = pt(mid(j), 70);
    const on = order[i] === wd || order[j] === wd || order[i] === hover || order[j] === hover;
    return `<path class="fm-link${on ? ' is-on' : ''}" d="M${x0} ${y0}Q${C} ${C} ${x1} ${y1}"/>`;
  }).join('');
  const frac = (at.getUTCHours() * 3600 + at.getUTCMinutes() * 60 + at.getUTCSeconds()) / 86400;
  const angle = (((wd + 6) % 7) + frac) * seg;
  const show = hover != null ? hover : wd;
  return `${links}${segs}<circle class="fm-dial-in" cx="${C}" cy="${C}" r="34"/>
      <g class="fm-hand" transform="rotate(${angle.toFixed(1)} ${C} ${C})"><path d="M${C} 44V72"/><path class="fm-hand-tip" d="M${C - 5} 3L${C + 5} 3L${C} 11Z"/></g>
      <text class="fm-dial-day" x="${C}" y="${C + 2}">${DAY[show].slice(0, 3)}</text><text class="fm-dial-sub" x="${C}" y="${C + 17}">${hover != null && hover !== wd ? TABS[tabOf(hover)].short : 'Today'}</text>`;
}

export function Farm() {
  const [data, setData] = useState<Feed | null | false>(null);
  const [W, setW] = useState<Record<string, Wep[]> | null>(null);
  const [ready, setReady] = useState(false);
  const [mine, setMine] = useState<Set<number>>(() => new Set());
  const [tab, setTabS] = useState('');
  const [openWeps, setOpenWeps] = useState<Set<string>>(() => new Set());
  const [hover, setHover] = useState<number | null>(null);
  const [el, setEl] = useState('');
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState(false); // the picker grid is drawn once it's first opened
  const [dialT, setDialT] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const qIn = useRef<HTMLInputElement>(null);
  const uidIn = useRef<HTMLInputElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  const days = useRef<HTMLDivElement>(null);
  const animT = useRef(0);
  const t = useNow();
  const server = useServer();
  const srv = useSrv();

  useEffect(() => {
    try {
      setMine(new Set((JSON.parse(localStorage.getItem('gi-farm-mine') || '[]') as unknown[]).filter(Number.isInteger) as number[]));
    } catch { /* the page works without it */ }
    setReady(true);
    getFeed().then(f => {
      const F = f.farm as Farm;
      if (!F || !GROUPS.every(g => F[g] && F[g].books)) throw new Error('no farm');
      setData(f);
      json<{ weapons: Wep[] }>('/genshin-weapons.json').then(db => {
        const w: Record<string, Wep[]> = {};
        db.weapons.filter(x => x.forge && x.forge.length).sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name))
          .forEach(x => (w[GROUPS[x.forge![0]] + '|' + x.forge![1]] ||= []).push(x));
        setW(w);
      }, () => setW({}));
    }).catch(err => { console.error('Farm failed to load:', err); setData(false); });
  }, []);

  // ---- the feed, indexed ----
  const F = data ? (data.farm as Farm) : null;
  const bookOf: Record<string, { g: string; b: Book }> = {};
  if (F) GROUPS.forEach(g => F[g].books.forEach(b => (b.users || []).forEach(x => (bookOf[x.name] = { g, b }))));
  const chars: FeedChar[] = data ? (data.characters || []).filter(c => bookOf[c.name]).sort((a, b) => a.name.localeCompare(b.name)) : [];
  const byName: Record<string, FeedChar> = {};
  const byId: Record<number, FeedChar> = {};
  chars.forEach(c => { byName[c.name] = c; byId[c.id] = c; });
  const my = F ? new Set([...mine].filter(id => byId[id])) : mine; // ids the feed no longer has are left out
  const isMine = (name: string) => !!byName[name] && my.has(byName[name].id);
  const users = (b: Book) => (b.users || []).filter(x => byName[x.name]).sort((x, y) => y.rarity - x.rarity || x.name.localeCompare(y.name));

  const gd = new Date(t * 1000 + (SERVERS[server] - 4) * 3600e3); // the game day flips at 04:00 server time
  const wd = gd.getUTCDay();
  const cur = tabOf(wd);
  const left = parts(nextReset() - t);
  const resetTxt = pad(left.h) + ':' + pad(left.m) + ':' + pad(left.s);

  // The first tab: ?day= or today. A new game day (or server) moves the tray back to today.
  const drawn = useRef('');
  useEffect(() => {
    if (!F) return;
    const key = wd + '|' + server;
    if (!drawn.current) {
      const ask = new URLSearchParams(location.search).get('day') || '';
      setTabS(TABS[ask] ? ask : cur);
    } else if (drawn.current !== key) setTabS(cur);
    drawn.current = key;
  }, [F, wd, server]); // eslint-disable-line react-hooks/exhaustive-deps
  // The dial's hand moves at every redraw and once a minute.
  useEffect(() => setDialT(t), [data, W, mine, tab, openWeps, server]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (left.s === 0) setDialT(t); }, [t]); // eslint-disable-line react-hooks/exhaustive-deps

  const save = (s: Set<number>) => {
    setMine(new Set(s));
    try { localStorage.setItem('gi-farm-mine', JSON.stringify([...s])); } catch { /* private mode */ }
  };
  const toggle = (id: number) => {
    if (!byId[id]) return;
    const s = new Set(my);
    if (s.has(id)) s.delete(id); else s.add(id);
    save(s);
  };
  const setTab = (k: string, scroll?: boolean) => {
    if (!TABS[k] || !F) return;
    setTabS(k);
    const box = panels.current!;
    box.classList.remove('is-anim');
    void box.offsetWidth;
    box.classList.add('is-anim');
    clearTimeout(animT.current);
    animT.current = window.setTimeout(() => box.classList.remove('is-anim'), 800);
    const url = new URL(location.href);
    if (k === cur) url.searchParams.delete('day'); else url.searchParams.set('day', k);
    history.replaceState(history.state, '', url);
    if (scroll) days.current!.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const openPick = (uid: boolean) => {
    if (!F) return;
    setPicked(true);
    dlg.current!.showModal();
    (uid ? uidIn.current : qIn.current)!.focus();
  };
  const lk = useLookup(HINT, uid => {
    lk.say(`Looking up UID ${uid}…`, false);
    fetch(api() + '?uid=' + uid)
      .then(async r => {
        const d = await r.json().catch(() => ({ error: r.ok ? 'enka5xx' : 'unreachable' }));
        if (!r.ok || d.error) throw d.error || 'unreachable';
        return d;
      })
      .then(d => {
        const p = d.playerInfo || {};
        const ids = [...new Set([...(p.showAvatarInfoList || []), ...(d.avatarInfoList || [])].map((a: any) => a.avatarId as number))].filter(id => byId[id]);
        const s = new Set(my);
        const fresh = ids.filter(id => !s.has(id));
        fresh.forEach(id => s.add(id));
        save(s);
        const who = (p.nickname || 'that player') + '’s';
        if (!ids.length) lk.say(`Nothing on show in ${who} profile. Pick the characters below.`, true);
        else lk.say(`Added ${fresh.length} of the ${ids.length} characters on show in ${who} profile${fresh.length < ids.length ? ' (the rest were already picked)' : ''}. Add the rest below.`, false);
      })
      .catch(e => lk.say(ERR[e] || 'Couldn’t reach the lookup. Check your connection and try again.', true));
  });

  // One click handler for the page (as the old page's): pickers, day links, faces, "+N", dial days.
  const onClick = (e: React.MouseEvent) => {
    const x = e.target as Element;
    const pick = x.closest('[data-pick]') as HTMLElement | null;
    if (pick) return openPick(pick.dataset.pick === 'uid');
    const tb = x.closest('#fmDays [data-tab]') as HTMLElement | null;
    if (tb) return setTab(tb.dataset.tab!);
    const go = x.closest('[data-go]') as HTMLElement | null;
    if (go) return setTab(go.dataset.go!, true);
    const f = x.closest('.fm-face') as HTMLElement | null;
    if (f) return toggle(+f.dataset.id!);
    const more = x.closest('[data-weps]') as HTMLElement | null;
    if (more) {
      const k = more.dataset.weps!;
      const s = new Set(openWeps);
      if (s.has(k)) s.delete(k); else s.add(k);
      return setOpenWeps(s);
    }
    const sg = x.closest('.fm-seg') as HTMLElement | null;
    if (sg) setTab(tabOf(+sg.dataset.day!));
  };
  const onDaysKey = (e: React.KeyboardEvent) => {
    const keys = Object.keys(TABS);
    const i = keys.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0);
    if (i === keys.indexOf(tab) || i < 0 || i >= keys.length) return;
    setTab(keys[i]);
    days.current!.querySelector<HTMLElement>(`[data-tab="${keys[i]}"]`)!.focus();
  };

  // ---- pieces ----
  const tiers = (m: Book | Mat) => (
    <div className="fm-tiers">{(m.tiers || [[(m as Mat).series || (m as Mat).name || (m as Book).series, m.icon] as [string, string]]).flatMap(([n, ic], i) => [
      ...(i ? [<i key={'c' + i} className="fm-chev" aria-hidden="true" />] : []), <Tile key={i} icon={ic} rarity={2 + i} name={n} />])}</div>
  );
  const face = (x: { name: string; rarity: number; icon: string }) => {
    const on = isMine(x.name);
    return <button key={x.name} type="button" className={'fm-face' + (on ? ' is-mine' : '')} data-id={byName[x.name].id} aria-pressed={on}><Tile icon={x.icon} rarity={x.rarity} name={x.name} /></button>;
  };
  const wepLink = (w: Wep) => <a key={w.name} className="fm-wpn" href={'/genshin-impact/weapons?w=' + slug(w.name)}><Tile icon={w.icon} rarity={w.rarity} name={w.name} /></a>;
  const weps = (g: string, city: string) => {
    if (!W) return <p className="fm-wait">Loading weapons…</p>;
    const key = g + '|' + city;
    const list = W[key] || [];
    const capN = window.matchMedia('(max-width: 970px)').matches ? 9 : 11;
    const top = list.filter(w => w.rarity >= 4).slice(0, capN);
    const rest = list.slice(top.length);
    const open = openWeps.has(key);
    return (
      <div className="fm-weps">{top.map(wepLink)}{open ? rest.map(wepLink) : null}{rest.length
        ? <button type="button" className="fm-more" data-weps={key} aria-expanded={open} title={open ? 'Show fewer weapons' : `Show all ${list.length} weapons`}>{open ? 'Fewer' : '+' + rest.length}</button> : null}</div>
    );
  };
  const head = (n: Nation, extra?: React.ReactNode) => (
    <header className="fm-card-head" style={{ '--img': `url('${u('/images/genshin/nation/' + n.key + '.webp')}')` } as CSSProperties}>
      <img src={natIcon(n)} alt="" width="28" height="28" /><h3>{n.name}</h3>{extra}</header>
  );
  const dayCard = (n: Nation, g: string, b?: Book, m?: Mat) => {
    const us = b ? users(b) : [];
    const mineN = us.filter(x => isMine(x.name)).length;
    const nW = W && m ? (W[g + '|' + n.name] || []).length : 0;
    return (
      <article key={n.key} className="gi-box fm-card">
        {head(n, my.size ? <span className={'fm-tag' + (mineN ? ' is-on' : '')}>{mineN ? mineN + ' of yours' : 'None of yours'}</span> : null)}
        <div className="fm-card-body">
          {b ? <div className="fm-mat">{tiers(b)}<span className="gi-label">Talent book</span><b>{b.series}</b><small>{b.domain || ''}{b.domain ? ' · ' : ''}{plural(us.length, 'character')}</small><div className="fm-faces">{us.map(face)}</div></div> : null}
          {m ? <div className="fm-mat">{tiers(m)}<span className="gi-label">Weapon material</span><b>{m.name}</b><small>{m.domain || ''}{nW ? ` · ${nW} weapons` : ''}</small>{weps(g, n.name)}</div> : null}
        </div>
      </article>
    );
  };
  const sunCard = (n: Nation, books: { g: string; b: Book }[], mats: { g: string; m: Mat }[]) => {
    const row = (k: string, top: string, rarity: number, name: string, sub: string, end: React.ReactNode) =>
      <li key={k}><Tile icon={top} rarity={rarity} name={name} /><div><b title={name}>{name}</b><small>{sub}</small></div>{end}</li>;
    return (
      <article key={n.key} className="gi-box fm-card fm-card--sun">{head(n)}<div className="fm-sun">
        <div><span className="gi-label">Talent books</span><ul>{books.map(({ g, b }) => {
          const us = users(b);
          const mm = us.filter(x => isMine(x.name));
          return row(g, b.icon, 4, b.series, `${TABS[g].short} · ${plural(us.length, 'character')}`, mm.length ? <div className="fm-faces fm-faces--sm">{mm.map(face)}</div> : null);
        })}</ul></div>
        <div><span className="gi-label">Weapon materials</span><ul>{mats.map(({ g, m }) => row(g, m.icon, 5, m.name, `${TABS[g].short} · ${m.domain || ''}`, null))}</ul></div>
      </div></article>
    );
  };
  const mineBox = (k: string) => {
    if (!my.size || !F) return null;
    const open = k === 'sunday' ? GROUPS : [k];
    const yes: { b: Book; mm: ReturnType<typeof users> }[] = [];
    open.forEach(g => F[g].books.forEach(b => {
      const mm = users(b).filter(x => isMine(x.name));
      if (mm.length) yes.push({ b, mm });
    }));
    const later = GROUPS.filter(g => !open.includes(g)).map(g => ({ g, mm: chars.filter(c => my.has(c.id) && bookOf[c.name].g === g) })).filter(x => x.mm.length);
    const n = yes.reduce((a, x) => a + x.mm.length, 0);
    return (
      <div className="gi-box fm-mine">
        <div className="fm-mine-yes">
          <p className="fm-mine-h"><span className="gi-label">Your farm</span><span><b>{n}</b> of your {plural(my.size, 'character')}</span><button type="button" className="fm-edit" data-pick="">Edit</button></p>
          {yes.length
            ? <ul className="fm-mine-books">{yes.map(({ b, mm }) => <li key={b.series}><Tile icon={b.icon} rarity={4} name={b.series} /><div><b>{b.series}</b><small>{b.city}</small></div><div className="fm-faces fm-faces--sm">{mm.map(face)}</div></li>)}</ul>
            : <p className="fm-mine-none">None of your characters use these books. Spend the resin on artifacts or weapon materials.</p>}
        </div>
        {later.length ? <div className="fm-mine-later"><span className="gi-label">On other days</span>{later.map(({ g, mm }) => (
          <button key={g} type="button" className="fm-later" data-go={g}><span>{TABS[g].short}</span><span className="fm-faces fm-faces--xs">{mm.map(c => <Tile key={c.id} icon={c.icon} rarity={c.rarity} name={c.name} />)}</span></button>))}</div> : null}
      </div>
    );
  };
  const panel = (k: string) => {
    const sunday = k === 'sunday';
    const groups = sunday ? GROUPS : [k];
    const cards = NATIONS.map(n => {
      const books = groups.flatMap(g => F![g].books.filter(b => b.city === n.name).map(b => ({ g, b })));
      const mats = groups.flatMap(g => F![g].weapons.filter(m => m.city === n.name).map(m => ({ g, m })));
      if (!books.length && !mats.length) return null;
      return sunday ? sunCard(n, books, mats) : dayCard(n, k, books[0] && books[0].b, mats[0] && mats[0].m);
    });
    return (
      <div key={k} className="fm-panel" id={'fm-p-' + k} role="tabpanel" data-tab={k} aria-hidden={k === tab ? undefined : 'true'}>
        {mineBox(k)}<div className={'fm-grid' + (sunday ? ' fm-grid--sun' : '')}>{cards}</div></div>
    );
  };
  const week = () => {
    const cell = (n: Nation, g: string) => {
      const b = F![g].books.find(x => x.city === n.name);
      const m = F![g].weapons.find(x => x.city === n.name);
      const mm = b ? users(b).filter(x => isMine(x.name)) : [];
      const dim = my.size && !mm.length ? ' is-dim' : '';
      return (
        <button key={g} type="button" className={'fm-wk-cell' + (g === cur ? ' is-today' : '') + dim} data-go={g}>
          {b ? <span className="fm-wk-mat"><Tile icon={b.icon} rarity={4} name={b.series} /><span><b>{b.series}</b><small>{mm.length ? mm.length + ' of yours' : plural(users(b).length, 'character')}</small></span></span> : null}
          {m ? <span className="fm-wk-mat fm-wk-mat--w"><Tile icon={m.icon} rarity={5} name={m.name} /><span><small>{m.name}</small></span></span> : null}
          {mm.length ? <span className="fm-faces fm-faces--xs">{mm.map(x => <Tile key={x.name} icon={x.icon} rarity={x.rarity} name={x.name} />)}</span> : null}
        </button>
      );
    };
    return <>
      <div className="fm-wk-corner" />
      {GROUPS.map(g => {
        const n = my.size ? chars.filter(c => my.has(c.id) && bookOf[c.name].g === g).length : 0;
        return <button key={g} type="button" className={'fm-wk-day' + (g === cur ? ' is-today' : '')} data-go={g}><b>{TABS[g].short}</b>{g === cur ? <span className="fm-now">Today</span> : null}{my.size ? <small>{n} of yours</small> : null}</button>;
      })}
      {NATIONS.filter(n => GROUPS.some(g => F![g].books.some(b => b.city === n.name))).flatMap(n => [
        <div key={n.key} className="fm-wk-nat" title={n.name}><img src={natIcon(n)} alt="" width="22" height="22" /><span>{n.name}</span></div>,
        ...GROUPS.map(g => <Fragment key={n.key + g}>{cell(n, g)}</Fragment>),
      ])}
      {/* (the old page compared a number with 'sunday' here, so Sunday is never lit: kept as it was) */}
      <button type="button" className="fm-wk-sun" data-go="sunday"><b>Sunday</b><span>Every domain is open: every book and material above.</span></button>
    </>;
  };

  // ---- facts, Klee's line, tomorrow ----
  const groupsNow = cur === 'sunday' ? GROUPS : [cur];
  const nb = F ? groupsNow.reduce((a, g) => a + F[g].books.length, 0) : 0;
  const nm = F ? groupsNow.reduce((a, g) => a + F[g].weapons.length, 0) : 0;
  const myToday = my.size ? chars.filter(c => my.has(c.id) && groupsNow.includes(bookOf[c.name].g)).length : 0;
  const tw = (wd + 1) % 7;
  const tt = tabOf(tw);
  const tb = F && tt !== 'sunday' ? F[tt].books : [];
  const myTmr = my.size ? chars.filter(c => my.has(c.id) && (tt === 'sunday' || bookOf[c.name].g === tt)).length : 0;
  const wait = data === null || !ready;
  const shown = !wait && !!F;
  const pickList = chars.filter(c => (!el || c.element === el) && (!q.trim() || c.name.toLowerCase().includes(q.trim().toLowerCase())));

  return (
    <div className="coc-content">
      <GiMain className={'gi gi--klee fm' + (shown && my.size ? ' has-mine' : '')}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css) on the floating city (the Lobby's Farm band art).
               Icon = seelie.me's trace of the in-game "inventory" menu icon (_tools/genshin/seelie-icons.json).
               The week dial on the right is drawn by genshin-farm.js ("DIAL"); hidden on phones. */}
          <header className="gi-tb fm-tb">
            <img className="gi-tb-art fm-tb-art" src="/images/genshin/art/floating-city.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/farm.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Daily{' '}
                  <em>domains</em>
                </h1>
                <p className="gi-tb-desc">Which talent books and weapon materials the domains drop today, who needs them, and the whole week at a glance.</p>
                <ul className="gi-tb-facts" id="fmFacts">
                  {wait ? GK1 : shown ? <>
                    <li><b>{DAY[wd]}</b>on {SERVER[server]}</li>
                    <li><b>{nb}</b>talent books</li>
                    <li><b>{nm}</b>weapon materials</li>
                    {my.size ? <li><b>{myToday}</b>of your characters</li> : null}
                    <li>Rotates in <b data-reset="">{resetTxt}</b></li>
                  </> : null}
                </ul>
              </div>
            </div>
            <div className="fm-dial" id="fmDial" aria-hidden="true" onClick={onClick}
              onMouseOver={e => { const sg = (e.target as Element).closest('.fm-seg') as HTMLElement | null; if (F && sg) setHover(+sg.dataset.day!); }}
              onMouseLeave={() => F && setHover(null)}>
              {wait ? GK2 : shown ? <Svg viewBox="0 0 220 220" inner={dialSvg(wd, new Date((dialT || t) * 1000 + (SERVERS[server] - 4) * 3600e3), hover)} /> : null}
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="fmKlee">
                {wait ? <span data-gk="" inert style={{ display: 'contents' }}>{GK3}</span> : data === false ? "Klee couldn't find the domain schedule. Try again in a minute!"
                  : cur === 'sunday' ? "It's Sunday, so every domain is open! Klee says farm anything you like."
                  : `It's ${DAY[wd]} on ${SERVER[server]}: ${nb} talent books are open. ` + (my.size ? `${myToday} of your characters can farm their books today!` : 'Pick your characters and Klee shows who needs them!')}
              </span>
            </p>
          </div>
          {/* Day tray (default = today on the picked server, kept in the address as ?day=) + My characters + server. */}
          <div className="gi-bar fm-bar">
            <div className="gi-tray fm-days" id="fmDays" role="tablist" aria-label="Domain days" ref={days} onClick={onClick} onKeyDown={onDaysKey}>
              <button type="button" className={'gi-tab' + (shown && tab === 'monday' ? ' active' : '')} role="tab" data-tab="monday" aria-selected={shown ? tab === 'monday' : undefined} aria-controls={shown ? 'fm-p-monday' : undefined}>{TABS.monday.short}{shown && cur === 'monday' ? <i className="fm-dot" title="Today" /> : null}</button>
              {' '}
              <button type="button" className={'gi-tab' + (shown && tab === 'tuesday' ? ' active' : '')} role="tab" data-tab="tuesday" aria-selected={shown ? tab === 'tuesday' : undefined} aria-controls={shown ? 'fm-p-tuesday' : undefined}>{TABS.tuesday.short}{shown && cur === 'tuesday' ? <i className="fm-dot" title="Today" /> : null}</button>
              {' '}
              <button type="button" className={'gi-tab' + (shown && tab === 'wednesday' ? ' active' : '')} role="tab" data-tab="wednesday" aria-selected={shown ? tab === 'wednesday' : undefined} aria-controls={shown ? 'fm-p-wednesday' : undefined}>{TABS.wednesday.short}{shown && cur === 'wednesday' ? <i className="fm-dot" title="Today" /> : null}</button>
              {' '}
              <button type="button" className={'gi-tab' + (shown && tab === 'sunday' ? ' active' : '')} role="tab" data-tab="sunday" aria-selected={shown ? tab === 'sunday' : undefined} aria-controls={shown ? 'fm-p-sunday' : undefined}>{TABS.sunday.short}{shown && cur === 'sunday' ? <i className="fm-dot" title="Today" /> : null}</button>
            </div>
            <div className="fm-bar-r">
              <button type="button" className="gi-key" data-pick="" onClick={onClick}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6" />
                </svg>
                My characters
                <b className="fm-n" id="fmPickN" hidden={!(shown && my.size)}>{shown ? my.size : null}</b>
              </button>
              {' '}
              <div className="gi-tray gi-tray--sm" id="fmServer" role="tablist" aria-label="Server">
                <button {...srv('asia')} role="tab">Asia</button>
                {' '}
                <button {...srv('america')} role="tab">NA</button>
                {' '}
                <button {...srv('europe')} role="tab">EU</button>
              </div>
            </div>
          </div>
          {/* Tomorrow: one line, so nobody spends resin on something that opens anyway tomorrow. A click opens that day. */}
          {' '}
          <button type="button" className="gi-box fm-tmr" id="fmTmr" hidden={!wait && !shown} data-gk-show="" data-go={shown ? tt : undefined} onClick={onClick}>
            {wait ? GK4 : shown ? <>
              <span className="fm-tmr-h"><span className="gi-label">Tomorrow</span><b>{DAY[tw]}</b></span>
              <span className="fm-tmr-books">{tt === 'sunday' ? <span className="fm-tmr-all">Every domain opens.</span> : tb.map(b => <span key={b.series}><Tile icon={b.icon} rarity={1} name={b.series} />{b.series}</span>)}</span>
              {my.size ? <span className="fm-tmr-mine"><b>{myTmr}</b> of yours</span> : null}
              <span className="fm-tmr-in">in <b data-reset="">{resetTxt}</b>{ARROW}</span>
            </> : null}
          </button>
          {' '}
          {/* No characters picked yet: the invitation. Gone once anyone is picked. */}
          <div className="gi-box fm-cta" id="fmCta" hidden={!wait && !(shown && !my.size)} data-gk-show="" onClick={onClick}>
            <div className="fm-cta-copy">
              <b>Make it yours</b>
              {' '}
              <p>Pick the characters you're building and this page lights up what you can farm for them, today and all week. Or tap any face below.</p>
            </div>
            <div className="fm-cta-keys">
              <button type="button" className="gi-key gi-key--red" data-pick="">Pick characters</button>
              {' '}
              <button type="button" className="gi-key" data-pick="uid">Import from UID</button>
            </div>
          </div>
          {/* THE DOMAINS: one panel per tab, all in the same grid cell, so switching never moves the page.
               Each panel = "your farm" (when characters are picked) + one card per nation. genshin-farm.js. */}
          <section className="fm-today" id="today" aria-label="Domains">
            <div className="fm-panels" id="fmPanels" ref={panels} onClick={onClick}>
              {wait ? GK5 : shown ? Object.keys(TABS).map(panel) : <p className="gi-box gi-empty">Couldn’t load the domain schedule right now. Try again in a minute.</p>}
            </div>
          </section>
          {/* THE WEEK: every nation's book and material per day group, today's column lit. A cell opens its day above. */}
          <section className="gi-sec" id="week" aria-labelledby="fmWeekT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="fmWeekT">
                  The{' '}
                  <em>week.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Each column is a day. Tap any box and Klee opens that day at the top!</span>
              </p>
            </div>
            <div className="gi-box fm-week-box">
              <div className="fm-week" id="fmWeek" onClick={onClick}>
                {wait ? GK6 : shown ? week() : null}
              </div>
            </div>
          </section>
          {/* HOW DOMAINS WORK: static, hand-written (Oct 24 2026). Adrian to fact-check every line. */}
          <section className="gi-sec" id="how" aria-labelledby="fmHowT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="fmHowT">
                  How domains{' '}
                  <em>work.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Resin is precious! Klee read these rules first so you don't waste any.</span>
              </p>
            </div>
            <div className="gi-tips">
              <ul className="gi-box">
                <li>
                  <b>Sunday opens every domain</b>
                  <p>Every talent book and weapon material, from every nation, can be farmed on Sundays.</p>
                </li>
                <li>
                  <b>The schedule runs twice a week</b>
                  <p>Thursday repeats Monday, Friday repeats Tuesday and Saturday repeats Wednesday. Miss a day and it's back in three.</p>
                </li>
                <li>
                  <b>Domains rotate at 04:00 server time</b>
                  <p>The same daily reset as commissions, so Asia, America and Europe flip at different hours. Pick your server above.</p>
                </li>
                <li>
                  <b>One run costs 20 Original Resin</b>
                  <p>A Condensed Resin claims two runs' rewards at once, which saves time, not resin.</p>
                </li>
                <li>
                  <b>Three of a tier craft one of the next</b>
                  <p>3 Teachings make a Guide and 3 Guides make a Philosophies at an Alchemy Bench, for Mora. Weapon materials work the same way.</p>
                </li>
                <li>
                  <b>Purple books need a higher domain level</b>
                  <p>Philosophies and the gold weapon materials only drop from a domain's top levels, which unlock with Adventure Rank.</p>
                </li>
              </ul>
            </div>
          </section>
          {/* My characters picker: search, element tray, UID import (GI.lookup + /api/genshin). Saved in
               localStorage gi-farm-mine (character ids). Never leaves the browser except the UID you import. */}
          <dialog ref={dlg} className="fm-dlg" id="fmDlg" aria-labelledby="fmDlgT" onClick={e => e.target === dlg.current && dlg.current!.close()}>
            <div className="gi-box fm-dlg-box">
              <header className="fm-dlg-head">
                <span className="fm-dlg-ttl">
                  <b id="fmDlgT">My characters</b>
                  <span id="fmDlgN">{picked && my.size ? `${my.size} picked` : 'None picked'}</span>
                </span>
                {' '}
                <button type="button" className="gi-key fm-sq" id="fmDlgClose" aria-label="Close" onClick={() => dlg.current!.close()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </header>
              <div className="fm-dlg-uid">
                <form className="gi-look-form" id="fmUidForm" autoComplete="off" noValidate onSubmit={lk.onSubmit}>
                  <label className="gi-uid">
                    <span className="gi-vh">Player UID</span>
                    {' '}
                    <input ref={uidIn} {...lk.input} type="text" id="fmUid" inputMode="numeric" maxLength={10} placeholder="Import from UID, e.g. 800123456" spellCheck="false" />
                    {' '}
                    <span className="gi-uid-server">{lk.chip}</span>
                  </label>
                  {' '}
                  <button type="submit" className="gi-key">Import</button>
                </form>
                <p className={'gi-look-status' + (lk.msg.warn ? ' is-warn' : '')}>{lk.msg.text}</p>
              </div>
              <div className="fm-dlg-tools">
                <label className="lb-search fm-find" htmlFor="fmQ">
                  <span className="gi-vh">Find a character</span>
                  {' '}
                  <input ref={qIn} value={q} onChange={e => setQ(e.target.value)} id="fmQ" className="lb-search-input" type="search" placeholder="Find a character" autoComplete="off" spellCheck="false" />
                  {' '}
                  <span className="lb-search-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                      <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </span>
                </label>
                {' '}
                <div className="gi-tray gi-tray--sm fm-els" id="fmEls" role="group" aria-label="Element">
                  {['', ...Object.keys(EL)].map(e => <button key={e} type="button" className={'gi-tab' + (e === el ? ' active' : '')} data-el={e} aria-pressed={e === el} onClick={() => setEl(e)}>{e ? <img src={elIcon(e.toLowerCase())} alt={e} title={e} /> : 'All'}</button>)}
                </div>
              </div>
              <div className="fm-dlg-grid" id="fmDlgGrid">
                {!picked ? null : pickList.length ? pickList.map(c => <button key={c.id} type="button" className={'fm-pc' + (my.has(c.id) ? ' is-on' : '')} data-id={c.id} aria-pressed={my.has(c.id)} onClick={() => toggle(c.id)}><Tile icon={c.icon} rarity={c.rarity} name={c.name} /><span>{c.name}</span></button>)
                  : <p className="gi-empty">No character matches.</p>}
              </div>
              <footer className="fm-dlg-foot">
                <button type="button" className="gi-key" id="fmDlgClear" onClick={() => save(new Set())}>Clear all</button>
                {' '}
                <button type="button" className="gi-key gi-key--red" id="fmDlgDone" onClick={() => dlg.current!.close()}>Done</button>
              </footer>
            </div>
          </dialog>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the note under it and genshin-farm.js. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="fmQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="fmQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee checks the domains every morning! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why doesn’t “today” match my clock?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The game day starts at 04:00 server time, not at midnight where you live. Pick your server (Asia, NA or EU) and the page follows its day.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where are my characters saved?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Only in this browser. Nothing is sent anywhere, except the UID you type when you import, which is used to read that profile’s showcase.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why isn’t the Traveler listed?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The Traveler uses a different talent book for each element, so there’s no single day to show them on.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/weapons.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Which weapons are listed under a material?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The ones whose ascension uses it, strongest first. Open the Weapons page for every weapon’s full material list.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/farm">
            <a className="gi-box gi-card" href="/genshin-impact/weapons">
              <div>
                <b>All weapons</b>
                <p>Every weapon's ascension materials and the days their domain opens.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/characters">
              <div>
                <b>All characters</b>
                <p>Every playable character, by nation or newest first.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">"Today" follows the server you pick: the game day starts at 04:00 server time. Weapons listed under a material are the ones whose ascension uses it; the Traveler uses a different book per element and isn't listed.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Domain schedule, materials and who uses them: Project Amber (gi.yatta.moe). Checked every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>Saturday</b>
    on Asia
  </li>
  <li data-gk="" inert>
    <b>8</b>
    talent books
  </li>
  <li data-gk="" inert>
    <b>8</b>
    weapon materials
  </li>
  <li data-gk="" inert>
    Rotates in{' '}
    <b data-reset="">14:15:58</b>
  </li>
</>
);
const GK2 = (
<>
  <svg viewBox="0 0 220 220" data-gk="" {...{ inert: true }} />
</>
);
const GK3 = (
<>
  <span>It's Saturday on Asia: 8 talent books are open. Pick your characters and Klee shows who needs them!</span>
</>
);
const GK4 = (
<>
  <span className="fm-tmr-h" data-gk="" inert>
    <span className="gi-label">Tomorrow</span>
    <b>Sunday</b>
  </span>
  <span className="fm-tmr-books" data-gk="" inert>
    <span className="fm-tmr-all">Every domain opens.</span>
  </span>
  <span className="fm-tmr-in" data-gk="" inert>
    in{' '}
    <b data-reset="">14:15:58</b>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
  </span>
</>
);
const GK5 = (
<>
  <div className="fm-panel" role="tabpanel" data-tab="monday" aria-hidden="true" data-gk="" inert />
  <div className="fm-panel" role="tabpanel" data-tab="tuesday" aria-hidden="true" data-gk="" inert />
  <div className="fm-panel" role="tabpanel" data-tab="wednesday" data-gk="" inert>
    <div className="fm-grid">
      <article className="gi-box fm-card">
        <header className="fm-card-head" style={{ "--img": "none" } as React.CSSProperties}>
          <img width="28" height="28" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <h3>Mondstadt</h3>
        </header>
        <div className="fm-card-body">
          <div className="fm-mat">
            <div className="fm-tiers">
              <span className="gi-tile r2">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r3">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r4">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
            </div>
            <span className="gi-label">Talent book</span>
            <b>Ballad</b>
            <small>Realm of Slumber · 9 characters</small>
            <div className="fm-faces">
              <button type="button" className="fm-face" data-id="10000038" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000123" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000022" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000115" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000031" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000015" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000006" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000080" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000045" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
            </div>
          </div>
          <div className="fm-mat">
            <div className="fm-tiers">
              <span className="gi-tile r2">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r3">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r4">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r5">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
            </div>
            <span className="gi-label">Weapon material</span>
            <b>Fetters of the Dandelion Gladiator</b>
            <small>Ruins of Thirsting Capital · 24 weapons</small>
            <div className="fm-weps">
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <button type="button" className="fm-more" data-weps="wednesday|Mondstadt" aria-expanded="false">+13</button>
            </div>
          </div>
        </div>
      </article>
      <article className="gi-box fm-card">
        <header className="fm-card-head" style={{ "--img": "none" } as React.CSSProperties}>
          <img width="28" height="28" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <h3>Liyue</h3>
        </header>
        <div className="fm-card-body">
          <div className="fm-mat">
            <div className="fm-tiers">
              <span className="gi-tile r2">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r3">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r4">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
            </div>
            <span className="gi-label">Talent book</span>
            <b>Gold</b>
            <small>Circle of Embers · 8 characters</small>
            <div className="fm-faces">
              <button type="button" className="fm-face" data-id="10000082" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000093" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000030" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000126" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000024" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000025" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000044" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000048" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
            </div>
          </div>
          <div className="fm-mat">
            <div className="fm-tiers">
              <span className="gi-tile r2">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r3">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r4">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r5">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
            </div>
            <span className="gi-label">Weapon material</span>
            <b>Grain of Aerosiderite</b>
            <small>Trial Grounds of Thunder · 19 weapons</small>
            <div className="fm-weps">
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <button type="button" className="fm-more" data-weps="wednesday|Liyue" aria-expanded="false">+8</button>
            </div>
          </div>
        </div>
      </article>
      <article className="gi-box fm-card">
        <header className="fm-card-head" style={{ "--img": "none" } as React.CSSProperties}>
          <img width="28" height="28" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <h3>Inazuma</h3>
        </header>
        <div className="fm-card-body">
          <div className="fm-mat">
            <div className="fm-tiers">
              <span className="gi-tile r2">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r3">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r4">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
            </div>
            <span className="gi-label">Talent book</span>
            <b>Light</b>
            <small>Vine-Infested Ruins · 5 characters</small>
            <div className="fm-faces">
              <button type="button" className="fm-face" data-id="10000094" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000052" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000058" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000055" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000053" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
            </div>
          </div>
          <div className="fm-mat">
            <div className="fm-tiers">
              <span className="gi-tile r2">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r3">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r4">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r5">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
            </div>
            <span className="gi-label">Weapon material</span>
            <b>Mask of the Wicked Lieutenant</b>
            <small>Sand Burial · 8 weapons</small>
            <div className="fm-weps">
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </article>
      <article className="gi-box fm-card">
        <header className="fm-card-head" style={{ "--img": "none" } as React.CSSProperties}>
          <img width="28" height="28" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <h3>Sumeru</h3>
        </header>
        <div className="fm-card-body">
          <div className="fm-mat">
            <div className="fm-tiers">
              <span className="gi-tile r2">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r3">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r4">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
            </div>
            <span className="gi-label">Talent book</span>
            <b>Praxis</b>
            <small>Basket of Discipline · 5 characters</small>
            <div className="fm-faces">
              <button type="button" className="fm-face" data-id="10000079" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000070" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000075" aria-pressed="false">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000067" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
              <button type="button" className="fm-face" data-id="10000097" aria-pressed="false">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </button>
            </div>
          </div>
          <div className="fm-mat">
            <div className="fm-tiers">
              <span className="gi-tile r2">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r3">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r4">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
              <i className="fm-chev" aria-hidden="true" />
              <span className="gi-tile r5">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
              </span>
            </div>
            <span className="gi-label">Weapon material</span>
            <b>Echo of Scorching Might</b>
            <small>Leading Karma · 7 weapons</small>
            <div className="fm-weps">
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r5">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
              <a className="fm-wpn">
                <span className="gi-tile r4">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</>
);
const GK6 = (
<>
  <div className="fm-wk-corner" data-gk="" inert />
  <button type="button" className="fm-wk-day" data-go="monday" data-gk="" inert>
    <b>Mon · Thu</b>
  </button>
  <button type="button" className="fm-wk-day" data-go="tuesday" data-gk="" inert>
    <b>Tue · Fri</b>
  </button>
  <button type="button" className="fm-wk-day is-today" data-go="wednesday" data-gk="" inert>
    <b>Wed · Sat</b>
    <span className="fm-now">Today</span>
  </button>
  <div className="fm-wk-nat" data-gk="" inert>
    <img width="22" height="22" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Mondstadt</span>
  </div>
  <button type="button" className="fm-wk-cell" data-go="monday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Freedom</b>
        <small>8 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Tile of Decarabian's Tower</small>
      </span>
    </span>
  </button>
  <button type="button" className="fm-wk-cell" data-go="tuesday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Resistance</b>
        <small>9 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Boreal Wolf's Milk Tooth</small>
      </span>
    </span>
  </button>
  <button type="button" className="fm-wk-cell is-today" data-go="wednesday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Ballad</b>
        <small>9 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Fetters of the Dandelion Gladiator</small>
      </span>
    </span>
  </button>
  <div className="fm-wk-nat" data-gk="" inert>
    <img width="22" height="22" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Liyue</span>
  </div>
  <button type="button" className="fm-wk-cell" data-go="monday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Prosperity</b>
        <small>7 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Luminous Sands from Guyun</small>
      </span>
    </span>
  </button>
  <button type="button" className="fm-wk-cell" data-go="tuesday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Diligence</b>
        <small>8 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Mist Veiled Lead Elixir</small>
      </span>
    </span>
  </button>
  <button type="button" className="fm-wk-cell is-today" data-go="wednesday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Gold</b>
        <small>8 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Grain of Aerosiderite</small>
      </span>
    </span>
  </button>
  <div className="fm-wk-nat" data-gk="" inert>
    <img width="22" height="22" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Inazuma</span>
  </div>
  <button type="button" className="fm-wk-cell" data-go="monday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Transience</b>
        <small>6 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Coral Branch of a Distant Sea</small>
      </span>
    </span>
  </button>
  <button type="button" className="fm-wk-cell" data-go="tuesday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Elegance</b>
        <small>5 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Narukami's Wisdom</small>
      </span>
    </span>
  </button>
  <button type="button" className="fm-wk-cell is-today" data-go="wednesday" data-gk="" inert>
    <span className="fm-wk-mat">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <b>Light</b>
        <small>5 characters</small>
      </span>
    </span>
    {' '}
    <span className="fm-wk-mat fm-wk-mat--w">
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span>
        <small>Mask of the Wicked Lieutenant</small>
      </span>
    </span>
  </button>
</>
);
