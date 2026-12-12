// /call-of-duty-mobile/loadouts: full classes for every mode. MP | BR are views of this one page, kept in
// the address as ?mode=br (MP = none); the Loadouts menu's Multiplayer / Battle Royale rows switch them in
// place (window.pcView, AppShell's view links). Multiplayer's game-mode chips filter by mode.
//
// THE LOADOUTS: add one by copying an object below. type = snd, hp, tdm or ffa; mode = "br" for a Battle
// Royale class (Multiplayer is the default). img = the loadout screenshot; code = ONLY a real one copied
// from the game ("" hides it). Oct 29 2026: the 8 codes here were made up, so they were blanked, and the
// pictures never existed: until a real screenshot is added, the card draws a reticle + the primary's name.
import { useCallback, useEffect, useState } from 'react';
import { useHydrated } from '~/shell/useHydrated';
import { Banner, GunIcon } from './Banner';
import { CardPic, Lightbox, PAGE_SIZE, SearchRow, sortList, ViewMore, type Sort } from './Catalog';
import { saveQuery } from './util';

interface Loadout { name: string; code: string; type: string; mode?: 'mp' | 'br'; img: string; primary: string; secondary: string; perks: string[]; lethal: string; tactical: string; gear: string; desc: string }
const LOADOUTS: Loadout[] = [
  { name: 'Aggressive Rusher', code: '', type: 'tdm', img: '', primary: 'Fennec', secondary: 'MW11', perks: ['Lightweight', 'Persistent', 'Dead Silence'], lethal: 'Combat Axe', tactical: 'Flashbang', gear: 'Trench Knife', desc: 'High mobility close-range setup built for pushing lanes fast and winning gunfights first.' },
  { name: 'Long Range Anchor', code: '', type: 'snd', img: '', primary: 'Man O War', secondary: 'NA-45', perks: ['Cold-Blooded', 'Tracker', 'Dead Silence'], lethal: 'Frag Grenade', tactical: 'Smoke Grenade', gear: 'Trench Knife', desc: 'Site-holding SND build for controlling long sightlines with minimal footstep noise.' },
  { name: 'Hardpoint Objective Holder', code: '', type: 'hp', img: '', primary: 'Chopper', secondary: 'MW11', perks: ['Overkill', 'Toughness', 'Tracker'], lethal: 'Frag Grenade', tactical: 'Stim Shot', gear: 'Trench Knife', desc: 'Sustained-fire LMG setup for holding the hill and out-lasting pushes from every angle.' },
  { name: 'Quickscope Flanker', code: '', type: 'ffa', img: '', primary: 'Tundra', secondary: 'Renetti', perks: ['Lightweight', 'Persistent', 'Dead Silence'], lethal: 'Throwing Knife', tactical: 'Flashbang', gear: 'Trench Knife', desc: 'Fast-ADS quickscope setup for FFA, built around movement speed and one-shot picks.' },
  { name: 'SND Entry Fragger', code: '', type: 'snd', img: '', primary: 'BK57', secondary: 'MW11', perks: ['Lightweight', 'Persistent', 'Dead Silence'], lethal: 'Flashbang', tactical: 'Smoke Grenade', gear: 'Trench Knife', desc: 'Entry-fragging AR build for taking first contact on bomb sites with high per-shot damage.' },
  { name: 'Hardpoint SMG Rotator', code: '', type: 'hp', img: '', primary: 'QQ9', secondary: 'NA-45', perks: ['Lightweight', 'Persistent', 'Dead Silence'], lethal: 'Semtex', tactical: 'Flashbang', gear: 'Trench Knife', desc: 'Fast rotation SMG build for cycling between hardpoint zones and clearing corners quickly.' },
  { name: 'TDM All-Rounder', code: '', type: 'tdm', img: '', primary: 'ASM10', secondary: 'MW11', perks: ['Cold-Blooded', 'Toughness', 'Tracker'], lethal: 'Frag Grenade', tactical: 'Stim Shot', gear: 'Trench Knife', desc: 'Balanced AR build with strong bullet velocity, effective at any range in open TDM maps.' },
  { name: 'FFA Slayer', code: '', type: 'ffa', img: '', primary: 'RUS-79U', secondary: 'Renetti', perks: ['Lightweight', 'Persistent', 'Dead Silence'], lethal: 'Throwing Knife', tactical: 'Flashbang', gear: 'Trench Knife', desc: 'Aggressive rushdown SMG loadout tuned for constant contact and winning 1v1s in FFA.' },
  // add more loadouts here
];

