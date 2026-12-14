import { Wired } from './Wired';
import { RxBox } from './rx';
import { wire } from './Lobby.wire';

export function Lobby() {
  return (
    <Wired className="gi gi--klee" wire={wire}>
        {/* HERO (Oct 22 2026, v5): one fixed picture -- Klee at her campfire
             (images/genshin/art/klee-campfire.webp), anchored to the Today panel so she sits just
             left of it; its edges fade out (CSS mask). The copy is centred top to bottom on the
             left, with one live line (#giLede, genshin-lobby.js lede()). Phones: Klee + the fire as a
             band on top that fades into the page, the copy under it. */}
        <section className="gi-hero" id="giHero" aria-labelledby="giHeroT">
          <div className="gi-hero-bg" aria-hidden="true" />
          <div className="gi-hero-fx" aria-hidden="true">
            <i style={{ "--x": ".40", "--t": "-2s", "--d": "9s", "--dx": "-30px" } as React.CSSProperties} />
            <i style={{ "--x": ".42", "--t": "-5s", "--d": "11s", "--dx": "20px", "--s": "2px" } as React.CSSProperties} />
            <i style={{ "--x": ".44", "--t": "-1s", "--d": "10s", "--dx": "-14px" } as React.CSSProperties} />
            <i style={{ "--x": ".46", "--t": "-7s", "--d": "12s", "--dx": "36px", "--s": "2px" } as React.CSSProperties} />
            <i style={{ "--x": ".41", "--t": "-9s", "--d": "13s", "--dx": "46px", "--s": "2px" } as React.CSSProperties} />
            <i style={{ "--x": ".43", "--t": "-4s", "--d": "8s", "--dx": "-40px" } as React.CSSProperties} />
            <i style={{ "--x": ".45", "--t": "-11s", "--d": "14s", "--dx": "10px", "--s": "5px" } as React.CSSProperties} />
            <i style={{ "--x": ".48", "--t": "-6s", "--d": "10s", "--dx": "-24px", "--s": "2px" } as React.CSSProperties} />
            <i style={{ "--x": ".39", "--t": "-3s", "--d": "7s", "--dx": "-56px", "--s": "4px" } as React.CSSProperties} />
            <i style={{ "--x": ".47", "--t": "-8s", "--d": "9s", "--dx": "60px" } as React.CSSProperties} />
            <i style={{ "--x": ".44", "--t": "-10s", "--d": "12s", "--dx": "-8px", "--s": "2px" } as React.CSSProperties} />
            <i style={{ "--x": ".42", "--t": "-12s", "--d": "15s", "--dx": "28px", "--s": "5px" } as React.CSSProperties} />
            <i style={{ "--x": ".46", "--t": "-1.5s", "--d": "8s", "--dx": "-34px", "--s": "2px" } as React.CSSProperties} />
            <i style={{ "--x": ".43", "--t": "-6.5s", "--d": "11s", "--dx": "52px", "--s": "4px" } as React.CSSProperties} />
            <i style={{ "--x": ".45", "--t": "-3.5s", "--d": "10s", "--dx": "-62px" } as React.CSSProperties} />
            <i style={{ "--x": ".41", "--t": "-13s", "--d": "14s", "--dx": "16px", "--s": "2px" } as React.CSSProperties} />
          </div>
          <div className="gi-frame gi-hero-grid">
            <div className="gi-hero-main">
              <div className="gi-hero-head">
                <p className="gi-kicker">
                  Genshin Impact{' '}
                  <span aria-hidden="true">·</span>
                  {' '}Version{' '}
                  <span id="giVer">--</span>
                </p>
                <h1 className="gi-hero-title" id="giHeroT">
                  <span className="gi-vh">Genshin Impact:</span>
                  <small>Klee's guide to</small>
                  {' '}Teyvat
                  <em>.</em>
                </h1>
              </div>
              {/* DID YOU KNOW? (Oct 27 2026): Klee's dialogue box, now a rotating fact box like the TH pages'
                   (th-layouts.js): the live line first, then genshin-dyk.json's facts shuffled, 6 s each, always
                   three lines tall. Hover / focus holds it, a click or tap skips on (genshin-lobby.js dyk()). */}
              <div className="gi-say" id="giDyk" tabIndex={0} aria-label="Did you know? Click for the next fact">
                <p className="gi-say-who">
                  Klee{' '}
                  <small>Did you know?</small>
                </p>
                <div className="gi-lede" id="giLede">
                  <p className="gi-dyk is-on">Wishes, events, codes and resets from Teyvat, refreshed every three hours.</p>
                </div>
                {' '}
                <i className="gi-say-next" aria-hidden="true" />
              </div>
              {/* PLAYER SEARCH (Oct 23 2026): Search asks /api/genshin who the UID is and shows them
                   in #giHit (genshin-lobby.js "PLAYER SEARCH"); their card opens the player page.
                   Nothing is fetched before the first Search. */}
              <div className="gi-hero-cta">
                <div className="gi-find" id="giFind">
                  <form className="gi-look-form" id="giLook" autoComplete="off" noValidate>
                    <div className="lb-search gi-find-field">
                      <input className="lb-search-input" type="text" id="giUid" inputMode="numeric" maxLength={10} placeholder=" " spellCheck="false" aria-label="Track any player: enter their UID" enterKeyHint="search" />
                      {' '}
                      {/* Two-size placeholder (a native one is one size): hidden once you type (genshin-lobby.css). */}
                      {' '}
                      <span className="gi-find-ph" aria-hidden="true">
                        <b>Track any player</b>
                        <small>e.g. 824547492</small>
                      </span>
                      {' '}
                      <span className="gi-uid-server" id="giUidServer" />
                      {' '}
                      <button type="submit" className="lb-search-btn" aria-label="Track player">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="11" cy="11" r="6.5" />
                          <path d="m20 20-4.2-4.2" />
                        </svg>
                      </button>
                    </div>
                  </form>
                  <p className="gi-look-status" aria-live="polite" />
                  <div className="gi-hit" id="giHit" aria-live="polite" hidden />
                </div>
              </div>
            </div>
            {/* TODAY IN TEYVAT (Oct 22 2026): a quiet glass panel on the hero's right --
                 reset clock, today's books, next birthday. The resets and codes it used to
                 hold sit beside the wish card now, so this stays light. */}
            <aside className="gi-today" aria-labelledby="giTodayT">
              <div className="gi-today-cell">
                <div className="gi-today-top">
                  <h2 className="gi-today-h" id="giTodayT">Daily Commissions</h2>
                  <div className="gi-tray gi-tray--xs" id="giServer" role="tablist" aria-label="Server">
                    <button type="button" className="gi-tab" data-server="asia" role="tab">Asia</button>
                    {' '}
                    <button type="button" className="gi-tab" data-server="america" role="tab">NA</button>
                    {' '}
                    <button type="button" className="gi-tab" data-server="europe" role="tab">EU</button>
                  </div>
                </div>
                {' '}
                <span className="gi-label">Resets in</span>
                {' '}
                <span className="gi-today-big" id="giReset">--:--:--</span>
              </div>
              {' '}
              <a className="gi-today-cell" href="#farm">
                <div className="gi-today-top">
                  <span className="gi-label">Talent books today</span>
                  <small className="gi-today-day" id="giFarmDay" />
                </div>
                <div className="gi-today-books" id="giTodayBooks" />
              </a>
              {' '}
              <a className="gi-today-cell" href="/genshin-impact/birthdays">
                <span className="gi-label" id="giBdayLabel">Birthday</span>
                {' '}
                <div className="gi-today-bday" id="giBday" />
              </a>
            </aside>
          </div>
        </section>
        <div className="gi-frame">
          {/* KLEE'S MAP (Oct 27 2026, Adrian: "like the CoC home page, show all the important pages"):
               Klee (her happy wish-card art, images/genshin/strip/Klee.webp) presents the section. Four
               featured pages by hand, then every page of the section by group, built from game-nav.json
               (genshin-lobby.js map()), so a new page shows up here on its own. "soon" pages are greyed. */}
          <section className="gi-sec" id="map" aria-labelledby="giMapT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="giMapT">
                  Klee's{' '}
                  <em>map.</em>
                </h2>
                <p className="mch-sec-sub">Every page in Parchrome's Genshin section, in one place.</p>
              </div>
            </header>
            <div className="gm">
              <aside className="gm-guide">
                <div className="gm-guide-art" aria-hidden="true" />
                <div className="gm-guide-say">
                  <p className="gi-say-who">
                    Klee{' '}
                    <small>Your guide</small>
                  </p>
                  <p>Klee drew a map of everything here! Start with the big four, then go exploring.</p>
                </div>
              </aside>
              <div className="gm-feat">
                <a className="gm-card" href="/genshin-impact/banners" style={{ "--nc": "url('/images/genshin/namecard/live.webp')" } as React.CSSProperties}>
                  <span className="gm-ic">
                    <img src="/images/genshin/nav/banners.webp" alt="" width="40" height="40" />
                  </span>
                  <span className="gm-txt">
                    <b>Banners</b>
                    <span>Who’s on the wishes, the rates and when they end.</span>
                  </span>
                  <span className="gm-go">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
                {' '}
                <a className="gm-card" href="/genshin-impact/characters" style={{ "--nc": "url('/images/genshin/namecard/database.webp')" } as React.CSSProperties}>
                  <span className="gm-ic">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="40" height="40" />
                  </span>
                  <span className="gm-txt">
                    <b>Characters</b>
                    <span>Every character by nation, element, weapon and rarity.</span>
                  </span>
                  <span className="gm-go">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
                {' '}
                <a className="gm-card" href="/genshin-impact/player" style={{ "--nc": "url('/images/genshin/namecard/lookup.webp')" } as React.CSSProperties}>
                  <span className="gm-ic">
                    <img src="/images/genshin/nav/player.webp" alt="" width="40" height="40" />
                  </span>
                  <span className="gm-txt">
                    <b>Player lookup</b>
                    <span>Any UID’s builds and stats from their showcase.</span>
                  </span>
                  <span className="gm-go">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
                {' '}
                <a className="gm-card" href="/genshin-impact/wish-simulator" style={{ "--nc": "url('/images/genshin/namecard/tools.webp')" } as React.CSSProperties}>
                  <span className="gm-ic">
                    <img src="/images/genshin/nav/wish-simulator.webp" alt="" width="40" height="40" />
                  </span>
                  <span className="gm-txt">
                    <b>Wish simulator</b>
                    <span>Spend pretend Primogems on the live banners.</span>
                  </span>
                  <span className="gm-go">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </div>
              <div className="gi-box gm-groups" id="giMap" />
            </div>
          </section>
          {/* CURRENT WISHES (Oct 27 2026; replaces the Current banners v3 card, Adrian didn't like it):
               one light card per live wish -- the featured 5-star's wish art on its element's colour, title,
               the 4-stars, the end clock -- all opening the Banners page (which keeps the full card).
               genshin-lobby.js wishes(). */}
          <section className="gi-sec" id="wishes" aria-labelledby="giWishesT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="giWishesT">
                  Current{' '}
                  <em>wishes.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee's rule: wish for the one you love, not just the strongest!</span>
              </p>
            </div>
            <div className="gi-row gwl" id="giWishes">
              <p className="gi-empty">Loading the wishes…</p>
            </div>
            <div className="gi-foot">
              <a className="gi-key gi-foot-key" href="/genshin-impact/banners">
                All banners
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </section>
        </div>
        {/* CHARACTER BUILD GUIDES (was Nations, Oct 22 2026; renamed by Adrian): full-bleed band on the picked
             nation's official namecard, every playable character from there. Every face opens
             that character's page (/genshin-impact/characters/<slug>): Adrian is building them all. */}
        <section className="gi-nat" id="nations" aria-labelledby="giNatT">
          <div className="gi-nat-bg" id="giNatBg" aria-hidden="true" />
          <div className="gi-frame">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="giNatT">
                  Character{' '}
                  <em>Builds</em>
                </h2>
                <p className="mch-sec-sub">A build guide for every playable character. Pick a nation, then a face.</p>
              </div>
            </header>
            <div className="gi-tray" id="giNatTabs" role="tablist" aria-label="Nations" />
            <div className="gi-nat-body">
              <div className="gi-nat-info">
                <h3 className="gi-nat-name" id="giNatName">Mondstadt</h3>
                <p className="gi-nat-ideal" id="giNatIdeal" />
                <p className="gi-nat-count">
                  <b id="giNatCount">--</b>
                  <span>character builds</span>
                </p>
                {' '}
                <a className="gi-key gi-key--red gi-nat-all gi-all" id="giNatAll" href="/genshin-impact/characters">
                  View all characters
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
              <div className="gi-nat-chars" id="giNatChars" />
            </div>
          </div>
        </section>
        <div className="gi-frame">
          <section className="gi-sec" id="events" aria-labelledby="giEvT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="giEvT">
                  Live{' '}
                  <em>events.</em>
                </h2>
              </div>
              <div className="gi-acts">
                <button type="button" className="gi-key gi-arrow" data-row="giEvents" data-dir="-1" aria-label="Scroll back">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="gi-key gi-arrow" data-row="giEvents" data-dir="1" aria-label="Scroll on">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Events hand out Primogems too. Klee never skips one!</span>
              </p>
            </div>
            <div className="gi-row" id="giEvents">
              <p className="gi-empty">Loading events…</p>
            </div>
          </section>
          <section className="gi-sec" id="codes" aria-labelledby="giCodesT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="giCodesT">
                  Redeem{' '}
                  <em>codes.</em>
                </h2>
                <p className="mch-sec-sub" id="giCodesSub">Every live code with Primogems in it.</p>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Codes run out fast. Klee redeems them the second she finds one!</span>
              </p>
            </div>
            <div className="gi-codes" id="giCodes">
              <p className="gi-empty">Loading codes…</p>
            </div>
            <div className="gi-foot">
              <a className="gi-key gi-foot-key" href="/genshin-impact/codes" id="giCodesAll">
                All codes
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </section>
        </div>
        {/* FARM TODAY (Oct 22 2026): its own band on the floating city -- the same art and
             size as "Coming to Parchrome" (.gi-city). One card per nation (that nation's
             namecard on top): its talent book(s) with who uses them, then its weapon material.
             The cards scroll sideways (eight nations). */}
        <section className="gi-city gi-farm-band" id="farm" aria-labelledby="giFarmT">
          <div className="gi-city-bg" aria-hidden="true" />
          <div className="gi-frame">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="giFarmT">
                  Farm{' '}
                  <em>today.</em>
                </h2>
                <p className="mch-sec-sub" id="giFarmSub">Today's talent books and weapon materials, by nation.</p>
              </div>
              <div className="gi-acts">
                <button type="button" className="gi-key gi-arrow" data-row="giFarm" data-dir="-1" aria-label="Scroll back">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="gi-key gi-arrow" data-row="giFarm" data-dir="1" aria-label="Scroll on">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span id="giFarmKlee">Domains switch at the daily reset. On Sunday every one of them is open!</span>
              </p>
            </div>
            <div className="gi-row gi-farm" id="giFarm">
              <p className="gi-empty">Loading…</p>
            </div>
            <div className="gi-foot">
              <a className="gi-key gi-foot-key" href="/genshin-impact/farm">
                Full schedule
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <div className="gi-frame">
          {/* REACTIONS (Oct 22 2026; shared engine Oct 26 2026): the drawn element wheel, built by genshin-reactions.js
               from genshin-reactions.json, the same one the Reactions chart page uses. Pick two elements; the
               Classic / Lunar / Stellar tray shows how Nod-Krai's and Snezhnaya's characters swap a reaction. */}
          <section className="gi-sec" id="reactions" aria-labelledby="giRxT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="giRxT">
                  Elemental{' '}
                  <em>reactions.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee's favourite is Overloaded: Pyro and Electro go kaboom!</span>
              </p>
            </div>
            <RxBox className="gi-rx" kind="lobby" wait={null} />
          </section>
          {/* ASK KLEE (Oct 27 2026): the FAQ + the site's shared feedback box, like /coc/'s .qa
               (<details name="qa">: one open at a time, no script; answers stay in the page for search).
               Styles: genshin-lobby.css "ASK KLEE". The box is built into <div data-feedback> by 11layout.js. */}
          <section className="gi-sec gi-qa" id="faq" aria-labelledby="giQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="giQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee knows lots of answers! And tell Klee what to build next.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timeline.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where does this page get its numbers?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Wishes, events, codes and resets come from ennead.cc and Project Amber (yatta.moe); the countdown to the next version’s wishes comes from HoYoverse’s own notices. Parchrome refreshes them every three hours, so a brand-new code can take a little while to show up.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When do dailies and domains reset?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>At 4:00 server time, and each server keeps its own clock: Asia, America and Europe. Pick yours in the Daily Commissions panel at the top and every timer on the page follows it.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/player.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why doesn’t my UID show any characters?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    The search reads your in-game profile through Enka.Network. Characters only show if{' '}
                    <b>Show Character Details</b>
                    {' '}is on in your Character Showcase. Switch it on in game, wait a few minutes, then search again.
                  </p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/codes.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Do these codes still work?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    They’re the codes still listed as live, but HoYoverse can end one without warning. Redeem them early, and check{' '}
                    <a href="/genshin-impact/codes">Redeem codes</a>
                    {' '}for the full list.
                  </p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/pity.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">How does pity work on the character wish?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>A 5★ is guaranteed by pull 90, and from about pull 74 the odds climb fast (soft pity). If your 5★ isn’t the featured one, your next 5★ is. Your pity carries over between character wishes.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Who writes the build guides?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    Parchrome does, and every build is checked before it goes up. Pick any character in{' '}
                    <b>Character Build Guides</b>
                    {' '}to open theirs.
                  </p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Is Parchrome official?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. Parchrome is a fan site and isn’t affiliated with HoYoverse. Game art and names belong to HoYoverse.</p>
                </div>
              </details>
            </div>
          </section>
          {/* ENDGAME RESETS (Oct 23 2026): in the old Player lookup box (.gi-look, its moonlit shore
               as is) under the hero. Under Ask Klee since Oct 27 2026 (Adrian). Rows: genshin-lobby.js endgame(); styles: genshin-lobby.css "ENDGAME". */}
          <section className="gi-sec" id="endgame" aria-labelledby="giEndT">
            <div className="gi-box gi-look gi-eg">
              <div className="gi-eg-head">
                <p className="gi-eyebrow">Endgame</p>
                <h2 className="gi-title" id="giEndT">
                  Endgame{' '}
                  <em>resets.</em>
                </h2>
                <p className="mch-sec-sub">The current period of each challenge and its Primogem reward.</p>
                {' '}
                <a className="gi-key gi-all gi-eg-more" href="/genshin-impact/all-events#abyss">
                  Floors and seasons
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
              <div className="gi-eg-list" id="giEnd">
                <p className="gi-empty">Loading…</p>
              </div>
            </div>
          </section>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Live data: ennead.cc and Project Amber (yatta.moe). Times are server time; double-check codes in game.</p>
        </div>
    </Wired>
  );
}
