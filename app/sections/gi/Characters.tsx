// /genshin-impact/characters: every playable character from the feed. Three orders (newest, by nation, A-Z) and
// filters (search, element, weapon, rarity, nation); every choice is kept in the address. A card opens the
// character's own page. "On banner" = the feed's current wishes.
import { useEffect, useState } from 'react';
import { NATIONS, charHas, charHref, elIcon, feed as getFeed, now, u, type FeedChar, type Nation } from './core';
import { Head, More } from './parts';
import { GiMain } from './skeleton';
import './characters.css';

const SHOW = 42; // cards before "Show all": six or seven full rows
const NEW = 42 * 86400; // "New" = released within about one version
const ELEMENTS = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo'];
const WEAPONS = ['Sword', 'Claymore', 'Polearm', 'Bow', 'Catalyst'];
const BANDS: (Partial<Nation> & { name: string; key: string })[] = [...NATIONS, { name: 'Other', key: 'other' }]; // no nation: Aloy, Skirk, Nicole, Traveler
const nationKey = (c: FeedChar) => (BANDS.find(n => n.name === c.region) || BANDS[BANDS.length - 1]).key;
const els = (c: FeedChar): string[] => c.elements || (c.element ? [c.element] : []);
const OPTS: Record<string, string[]> = {
  view: ['nation', 'new', 'az'],
  el: ELEMENTS.map(e => e.toLowerCase()),
  weapon: WEAPONS.map(w => w.toLowerCase()),
  rarity: ['5', '4'],
  nation: BANDS.map(n => n.key),
};
type State = { view: string; el: string; weapon: string; rarity: string; nation: string; q: string };
const BLANK: State = { view: 'new', el: '', weapon: '', rarity: '', nation: '', q: '' };

function fromUrl(): State {
  const url = new URLSearchParams(location.search);
  const s: State = { ...BLANK, q: url.get('q') || '' };
  (Object.keys(OPTS) as (keyof State)[]).forEach(k => {
    const v = (url.get(k) || '').toLowerCase();
    s[k] = OPTS[k].includes(v) ? v : k === 'view' ? 'new' : '';
  });
  return s;
}
function toUrl(s: State) {
  const p = new URLSearchParams();
  (Object.keys(OPTS) as (keyof State)[]).forEach(k => s[k] && !(k === 'view' && s[k] === 'new') && p.set(k, s[k]));
  if (s.q.trim()) p.set('q', s.q.trim());
  const qs = p.toString();
  history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
}

interface Data { roster: FeedChar[]; onBanner: Set<string> }

