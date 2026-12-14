// /genshin-impact/characters (ported from genshin-characters.js): every playable character from the
// feed. Three views (newest first, nation bands, A-Z) and filters (element, weapon, rarity, nation,
// search); every choice is kept in the address. A card links to its character page once that exists.
// "On banner" = the feed's current wishes; the last-banner line comes from /genshin-history.json.
import { useEffect, useState, type CSSProperties } from 'react';
import { NATIONS, charHas, charHref, elIcon, feed as getFeed, json, now, u, type Feed, type FeedChar, type Nation } from './core';
import { More } from './parts';
import { GiMain } from './skeleton';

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
const DAY = 86400;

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

interface Data { roster: FeedChar[]; onBanner: Set<string>; lastRun: Record<string, number> }

export function Characters() {
  const [d, setD] = useState<Data | null | false>(null);
  const [s, setS] = useState<State>(BLANK);
  const [more, setMore] = useState(false);
  const [moved, setMoved] = useState(false); // the trays are painted as the old page painted them: at once
  useEffect(() => {
    setS(fromUrl());
    setMoved(true);
    const past = json<{ banners?: { end: number; five?: string[]; four?: string[] }[] }>('/genshin-history.json').catch(() => ({ banners: [] }));
    Promise.all([getFeed(), past]).then(([feed, hist]: [Feed, { banners?: { end: number; five?: string[]; four?: string[] }[] }]) => {
      const t = now();
      const onBanner = new Set<string>();
      const lastRun: Record<string, number> = {};
      (feed.banners || []).forEach((b: { start: number; end: number; characters?: { name: string }[] }) => b.start <= t && t < b.end && (b.characters || []).forEach(c => onBanner.add(c.name)));
      (hist.banners || []).forEach(b => (['five', 'four'] as const).forEach(k => (b[k] || []).forEach(name => {
        lastRun[name] = lastRun[name] || 0;
        if (b.end <= t) lastRun[name] = Math.max(lastRun[name], b.end); // a banner still running isn't "the last one"
      })));
      const roster = feed.characters || [];
      if (!roster.length) throw new Error('empty roster');
      setD({ roster, onBanner, lastRun });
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
  const waitLine = (c: FeedChar) => {
    if (!d || d.onBanner.has(c.name)) return '';
    const r = d.lastRun[c.name];
    if (!r) return '';
    const n = Math.floor((now() - r) / DAY);
    return n < 0 ? '' : `Last banner ${n < 1 ? 'ended today' : n + 'd ago'}`;
  };
  const card = (c: FeedChar) => {
    const fresh = now() - (c.release || 0) < NEW;
    const live = !!d && d.onBanner.has(c.name);
    const wait = waitLine(c);
    const e = els(c);
    const info = [e.length > 1 ? 'Every element' : e[0], c.weapon, c.region || 'No nation'].filter(Boolean).join(' · ');
    const page = charHas(c.name);
    return (
      <li key={c.id + c.name} className={'ch-card r' + c.rarity} tabIndex={page ? undefined : 0}>
        {page ? <a className="ch-link" href={charHref(c.name)} aria-label={c.name} /> : null}{page ? ' ' : null}
        {c.strip ? <img className="ch-art" src={c.strip} alt="" loading="lazy" decoding="async" width="320" height="512" /> : <img className="ch-art is-icon" src={c.icon} alt="" loading="lazy" decoding="async" />}{' '}
        <span className="ch-els">{e.slice(0, 1).map(x => <img key={x} src={elIcon(x.toLowerCase())} alt="" title={x} />)}{e.length > 1 ? <i>+{e.length - 1}</i> : null}</span>{' '}
        {fresh || live ? <><span className="ch-tags">{live ? <span className="ch-live">On banner</span> : null}{fresh ? <span className="ch-new">New</span> : null}</span>{' '}</> : null}
        <div className="ch-foot"><b>{c.name}</b><span className="ch-stars" aria-label={c.rarity + ' stars'}>{'★'.repeat(c.rarity)}</span><span className="ch-info">{info}{wait ? <span className="ch-wait">{wait}</span> : null}</span></div>
      </li>
    );
  };
  const grid = (l: FeedChar[]) => <ul className="ch-grid">{l.map(card)}</ul>;
  const band = (n: (typeof BANDS)[number], l: FeedChar[], total: number) => {
    const art = n.key !== 'other' ? ({ '--img': `url('${u('/images/genshin/nation/' + n.key + '.webp')}')` } as CSSProperties) : undefined;
    const sub = n.el ? `${n.el[0].toUpperCase() + n.el.slice(1)} Archon · ${n.ideal}` : n.key === 'other' ? 'Not tied to a nation' : 'An autonomous region of Snezhnaya';
    return (
      <section key={n.key} className={'ch-nat' + (art ? '' : ' is-plain')} aria-label={n.name}>
        <header className="ch-nat-head" style={art}>{n.el || n.icon ? <img src={n.icon ? u(n.icon) : elIcon(n.el!)} alt="" /> : null}<div><h2>{n.name}</h2><p>{sub}</p></div>{' '}
          <span className="ch-nat-n">{l.length === total ? <b>{total}</b> : <><b>{l.length}</b> of <b>{total}</b></>} {total === 1 ? 'character' : 'characters'}</span></header>{' '}
        {grid(l)}
      </section>
    );
  };
  const body = () => {
    if (!list.length) return <p className="gi-box gi-empty ch-empty">No one matches that. Clear the filters or try another name.</p>;
    if (s.view === 'nation') {
      const byRarity = (a: FeedChar, b: FeedChar) => b.rarity - a.rarity || a.name.localeCompare(b.name);
      return BANDS.map(n => {
        const all = roster.filter(c => nationKey(c) === n.key);
        const shown = list.filter(c => nationKey(c) === n.key).sort(byRarity);
        return shown.length ? band(n, shown, all.length) : null;
      });
    }
    const sort = s.view === 'new' ? (a: FeedChar, b: FeedChar) => (b.release || 0) - (a.release || 0) || a.name.localeCompare(b.name) : (a: FeedChar, b: FeedChar) => a.name.localeCompare(b.name);
    return grid(list.slice().sort(sort));
  };
  const hiddenN = (['weapon', 'rarity', 'nation'] as const).filter(k => s[k]).length;
  const tab = (k: keyof State, v: string, label: React.ReactNode, extra: Record<string, string> = {}) => (
    <button key={v} type="button" className={'gi-tab' + (moved && s[k] === v ? ' active' : '')} data-v={v} {...extra} aria-pressed={moved ? s[k] === v : undefined} onClick={() => set(k, v)}>{label}</button>
  );
  const wait = d === null;
  const fives = roster.filter(c => c.rarity === 5).length;
  const newest = roster.length ? roster.reduce((a, c) => ((c.release || 0) > (a.release || 0) ? c : a)) : null;
  const latest = newest ? roster.filter(c => c.release === newest.release).map(c => c.name) : [];

  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee">
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css). The art is drawn here: the six archons'
               wish-result cards, slanted like the game's 10-pull screen (genshin-characters.css
               "HEADER FAN"). Static on purpose: a header never changes with the data. */}
          <header className="gi-tb ch-tb">
            <div className="gi-tb-art ch-fan" aria-hidden="true">
              <img src="/images/genshin/strip/Venti.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Zhongli.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Shougun.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Nahida.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Furina.webp" alt="" width="320" height="512" />
              <img src="/images/genshin/strip/Mavuika.webp" alt="" width="320" height="512" />
            </div>
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/characters.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  All{' '}
                  <em>characters</em>
                </h1>
                <p className="gi-tb-desc">Every playable character, by nation or newest first. Pick an element, weapon or rarity to narrow it down.</p>
                <ul className="gi-tb-facts" id="chFacts">
                  {wait ? GK1 : d ? <>
                    <li><b>{roster.length}</b>characters</li><li><b>{fives}</b>5★</li><li><b>{roster.length - fives}</b>4★</li>
                    <li>newest <b>{latest.join(' & ')}</b></li>
                  </> : null}
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="chKlee">
                {wait ? <span data-gk="" inert style={{ display: 'contents' }}>{GK2}</span> : d
                  ? `Klee knows all ${roster.length} of them! Say hi to ${latest.join(' and ')}, the newest ${latest.length > 1 ? 'friends' : 'friend'}.`
                  : "Klee couldn't find anyone. Try again in a bit!"}
              </span>
            </p>
          </div>
          {/* View + search, then the filters. Every choice is kept in the address
               (?view=new&el=hydro...), so a filtered list can be shared. genshin-characters.js. */}
          <div className="gi-bar">
            <div className="gi-tray" id="chView" role="group" aria-label="Show">
              {tab('view', 'new', 'Newest')}
              {' '}
              {tab('view', 'nation', 'By nation')}
              {' '}
              {tab('view', 'az', 'A–Z')}
            </div>
            <div className="ch-find-row">
              <label className="lb-search ch-find" htmlFor="chQ">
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
              {' '}
              <button type="button" className="gi-key ch-more-key" id="chMoreKey" aria-expanded={more} aria-controls="chMore" onClick={() => setMore(!more)}>
                <svg viewBox="0 0 24 24">
                  <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                  <circle cx="16" cy="7" r="2" />
                  <circle cx="10" cy="17" r="2" />
                </svg>
                Filters
                <b id="chMoreN" hidden={!(d && hiddenN)}>{d ? hiddenN : null}</b>
              </button>
            </div>
          </div>
          <div className="ch-filters">
            <div className="gi-tray gi-tray--sm" id="chEl" role="group" aria-label="Element">
              {tab('el', '', 'All')}{ELEMENTS.map(e => tab('el', e.toLowerCase(), <img src={elIcon(e.toLowerCase())} alt="" />, { 'aria-label': e, title: e }))}
            </div>
            <div className={'ch-more' + (more ? ' is-open' : '')} id="chMore">
              <div className="gi-tray gi-tray--sm" id="chWeapon" role="group" aria-label="Weapon">
                {tab('weapon', '', 'All')}{WEAPONS.map(w => tab('weapon', w.toLowerCase(), w))}
              </div>
              <div className="gi-tray gi-tray--sm" id="chRarity" role="group" aria-label="Rarity">
                {tab('rarity', '', 'All')}{tab('rarity', '5', '5★')}{tab('rarity', '4', '4★')}
              </div>
              <div className="gi-tray gi-tray--sm" id="chNation" role="group" aria-label="Nation">
                {tab('nation', '', 'All nations')}{BANDS.map(n => tab('nation', n.key, n.name))}
              </div>
            </div>
            <p className="ch-count">
              <span id="chCount" aria-live="polite">
                {wait ? GK7 : d ? (list.length === roster.length ? <><b>{roster.length}</b> characters</> : <><b>{list.length}</b> of {roster.length}</>) : null}
              </span>
              <button type="button" className="ch-clear" id="chClear" hidden={!(d && (s.el || s.weapon || s.rarity || s.nation || s.q.trim()))} onClick={() => setS(o => ({ ...BLANK, view: o.view }))}>Clear filters</button>
            </p>
          </div>
          <div className={'ch-list' + (wait || (d && s.view !== 'nation') ? ' is-flat' : '')} id="chList" data-gk-class="is-flat">
            {wait ? GK8 : d ? body() : <p className="gi-box gi-empty ch-empty">Couldn't load the roster right now. Try again in a bit.</p>}
          </div>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the note under it and genshin-characters.js. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="chQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="chQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee has met every single one of them! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/banners.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">What do New and On banner mean?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    <b>New</b>
                    {' '}= released in the last 42 days, about one version.{' '}
                    <b>On banner</b>
                    {' '}= on a character Event Wish right now. Hover or tap a card to see when their last banner ended.
                  </p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why is the Traveler only one card?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Aether and Lumine play exactly the same, so the twins share one card. It's listed under every element the Traveler has unlocked.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/discover.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why are some characters under Other?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Aloy, Skirk and Nicole aren't tied to any nation of Teyvat, so By nation puts them in their own Other band.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When do new characters show up?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The roster refreshes every three hours from Project Amber, so a new character joins within hours of their release. Your filters stay in the address, so a filtered list can be shared.</p>
                </div>
              </details>
            </div>
          </section>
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
          <p className="gi-note">New = released in the last 42 days (about one version). On banner = on a character event wish right now; hover or tap a card to see when their last banner ended. The Traveler is one card for both twins, listed under every element they've unlocked. Aloy, Skirk and Nicole aren't tied to a nation, so they sit under Other.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Roster: Project Amber (gi.yatta.moe); character art: Enka.Network. Refreshed every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>121</b>
    characters
  </li>
  <li data-gk="" inert>
    <b>70</b>
    5★
  </li>
  <li data-gk="" inert>
    <b>51</b>
    4★
  </li>
  <li data-gk="" inert>
    newest{' '}
    <b>Vesna & Vodyanitsa</b>
  </li>
</>
);
const GK2 = (
<>
  <span>Klee knows all 121 of them! Say hi to Vesna and Vodyanitsa, the newest friends.</span>
</>
);
const GK7 = (
<>
  <b data-gk="" inert>121</b>
  <span data-gk="" inert>characters</span>
</>
);
const GK8 = (
<>
  <ul className="ch-grid" data-gk="" inert>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Vesna</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Anemo · Sword · Snezhnaya
          <span className="ch-wait">Last banner 31d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Vodyanitsa</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Hydro · Catalyst · Snezhnaya
          <span className="ch-wait">Last banner 31d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Alyosha</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Electro · Polearm · Snezhnaya
          <span className="ch-wait">Last banner 73d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Odette</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Cryo · Sword · Snezhnaya
          <span className="ch-wait">Last banner 73d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Sandrone</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Cryo · Claymore · Snezhnaya
          <span className="ch-wait">Last banner 115d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Lohen</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Cryo · Polearm · Mondstadt
          <span className="ch-wait">Last banner 136d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Nicole</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Pyro · Catalyst · No nation
          <span className="ch-wait">Last banner 157d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Prune</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Anemo · Catalyst · Mondstadt
          <span className="ch-wait">Last banner 115d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Linnea</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Geo · Bow · Nod-Krai
          <span className="ch-wait">Last banner 199d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Varka</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Anemo · Claymore · Mondstadt
          <span className="ch-wait">Last banner 241d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Illuga</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Geo · Polearm · Nod-Krai
          <span className="ch-wait">Last banner 115d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Zibai</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Geo · Sword · Nod-Krai
          <span className="ch-wait">Last banner 262d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Columbina</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Hydro · Catalyst · Nod-Krai
          <span className="ch-wait">Last banner 94d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Durin</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Pyro · Sword · Mondstadt
          <span className="ch-wait">Last banner 157d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Jahoda</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Anemo · Bow · Nod-Krai
          <span className="ch-wait">Last banner 94d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Nefer</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Dendro · Catalyst · Nod-Krai
          <span className="ch-wait">Last banner 178d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Flins</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Electro · Polearm · Nod-Krai
          <span className="ch-wait">Last banner 52d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Aino</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Hydro · Claymore · Nod-Krai
          <span className="ch-wait">Last banner 52d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Lauma</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Dendro · Catalyst · Nod-Krai
          <span className="ch-wait">Last banner 178d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Ineffa</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Electro · Polearm · Nod-Krai
          <span className="ch-wait">Last banner 52d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Dahlia</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Hydro · Sword · Mondstadt
          <span className="ch-wait">Last banner 10d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Skirk</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Cryo · Sword · No nation
          <span className="ch-wait">Last banner 10d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Escoffier</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Cryo · Polearm · Fontaine
          <span className="ch-wait">Last banner 10d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Ifa</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Anemo · Catalyst · Natlan
          <span className="ch-wait">Last banner 115d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Iansan</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Electro · Polearm · Natlan
          <span className="ch-wait">Last banner 52d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Varesa</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Electro · Catalyst · Natlan
          <span className="ch-wait">Last banner 304d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Yumemizuki Mizuki</b>
        <span className="ch-stars">★★★★★</span>
        <span className="ch-info">
          Anemo · Catalyst · Inazuma
          <span className="ch-wait">Last banner 115d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
      {' '}
      <div className="ch-foot">
        <b>Lan Yan</b>
        <span className="ch-stars">★★★★</span>
        <span className="ch-info">
          Anemo · Catalyst · Liyue
          <span className="ch-wait">Last banner 52d ago</span>
        </span>
      </div>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
    </li>
    <li className="ch-card r5">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
    </li>
    <li className="ch-card r4">
      <a className="ch-link" />
      {' '}
      <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      {' '}
      <span className="ch-els">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      </span>
    </li>
  </ul>
</>
);
