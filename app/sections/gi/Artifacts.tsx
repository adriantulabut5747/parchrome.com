// /genshin-impact/artifacts (ported from genshin-artifacts.js). Data: genshin-artifacts.json (sets + the wiki's
// domains/versions), genshin-artifact-picks.json (Good on, written by hand; app/data/genshin/artifact-picks.json fills
// the sets it leaves out from the character pages) and the feed's characters (faces).
// A board with a row per set: both bonuses and who wears it; a row opens the Inspect panel (?s=<slug>). Every choice is kept in
// the address (?sort=az&stat=cryo&region=liyue&rarity=5&q=).
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { EL, NATIONS, charHref, elIcon, feed as getFeed, json, sheetDrag, track, type FeedChar } from './core';
import morePicks from '../../data/genshin/artifact-picks.json';
import { Head, More, SI } from './parts';
import { GiMain } from './skeleton';
import './artifacts.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Set_ = any;
const STARS = (n: number) => '★'.repeat(n);
const ELS = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo'];
// The 2-piece filter's order, and the icon each chip wears (elements: their emblem).
const STATS = [...ELS, 'Physical', 'ATK', 'HP', 'DEF', 'CRIT Rate', 'Elemental Mastery', 'Energy Recharge', 'Healing', 'Shield', 'Attack DMG', 'Skill DMG', 'Burst DMG', 'Resistance', 'Nightsoul', 'Other'];
const SHOW = 20; // rows before "Show all"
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

function Row({ s, D, open }: { s: Set_; D: Data; open: (slug: string) => void }) {
  const r = top(s);
  const who = (D.picks[s.slug] || []).filter(n => D.faces[n]);
  const four = s.bonus.filter((b: Set_) => b[0] !== 2);
  const two = s.bonus.find((b: Set_) => b[0] === 2);
  return (
    <li>
      <button type="button" className="al-row" data-s={s.slug} onClick={() => open(s.slug)}>
        <span className={'gi-tile r' + r}><img src={s.pieces[0].art} alt="" loading="lazy" decoding="async" width="256" height="256" /></span>
        <span className="al-name">{s.new ? <em className="gi-flag">New</em> : null}<b>{s.name}</b>{r < 5 ? <small>Up to {r}★</small> : null}</span>
        <span className="al-two">{two ? <><span className="al-k">2 pieces: </span>{plain(two[1]).replace(/\.$/, '')}</> : null}</span>
        <span className="al-four">{four.map((b: Set_) => plain(b[1])).join(' ')}</span>
        <span className="al-who">{who.slice(0, who.length > 3 ? 2 : 3).map(n => <span key={n} className={'gi-tile r' + D.faces[n].rarity}><img src={D.faces[n].icon} alt={n} title={n} loading="lazy" decoding="async" /></span>)}{who.length > 3 ? `+${who.length - 2}` : who.length ? null : <span className="al-no">{s.new ? 'Too new for picks' : 'Not in our builds'}</span>}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
      </button>
    </li>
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
        {who.length ? <section className="af-sec"><h3 className="af-h">Good on</h3><div className="af-best">{who.map(n => (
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

export function Artifacts() {
  const [D, setD] = useState<Data | null | false>(null);
  const [st, setSt] = useState<St>({ sort: 'new', stat: '', region: '', rarity: '', q: '' });
  const [all, setAll] = useState(false);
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
      setD({ sets, picks: { ...morePicks, ...pk }, faces, newest: (sets.find((s: Set_) => s.new) || {}).version || '' }); // the file is newest first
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
  const filtering = !!(st.stat || st.region || st.rarity || st.q);
  const menu = (k: 'stat' | 'region' | 'rarity', name: string, any: string, opts: [string, string][]) => (
    <select className={'gi-sel' + (st[k] ? ' is-on' : '')} data-k={k} aria-label={name} value={st[k]} onChange={e => set({ [k]: e.target.value })}>
      <option value="">{any}</option>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  );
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
          <Head title="All artifacts" art={<div className="pb-art af-slots" aria-hidden="true">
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
            </div>}>Every artifact set, what it does and who wears it. Open one for its pieces and where to farm it.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span>Two pieces of one set and two of another works too! Klee does that until she finds the full set.</span>
            </p>
          </div>
          {/* The finder (shared.css). Every choice is kept in the address (?sort=az&stat=cryo&region=liyue&rarity=5&q=). */}
          <div className="gi-finder">
            <label className="lb-search gi-find" htmlFor="afQ">
              <span className="gi-vh">Find a set, piece, bonus or character</span>
              {' '}
              <input ref={qIn} onInput={e => set({ q: e.currentTarget.value.trim() })} id="afQ" className="lb-search-input" type="search" placeholder="Set, bonus or character" autoComplete="off" spellCheck="false" />
              {' '}
              <span className="lb-search-btn" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                  <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
            </label>
            <div className="gi-tray gi-tray--sm" id="alSort" role="group" aria-label="Order">
              {[['new', 'Newest'], ['az', 'A–Z']].map(([v, t]) => <button key={v} type="button" className={'gi-tab' + (st.sort === v ? ' active' : '')} data-v={v} aria-pressed={st.sort === v} onClick={() => set({ sort: v })}>{t}</button>)}
            </div>
            {menu('stat', '2-piece bonus', 'Any bonus', STATS.filter(t => sets.some(s => s.tag === t)).map(t => [key(t), t]))}
            {menu('region', 'Nation it drops in', 'Any nation', [...regions, ...extraRegions].map((n): [string, string] => [key(n), n]).concat(sets.some(s => !s.domain) ? [['elsewhere', 'Not a domain']] : []))}
            {menu('rarity', 'Highest rarity', 'Any rarity', [5, 4, 3].filter(r => sets.some(s => top(s) === r)).map(r => [String(r), 'Up to ' + r + '★']))}
          </div>
          <div className="gi-sheet al">
            <div className="al-head">
              <span className="gi-count"><span aria-live="polite">{filtering && D ? `${shown.length} of ${sets.length}` : `${sets.length || 65} sets`}</span>{filtering && D ? <button type="button" className="gi-clear" onClick={clearAll}>Clear</button> : null}</span>
              <span>2 pieces</span><span>4 pieces</span><span>Good on</span><span />
            </div>
            <div id="alList">
              {wait ? Array.from({ length: 10 }, (_, i) => <div key={i} className="al-row" data-gk="" inert><span className="gi-tile r5" /><span className="al-name"><b>Set name</b></span><span className="al-two">What two pieces give.</span><span className="al-four">What four pieces give, in a line or two of text.</span><span className="al-who"><span className="gi-tile r5" /></span></div>)
                : D === false ? <p className="gi-none">Couldn't load the artifacts right now. Try again in a bit.</p>
                : shown.length ? <ul>{(all || filtering ? shown : shown.slice(0, SHOW)).map(s => <Row key={s.slug} s={s} D={D} open={open} />)}</ul>
                : <p className="gi-none">No set matches that. Clear the filters or try another word.</p>}
              {D && !all && !filtering && shown.length > SHOW ? <button type="button" className="al-more" onClick={() => setAll(true)}>Show all {shown.length}</button> : null}
            </div>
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
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Set data and art: Project Amber (gi.yatta.moe). Where each set drops: the Genshin Impact Wiki (Fandom, CC BY-SA). Checked for new sets every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}