// "By Type" sorts in the chip row's order
const TYPE_ORDER = ['snd', 'hp', 'tdm', 'ffa'];
const TYPE_LABELS: Record<string, string> = { snd: 'SND', hp: 'Hardpoint', tdm: 'TDM', ffa: 'FFA' };
const SORT_LABELS: Record<Sort, string> = { popular: 'Most Popular', alpha: 'A-Z', type: 'By Type' };
const CHIPS: Array<[string, string]> = [['all', 'All'], ['snd', 'SnD'], ['hp', 'Hardpoint'], ['tdm', 'Team Deathmatch'], ['ffa', 'Free for All']];
const modeOf = (l: Loadout) => l.mode || 'mp';
const countOf = (v: string) => LOADOUTS.filter(l => modeOf(l) === v).length;
const viewFromAddress = () => (new URLSearchParams(location.search).get('mode') === 'br' ? 'br' : 'mp');
const RETICLE = <svg className="gun-card-reticle" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="20" /><circle cx="32" cy="32" r="1.5" /><path d="M32 2v16M32 46v16M2 32h16M46 32h16" /></svg>;
const COPY = <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;

export function Loadouts() {
  const hydrated = useHydrated();
  const [view, setView] = useState<'mp' | 'br'>('mp');
  const [chip, setChip] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('popular');
  const [shown, setShown] = useState(PAGE_SIZE);
  const [zoom, setZoom] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const closeZoom = useCallback(() => setZoom(null), []);

  // the view lives in the address: a shared link opens on it, and the menu's view rows switch it in place
  useEffect(() => {
    window.pcView = () => { setView(viewFromAddress()); setShown(PAGE_SIZE); };
    window.pcView();
    return () => { delete window.pcView; };
  }, []);
  const pick = (v: 'mp' | 'br') => {
    setView(v);
    setShown(PAGE_SIZE);
    saveQuery({ mode: v === 'mp' ? '' : v });
    window.pcMarkViews?.();
  };
  const refilter = <T,>(set: (x: T) => void) => (x: T) => { set(x); setShown(PAGE_SIZE); };

  const q = query.toLowerCase().trim();
  const on = hydrated ? view : 'mp';
  const result = sortList(
    LOADOUTS.filter(l => modeOf(l) === on && (on !== 'mp' || chip === 'all' || l.type === chip) && l.name.toLowerCase().includes(q)),
    LOADOUTS, sort, TYPE_ORDER,
  );
  // a tab with no loadouts at all shows its "none yet" panel; otherwise "no match" is about the search
  const none = !LOADOUTS.some(l => modeOf(l) === on);

  return (
    <>
      <Banner
        icon={<GunIcon src="/images/codm/guns/uss9.webp" />}
        title="Loadouts"
        text="Full classes for every mode: primary, secondary, perks, lethal, tactical and gear."
        label="Loadouts"
        count={LOADOUTS.length}
        sub={new Set(LOADOUTS.map(l => l.type)).size + ' modes'}
      />
      <div className="cb-tabs" id="codmViews" role="tablist" aria-label="Loadout modes">
        <button type="button" role="tab" data-view="mp" aria-selected={on === 'mp'} onClick={() => pick('mp')}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><circle cx="17" cy="9" r="2.4" /><path d="M3 20a6 6 0 0 1 12 0M15 20a4.5 4.5 0 0 1 6-4.2" /></svg>Multiplayer<span className="cb-n" data-n="mp">{countOf('mp')}</span></button>
        <button type="button" role="tab" data-view="br" aria-selected={on === 'br'} onClick={() => pick('br')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" /></svg>Battle Royale<span className="cb-n" data-n="br">{countOf('br')}</span></button>
      </div>
      <SearchRow label="Search loadouts" placeholder="Search loadout name..." query={query} setQuery={refilter(setQuery)} sort={sort} setSort={refilter(setSort)} sortLabels={SORT_LABELS} sortPrefix="Sort: " />

      {/* Multiplayer's game modes (hidden on the BR tab) */}
      <div className="codm-pill-wrap" id="codmPillWrap" hidden={on !== 'mp'}>
        <div className="codm-pill-row" id="codmPills">
          {CHIPS.map(([k, label]) => (
            <button key={k} className={'codm-pill' + (chip === k ? ' active' : '')} data-type={k} onClick={() => refilter(setChip)(k)}><span className="codm-pill-dot"></span>{label}</button>
          ))}
        </div>
      </div>

      <div className="codm-grid" id="codmGrid">
        {result.slice(0, shown).map(l => (
          <div key={l.name} className="gun-card" data-type={l.type} data-name={l.name.toLowerCase()}>
            <div className="gun-card-imgwrap">
              <CardPic src={l.img} alt={l.name} onZoom={setZoom} placeholder={<>{RETICLE}<span className="gun-card-gun">{l.primary}</span></>} />
              <div className="gun-type-badge">{TYPE_LABELS[l.type] || l.type}</div>
            </div>
            <div className="gun-card-body">
              <div className="gun-card-name">
                <span className="gun-card-name-text">{l.name}</span>
                {l.code && (
                  <span className={'loadout-copy' + (copied === l.name ? ' copied' : '')} onClick={e => { e.stopPropagation(); navigator.clipboard.writeText(l.code).then(() => { setCopied(l.name); setTimeout(() => setCopied(c => (c === l.name ? null : c)), 1200); }); }}>
                    {COPY}<span className="loadout-copy-text">{copied === l.name ? 'Copied!' : l.code}</span>
                  </span>
                )}
              </div>
              <div className="gun-card-desc">{l.desc}</div>
              <div className="loadout-details">
                <div className="loadout-row"><span className="loadout-row-label">Primary</span><span className="loadout-row-value">{l.primary}</span></div>
                <div className="loadout-row"><span className="loadout-row-label">Secondary</span><span className="loadout-row-value">{l.secondary}</span></div>
                <div className="loadout-row"><span className="loadout-row-label">Perks</span><span className="loadout-perks-value">{l.perks.join(', ')}</span></div>
                <div className="loadout-row"><span className="loadout-row-label">Lethal</span><span className="loadout-row-value">{l.lethal}</span></div>
                <div className="loadout-row"><span className="loadout-row-label">Tactical</span><span className="loadout-row-value">{l.tactical}</span></div>
                <div className="loadout-row"><span className="loadout-row-label">Gear</span><span className="loadout-row-value">{l.gear}</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="codm-no-results" id="codmNoResults" style={{ display: result.length === 0 && !none ? 'block' : 'none' }}>No loadouts match your search.</div>
      <div className="codm-empty" id="codmEmpty" hidden={!none}>
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="20" /><circle cx="32" cy="32" r="1.5" /><path d="M32 2v16M32 46v16M2 32h16M46 32h16" /></svg>
        <b>No BR loadouts yet</b>
        <span>Battle Royale classes are on the way. Multiplayer has <span data-n="mp">{countOf('mp')}</span> ready now.</span>
        <button type="button" data-view="mp" onClick={() => pick('mp')}>See Multiplayer loadouts</button>
      </div>
      <ViewMore more={shown < result.length} onMore={() => setShown(n => n + PAGE_SIZE)} />
      <Lightbox src={zoom} onClose={closeZoom} />
    </>
  );
}
