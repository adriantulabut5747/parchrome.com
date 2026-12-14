import { More } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Weapons.wire';

export function Weapons() {
  return (
    <Wired className="gi gi--klee" wire={wire}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css). Its art is drawn here: one 5-star of each
               type on its gold backing, slanted like the 10-pull screen (genshin-weapons.css "HEADER
               FAN"). Static on purpose: a header never changes with the data. */}
          <header className="gi-tb ch-tb wp-tb">
            <div className="gi-tb-art ch-fan wp-fan" aria-hidden="true">
              <span className="r5">
                <img src="/images/genshin/weapon/Sword_Narukami.webp" alt="" width="256" height="512" />
              </span>
              <span className="r5">
                <img src="/images/genshin/weapon/Claymore_Wolfmound.webp" alt="" width="256" height="512" />
              </span>
              <span className="r5">
                <img src="/images/genshin/weapon/Pole_Homa.webp" alt="" width="256" height="512" />
              </span>
              <span className="r5">
                <img src="/images/genshin/weapon/Catalyst_Fourwinds.webp" alt="" width="256" height="512" />
              </span>
              <span className="r5">
                <img src="/images/genshin/weapon/Bow_Amos.webp" alt="" width="256" height="512" />
              </span>
            </div>
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/weapons.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  All{' '}
                  <em>weapons</em>
                </h1>
                <p className="gi-tb-desc">Every weapon in the game. Open one for its passive at every refinement, stats by level and what it takes to ascend.</p>
                <ul className="gi-tb-facts" id="wpFacts">
                  {GK1}
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="wpKlee">
                <Swap wait={GK2} own={'Klee is digging through the weapon chest…'} />
              </span>
            </p>
          </div>
          {/* View + search, then the filters. Every choice is kept in the address
               (?view=rarity&type=bow... and ?w=<weapon> for the open drawer). genshin-weapons.js. */}
          <div className="gi-bar">
            <div className="gi-tray" id="wpView" role="group" aria-label="Show">
              <button type="button" className="gi-tab" data-v="type">By type</button>
              {' '}
              <button type="button" className="gi-tab" data-v="rarity">By rarity</button>
              {' '}
              <button type="button" className="gi-tab" data-v="az">A–Z</button>
            </div>
            <div className="ch-find-row">
              <label className="lb-search ch-find" htmlFor="wpQ">
                <span className="gi-vh">Find a weapon</span>
                {' '}
                <input id="wpQ" className="lb-search-input" type="search" placeholder="Find a weapon" autoComplete="off" spellCheck="false" />
                {' '}
                <span className="lb-search-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </label>
              {' '}
              <button type="button" className="gi-key ch-more-key" id="wpMoreKey" aria-expanded="false" aria-controls="wpMore">
                <svg viewBox="0 0 24 24">
                  <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                  <circle cx="16" cy="7" r="2" />
                  <circle cx="10" cy="17" r="2" />
                </svg>
                Filters
                <b id="wpMoreN" hidden />
              </button>
            </div>
          </div>
          <div className="ch-filters wp-filters">
            <div className="gi-tray gi-tray--sm" id="wpType" role="group" aria-label="Weapon type">
              {GK3}
            </div>
            <div className="ch-more" id="wpMore">
              <div className="gi-tray gi-tray--sm" id="wpRarity" role="group" aria-label="Rarity">
                {GK4}
              </div>
              <div className="gi-tray gi-tray--sm" id="wpDay" role="group" aria-label="Material domain days">
                {GK5}
              </div>
              <div className="gi-tray gi-tray--sm" id="wpSub" role="group" aria-label="Substat">
                {GK6}
              </div>
            </div>
            <p className="ch-count">
              <span id="wpCount" aria-live="polite">
                {GK7}
              </span>
              <button type="button" className="ch-clear" id="wpClear" hidden>Clear filters</button>
            </p>
          </div>
          {/* On the weapon wish now: the feed's Weapon Event Wish (genshin-weapons.js "LIVE WISH"). */}
          <section className="gi-box wp-live" id="wpLive" hidden aria-labelledby="wpLiveT" data-gk-show="">
            {GK8}
          </section>
          <div className="ch-list" id="wpList">
            {GK9}
          </div>
          {/* The details panel (genshin-weapons.css "DRAWER"): a <dialog> holding one sheet, centred on desktop
               (Artifacts' layout: the hero fixed on the left, #wpDInfo scrolls on the right), a bottom sheet on
               phones. The sheet's header is the More sheet's recipe (icon well, title + count, raised keys) plus
               prev / next; phones get the grab handle (drag down to close). The hero's sky (#wpHero: ground, star dust,
               rising stars, the gold frame) stays put; genshin-weapons.js only swaps #wpHeroIn and #wpDMain. */}
          <dialog className="wp-drawer" id="wpDrawer" aria-labelledby="wpDName">
            <div className="wp-sheet" id="wpSheet">
              <div className="gi-grip" id="wpGrip" aria-hidden="true" />
              <header className="wp-d-bar" id="wpDBar">
                <span className="mx-hdr-ico wp-d-ico" id="wpDIco" />
                {' '}
                <span className="wp-d-ttl">
                  <b>Weapon details</b>
                  <span id="wpDPos" />
                </span>
                {' '}
                <div className="wp-d-keys">
                  <button type="button" className="gi-key wp-d-sq" id="wpDPrev" aria-label="Previous weapon" title="Previous (left arrow)">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  {' '}
                  <button type="button" className="gi-key wp-d-sq" id="wpDNext" aria-label="Next weapon" title="Next (right arrow)">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  {' '}
                  <span className="wp-d-sep" aria-hidden="true" />
                  {' '}
                  <button type="button" className="gi-key wp-d-copy" id="wpDCopy">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                    </svg>
                    <span>Copy link</span>
                  </button>
                  {' '}
                  <button type="button" className="gi-key wp-d-sq" id="wpDClose" aria-label="Close">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
              </header>
              <div className="wp-d-body" id="wpDBody" tabIndex={-1} autoFocus>
                <div className="wp-hero" id="wpHero">
                  <span className="gi-tbf wp-tbf" aria-hidden="true">
                    <i className="gi-tbf-c gi-tbf-c--tl" />
                    <i className="gi-tbf-c gi-tbf-c--tr" />
                    <i className="gi-tbf-c gi-tbf-c--bl" />
                    <i className="gi-tbf-c gi-tbf-c--br" />
                  </span>
                  {' '}
                  <div className="wp-hero-in" id="wpHeroIn" />
                </div>
                <div className="wp-d-info" id="wpDInfo">
                  <nav className="wp-jump" id="wpJump" aria-label="Sections" />
                  <div className="wp-d-main" id="wpDMain" />
                </div>
              </div>
            </div>
          </dialog>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the note under it. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="wpQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="wpQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee only needs a catalyst, but she checked every weapon anyway! Tell Klee what else you want to know.</span>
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
                  <span className="gi-qa-q">What do the day filters mean?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The days that weapon’s ascension material domain is open. Every domain is open on Sunday, and the day marked red is today on your server.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/weapons.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Do the stats include refinement?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. They’re the game’s base values at each level, before refinement or artifacts. Open a weapon to see them level by level.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/banners.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">What’s the “On the weapon wish now” box?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The weapons on the current Epitome Invocation and when it ends. It only shows while a weapon wish is running; Banner details has the rates.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When do new weapons show up?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The list is checked for new weapons every three hours from Project Amber, so a new weapon joins within hours of its release.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/weapons">
            <a className="gi-box gi-card" href="/genshin-impact/banners">
              <div>
                <b>Current banners</b>
                <p>The two 5-star weapons on the Epitome Invocation right now, and when it ends.</p>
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
          <p className="gi-note">"Mon / Thu" and the other day filters = the days the weapon's ascension material domain is open (every domain is open on Sunday). The day marked red is today on your server. Stats are the game's base values at each level, before refinement or artifacts.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Weapon data and art: Project Amber (gi.yatta.moe). Checked for new weapons every three hours.</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>253</b>
    weapons
  </li>
  <li data-gk="" inert>
    <b>76</b>
    5★
  </li>
  <li data-gk="" inert>
    <b>143</b>
    4★
  </li>
  <li data-gk="" inert>
    <b>34</b>
    3★ and under
  </li>
</>
);
const GK2 = (
<>
  <span>Klee counted 253 weapons! Starsealed Edict and Splendor of Tranquil Waters are on the weapon wish right now.</span>
</>
);
const GK3 = (
<>
  <button type="button" className="gi-tab active" data-v="" aria-pressed="true" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="sword" aria-pressed="false" data-gk="" inert>Sword</button>
  <button type="button" className="gi-tab" data-v="claymore" aria-pressed="false" data-gk="" inert>Claymore</button>
  <button type="button" className="gi-tab" data-v="polearm" aria-pressed="false" data-gk="" inert>Polearm</button>
  <button type="button" className="gi-tab" data-v="catalyst" aria-pressed="false" data-gk="" inert>Catalyst</button>
  <button type="button" className="gi-tab" data-v="bow" aria-pressed="false" data-gk="" inert>Bow</button>
</>
);
const GK4 = (
<>
  <button type="button" className="gi-tab active" data-v="" aria-pressed="true" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="5" aria-pressed="false" data-gk="" inert>5★</button>
  <button type="button" className="gi-tab" data-v="4" aria-pressed="false" data-gk="" inert>4★</button>
  <button type="button" className="gi-tab" data-v="3" aria-pressed="false" data-gk="" inert>3★</button>
  <button type="button" className="gi-tab" data-v="2" aria-pressed="false" data-gk="" inert>2★</button>
  <button type="button" className="gi-tab" data-v="1" aria-pressed="false" data-gk="" inert>1★</button>
</>
);
const GK5 = (
<>
  <button type="button" className="gi-tab active" data-v="" aria-pressed="true" data-gk="" inert>Any day</button>
  <button type="button" className="gi-tab" data-v="0" aria-pressed="false" data-gk="" inert>Mon / Thu</button>
  <button type="button" className="gi-tab" data-v="1" aria-pressed="false" data-gk="" inert>Tue / Fri</button>
  <button type="button" className="gi-tab" data-v="2" aria-pressed="false" data-gk="" inert>
    Wed / Sat
    <i className="wp-today" />
  </button>
</>
);
const GK6 = (
<>
  <button type="button" className="gi-tab active" data-v="" aria-pressed="true" data-gk="" inert>Any substat</button>
  <button type="button" className="gi-tab" data-v="atk" aria-pressed="false" data-gk="" inert>ATK</button>
  <button type="button" className="gi-tab" data-v="crit-dmg" aria-pressed="false" data-gk="" inert>CRIT DMG</button>
  <button type="button" className="gi-tab" data-v="crit-rate" aria-pressed="false" data-gk="" inert>CRIT Rate</button>
  <button type="button" className="gi-tab" data-v="def" aria-pressed="false" data-gk="" inert>DEF</button>
  <button type="button" className="gi-tab" data-v="elemental-mastery" aria-pressed="false" data-gk="" inert>Elemental Mastery</button>
  <button type="button" className="gi-tab" data-v="energy-recharge" aria-pressed="false" data-gk="" inert>Energy Recharge</button>
  <button type="button" className="gi-tab" data-v="hp" aria-pressed="false" data-gk="" inert>HP</button>
  <button type="button" className="gi-tab" data-v="physical-dmg-bonus" aria-pressed="false" data-gk="" inert>Physical DMG</button>
  <button type="button" className="gi-tab" data-v="none" aria-pressed="false" data-gk="" inert>No substat</button>
</>
);
const GK7 = (
<>
  <b data-gk="" inert>253</b>
  <span data-gk="" inert>weapons</span>
</>
);
const GK8 = (
<>
  <div className="wp-live-copy" data-gk="" inert>
    <p className="gi-eyebrow">Epitome Invocation · 7.2</p>
    <h2 className="wp-live-t">On the weapon wish now</h2>
    <p className="wp-live-end">
      Ends in{' '}
      <b data-end-srv="1795514340">10d 4h</b>
    </p>
    {' '}
    <a className="gi-key wp-live-key">
      Banner details
      <svg viewBox="0 0 24 24" aria-hidden="true" />
    </a>
  </div>
  <ul className="wp-live-five" data-gk="" inert>
    <li>
      <button type="button" className="wp-mini r5" data-id="14525">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='512'/%3E" alt="" />
        <span>
          <b>Starsealed Edict</b>
          <i>Catalyst · CRIT DMG</i>
        </span>
      </button>
    </li>
    <li>
      <button type="button" className="wp-mini r5" data-id="11513">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='512'/%3E" alt="" />
        <span>
          <b>Splendor of Tranquil Waters</b>
          <i>Sword · CRIT DMG</i>
        </span>
      </button>
    </li>
  </ul>
  <ul className="wp-live-four" data-gk="" inert>
    <li>
      <button type="button" className="wp-mini r4" data-id="11427">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='512'/%3E" alt="" />
        <span>
          <b>The Dockhand's Assistant</b>
          <i>Sword · HP</i>
        </span>
      </button>
    </li>
    <li>
      <button type="button" className="wp-mini r4" data-id="13427">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='512'/%3E" alt="" />
        <span>
          <b>Prospector's Drill</b>
          <i>Polearm · ATK</i>
        </span>
      </button>
    </li>
    <li>
      <button type="button" className="wp-mini r4" data-id="14434">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='512'/%3E" alt="" />
        <span>
          <b>Dawning Frost</b>
          <i>Catalyst · CRIT DMG</i>
        </span>
      </button>
    </li>
    <li>
      <button type="button" className="wp-mini r4" data-id="12405">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='512'/%3E" alt="" />
        <span>
          <b>Rainslasher</b>
          <i>Claymore · Elemental Mastery</i>
        </span>
      </button>
    </li>
    <li>
      <button type="button" className="wp-mini r4" data-id="15405">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='512'/%3E" alt="" />
        <span>
          <b>Rust</b>
          <i>Bow · ATK</i>
        </span>
      </button>
    </li>
  </ul>
</>
);
const GK9 = (
<>
  <section className="ch-nat wp-band" data-gk="" inert>
    <header className="ch-nat-head wp-head">
      <img className="wp-head-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='512'/%3E" alt="" />
      <div>
        <h2>Sword</h2>
        <p>19 five-star · 32 four-star</p>
      </div>
      {' '}
      <span className="ch-nat-n">
        <b>59</b>
        {' '}weapons
      </span>
    </header>
    <ul className="ch-grid wp-grid">
      <li>
        <button type="button" className="wp-card r5" data-id="11515">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Absolution</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11501">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            Phys DMG
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Aquila Favonia</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11518">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT Rate
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Athame Artis</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11517">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT Rate
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Azurelight</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11522">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Beyond the Chrysalis</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11521">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT Rate
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Exaiphanes Blade</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11503">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            EM
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Freedom-Sworn</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11510">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT Rate
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Haran Geppaku Futsu</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11511">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            HP
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Key of Khaj-Nisut</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11512">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Light of Foliar Incision</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11519">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Lightbearing Moonshard</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11509">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Mistsplitter Reforged</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11516">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            DEF
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Peak Patrol Song</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11505">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT Rate
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Primordial Jade Cutter</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11502">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ER
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Skyward Blade</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11513">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
          <span className="ch-tags">
            <span className="ch-live">On wish</span>
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Splendor of Tranquil Waters</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11504">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ATK
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Summit Shaper</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11514">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Uraku Misugiri</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r5" data-id="11520">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT Rate
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Whitelake Frostfeather</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11414">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ATK
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Amenoma Kageuchi</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11408">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Blackcliff Longsword</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11432">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ATK
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Calamity of Eshu</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11415">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            DEF
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Cinnabar Spindle</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11436">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            EM
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Emberwell</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11401">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ER
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Favonius Sword</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11413">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ER
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Festering Desire</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11425">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ATK
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Finale of the Deep</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11426">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ER
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Fleuve Cendre Ferryman</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11431">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            DEF
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Flute of Ezpitzal</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11435">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT Rate
          </span>
          {' '}
          <span className="wp-tile-foot">
            <b>Heretic's Molten Blade</b>
            <span className="wp-tile-stars" aria-hidden="true">★★★★</span>
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11407">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            EM
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11416">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ATK
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11405">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ATK
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11434">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            ATK
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11437">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            CRIT DMG
          </span>
        </button>
      </li>
      <li>
        <button type="button" className="wp-card r4" data-id="11406">
          <img className="wp-tile-ico" width="256" height="256" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          {' '}
          <span className="wp-tile-tag">
            <svg className="wp-si" viewBox="0 0 24 24" aria-hidden="true" />
            Phys DMG
          </span>
        </button>
      </li>
    </ul>
  </section>
</>
);
