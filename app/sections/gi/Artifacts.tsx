// /genshin-impact/artifacts (ported from genshin-artifacts.js). Data: genshin-artifacts.json (sets + the wiki's
// domains/versions), genshin-artifact-picks.json (Best for, written by hand) and the feed's characters (faces).
// Square tiles like the in-game inventory; a tile opens the Inspect panel (?s=<slug>). Every choice is kept in
// the address (?sort=az&stat=cryo&region=liyue&rarity=5&q=).
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { EL, NATIONS, charHref, elIcon, feed as getFeed, json, sheetDrag, track, type FeedChar } from './core';
import { More, SI } from './parts';
import { GiMain } from './skeleton';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Set_ = any;
const STARS = (n: number) => '★'.repeat(n);
const ELS = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo'];
// The 2-piece filter's order, and the icon each chip wears (elements: their emblem).
const STATS = [...ELS, 'Physical', 'ATK', 'HP', 'DEF', 'CRIT Rate', 'Elemental Mastery', 'Energy Recharge', 'Healing', 'Shield', 'Attack DMG', 'Skill DMG', 'Burst DMG', 'Resistance', 'Nightsoul', 'Other'];
const SHORT: Record<string, string> = { 'Elemental Mastery': 'EM', 'Energy Recharge': 'ER', 'CRIT Rate': 'CRIT' };
const STAT_ICON: Record<string, string> = { ATK: 'atk', HP: 'hp', DEF: 'def', 'CRIT Rate': 'cr', 'Elemental Mastery': 'em', 'Energy Recharge': 'er', Physical: 'phys' };
const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const StatMark = ({ t }: { t: string }) => (ELS.includes(t) ? <img src={elIcon(t.toLowerCase())} alt="" width="16" height="16" />
  : SI[STAT_ICON[t]] ? <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" dangerouslySetInnerHTML={{ __html: SI[STAT_ICON[t]] }} /> : null);
/** yatta marks key words as [[word]]: bold them; new lines break. */
export function Rich({ t }: { t: string }) {
  return <>{String(t).split('\n').map((line, i) => <Fragment key={i}>{i ? <br /> : null}{line.split(/\[\[(.*?)\]\]/).map((x, j) => (j % 2 ? <b key={j}>{x}</b> : x))}</Fragment>)}</>;
}
const plain = (t: string) => String(t || '').replace(/\[\[|\]\]/g, '');
const top = (s: Set_) => Math.max(...s.rarity) as number;
const regionOf = (s: Set_) => (s.domain ? s.domain.region : '');
const nation = (name: string) => NATIONS.find(n => n.name === name);
interface St { sort: string; stat: string; region: string; rarity: string; q: string }
interface Data { sets: Set_[]; picks: Record<string, string[]>; faces: Record<string, FeedChar>; newest: string }

function Tile({ s, open }: { s: Set_; open: (slug: string) => void }) {
  const r = top(s);
  const el = ELS.includes(s.tag) ? ({ '--af-el': EL[s.tag] } as CSSProperties) : undefined;
  return (
    <button type="button" className={`af-tile r${r}${el ? ' has-el' : ''}`} data-s={s.slug} style={el} aria-label={`${s.name}, ${r}-star`} onClick={() => open(s.slug)}>
      <span className="af-tile-art"><img src={s.pieces[0].art} alt="" loading="lazy" decoding="async" width="256" height="256" /></span>{' '}
      <span className="af-tile-tag"><StatMark t={s.tag} />{SHORT[s.tag] || s.tag}</span>{' '}
      {s.new ? <><i className="af-new">New</i>{' '}</> : null}
      <span className="af-tile-foot"><b>{s.name}</b><span className="af-tile-pcs" aria-hidden="true">{s.pieces.slice(1).map((p: Set_, i: number) => <img key={i} src={p.art} alt="" loading="lazy" decoding="async" width="40" height="40" />)}</span></span>
    </button>
  );
}

function match(s: Set_, st: St, picks: Data['picks']) {
  if (st.stat && key(s.tag) !== st.stat) return false;
  if (st.region && key(regionOf(s) || 'elsewhere') !== st.region) return false;
  if (st.rarity && String(top(s)) !== st.rarity) return false;
  if (st.q) {
    const q = st.q.toLowerCase();
    const hay = [s.name, ...s.pieces.map((p: Set_) => p.name), ...s.bonus.map((b: Set_) => plain(b[1])), ...(picks[s.slug] || []), regionOf(s), s.domain ? s.domain.name : ''].join(' ').toLowerCase();
    if (!q.split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return true;
}

/** INSPECT: the stage (picked piece + five slots) | bonuses, best for, where to farm. */
function Inspect({ s, piece, setPiece, D, open }: { s: Set_; piece: number; setPiece: (i: number) => void; D: Data; open: (slug: string) => void }) {
  const r = top(s);
  const p = s.pieces[piece] || s.pieces[0];
  const pi = s.pieces.indexOf(p);
  const who = (D.picks[s.slug] || []).filter(n => D.faces[n]);
  const d = s.domain;
  const nat = d && nation(d.region);
  const pair = (s.pair || []).map((x: string) => D.sets.find(y => y.slug === x)).filter(Boolean);
  const other = s.from && s.from.length ? <ul className="af-from">{s.from.map((f: string, i: number) => <li key={i}>{f}</li>)}</ul> : null;
  return (
    <>
      <div className="af-stage">
        <div className="af-stage-art"><img src={p.art} alt="" width="256" height="256" /></div>
        <div className="af-slots-row" role="group" aria-label="Pieces">{s.pieces.map((x: Set_, i: number) => (
          <button key={i} type="button" className={'af-slot' + (i === pi ? ' is-on' : '')} data-piece={i} aria-pressed={i === pi} title={x.slot} onClick={() => setPiece(i)}><img src={x.art} alt={x.slot} width="64" height="64" /></button>
        ))}</div>
        <div className="af-piece">
          <span className="gi-label">{p.slot}</span>
          <b>{p.name}</b>
          {p.desc ? <p><Rich t={p.desc} /></p> : null}
        </div>
      </div>
      <div className="af-info">
        <h2 className="af-name" id="afDName">{s.name}</h2>
        <p className="af-meta"><span className="gi-rarity">{STARS(r)}</span>{s.rarity.length > 1 ? <span>{Math.min(...s.rarity)}★ to {r}★</span> : null}{s.version ? <span>Added in {s.version}</span> : null}<span className="af-tag"><StatMark t={s.tag} />{s.tag}</span></p>
        <section className="af-sec"><h3 className="af-h">Set bonus</h3>{s.bonus.map((b: Set_, i: number) => (
          <div key={i} className="af-bonus"><span className="af-bonus-n">{b[0]}<small>{b[0] === 1 ? 'piece' : 'pieces'}</small></span><p><Rich t={b[1]} /></p></div>
        ))}</section>
        {who.length ? <section className="af-sec"><h3 className="af-h">Best for</h3><div className="af-best">{who.map(n => (
          <a key={n} className="af-face" href={charHref(n)}><span className={'gi-tile r' + D.faces[n].rarity}><img src={D.faces[n].icon} alt="" loading="lazy" width="56" height="56" /></span><span>{n}</span></a>
        ))}</div></section> : null}
        <section className="af-sec"><h3 className="af-h">Where to farm</h3>
          {d ? <>
            <div className="af-dom" style={nat ? ({ '--af-dom': `url('/images/genshin/nation/${nat.key}.webp')` } as CSSProperties) : undefined}>
              <span className="af-dom-k">Domain of Blessing</span>
              <b className="af-dom-n">{d.name}</b>
              <span className="af-dom-m">{[d.area, d.region].filter(Boolean).join(' · ')}</span>
              <ul className="af-dom-f"><li>Open every day</li><li>20 Original Resin a run</li></ul>
            </div>
            {pair.length ? <div className="af-pair"><span className="gi-label">Drops alongside</span>{pair.map((x: Set_) => (
              <button key={x.slug} type="button" className={'af-mini r' + top(x)} data-s={x.slug} onClick={() => open(x.slug)}><img src={x.pieces[0].art} alt="" width="48" height="48" /><span>{x.name}</span></button>
            ))}</div> : null}
          </> : null}
          {other || (d ? null : <p className="af-none">No source listed yet.</p>)}
        </section>
      </div>
    </>
  );
}

const tray = (field: keyof St, values: { v: string; t: string; mark?: ReactNode }[], st: St, set: (p: Partial<St>) => void) => <>
  <button type="button" className={'gi-tab' + (st[field] === '' ? ' active' : '')} data-v="" onClick={() => set({ [field]: '' })}>All</button>
  {values.map(v => <button key={v.v} type="button" className={'gi-tab' + (st[field] === v.v ? ' active' : '')} data-v={v.v} onClick={() => set({ [field]: v.v })}>{v.mark || null}{v.t}</button>)}
</>;

export function Artifacts() {
  const [D, setD] = useState<Data | null | false>(null);
  const [st, setSt] = useState<St>({ sort: 'new', stat: '', region: '', rarity: '', q: '' });
  const [painted, setPainted] = useState(false); // the sort tray only lights up once the list has drawn
  const [moreOpen, setMoreOpen] = useState(false);
  const [openS, setOpenS] = useState<{ slug: string; piece: number } | null>(null);
  const [closing, setClosing] = useState(false);
  const [copied, setCopied] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const qIn = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const url = new URLSearchParams(location.search);
    const first: St = { sort: url.get('sort') === 'az' ? 'az' : 'new', stat: url.get('stat') || '', region: url.get('region') || '', rarity: url.get('rarity') || '', q: url.get('q') || '' };
    setSt(first);
    if (qIn.current) qIn.current.value = first.q;
    track(Promise.all([json<any>('/genshin-artifacts.json'), json<any>('/genshin-artifact-picks.json').catch(() => ({})), getFeed().catch(() => ({}) as any)])).then(([db, pk, f]) => {
      const sets = (db.sets || []).filter((s: Set_) => s.pieces && s.pieces.length);
      const faces: Record<string, FeedChar> = {};
      (f.characters || []).forEach((c: FeedChar) => (faces[c.name] = c));
      setD({ sets, picks: pk, faces, newest: (sets.find((s: Set_) => s.new) || {}).version || '' }); // the file is newest first
      setPainted(true);
      const s = url.get('s');
      if (s && sets.some((x: Set_) => x.slug === s)) setOpenS({ slug: s, piece: 0 });
    }, () => setD(false));
  }, []);
  const set = (p: Partial<St>) => setSt(x => ({ ...x, ...p }));
  const sets = D ? D.sets : [];
  const shown = D ? sets.filter(s => match(s, st, D.picks)) : [];
  if (st.sort === 'az') shown.sort((a, b) => a.name.localeCompare(b.name));
  // The address keeps every choice (and the open set).
  useEffect(() => {
    if (!D) return;
    const p = new URLSearchParams();
    if (st.sort !== 'new') p.set('sort', st.sort);
    for (const k of ['stat', 'region', 'rarity', 'q'] as const) if (st[k]) p.set(k, st[k]);
    if (openS) p.set('s', openS.slug);
    const qs = p.toString();
    history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  }, [D, st, openS]);
  const open = (slug: string) => {
    setOpenS({ slug, piece: 0 });
    setClosing(false);
  };
  // The dialog follows the open set: shown as a modal, focus to its body, scrolled to the top.
  useEffect(() => {
    const d = dlg.current;
    if (!d || !openS) return;
    if (!d.open) {
      d.showModal();
      body.current!.focus({ preventScroll: true });
    }
    body.current!.scrollTop = 0;
  }, [openS && openS.slug]); // eslint-disable-line react-hooks/exhaustive-deps
  const closeRef = useRef(() => {});
  const close = () => {
    const d = dlg.current!;
    if (!d.open || d.classList.contains('is-closing')) return;
    const done = () => {
      d.close();
      setClosing(false);
      setOpenS(null);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    d.classList.add('is-closing');
    setClosing(true);
    setTimeout(done, 200);
  };
  closeRef.current = close;
  // Phones: the sheet's grip / header drag down to close, like the Weapons sheet.
  useEffect(() => sheetDrag(document.getElementById('afPanel')!, [document.getElementById('afGrip')!, document.getElementById('afDBar')!], body.current!, () => closeRef.current()), []);
  const step = (dd: number) => {
    const i = shown.findIndex(x => x.slug === (openS && openS.slug));
    if (i < 0 || shown.length < 2) return;
    open(shown[(i + dd + shown.length) % shown.length].slug);
  };
  const cur = openS && sets.find(x => x.slug === openS.slug);
  const idx = cur ? shown.indexOf(cur) : -1;
  const clearAll = () => {
    set({ stat: '', region: '', rarity: '', q: '' });
    if (qIn.current) qIn.current.value = '';
  };
  const nMore = (st.region ? 1 : 0) + (st.rarity ? 1 : 0);
  const copy = () => {
    if (!navigator.clipboard || !openS) return;
    navigator.clipboard.writeText(location.origin + location.pathname + '?s=' + openS.slug).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }, () => {});
  };
  const wait = D === null;
  const regions = D ? NATIONS.map(n => n.name).filter(n => sets.some(s => regionOf(s) === n)) : [];
  const extraRegions = D ? [...new Set<string>(sets.map(regionOf).filter((x: string) => x && !regions.includes(x)))] : [];
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee af">
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css). Its art is drawn here: one set's five pieces
               (Emblem of Severed Fate) on gold squares in an arc, like the five slots on a character's
               artifact screen (genshin-artifacts.css "HEADER SLOTS"). Static on purpose. */}
          <header className="gi-tb af-tb">
            <div className="gi-tb-art af-slots" aria-hidden="true">
              <span>
                <img src="/images/genshin/artifact/15020_4.webp" alt="" width="256" height="256" />
              </span>
              <span>
                <img src="/images/genshin/artifact/15020_2.webp" alt="" width="256" height="256" />
              </span>
              <span>
                <img src="/images/genshin/artifact/15020_5.webp" alt="" width="256" height="256" />
              </span>
              <span>
                <img src="/images/genshin/artifact/15020_1.webp" alt="" width="256" height="256" />
              </span>
              <span>
                <img src="/images/genshin/artifact/15020_3.webp" alt="" width="256" height="256" />
              </span>
            </div>
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/artifacts.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  All{' '}
                  <em>artifacts</em>
                </h1>
                <p className="gi-tb-desc">Every artifact set, newest first. Open one for its bonuses, all five pieces, who it suits and the domain that drops it.</p>
                <ul className="gi-tb-facts" id="afFacts">
                  {wait ? GK1 : D ? [
                    <><b>{sets.length}</b> sets</>,
                    <><b>{sets.filter(s => top(s) === 5).length}</b> go to 5★</>,
                    <><b>{new Set(sets.filter(s => s.domain).map(s => s.domain.name)).size}</b> domains</>,
                    D.newest ? <>Newest: <b>{D.newest}</b></> : null,
                  ].filter(Boolean).map((x, i) => <li key={i}>{x}</li>) : null}
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="afKlee">
                {wait ? GK2 : D ? `Klee found ${sets.length} artifact sets! ` + (D.newest ? `The newest came in ${/^\d/.test(D.newest) ? 'Version ' : ''}${D.newest}. ` : '') + 'Open one to see who it suits.' : "Klee couldn't find the artifacts. Try again in a bit!"}
              </span>
            </p>
          </div>
          {/* Sort + search, then the filters. Every choice is kept in the address
               (?sort=az&stat=cryo&region=liyue&rarity=5&q= and ?s=<set> for the open set). genshin-artifacts.js. */}
          <div className="gi-bar af-bar">
            <div className="gi-tray" id="afSort" role="group" aria-label="Sort">
              <button type="button" className={'gi-tab' + (painted && st.sort === 'new' ? ' active' : '')} data-v="new" onClick={() => set({ sort: 'new' })}>Newest</button>
              {' '}
              <button type="button" className={'gi-tab' + (painted && st.sort === 'az' ? ' active' : '')} data-v="az" onClick={() => set({ sort: 'az' })}>A–Z</button>
            </div>
            <div className="af-find-row">
              <label className="lb-search af-find" htmlFor="afQ">
                <span className="gi-vh">Find a set, piece, bonus or character</span>
                {' '}
                <input ref={qIn} onInput={e => set({ q: e.currentTarget.value.trim() })} id="afQ" className="lb-search-input" type="search" placeholder="Find a set, bonus or character" autoComplete="off" spellCheck="false" />
                {' '}
                <span className="lb-search-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </label>
              {' '}
              <button type="button" className="gi-key af-more-key" id="afMoreKey" aria-expanded={moreOpen} aria-controls="afMore" onClick={() => setMoreOpen(o => !o)}>
                <svg viewBox="0 0 24 24">
                  <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                  <circle cx="16" cy="7" r="2" />
                  <circle cx="10" cy="17" r="2" />
                </svg>
                Filters
                <b id="afMoreN" hidden={!painted || !nMore}>{painted ? nMore : null}</b>
              </button>
            </div>
          </div>
          <div className="af-filters">
            <div className="af-row">
              <span className="gi-label">2-piece</span>
              <div className="gi-tray gi-tray--sm" id="afStat" role="group" aria-label="2-piece bonus">
                {wait ? GK3 : D ? tray('stat', STATS.filter(t => sets.some(s => s.tag === t)).map(t => ({ v: key(t), t: SHORT[t] || t, mark: <StatMark t={t} /> })), st, set) : null}
              </div>
            </div>
            <div className={'af-more' + (moreOpen ? ' is-open' : '')} id="afMore">
              <div className="af-row">
                <span className="gi-label">Drops in</span>
                <div className="gi-tray gi-tray--sm" id="afRegion" role="group" aria-label="Where it drops">
                  {wait ? GK4 : D ? tray('region', [...regions, ...extraRegions].map(n => ({ v: key(n), t: n })).concat(sets.some(s => !s.domain) ? [{ v: 'elsewhere', t: 'Not a domain' }] : []), st, set) : null}
                </div>
              </div>
              <div className="af-row">
                <span className="gi-label">Rarity</span>
                <div className="gi-tray gi-tray--sm" id="afRarity" role="group" aria-label="Highest rarity">
                  {wait ? GK5 : D ? tray('rarity', [5, 4, 3].filter(r => sets.some(s => top(s) === r)).map(r => ({ v: String(r), t: r + '★ max' })), st, set) : null}
                </div>
              </div>
            </div>
            <p className="af-count">
              <span id="afCount" aria-live="polite">{D ? (shown.length === sets.length ? sets.length + ' sets' : shown.length + ' of ' + sets.length + ' sets') : null}</span>
              <button type="button" className="af-clear" id="afClear" hidden={!(st.stat || st.region || st.rarity || st.q)} onClick={clearAll}>Clear filters</button>
            </p>
          </div>
          <div className="af-grid" id="afGrid">
            {wait ? GK6 : D === false ? <p className="gi-box gi-empty">The artifact list didn’t load. Refresh to try again.</p>
              : shown.length ? shown.map(s => <Tile key={s.slug} s={s} open={open} />)
              : <p className="gi-box gi-empty">No set matches that. <button type="button" className="af-clear" data-clear onClick={clearAll}>Clear filters</button></p>}
          </div>
          {/* INSPECT (genshin-artifacts.css "INSPECT"): a <dialog> holding one panel, centred on desktop,
               a sheet from the bottom on phones. Left = the stage (the picked piece, big, with the five
               slots under it); right = bonuses, best for, where to farm. Only #afIn is swapped. */}
          <dialog ref={dlg} className={cur ? 'af-dlg r' + top(cur) + (closing ? ' is-closing' : '') : 'af-dlg'} id="afDlg" aria-labelledby="afDName" data-s={cur ? cur.slug : undefined}
            style={cur ? ({ '--af-el': ELS.includes(cur.tag) ? EL[cur.tag] : '' } as CSSProperties) : undefined}
            onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === dlg.current) close(); }}
            onKeyDown={e => { if ((e.target as Element).closest('input')) return; if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}>
            <div className="af-panel" id="afPanel">
              <div className="gi-grip" id="afGrip" aria-hidden="true" />
              <header className="af-d-bar" id="afDBar">
                <span className="af-d-ttl">
                  <b>Artifact set</b>
                  <span id="afDPos">{cur ? (idx >= 0 ? STARS(top(cur)) + ' · ' + (idx + 1) + ' of ' + shown.length : STARS(top(cur))) : null}</span>
                </span>
                {' '}
                <div className="af-d-keys">
                  <button type="button" className="gi-key af-sq" id="afDPrev" aria-label="Previous set" title="Previous (left arrow)" disabled={!!cur && (idx < 0 || shown.length < 2)} onClick={() => step(-1)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  {' '}
                  <button type="button" className="gi-key af-sq" id="afDNext" aria-label="Next set" title="Next (right arrow)" disabled={!!cur && (idx < 0 || shown.length < 2)} onClick={() => step(1)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  {' '}
                  <span className="af-d-sep" aria-hidden="true" />
                  {' '}
                  <button type="button" className={'gi-key af-d-copy' + (copied ? ' is-done' : '')} id="afDCopy" onClick={copy}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                    </svg>
                    <span>{copied ? 'Copied' : 'Copy link'}</span>
                  </button>
                  {' '}
                  <button type="button" className="gi-key af-sq" id="afDClose" aria-label="Close" onClick={close}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
              </header>
              <div ref={body} className="af-d-body" id="afDBody" tabIndex={-1} autoFocus>
                <div className="af-in" id="afIn">{cur && D ? <Inspect s={cur} piece={openS!.piece} setPiece={i => setOpenS({ slug: cur.slug, piece: i })} D={D} open={open} /> : null}</div>
              </div>
            </div>
          </dialog>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the note under it. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="afQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="afQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee keeps her shiniest artifacts in her backpack! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/farm.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When are artifact domains open?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Every day. Unlike talent and weapon materials, artifact domains have no day schedule, so farm the set you need whenever you like.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Is “Best for” the only right pick?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. It lists characters the set is a common pick for, not the only right answer: the best set changes with your team and the rest of your build.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/artifact-scorer.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">What does the Rarity filter mean?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The highest rarity a set comes in. Only 5★ sets reach the best main stats, so the lower ones are mostly for the early game.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When do new sets show up?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The list is checked for new sets every three hours from Project Amber. Where each set drops comes from the Genshin Impact Wiki.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/artifacts">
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
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/weapons">
              <div>
                <b>All weapons</b>
                <p>Every weapon's passive at R1 to R5, stats by level and ascension materials.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">Artifact domains are open every day. "Best for" lists characters the set is a common pick for, not the only right answer: it changes with your team and the rest of your build.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Set data and art: Project Amber (gi.yatta.moe). Where each set drops: the Genshin Impact Wiki (Fandom, CC BY-SA). Checked for new sets every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>63</b>
    {' '}sets
  </li>
  <li data-gk="" inert>
    <b>46</b>
    {' '}go to 5★
  </li>
  <li data-gk="" inert>
    <b>22</b>
    {' '}domains
  </li>
  <li data-gk="" inert>
    Newest:{' '}
    <b>7.0</b>
  </li>
</>
);
const GK2 = (
<>
  <span>Klee found 63 artifact sets! The newest came in Version 7.0. Open one to see who it suits.</span>
</>
);
const GK3 = (
<>
  <button type="button" className="gi-tab active" data-v="" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="pyro" data-gk="" inert>
    <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Pyro
  </button>
  <button type="button" className="gi-tab" data-v="hydro" data-gk="" inert>
    <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Hydro
  </button>
  <button type="button" className="gi-tab" data-v="anemo" data-gk="" inert>
    <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Anemo
  </button>
  <button type="button" className="gi-tab" data-v="electro" data-gk="" inert>
    <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Electro
  </button>
  <button type="button" className="gi-tab" data-v="dendro" data-gk="" inert>
    <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Dendro
  </button>
  <button type="button" className="gi-tab" data-v="cryo" data-gk="" inert>
    <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Cryo
  </button>
  <button type="button" className="gi-tab" data-v="geo" data-gk="" inert>
    <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Geo
  </button>
  <button type="button" className="gi-tab" data-v="physical" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
    Physical
  </button>
  <button type="button" className="gi-tab" data-v="atk" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
    ATK
  </button>
  <button type="button" className="gi-tab" data-v="hp" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
    HP
  </button>
  <button type="button" className="gi-tab" data-v="def" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
    DEF
  </button>
  <button type="button" className="gi-tab" data-v="crit-rate" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
    CRIT
  </button>
  <button type="button" className="gi-tab" data-v="elemental-mastery" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
    EM
  </button>
  <button type="button" className="gi-tab" data-v="energy-recharge" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
    ER
  </button>
  <button type="button" className="gi-tab" data-v="healing" data-gk="" inert>Healing</button>
  <button type="button" className="gi-tab" data-v="shield" data-gk="" inert>Shield</button>
  <button type="button" className="gi-tab" data-v="attack-dmg" data-gk="" inert>Attack DMG</button>
  <button type="button" className="gi-tab" data-v="skill-dmg" data-gk="" inert>Skill DMG</button>
  <button type="button" className="gi-tab" data-v="burst-dmg" data-gk="" inert>Burst DMG</button>
  <button type="button" className="gi-tab" data-v="resistance" data-gk="" inert>Resistance</button>
  <button type="button" className="gi-tab" data-v="nightsoul" data-gk="" inert>Nightsoul</button>
</>
);
const GK4 = (
<>
  <button type="button" className="gi-tab active" data-v="" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="mondstadt" data-gk="" inert>Mondstadt</button>
  <button type="button" className="gi-tab" data-v="liyue" data-gk="" inert>Liyue</button>
  <button type="button" className="gi-tab" data-v="inazuma" data-gk="" inert>Inazuma</button>
  <button type="button" className="gi-tab" data-v="sumeru" data-gk="" inert>Sumeru</button>
  <button type="button" className="gi-tab" data-v="fontaine" data-gk="" inert>Fontaine</button>
  <button type="button" className="gi-tab" data-v="natlan" data-gk="" inert>Natlan</button>
  <button type="button" className="gi-tab" data-v="nod-krai" data-gk="" inert>Nod-Krai</button>
  <button type="button" className="gi-tab" data-v="snezhnaya" data-gk="" inert>Snezhnaya</button>
  <button type="button" className="gi-tab" data-v="elsewhere" data-gk="" inert>Not a domain</button>
</>
);
const GK5 = (
<>
  <button type="button" className="gi-tab active" data-v="" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="5" data-gk="" inert>5★ max</button>
  <button type="button" className="gi-tab" data-v="4" data-gk="" inert>4★ max</button>
  <button type="button" className="gi-tab" data-v="3" data-gk="" inert>3★ max</button>
</>
);
const GK6 = (
<>
  <button type="button" className="af-tile r5" data-s="heart_of_the_furnace" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ATK
    </span>
    {' '}
    <i className="af-new">New</i>
    {' '}
    <span className="af-tile-foot">
      <b>Heart of the Furnace</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="scarlet_proof" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ATK
    </span>
    {' '}
    <i className="af-new">New</i>
    {' '}
    <span className="af-tile-foot">
      <b>Scarlet Proof</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="disenchantment_in_deep_shadow" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ATK
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Disenchantment in Deep Shadow</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="celestial_gift" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ER
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Celestial Gift</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="a_day_carved_from_rising_winds" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ATK
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>A Day Carved From Rising Winds</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="aubade_of_morningstar_and_moon" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      EM
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Aubade of Morningstar and Moon</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="silken_moon_s_serenade" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ER
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Silken Moon's Serenade</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="night_of_the_sky_s_unveiling" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      EM
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Night of the Sky's Unveiling</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5 has-el" data-s="finale_of_the_deep_galleries" style={{ "--af-el": "#98d8f0" } as React.CSSProperties} data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Cryo
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Finale of the Deep Galleries</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="long_night_s_oath" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">Attack DMG</span>
    {' '}
    <span className="af-tile-foot">
      <b>Long Night's Oath</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="obsidian_codex" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">Nightsoul</span>
    {' '}
    <span className="af-tile-foot">
      <b>Obsidian Codex</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="scroll_of_the_hero_of_cinder_city" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">Nightsoul</span>
    {' '}
    <span className="af-tile-foot">
      <b>Scroll of the Hero of Cinder City</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="unfinished_reverie" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ATK
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Unfinished Reverie</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="fragment_of_harmonic_whimsy" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ATK
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Fragment of Harmonic Whimsy</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="nighttime_whispers_in_the_echoing_woods" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      ATK
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Nighttime Whispers in the Echoing Woods</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="song_of_days_past" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">Healing</span>
    {' '}
    <span className="af-tile-foot">
      <b>Song of Days Past</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="golden_troupe" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">Skill DMG</span>
    {' '}
    <span className="af-tile-foot">
      <b>Golden Troupe</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="marechaussee_hunter" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">Attack DMG</span>
    {' '}
    <span className="af-tile-foot">
      <b>Marechaussee Hunter</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="vourukasha_s_glow" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" />
      HP
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Vourukasha's Glow</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5 has-el" data-s="nymph_s_dream" style={{ "--af-el": "#4cb8ef" } as React.CSSProperties} data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
    {' '}
    <span className="af-tile-tag">
      <img width="16" height="16" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Hydro
    </span>
    {' '}
    <span className="af-tile-foot">
      <b>Nymph's Dream</b>
      <span className="af-tile-pcs" aria-hidden="true">
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="af-tile r5" data-s="flower_of_paradise_lost" data-gk="" inert>
    <span className="af-tile-art">
      <img width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    </span>
  </button>
</>
);
