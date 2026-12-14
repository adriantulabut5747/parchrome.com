import { More } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Achievements.wire';

export function Achievements() {
  return (
    <Wired className="gi gi--klee ac" wire={wire}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css). Icon = the game's gold trophy (Wonders of the World's
               medal); art = six nation medals on a shelf arch (genshin-achievements.css "HEADER SHELF").
               Static on purpose. Facts: counted from /genshin-achievements.json + your ticks. */}
          <header className="gi-tb ac-tb">
            <div className="gi-tb-art ac-shelf" aria-hidden="true">
              <span>
                <img src="/images/genshin/achievement/A004.webp" alt="" width="128" height="128" />
              </span>
              <span>
                <img src="/images/genshin/achievement/A005.webp" alt="" width="128" height="128" />
              </span>
              <span>
                <img src="/images/genshin/achievement/A008.webp" alt="" width="128" height="128" />
              </span>
              <span>
                <img src="/images/genshin/achievement/A012.webp" alt="" width="128" height="128" />
              </span>
              <span>
                <img src="/images/genshin/achievement/A016.webp" alt="" width="128" height="128" />
              </span>
              <span>
                <img src="/images/genshin/achievement/A019.webp" alt="" width="128" height="128" />
              </span>
            </div>
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/achievements.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  All{' '}
                  <em>achievements</em>
                </h1>
                <p className="gi-tb-desc">Every achievement in the game, category by category. Tick what you've done, see the Primogems left and the namecards you're closest to.</p>
                <ul className="gi-tb-facts" id="acFacts">
                  {GK1}
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="acKlee">
                <Swap wait={GK2} own={'Klee is counting the achievements…'} />
              </span>
            </p>
          </div>
          {/* Your data note. */}
          <div className="gi-bar ac-bar">
            <p className="ac-saved" id="acSaved">Ticks are saved on this device.</p>
          </div>
          {/* YOUR PROGRESS (genshin-achievements.js "PROGRESS"): the drawn wheel (one segment per category,
               its length = its tiers, filled from the inside by how many you've done) | numbers + the in-game
               count from Enka | the three categories closest to their namecard. */}
          <section className="ac-prog-wrap" id="progress" aria-label="Your progress">
            <div className="gi-box ac-prog" id="acProg">
              {GK3}
            </div>
          </section>
          {/* NAMECARDS: all 71 a category gives, in the game's order. Earned = full colour; the rest dimmed
               with how many are left. A card opens its category. */}
          <section className="gi-sec" id="namecards" aria-labelledby="acCardsT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="acCardsT">
                  The namecard{' '}
                  <em>shelf.</em>
                </h2>
                <p className="mch-sec-sub" id="acCardsSub">
                  <Swap wait={GK4} own={'Finish a category to earn its namecard.'} />
                </p>
              </div>
              <div className="gi-acts">
                <div className="gi-tray gi-tray--sm" id="acShelfF" role="group" aria-label="Show">
                  <button type="button" className="gi-tab active" data-shelf="">All</button>
                  {' '}
                  <button type="button" className="gi-tab" data-shelf="got">Earned</button>
                  {' '}
                  <button type="button" className="gi-tab" data-shelf="left">Not yet</button>
                </div>
                {' '}
                <button type="button" className="gi-key gi-arrow" data-row="acShelf" data-dir="-1" aria-label="Scroll left">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="gi-key gi-arrow" data-row="acShelf" data-dir="1" aria-label="Scroll right">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="gi-key ac-shelf-all" id="acShelfAll" aria-haspopup="dialog" aria-controls="acNcd">View more</button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Finish every achievement in a category and its namecard is yours. Tap a card to open that category!</span>
              </p>
            </div>
            <div className="ac-shelf-row" id="acShelf">
              {GK5}
            </div>
            {/* VIEW MORE: the whole shelf, two a row, scrolling down. Centred on desktop, a bottom sheet with a grip
                       on phones (GI.sheetDrag). genshin-achievements.js copies the shelf's cards in on open. */}
            <dialog className="ac-ncd" id="acNcd" aria-labelledby="acNcdT">
              <div className="ac-ncd-panel" id="acNcdPanel">
                <div className="gi-grip" id="acNcdGrip" aria-hidden="true" />
                <header className="ac-ncd-bar" id="acNcdBar">
                  <span className="ac-ncd-ttl">
                    <b id="acNcdT">The namecard shelf</b>
                    <span id="acNcdN" />
                  </span>
                  {' '}
                  <button type="button" className="gi-key ac-ncd-x" id="acNcdX" aria-label="Close">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </header>
                <div className="ac-ncd-body" id="acNcdBody" tabIndex={-1}>
                  <div className="ac-ncd-grid" id="acNcdGrid" />
                </div>
              </div>
            </dialog>
          </section>
          {/* NEW: the latest version's achievements, tickable right here. */}
          <section className="gi-sec" id="new" aria-labelledby="acNewT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="acNewT">
                  New in{' '}
                  <em id="acNewV">
                    <Swap wait={GK6} own={'this version.'} />
                  </em>
                </h2>
                <p className="mch-sec-sub" id="acNewSub" />
              </div>
              <div className="gi-acts">
                <button type="button" className="gi-key gi-arrow" data-row="acNew" data-dir="-1" aria-label="Scroll left">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="gi-key gi-arrow" data-row="acNew" data-dir="1" aria-label="Scroll right">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>The newest achievements from the latest update. Klee always does the new ones first!</span>
              </p>
            </div>
            <div className="ac-new-row" id="acNew">
              {GK7}
            </div>
          </section>
          {/* CHECKLIST: categories on the left (phones: a picker key that opens them as a sheet), the picked one
               on the right. Search covers every category. Filters + the category are kept in the address
               (?c=<slug>&show=todo&ver=4&q=). A tier = one game id = one tick (UIAF's ids). */}
          <section className="gi-sec" id="checklist" aria-labelledby="acListT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="acListT">
                  The{' '}
                  <em>checklist.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Tap a star when you finish that tier. Klee saves your ticks on this device.</span>
              </p>
            </div>
            <div className="ac-tools">
              <label className="lb-search ac-find" htmlFor="acQ">
                <span className="gi-vh">Find an achievement</span>
                {' '}
                <input id="acQ" className="lb-search-input" type="search" placeholder="Find an achievement, quest or category" autoComplete="off" spellCheck="false" />
                {' '}
                <span className="lb-search-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </label>
              {' '}
              <div className="ac-tool-trays">
                <div className="gi-tray gi-tray--sm" id="acShow" role="group" aria-label="Show">
                  <button type="button" className="gi-tab" data-show="">All</button>
                  {' '}
                  <button type="button" className="gi-tab" data-show="todo">To do</button>
                  {' '}
                  <button type="button" className="gi-tab" data-show="done">Done</button>
                </div>
                <div className="gi-tray gi-tray--sm ac-ver" id="acVer" role="group" aria-label="Added in version">
                  {GK8}
                </div>
              </div>
            </div>
            <div className="ac-list">
              <button type="button" className="gi-box ac-pick" id="acPick" aria-haspopup="dialog" aria-controls="acSheet" />
              {' '}
              <nav className="gi-box ac-rail-box" id="acRailBox" aria-label="Categories">
                <div className="ac-rail-head">
                  <span className="gi-label" id="acRailN">
                    <Swap wait={GK9} own={'Categories'} />
                  </span>
                  <button type="button" className="ac-rail-close" id="acSheetClose" aria-label="Close">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
                <div className="ac-rail" id="acRail" tabIndex={-1}>
                  {GK10}
                </div>
              </nav>
              <div className="gi-box ac-pane" id="acPane">
                {GK11}
              </div>
            </div>
            <dialog className="ac-sheet" id="acSheet" aria-label="Categories" />
          </section>
          {/* BY THE NUMBERS: counted from the data. Achievements per version as bars (yours vs left), then four facts. */}
          <section className="gi-sec" id="numbers" aria-labelledby="acNumT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="acNumT">
                  By the{' '}
                  <em>numbers.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>How many achievements each update added, and how many you still have left.</span>
              </p>
            </div>
            <div className="gi-box ac-chart" id="acChart">
              {GK12}
            </div>
            <div className="ac-facts" id="acNumFacts">
              {GK13}
            </div>
          </section>
          {/* YOUR DATA: UIAF (uigf.org's achievement format, v1.1) in and out, so Snap.Hutao and the achievement
               scanners can fill the checklist. Export doubles as the backup. Nothing leaves the browser. */}
          <section className="gi-sec" id="data" aria-labelledby="acDataT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="acDataT">
                  Your{' '}
                  <em>data.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>New phone or computer? Save your ticks to a file here and load them on the other one.</span>
              </p>
            </div>
            <div className="ac-data">
              <div className="gi-box ac-io">
                <div className="ac-io-art" aria-hidden="true">
                  <span className="ac-file">
                    <b>UIAF</b>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="ac-io-copy">
                  <h3>Import or back up</h3>
                  <p>
                    Files use{' '}
                    <b>UIAF</b>
                    , the shared achievement format that Snap.Hutao and the achievement scanners export. Import adds what the file marks as done; tick "Replace" to start from the file instead.
                  </p>
                  <div className="ac-io-keys">
                    <button type="button" className="gi-key gi-key--red" id="acExport">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                      </svg>
                      Download backup
                    </button>
                    {' '}
                    <label className="gi-key ac-imp">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 20V9M7 14l5-5 5 5M5 4h14" />
                      </svg>
                      Import a file
                      <input type="file" id="acImport" accept=".json,application/json" />
                    </label>
                    {' '}
                    <label className="ac-check">
                      <input type="checkbox" id="acReplace" />
                      <span>Replace my ticks</span>
                    </label>
                  </div>
                  <p className="ac-io-msg" id="acIoMsg" aria-live="polite">You can also drop a file on this box.</p>
                </div>
              </div>
              <div className="gi-box ac-reset">
                <h3>Start over</h3>
                <p>Clears every tick on this device. Download a backup first if you might want them back.</p>
                {' '}
                <button type="button" className="gi-key" id="acReset">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                  </svg>
                  <span>Clear all ticks</span>
                </button>
              </div>
            </div>
          </section>
          {/* HOW ACHIEVEMENTS WORK: static, hand-written (Oct 24 2026). Adrian to fact-check every line. */}
          <section className="gi-sec" id="how" aria-labelledby="acHowT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="acHowT">
                  How achievements{' '}
                  <em>work.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee’s rules for getting every Primogem you earned!</span>
              </p>
            </div>
            <div className="gi-tips">
              <ul className="gi-box">
                <li>
                  <b>Stars are tiers</b>
                  {' '}
                  <p>An achievement with two or three stars is two or three achievements in one. Each star pays its own Primogems: usually 5, then 10, then 20.</p>
                </li>
                <li>
                  <b>Claim the Primogems yourself</b>
                  {' '}
                  <p>Finishing one isn't enough. Open Paimon Menu, then Achievements, and claim the reward, or the Primogems wait there.</p>
                </li>
                <li>
                  <b>A full category pays a namecard</b>
                  {' '}
                  <p>Finish every achievement in a category and its namecard is yours to wear on your profile. 71 categories give one.</p>
                </li>
                <li>
                  <b>Two never finish</b>
                  {' '}
                  <p>Wonders of the World and Memories of the Heart grow with every update, so they give no namecard and never reach 100%.</p>
                </li>
                <li>
                  <b>Some are hidden</b>
                  {' '}
                  <p>Hidden achievements don't show in the menu until you've earned them, so the game's list can look shorter than this one.</p>
                </li>
                <li>
                  <b>Quests lead to many</b>
                  {' '}
                  <p>Hundreds come from a quest. The checklist names that quest under the achievement ("Part of").</p>
                </li>
              </ul>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
                     feedback box (11layout.js). Answers follow the page's notes and "how it works" box. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="acQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="acQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee has a medal for blowing up the most fish. Probably! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/achievements.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Are my ticks saved?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes, in this browser on this device. Use Your data to back them up or move them to another device.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/player.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why is my in-game count different?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>This list includes hidden achievements, which don’t show in the game until you earn them. The in-game count comes from Enka.Network and updates when the game sends it.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/codes.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Do I get the Primogems on my own?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. Open the Paimon Menu, then Achievements, and claim the reward. Until you do, the Primogems wait there.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When do new achievements show up?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The list is checked for new achievements every three hours, so a new update’s achievements join within hours.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/achievements">
            <a className="gi-box gi-card" href="/genshin-impact/player">
              <div>
                <b>Player lookup</b>
                {' '}
                <p>Any UID's profile, achievement count and character builds.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/nations">
              <div>
                <b>Nations</b>
                {' '}
                <p>Every nation's people, farming, bosses and specialties.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">The list includes hidden achievements. The in-game count comes from Enka.Network and is the number your profile shows; it updates when the game sends it.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Achievements, medals and namecards: Project Amber (gi.yatta.moe). In-game count: Enka.Network. Checked for new achievements every three hours.</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>1,910</b>
    achievements
  </li>
  <li data-gk="" inert>
    <b>75</b>
    categories
  </li>
  <li data-gk="" inert>
    <b>14,460</b>
    Primogems
  </li>
  <li data-gk="" inert>
    <b>73</b>
    namecards
  </li>