export function Characters() {
  const [d, setD] = useState<Data | null | false>(null);
  const [s, setS] = useState<State>(BLANK);
  const [all, setAll] = useState(false);
  useEffect(() => {
    setS(fromUrl());
    getFeed().then(feed => {
      const t = now();
      const live = (feed.banners || []).filter((b: { start: number; end: number }) => b.start <= t && t < b.end);
      const roster = feed.characters || [];
      if (!roster.length) throw new Error('empty roster');
      setD({ roster, onBanner: new Set(live.flatMap((b: { characters?: { name: string }[] }) => (b.characters || []).map(c => c.name))) });
    }).catch(err => { console.error('Roster failed to load:', err); setD(false); });
  }, []);
  useEffect(() => { if (d) toUrl(s); }, [d, s]);
  const set = (k: keyof State, v: string) => setS(o => (o[k] === v ? o : { ...o, [k]: v }));

  const roster = d ? d.roster : [];
  const match = (c: FeedChar) => {
    const q = s.q.trim().toLowerCase();
    return (!s.el || els(c).some(e => e.toLowerCase() === s.el)) && (!s.weapon || c.weapon.toLowerCase() === s.weapon)
      && (!s.rarity || String(c.rarity) === s.rarity) && (!s.nation || nationKey(c) === s.nation) && (!q || c.name.toLowerCase().includes(q));
  };
  const list = roster.filter(match);
  const filtering = !!(s.el || s.weapon || s.rarity || s.nation || s.q.trim());
  const card = (c: FeedChar) => {
    const e = els(c);
    const flag = d && d.onBanner.has(c.name) ? 'On banner' : now() - (c.release || 0) < NEW ? 'New' : '';
    const inner = (
      <>
        <img className="cl-art" src={c.strip || c.icon} alt="" loading="lazy" decoding="async" width="320" height="512" />
        <span className="cl-el">{e[0] ? <img src={elIcon(e[0].toLowerCase())} alt={e[0]} /> : null}{e.length > 1 ? <span style={{ paddingRight: 5 }}>+{e.length - 1}</span> : null}</span>
        <span className="cl-foot">{flag ? <em className="gi-flag">{flag}</em> : null}<b>{c.name}</b><small>{c.weapon} · {c.rarity}★</small>{charHas(c.name) ? null : <small>No guide yet</small>}</span>
      </>
    );
    return <li key={c.name}>{charHas(c.name) ? <a className={'cl-card r' + c.rarity} href={charHref(c.name)}>{inner}</a> : <div className={'cl-card r' + c.rarity}>{inner}</div>}</li>;
  };
  const grid = (l: FeedChar[]) => <ul className="cl-grid">{l.map(card)}</ul>;
  const body = () => {
    if (!list.length) return <p className="gi-sheet gi-none">No one matches that. Clear the filters or try another name.</p>;
    if (s.view === 'nation') {
      const byRarity = (a: FeedChar, b: FeedChar) => b.rarity - a.rarity || a.name.localeCompare(b.name);
      return BANDS.map(n => {
        const mine = list.filter(c => nationKey(c) === n.key).sort(byRarity);
        return mine.length ? (
          <section key={n.key} className="cl-nat" aria-label={n.name}>
            <header>{n.el || n.icon ? <img src={n.icon ? u(n.icon) : elIcon(n.el!)} alt="" /> : null}<h2>{n.name}</h2><span>{mine.length} {mine.length === 1 ? 'character' : 'characters'}</span></header>
            {grid(mine)}
          </section>
        ) : null;
      });
    }
    const sort = s.view === 'new' ? (a: FeedChar, b: FeedChar) => (b.release || 0) - (a.release || 0) || a.name.localeCompare(b.name) : (a: FeedChar, b: FeedChar) => a.name.localeCompare(b.name);
    const shown = list.slice().sort(sort);
    const some = !all && !filtering && shown.length > SHOW;
    return <>{grid(some ? shown.slice(0, SHOW) : shown)}{some ? <button type="button" className="gi-showall" onClick={() => setAll(true)}>Show all {shown.length}</button> : null}</>;
  };
  const tab = (k: keyof State, v: string, label: React.ReactNode, extra: Record<string, string> = {}) => (
    <button key={v} type="button" className={'gi-tab' + (s[k] === v ? ' active' : '')} data-v={v} {...extra} aria-pressed={s[k] === v} onClick={() => set(k, v)}>{label}</button>
  );
  const menu = (k: keyof State, any: string, opts: [string, string][]) => (
    <select className={'gi-sel' + (s[k] ? ' is-on' : '')} aria-label={any.replace('Any ', '')} value={s[k]} onChange={e => set(k, e.target.value)}>
      <option value="">{any}</option>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  );
  const wait = d === null;

  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee">
        <div className="gi-frame">
          <Head title="All characters" art={<div className="pb-art cl-fan" aria-hidden="true">
              <img src="/images/genshin/strip/Venti.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Zhongli.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Shougun.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Nahida.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Furina.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Mavuika.webp" alt="" width="320" height="512" />
            </div>}>Every playable character. Open one for the best build, talents, teams and materials.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span>Pick your favourite! Klee wrote down everything you need to level them up.</span>
            </p>
          </div>
          {/* The finder (shared.css). Every choice is kept in the address (?view=nation&el=hydro...), so a list can be shared. */}
          <div className="gi-finder">
            <label className="lb-search gi-find" htmlFor="chQ">
              <span className="gi-vh">Find a character</span>
              {' '}
              <input value={s.q} onChange={e => set('q', e.target.value)} id="chQ" className="lb-search-input" type="search" placeholder="Find a character" autoComplete="off" spellCheck="false" />
              {' '}
              <span className="lb-search-btn" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                  <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
            </label>
            <div className="gi-tray gi-tray--sm" id="clView" role="group" aria-label="Order">
              {tab('view', 'new', 'Newest')}{tab('view', 'nation', 'By nation')}{tab('view', 'az', 'A–Z')}
            </div>
            <i className="gi-finder-br" />
            <div className="gi-tray gi-tray--sm gi-els" id="clEl" role="group" aria-label="Element">
              {tab('el', '', 'All')}{ELEMENTS.map(e => tab('el', e.toLowerCase(), <img src={elIcon(e.toLowerCase())} alt="" />, { 'aria-label': e, title: e }))}
            </div>
            {menu('weapon', 'Any weapon', WEAPONS.map(w => [w.toLowerCase(), w]))}
            {menu('rarity', 'Any rarity', [['5', '5★'], ['4', '4★']])}
            {menu('nation', 'Any nation', BANDS.map(n => [n.key, n.name]))}
            <p className="gi-count">
              <span aria-live="polite">{filtering && d ? `${list.length} of ${roster.length}` : `${roster.length || 123} characters`}</span>
              {filtering && d ? <button type="button" className="gi-clear" onClick={() => setS(o => ({ ...BLANK, view: o.view }))}>Clear</button> : null}
            </p>
          </div>
          <div id="chList">
            {wait ? <ul className="cl-grid" data-gk="" inert>{Array.from({ length: 18 }, (_, i) => <li key={i}><div className="cl-card r5"><span className="cl-foot"><b>Character</b><small>Weapon · 5★</small></span></div></li>)}</ul>
              : d ? body() : <p className="gi-sheet gi-none">Couldn't load the characters right now. Try again in a bit.</p>}
          </div>
          <More here="/genshin-impact/characters/index">
            <a className="gi-box gi-card" href="/genshin-impact/reruns">
              <div>
                <b>Rerun tracker</b>
                <p>Every banner each character has been on since 1.0, and who has waited longest.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/banners">
              <div>
                <b>Current banners</b>
                <p>Who's on the wishes right now, the real rates, and when they end.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Roster: Project Amber (gi.yatta.moe); character art: Enka.Network. Refreshed every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}

