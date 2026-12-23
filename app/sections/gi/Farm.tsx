// /genshin-impact/farm: the daily domains on one board. Day tabs (today on the picked server, ?day= in the address), your
// characters on top, a row per nation (its talent book, who needs it, its weapon material and weapons), the week as a
// table, and "My characters" (character ids in localStorage gi-farm-mine, picked in a dialog or read from a UID).
// Data: the feed's `farm` + /genshin-weapons.json (each weapon's forge = [day group, city, domain]).
// Thursday / Friday / Saturday repeat Monday / Tuesday / Wednesday; Sunday opens every domain.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Fragment, useEffect, useRef, useState } from 'react';
import { EL, NATIONS, SERVERS, api, elIcon, feed as getFeed, json, nextReset, pad, parts, u, useNow, useServer, type Feed, type FeedChar, type Nation } from './core';
import { Head, More, Tile, useLookup, useSrv } from './parts';
import { GiMain } from './skeleton';
import './farm.css';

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

export function Farm() {
  const [data, setData] = useState<Feed | null | false>(null);
  const [W, setW] = useState<Record<string, Wep[]> | null>(null);
  const [ready, setReady] = useState(false);
  const [mine, setMine] = useState<Set<number>>(() => new Set());
  const [tab, setTabS] = useState('');
  const [openWeps, setOpenWeps] = useState<Set<string>>(() => new Set());
  const [el, setEl] = useState('');
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState(false); // the picker grid is drawn once it's first opened
  const dlg = useRef<HTMLDialogElement>(null);
  const qIn = useRef<HTMLInputElement>(null);
  const uidIn = useRef<HTMLInputElement>(null);
  const days = useRef<HTMLDivElement>(null);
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
    const f = x.closest('.fdb-face') as HTMLElement | null;
    if (f) return toggle(+f.dataset.id!);
    const more = x.closest('[data-weps]') as HTMLElement | null;
    if (more) {
      const k = more.dataset.weps!;
      const s = new Set(openWeps);
      if (s.has(k)) s.delete(k); else s.add(k);
      return setOpenWeps(s);
    }
  };
  const onDaysKey = (e: React.KeyboardEvent) => {
    const keys = Object.keys(TABS);
    const i = keys.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0);
    if (i === keys.indexOf(tab) || i < 0 || i >= keys.length) return;
    setTab(keys[i]);
    days.current!.querySelector<HTMLElement>(`[data-tab="${keys[i]}"]`)!.focus();
  };

  // ---- pieces ----
  type User = ReturnType<typeof users>[number];
  const mineFirst = (us: User[]) => [...us].sort((a, b) => +isMine(b.name) - +isMine(a.name));
  const face = (x: User) => (
    <button key={x.name} type="button" className="fdb-face" data-id={byName[x.name].id} aria-pressed={isMine(x.name)}><Tile icon={x.icon} rarity={x.rarity} name={x.name} /></button>
  );
  /** One day of one nation: its book and who needs it, its weapon material and (opened) the weapons it's for. */
  const row = (n: Nation, g: string, first: boolean, day?: string) => {
    const b = F![g].books.find(x => x.city === n.name);
    const m = F![g].weapons.find(x => x.city === n.name);
    if (!b && !m) return null;
    const key = g + '|' + n.name;
    const weps = (m && W && W[key]) || [];
    const open = openWeps.has(key);
    return (
      <li key={key} className={'fdb-row' + (first ? ' is-nat' : '')}>
        <span className="fdb-nat">{first ? <><img src={natIcon(n)} alt="" width="24" height="24" />{n.name}</> : null}</span>
        {b ? <span className="fdb-mat"><Tile icon={b.icon} rarity={4} name="" /><span><b>{b.series}</b><small>{day || b.domain}</small></span></span> : <span />}
        <span className="fdb-faces">{b ? mineFirst(users(b)).map(face) : null}</span>
        {m ? (
          <span className="fdb-mat"><Tile icon={m.icon} rarity={5} name="" /><span><b>{m.name}</b>
            {weps.length ? <button type="button" data-weps={key} aria-expanded={open}>{plural(weps.length, 'weapon')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></button> : <small>{m.domain}</small>}</span></span>
        ) : null}
        {open ? <ul className="fdb-weps">{weps.map(w => <li key={w.name}><a href={'/genshin-impact/weapons?w=' + slug(w.name)}><Tile icon={w.icon} rarity={w.rarity} name="" />{w.name}</a></li>)}</ul> : null}
      </li>
    );
  };
  const board = (k: string) => (
    <ul className="fdb-list" key={k} id="fmBoard" role="tabpanel" data-tab={k}>
      {NATIONS.map(n => (k === 'sunday' ? GROUPS : [k]).map((g, i) => row(n, g, !i, k === 'sunday' ? TABS[g].short : undefined)))}
    </ul>
  );
  /** Your characters: who can farm on the open tab, and which day the others go. */
  const mineBox = (k: string) => {
    if (!my.size || !F || !k) return (
      <div className="fdb-mine">
        <p><b>Farming for someone?</b>Pick the characters you're building and see their books first, today and all week.</p>
        <div className="fdb-keys"><button type="button" className="gi-key gi-key--red" data-pick="">Pick characters</button><button type="button" className="gi-key" data-pick="uid">Import from UID</button></div>
      </div>
    );
    const open = k === 'sunday' ? GROUPS : [k];
    const yes = open.flatMap(g => F[g].books.map(b => ({ b, mm: users(b).filter(x => isMine(x.name)) }))).filter(x => x.mm.length);
    const later = GROUPS.filter(g => !open.includes(g)).map(g => ({ g, mm: chars.filter(c => my.has(c.id) && bookOf[c.name].g === g) })).filter(x => x.mm.length);
    const n = yes.reduce((a, x) => a + x.mm.length, 0);
    const when = k === cur ? 'today' : 'on ' + TABS[k].days.map(d => DAY[d]).join(' and ');
    return (
      <div className="fdb-mine">
        <p><b>{n ? `${n} of your ${plural(my.size, 'character')} can farm ${when}` : `None of your characters farm ${when}`}</b>{n ? null : 'A good day for artifacts or weapon materials.'}</p>
        <div className="fdb-keys"><button type="button" className="gi-key" data-pick="">Edit characters</button></div>
        {yes.length ? <ul>{yes.map(({ b, mm }) => <li key={b.series}><span className="fdb-faces">{mm.map(face)}</span><b>{b.series}<small>{b.city}</small></b></li>)}</ul> : null}
        {later.length ? <ul>{later.map(({ g, mm }) => (
          <li key={g}><button type="button" data-go={g}>{TABS[g].short}<span className="fdb-faces">{mm.map(c => <Tile key={c.id} icon={c.icon} rarity={c.rarity} name={c.name} />)}</span></button></li>))}</ul> : null}
      </div>
    );
  };
  const week = () => <>
    <span className="fdb-corner" />
    {GROUPS.map(g => <button key={g} type="button" className={'fdb-day' + (g === cur ? ' is-today' : '')} data-go={g}>{TABS[g].short}{g === cur ? <em>Today</em> : null}</button>)}
    {NATIONS.filter(n => GROUPS.some(g => F![g].books.some(b => b.city === n.name))).map(n => (
      <Fragment key={n.key}>
        <span className="fdb-nat"><img src={natIcon(n)} alt="" width="24" height="24" />{n.name}</span>
        {GROUPS.map(g => {
          const b = F![g].books.find(x => x.city === n.name);
          const m = F![g].weapons.find(x => x.city === n.name);
          const mm = b ? users(b).filter(x => isMine(x.name)).length : 0;
          return (
            <button key={g} type="button" className={'fdb-cell' + (g === cur ? ' is-today' : '')} data-go={g}>
              {b ? <span className="fdb-mat"><Tile icon={b.icon} rarity={4} name="" /><span><b>{b.series}{mm ? <small>{mm} of yours</small> : null}</b></span></span> : null}
              {m ? <span className="fdb-mat fdb-mat--w"><Tile icon={m.icon} rarity={5} name="" /><span><small>{m.name}</small></span></span> : null}
            </button>
          );
        })}
      </Fragment>
    ))}
    <button type="button" className="fdb-sun" data-go="sunday"><b>Sunday</b>Every domain is open.</button>
  </>;

  const wait = data === null || !ready;
  const shown = !wait && !!F;
  const pickList = chars.filter(c => (!el || c.element === el) && (!q.trim() || c.name.toLowerCase().includes(q.trim().toLowerCase())));

  return (
    <div className="coc-content">
      <GiMain className={'gi gi--klee fdb' + (shown && my.size ? ' has-mine' : '')}>
        <div className="gi-frame">
          <Head title="Daily domains" art="/images/genshin/art/floating-city.webp">Which talent books and weapon materials you can farm today, and who needs them.</Head>
          <section className="gi-sec fdb-first" id="today" aria-labelledby="fmTodayT" ref={days} onClick={onClick}>
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="fmTodayT">
                  Open{' '}
                  <em>{!shown || tab === cur ? 'today.' : `on ${TABS[tab]?.short.replace(' · ', ' and ')}.`}</em>
                </h2>
                <p className="mch-sec-sub">{shown ? <>It's {DAY[wd]} on the {SERVER[server]} server. The domains change in <b data-reset="">{resetTxt}</b>.</> : wait ? <span data-gk="" inert>It's Tuesday on the Asia server. The domains change in 05:26:24.</span> : null}</p>
              </div>
              <div className="gi-acts">
                <div className="gi-tray gi-tray--sm" id="fmServer" role="tablist" aria-label="Server">
                  <button {...srv('asia')} role="tab">Asia</button>
                  {' '}
                  <button {...srv('america')} role="tab">NA</button>
                  {' '}
                  <button {...srv('europe')} role="tab">EU</button>
                </div>
              </div>
            </header>
            {data === false ? <p className="gi-box gi-empty">Couldn’t load the domain schedule right now. Try again in a minute.</p> : <>
              <div className="gi-tray fdb-days" id="fmDays" role="tablist" aria-label="Domain days" onKeyDown={onDaysKey}>
                {Object.keys(TABS).map(k => {
                  const on = shown && tab === k;
                  return <button key={k} type="button" className={'gi-tab' + (on ? ' active' : '')} role="tab" data-tab={k} aria-selected={on} aria-controls="fmBoard" tabIndex={on || !shown ? 0 : -1}>{TABS[k].short}{shown && cur === k ? <em>Today</em> : null}</button>;
                })}
              </div>
              <div className="gi-sheet" data-gk={wait ? '' : undefined} inert={wait}>
                {mineBox(tab)}
                <div className="fdb-top" aria-hidden="true"><span>Nation</span><span>Talent book</span><span>Who needs it</span><span>Weapon material</span></div>
                {shown && tab ? board(tab) : <ul>{NATIONS.map(n => (
                  <li key={n.key} className="fdb-row is-nat"><span className="fdb-nat"><img src={natIcon(n)} alt="" width="24" height="24" />{n.name}</span>
                    <span className="fdb-mat"><span className="gi-tile r4" /><span><b>Resistance</b><small>Frozen Abyss</small></span></span>
                    <span className="fdb-faces">{[0, 1, 2, 3, 4].map(i => <span key={i} className="gi-tile r5" />)}</span>
                    <span className="fdb-mat"><span className="gi-tile r5" /><span><b>Boreal Wolf's Milk Tooth</b><small>26 weapons</small></span></span></li>))}</ul>}
              </div>
            </>}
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
                <span>Looking for one book? Find its day here, then tap it and Klee shows you everything!</span>
              </p>
            </div>
            <div className="gi-sheet">
              <div className="fdb-week" id="fmWeek" onClick={onClick}>
                {shown ? week() : null}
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
                    <input ref={uidIn} {...lk.input} type="text" id="fmUid" inputMode="numeric" maxLength={10} placeholder="UID, e.g. 800123456" spellCheck="false" />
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