</>
);
const GK2 = (
<>
  <span>Klee counted 1,910 achievements worth 14,460 Primogems! Tick the ones you've done.</span>
</>
);
const GK3 = (
<>
  <div className="ac-wheel is-first" data-gk="" inert>
    <svg viewBox="0 0 600 600" aria-hidden="true" />
    <div className="ac-w-mid">
      <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
      <b>0</b>
      <span>of 1,910 ticked</span>
      <small>0%</small>
    </div>
  </div>
  <div className="ac-mid" data-gk="" inert>
    <div className="ac-stats">
      <div className="ac-stat">
        <span className="gi-label">Ticked</span>
        <b>0</b>
        <small>of 1,910 · 0%</small>
        <i style={{ "--p": "0%" } as React.CSSProperties} />
      </div>
      <div className="ac-stat">
        <span className="gi-label">Primogems earned</span>
        <b className="ac-stat-primo">
          <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
          0
        </b>
        <small>14,460 still to earn</small>
        <i style={{ "--p": "0%" } as React.CSSProperties} />
      </div>
      <div className="ac-stat">
        <span className="gi-label">Namecards</span>
        <b>0</b>
        <small>of 73 earned</small>
        <i style={{ "--p": "0%" } as React.CSSProperties} />
      </div>
      <div className="ac-stat">
        <span className="gi-label">New in 7.2</span>
        <b>0</b>
        <small>of 55 ticked</small>
        <i style={{ "--p": "0%" } as React.CSSProperties} />
      </div>
    </div>
    <div className="ac-cmp">
      <span className="gi-label">Compare with the game</span>
      {' '}
      <form className="gi-look-form" noValidate>
        <label className="gi-uid">
          <span className="gi-vh">Your UID</span>
          <input type="text" maxLength={10} />
          <span className="gi-uid-server" />
        </label>
        {' '}
        <button type="submit" className="gi-key">
          <svg viewBox="0 0 24 24" aria-hidden="true" />
          <span className="gi-key-t">Check</span>
        </button>
      </form>
      <p className="gi-look-status" aria-live="polite">Your profile's achievement count, next to what you've ticked.</p>
      <div className="ac-cmp-out" />
    </div>
  </div>
  <div className="ac-close" data-gk="" inert>
    <span className="gi-label">Quickest namecards</span>
    <div className="ac-near-list">
      <button type="button" className="ac-near" data-c="olah_series_i">
        <img className="ac-near-m" width="44" height="44" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
        {' '}
        <span className="ac-near-t">
          <b>Olah!: Series I</b>
          <small>2 left · 10 Primogems</small>
          <i style={{ "--p": "0%" } as React.CSSProperties} />
        </span>
        {' '}
        <img className="ac-near-c" width="84" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
      </button>
      <button type="button" className="ac-near" data-c="snezhnaya_does_not_believe_in_tears_series_i">
        <img className="ac-near-m" width="44" height="44" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
        {' '}
        <span className="ac-near-t">
          <b>Snezhnaya Does Not Believe in Tears: Series I</b>
          <small>2 left · 10 Primogems</small>
          <i style={{ "--p": "0%" } as React.CSSProperties} />
        </span>
        {' '}
        <img className="ac-near-c" width="84" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
      </button>
      <button type="button" className="ac-near" data-c="mortal_travails_series_vii">
        <img className="ac-near-m" width="44" height="44" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
        {' '}
        <span className="ac-near-t">
          <b>Mortal Travails: Series VII</b>
          <small>3 left · 15 Primogems</small>
          <i style={{ "--p": "0%" } as React.CSSProperties} />
        </span>
        {' '}
        <img className="ac-near-c" width="84" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
      </button>
    </div>
  </div>
</>
);
const GK4 = (
<>
  <span>73 namecards, one for each category you finish.</span>
</>
);
const GK5 = (
<>
  <button type="button" className="ac-nc" data-c="mortal_travails_series_i" data-gk="" inert>
    <span className="ac-nc-art">
      <img width="840" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
    </span>
    {' '}
    <img className="ac-nc-m" width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <span className="ac-nc-t">
      <b>Explorer</b>
      <small>Mortal Travails: Series I</small>
    </span>
    <em className="ac-nc-s">6 left</em>
  </button>
  <button type="button" className="ac-nc" data-c="mortal_travails_series_ii" data-gk="" inert>
    <span className="ac-nc-art">
      <img width="840" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
    </span>
    {' '}
    <img className="ac-nc-m" width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <span className="ac-nc-t">
      <b>Traversal</b>
      <small>Mortal Travails: Series II</small>
    </span>
    <em className="ac-nc-s">5 left</em>
  </button>
  <button type="button" className="ac-nc" data-c="mortal_travails_series_iii" data-gk="" inert>
    <span className="ac-nc-art">
      <img width="840" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
    </span>
    {' '}
    <img className="ac-nc-m" width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <span className="ac-nc-t">
      <b>Roaming</b>
      <small>Mortal Travails: Series III</small>
    </span>
    <em className="ac-nc-s">4 left</em>
  </button>
  <button type="button" className="ac-nc" data-c="mortal_travails_series_iv" data-gk="" inert>
    <span className="ac-nc-art">
      <img width="840" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
    </span>
    {' '}
    <img className="ac-nc-m" width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <span className="ac-nc-t">
      <b>Mariner</b>
      <small>Mortal Travails: Series IV</small>
    </span>
    <em className="ac-nc-s">4 left</em>
  </button>
  <button type="button" className="ac-nc" data-c="mortal_travails_series_v" data-gk="" inert>
    <span className="ac-nc-art">
      <img width="840" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
    </span>
    {' '}
    <img className="ac-nc-m" width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <span className="ac-nc-t">
      <b>All-Seeing</b>
      <small>Mortal Travails: Series V</small>
    </span>
    <em className="ac-nc-s">7 left</em>
  </button>
  <button type="button" className="ac-nc" data-c="mortal_travails_series_vi" data-gk="" inert>
    <span className="ac-nc-art">
      <img width="840" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
    </span>
    {' '}
    <img className="ac-nc-m" width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <span className="ac-nc-t">
      <b>Far-Sighted</b>
      <small>Mortal Travails: Series VI</small>
    </span>
    <em className="ac-nc-s">6 left</em>
  </button>
  <button type="button" className="ac-nc" data-c="mortal_travails_series_vii" data-gk="" inert>
    <span className="ac-nc-art">
      <img width="840" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
    </span>
    {' '}
    <img className="ac-nc-m" width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <span className="ac-nc-t">
      <b>Treading Snow</b>
      <small>Mortal Travails: Series VII</small>
    </span>
    <em className="ac-nc-s">3 left</em>
  </button>
  <button type="button" className="ac-nc" data-c="the_art_of_adventure" data-gk="" inert>
    <span className="ac-nc-art">
      <img width="840" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='840' height='400'/%3E" alt="" />
    </span>
    {' '}
    <img className="ac-nc-m" width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <span className="ac-nc-t">
      <b>Virtuoso</b>
      <small>The Art of Adventure</small>
    </span>
    <em className="ac-nc-s">7 left</em>
  </button>
</>
);
const GK6 = (
<>
  <span>7.2.</span>
</>
);
const GK7 = (
<>
  <div className="gi-box ac-new-card" data-gk="" inert>
    <button type="button" className="ac-new-c" data-c="wonders_of_the_world">
      <img width="28" height="28" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
      Wonders of the World
    </button>
    <article className="ac-row" data-a="81733">
      <div className="ac-stars" role="group">
        <button type="button" className="ac-star" data-t="81733" aria-pressed="false">
          <svg viewBox="0 0 24 24" aria-hidden="true" />
        </button>
      </div>
      {' '}
      <button type="button" className="ac-row-t" aria-expanded="false">
        <b>Las Palabras Andantes</b>
        <span className="ac-desc">Record tales of times gone by from eastern Snezhnaya in your Field Notes.</span>
        <span className="ac-meta">
          <span className="ac-v">7.2</span>
        </span>
      </button>
      {' '}
      <span className="gi-primo ac-row-p">
        <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
        5
      </span>
    </article>
  </div>
  <div className="gi-box ac-new-card" data-gk="" inert>
    <button type="button" className="ac-new-c" data-c="wonders_of_the_world">
      <img width="28" height="28" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
      Wonders of the World
    </button>
    <article className="ac-row" data-a="81734">
      <div className="ac-stars" role="group">
        <button type="button" className="ac-star" data-t="81734" aria-pressed="false">
          <svg viewBox="0 0 24 24" aria-hidden="true" />
        </button>
      </div>
      {' '}
      <button type="button" className="ac-row-t" aria-expanded="false">
        <b>A Crack Rings Through the Kristall</b>
        <span className="ac-desc">Record the full story of the events in Novokitezhgrad in your Field Notes.</span>
        <span className="ac-meta">
          <span className="ac-v">7.2</span>
        </span>
      </button>
      {' '}
      <span className="gi-primo ac-row-p">
        <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
        5
      </span>
    </article>
  </div>
  <div className="gi-box ac-new-card" data-gk="" inert>
    <button type="button" className="ac-new-c" data-c="wonders_of_the_world">
      <img width="28" height="28" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
      Wonders of the World
    </button>
    <article className="ac-row" data-a="81735">
      <div className="ac-stars" role="group">
        <button type="button" className="ac-star" data-t="81735" aria-pressed="false">
          <svg viewBox="0 0 24 24" aria-hidden="true" />
        </button>
      </div>
      {' '}
      <button type="button" className="ac-row-t" aria-expanded="false">
        <b>Gold Miner</b>
        <span className="ac-desc">Destroy a rock surrounding a Kristall deposit for the first time.</span>
        <span className="ac-meta">
          <span className="ac-v">7.2</span>
        </span>
      </button>
      {' '}
      <span className="gi-primo ac-row-p">
        <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
        5
      </span>
    </article>
  </div>
  <div className="gi-box ac-new-card" data-gk="" inert>
    <button type="button" className="ac-new-c" data-c="wonders_of_the_world">
      <img width="28" height="28" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
      Wonders of the World
    </button>
    <article className="ac-row" data-a="81736">
      <div className="ac-stars" role="group">
        <button type="button" className="ac-star" data-t="81736" aria-pressed="false">
          <svg viewBox="0 0 24 24" aria-hidden="true" />
        </button>
      </div>
      {' '}
      <button type="button" className="ac-row-t" aria-expanded="false">
        <b>Putting Holes in the Planet</b>
        <span className="ac-desc">Destroy a truly staggering number of rocks surrounding Kristall deposits.</span>
        <span className="ac-meta">
          <span className="ac-v">7.2</span>
        </span>
      </button>
    </article>
  </div>
</>
);
const GK8 = (
<>
  <button type="button" className="gi-tab active" data-ver="" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-ver="1" data-gk="" inert>1.x</button>
  <button type="button" className="gi-tab" data-ver="2" data-gk="" inert>2.x</button>
  <button type="button" className="gi-tab" data-ver="3" data-gk="" inert>3.x</button>
  <button type="button" className="gi-tab" data-ver="4" data-gk="" inert>4.x</button>
  <button type="button" className="gi-tab" data-ver="5" data-gk="" inert>5.x</button>
  <button type="button" className="gi-tab" data-ver="6" data-gk="" inert>6.x</button>
  <button type="button" className="gi-tab" data-ver="7" data-gk="" inert>7.x</button>
</>
);
const GK9 = (
<>
  <span>75 categories</span>
</>
);
const GK10 = (
<>
  <button type="button" className="ac-cat is-on" data-c="wonders_of_the_world" aria-current="true" style={{ "--p": "0%" } as React.CSSProperties} data-gk="" inert>
    <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    <span className="ac-cat-t">
      <b>Wonders of the World</b>
      <small className="ac-cat-n">0 / 1027</small>
      <i />
    </span>
  </button>
  <button type="button" className="ac-cat" data-c="memories_of_the_heart" aria-current="false" style={{ "--p": "0%" } as React.CSSProperties} data-gk="" inert>
    <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    <span className="ac-cat-t">
      <b>Memories of the Heart</b>
      <small className="ac-cat-n">0 / 57</small>
      <i />
    </span>
  </button>
  <button type="button" className="ac-cat" data-c="mortal_travails_series_i" aria-current="false" style={{ "--p": "0%" } as React.CSSProperties} data-gk="" inert>
    <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    <span className="ac-cat-t">
      <b>Mortal Travails: Series I</b>
      <small className="ac-cat-n">0 / 6</small>
      <i />
    </span>
  </button>
  <button type="button" className="ac-cat" data-c="mortal_travails_series_ii" aria-current="false" style={{ "--p": "0%" } as React.CSSProperties} data-gk="" inert>
    <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    <span className="ac-cat-t">
      <b>Mortal Travails: Series II</b>
      <small className="ac-cat-n">0 / 5</small>
      <i />
    </span>
  </button>
  <button type="button" className="ac-cat" data-c="mortal_travails_series_iii" aria-current="false" style={{ "--p": "0%" } as React.CSSProperties} data-gk="" inert>
    <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    <span className="ac-cat-t">
      <b>Mortal Travails: Series III</b>
      <small className="ac-cat-n">0 / 4</small>
      <i />
    </span>
  </button>
</>
);
const GK11 = (
<>
  <header className="ac-ph" style={{ "--card": "none" } as React.CSSProperties} data-gk="" inert>
    <img className="ac-ph-m" width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    {' '}
    <div className="ac-ph-t">
      <p className="gi-eyebrow">Category 1 of 75</p>
      <h3>Wonders of the World</h3>
      <p className="ac-ph-reward">Grows with every update. No namecard.</p>
    </div>
    <div className="ac-ph-keys">
      <button type="button" className="gi-key ac-sq" data-step="-1">
        <svg viewBox="0 0 24 24" aria-hidden="true" />
      </button>
      {' '}
      <button type="button" className="gi-key ac-sq" data-step="1">
        <svg viewBox="0 0 24 24" aria-hidden="true" />
      </button>
    </div>
    <div className="ac-ph-prog">
      <div className="ac-meter">
        <i style={{ "--p": "0%" } as React.CSSProperties} />
      </div>
      <p>
        <span>
          <b>0</b>
          {' '}of 1,027 achievements
        </span>
        <span className="gi-primo">
          <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
          0 of 5,795
        </span>
        {' '}
        <button type="button" className="ac-all" data-all="">Tick all</button>
      </p>
    </div>
  </header>
  <div className="ac-rows" data-gk="" inert>
    <article className="ac-row" data-a="80091">
      <div className="ac-stars" role="group">
        <button type="button" className="ac-star" data-t="80091" aria-pressed="false">
          <svg viewBox="0 0 24 24" aria-hidden="true" />
        </button>
      </div>
      {' '}
      <button type="button" className="ac-row-t" aria-expanded="false">
        <b>Tales of Monstrous Madness</b>
        <span className="ac-desc">Collect the entire "Toki Alley Tales" series.</span>
        <span className="ac-meta">
          <span className="ac-v">2.0</span>
        </span>
      </button>
      {' '}
      <span className="gi-primo ac-row-p">
        <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
        5
      </span>
    </article>
    <article className="ac-row" data-a="80127">
      <button type="button" className="ac-row-t" aria-expanded="false">
        <b>Zoo Tycoon</b>
      </button>
      {' '}
      <ol className="ac-tiers">
        <li className="">
          <i>★</i>
          <span>Use the Omni-Ubiquity Net item to capture 1 wild animal.</span>
          <em>5</em>
        </li>
        <li className="">
          <i>★★</i>
          <span>Use the Omni-Ubiquity Net item to capture 30 wild animals.</span>
          <em>10</em>
        </li>
        <li className="">
          <i>★★★</i>
          <span>Use the Omni-Ubiquity Net item to capture 100 wild animals.</span>
          <em>20</em>
        </li>
      </ol>
    </article>
  </div>
</>
);
const GK12 = (
<>
  <div className="ac-ch-head" data-gk="" inert>
    <span className="gi-label">Achievements added per version</span>
    <ul className="ac-ch-key">
      <li className="is-d">Ticked</li>
      <li>Left</li>
    </ul>
  </div>
  <ol className="ac-bars" style={{ "--n": "52" } as React.CSSProperties} data-gk="" inert>
    <li className="is-major is-max" data-v="1.0">
      <i style={{ "--h": "100%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span>1.0</span>
    </li>
    <li className="" data-v="1.1">
      <i style={{ "--h": "9.134615384615383%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="1.2">
      <i style={{ "--h": "10.096153846153847%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="1.3">
      <i style={{ "--h": "7.6923076923076925%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="1.4">
      <i style={{ "--h": "8.653846153846153%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="1.5">
      <i style={{ "--h": "16.346153846153847%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="1.6">
      <i style={{ "--h": "7.211538461538461%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="is-major" data-v="2.0">
      <i style={{ "--h": "51.92307692307693%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span>2.0</span>
    </li>
    <li className="" data-v="2.1">
      <i style={{ "--h": "29.807692307692307%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="2.2">
      <i style={{ "--h": "14.903846153846153%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="2.3">
      <i style={{ "--h": "5.288461538461538%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="2.4">
      <i style={{ "--h": "18.75%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="2.5">
      <i style={{ "--h": "2.403846153846154%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="2.6">
      <i style={{ "--h": "25.961538461538463%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="2.7">
      <i style={{ "--h": "2.8846153846153846%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="2.8">
      <i style={{ "--h": "1.4423076923076923%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="is-major" data-v="3.0">
      <i style={{ "--h": "47.59615384615385%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span>3.0</span>
    </li>
    <li className="" data-v="3.1">
      <i style={{ "--h": "32.21153846153847%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="3.2">
      <i style={{ "--h": "4.326923076923077%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="3.3">
      <i style={{ "--h": "15.865384615384615%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="3.4">
      <i style={{ "--h": "16.826923076923077%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="3.5">
      <i style={{ "--h": "3.3653846153846154%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="3.6">
      <i style={{ "--h": "24.519230769230766%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="3.7">
      <i style={{ "--h": "1.4423076923076923%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="3.8">
      <i style={{ "--h": "1.4423076923076923%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="is-major" data-v="4.0">
      <i style={{ "--h": "38.94230769230769%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span>4.0</span>
    </li>
    <li className="" data-v="4.1">
      <i style={{ "--h": "27.884615384615387%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="4.2">
      <i style={{ "--h": "20.673076923076923%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="4.3">
      <i style={{ "--h": "0.4807692307692308%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="4.4">
      <i style={{ "--h": "22.115384615384613%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="4.5">
      <i style={{ "--h": "1.4423076923076923%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="4.6">
      <i style={{ "--h": "18.269230769230766%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="4.7">
      <i style={{ "--h": "6.730769230769231%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="is-major" data-v="5.0">
      <i style={{ "--h": "56.730769230769226%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span>5.0</span>
    </li>
    <li className="" data-v="5.1">
      <i style={{ "--h": "3.3653846153846154%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="5.2">
      <i style={{ "--h": "30.288461538461537%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="5.3">
      <i style={{ "--h": "14.423076923076922%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="5.5">
      <i style={{ "--h": "25.48076923076923%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="5.6">
      <i style={{ "--h": "2.403846153846154%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="5.7">
      <i style={{ "--h": "1.4423076923076923%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="5.8">
      <i style={{ "--h": "14.903846153846153%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="is-major" data-v="6.0">
      <i style={{ "--h": "28.846153846153843%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span>6.0</span>
    </li>
    <li className="" data-v="6.1">
      <i style={{ "--h": "4.326923076923077%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="6.2">
      <i style={{ "--h": "4.326923076923077%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="6.3">
      <i style={{ "--h": "23.076923076923077%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="6.4">
      <i style={{ "--h": "0.4807692307692308%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="6.5">
      <i style={{ "--h": "16.346153846153847%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="6.6">
      <i style={{ "--h": "4.807692307692308%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="6.7">
      <i style={{ "--h": "18.269230769230766%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="is-major" data-v="7.0">
      <i style={{ "--h": "40.86538461538461%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span>7.0</span>
    </li>
    <li className="" data-v="7.1">
      <i style={{ "--h": "4.807692307692308%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
    <li className="" data-v="7.2">
      <i style={{ "--h": "26.442307692307693%" } as React.CSSProperties}>
        <i style={{ "--d": "0%" } as React.CSSProperties} />
      </i>
      <span />
    </li>
  </ol>
  <p className="ac-ch-out" aria-live="polite" data-gk="" inert>
    <b>Version 7.2</b>
    <span>55 achievements</span>
    <span className="gi-primo">
      <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
      370
    </span>
    <span>None ticked yet</span>
  </p>
</>
);
const GK13 = (
<>
  <div className="gi-box ac-fact" data-gk="" inert>
    <span className="gi-label">Biggest category</span>
    <p className="ac-big">
      <b>1,027</b>
    </p>
    <p>
      <b>Wonders of the World</b>
      {' '}holds 54% of every achievement, and it grows each update.
    </p>
  </div>
  <div className="gi-box ac-fact" data-gk="" inert>
    <span className="gi-label">With stars</span>
    <p className="ac-big">
      <b>151</b>
    </p>
    <p>achievements come in two or three tiers, each with its own Primogems.</p>
  </div>
  <div className="gi-box ac-fact" data-gk="" inert>
    <span className="gi-label">From quests</span>
    <p className="ac-big">
      <b>421</b>
    </p>
    <p>name the quest they come from. Search a quest's name to find them.</p>
  </div>
  <div className="gi-box ac-fact" data-gk="" inert>
    <span className="gi-label">Most generous update</span>
    <p className="ac-big">
      <b>1.0</b>
    </p>
    <p>added 1,780 Primogems' worth of achievements, the most of any version.</p>
  </div>
</>
);
