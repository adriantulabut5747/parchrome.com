import { Head, More } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Weapons.wire';
import './weapons.css';

// Shown while the data loads; the drawing code writes over them.
const wait = { 'data-gk': '', inert: true };

export function Weapons() {
  return (
    <Wired className="gi gi--klee" wire={wire}>
        <div className="gi-frame">
          <Head title="All weapons" art={<div className="pb-art wl-fan" aria-hidden="true">
              <span>
                <img src="/images/genshin/weapon/Sword_Narukami.webp" alt="" width="256" height="512" />
              </span>
              <span>
                <img src="/images/genshin/weapon/Claymore_Wolfmound.webp" alt="" width="256" height="512" />
              </span>
              <span>
                <img src="/images/genshin/weapon/Pole_Homa.webp" alt="" width="256" height="512" />
              </span>
              <span>
                <img src="/images/genshin/weapon/Catalyst_Fourwinds.webp" alt="" width="256" height="512" />
              </span>
              <span>
                <img src="/images/genshin/weapon/Bow_Amos.webp" alt="" width="256" height="512" />
              </span>
            </div>}>Every weapon in the game. Open one for its passive, stats and materials.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="wlKlee">
                <Swap wait="Two weapons are on the weapon wish right now, so Klee put them on top!" own="Open one to see its passive at every refinement and what it takes to level it." />
              </span>
            </p>
          </div>
          {/* The finder (shared.css). Every choice is kept in the address, so a list can be shared. */}
          <div className="gi-finder">
            <label className="lb-search gi-find" htmlFor="wpQ">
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
            <div className="gi-tray gi-tray--sm" id="wlView" role="group" aria-label="Order">
              <button type="button" className="gi-tab" data-v="rarity">5★ first</button>
              <button type="button" className="gi-tab" data-v="atk">Highest ATK</button>
              <button type="button" className="gi-tab" data-v="az">A–Z</button>
            </div>
            <i className="gi-finder-br" />
            <div className="gi-tray gi-tray--sm" id="wlType" role="group" aria-label="Weapon type" />
            <select className="gi-sel" id="wlRarity" aria-label="Rarity" />
            <select className="gi-sel" id="wlSub" aria-label="Substat"><option>Any substat</option></select>
            <select className="gi-sel" id="wlDay" aria-label="Days the material domain is open" />
          </div>
          <div className="gi-sheet">
            <div className="wl-head"><span className="gi-count"><span id="wlCount" aria-live="polite">Weapons</span><button type="button" className="gi-clear" id="wlClear" hidden>Clear</button></span><span>Base ATK</span><span>Substat</span><span>Passive</span><span /></div>
            <div id="wlList">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="wl-row" {...wait}><span className="gi-tile r5" /><span className="wl-name"><b>Weapon name</b><small>Type · 5★</small></span><span className="wl-atk">000</span><span className="wl-sub"><b>00%</b><small>Substat</small></span><span className="wl-pas">What its passive does, in a line or two.</span></div>
              ))}
            </div>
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
                  <b>Weapon</b>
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
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Weapon data and art: Project Amber (gi.yatta.moe). Checked for new weapons every three hours.</p>
        </div>
    </Wired>
  );
}
