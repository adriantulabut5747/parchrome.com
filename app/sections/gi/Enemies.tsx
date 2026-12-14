import { More } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Enemies.wire';

export function Enemies() {
  return (
    <Wired className="gi gi--klee en" wire={wire}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css). Its art is drawn here: five weekly bosses' archive icons as
               tilted archive cards, the middle one raised (genshin-enemies.css "HEADER CARDS"). Static on purpose. */}
          <header className="gi-tb en-tb">
            <div className="gi-tb-art en-cards" aria-hidden="true">
              <span>
                <img src="/images/genshin/enemy/Dvalin.webp" alt="" width="160" height="160" />
              </span>
              <span>
                <img src="/images/genshin/enemy/Tartaglia.webp" alt="" width="160" height="160" />
              </span>
              <span>
                <img src="/images/genshin/enemy/Shougun_Mitakenarukami.webp" alt="" width="160" height="160" />
              </span>
              <span>
                <img src="/images/genshin/enemy/LaSignora.webp" alt="" width="160" height="160" />
              </span>
              <span>
                <img src="/images/genshin/enemy/Ptahur_Devourer.webp" alt="" width="160" height="160" />
              </span>
            </div>
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/enemies.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Enemy{' '}
                  <em>archive</em>
                </h1>
                <p className="gi-tb-desc">Every enemy and boss you can fight: what it resists, how hard it hits at your level, the energy it drops, and the materials it carries.</p>
                <ul className="gi-tb-facts" id="enFacts">
                  {GK1}
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="enKlee">
                <Swap wait={GK2} own={'Klee is counting every enemy in Teyvat…'} />
              </span>
            </p>
          </div>
          {/* FIGHTING NOW: this cycle's Spiral Abyss (floors 9-12) + Imaginarium Theater enemies from the feed's
               endgame, matched to the archive by name. genshin-enemies.js "FIGHTING NOW". */}
          <section className="gi-sec en-sec-now" id="now" aria-labelledby="enNowT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="enNowT">
                  Fighting{' '}
                  <em>now.</em>
                </h2>
                <p className="mch-sec-sub" id="enNowSub">
                  <Swap wait={GK3} own={"This cycle's Spiral Abyss and Imaginarium Theater enemies."} />
                </p>
              </div>
              <div className="gi-acts">
                <a className="gi-key gi-all" href="/genshin-impact/all-events#abyss">
                  Full lineup
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>These are in this cycle’s Spiral Abyss and Imaginarium Theater. Tap one to see what it’s weak to!</span>
              </p>
            </div>
            <div className="en-now" id="enNow">
              {GK4}
            </div>
          </section>
          {/* THE ARCHIVE: class tray + search, filters, the grid. Every choice is kept in the address
               (?cls=elite&res=pyro&deals=hydro&fam=the-abyss&sort=new&q= and ?e=<enemy> for the open dossier). */}
          <section className="gi-sec" id="archive" aria-labelledby="enAllT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="enAllT">
                  The{' '}
                  <em>archive.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Every enemy in the game. Use the buttons to narrow it down, then tap one to open its page.</span>
              </p>
            </div>
            <div className="gi-bar en-bar">
              <div className="gi-tray" id="enCls" role="group" aria-label="Class">
                {GK5}
              </div>
              <div className="en-find-row">
                <label className="lb-search en-find" htmlFor="enQ">
                  <span className="gi-vh">Find an enemy, material or character</span>
                  {' '}
                  <input id="enQ" className="lb-search-input" type="search" placeholder="Enemy, material or character" autoComplete="off" spellCheck="false" />
                  {' '}
                  <span className="lb-search-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                      <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </span>
                </label>
                {' '}
                <button type="button" className="gi-key en-more-key" id="enMoreKey" aria-expanded="false" aria-controls="enMore">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                    <circle cx="16" cy="7" r="2" />
                    <circle cx="10" cy="17" r="2" />
                  </svg>
                  Filters
                  <b id="enMoreN" hidden />
                </button>
              </div>
            </div>
            <div className="en-filters">
              <div className="en-row">
                <span className="gi-label">Resists</span>
                <div className="gi-tray gi-tray--sm" id="enRes" role="group" aria-label="Resists an element">
                  {GK6}
                </div>
              </div>
              <div className="en-more" id="enMore">
                <div className="en-row">
                  <span className="gi-label">Hits with</span>
                  <div className="gi-tray gi-tray--sm" id="enDeals" role="group" aria-label="Damage it deals">
                    {GK7}
                  </div>
                </div>
                <div className="en-row">
                  <span className="gi-label">Family</span>
                  <div className="gi-tray gi-tray--sm" id="enFam" role="group" aria-label="Family">
                    {GK8}
                  </div>
                </div>
              </div>
              <div className="en-count-row">
                <p className="en-count">
                  <span id="enCount" aria-live="polite" />
                  <button type="button" className="en-clear" id="enClear" hidden>Clear filters</button>
                </p>
                <div className="gi-tray gi-tray--sm en-sort" id="enSort" role="group" aria-label="Sort">
                  <button type="button" className="gi-tab" data-v="family">By family</button>
                  {' '}
                  <button type="button" className="gi-tab" data-v="new">Newest</button>
                  {' '}
                  <button type="button" className="gi-tab" data-v="az">A–Z</button>
                </div>
              </div>
            </div>
            <div className="en-grid" id="enGrid">
              {GK9}
            </div>
          </section>
          {/* THE HUNT LIST: every material enemies drop -> who drops it -> who needs it, yours first
               (Daily domains' "My characters", localStorage gi-farm-mine). The box keeps one height across tabs. */}
          <section className="gi-sec" id="hunt" aria-labelledby="enHuntT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="enHuntT">
                  The hunt{' '}
                  <em>list.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Need materials? This list shows who drops what. Pick your characters on Daily domains and theirs come first!</span>
              </p>
            </div>
            <div className="en-hunt-bar">
              <div className="gi-tray" id="enHuntTabs" role="group" aria-label="Materials">
                <button type="button" className="gi-tab" data-v="common">Ascension materials</button>
                {' '}
                <button type="button" className="gi-tab" data-v="boss">Boss drops</button>
              </div>
              {' '}
              <button type="button" className="gi-key en-mine-key" id="enHuntMine" aria-pressed="false" hidden>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6L12 16.4 6.6 19.4l1.2-6L3.3 9.3l6.1-.7z" />
                </svg>
                Only mine
              </button>
              {' '}
              <a className="gi-key en-mine-key" id="enHuntPick" href="/genshin-impact/farm" hidden data-gk-show="">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6L12 16.4 6.6 19.4l1.2-6L3.3 9.3l6.1-.7z" />
                </svg>
                Pick your characters
              </a>
            </div>
            <div className="en-hunt" id="enHunt" data-gk-style="min-height: 758px">
              {GK10}
            </div>
          </section>
          {/* RESISTANCE BOARD: pick an element -> immune / resists / takes more, from each enemy's base state. */}
          <section className="gi-sec" id="board" aria-labelledby="enBoardT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="enBoardT">
                  Resistance{' '}
                  <em>board.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Pick the element your team uses. Klee shows who takes extra damage from it and who shrugs it off.</span>
              </p>
            </div>
            <div className="gi-tray en-board-tabs" id="enBoardTabs" role="group" aria-label="Element">
              {GK11}
            </div>
            <div className="en-board" id="enBoard" data-gk-style="--c: #ef8a4c; min-height: 871px">
              {GK12}
            </div>
          </section>
          {/* HOW ENEMIES WORK: static tips (.gi-tips, genshin.css). Adrian to fact-check all six. */}
          <section className="gi-sec gi-tips" id="tips" aria-labelledby="enTipsT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="enTipsT">
                  How enemies{' '}
                  <em>work.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee’s notes from fighting everything. Read these before you blow anything up!</span>
              </p>
            </div>
            <ul className="gi-box">
              <li>
                <b>Almost everything starts at 10%.</b>
                <p>Unless an enemy says otherwise, it takes 10% less damage from every element and from Physical. That's the dashed line on each chart.</p>
              </li>
              <li>
                <b>Immune means nothing gets through.</b>
                <p>A Pyro Slime takes no Pyro damage at all. Bring another element, or one that puts the fire out.</p>
              </li>
              <li>
                <b>Shields and phases swap the numbers.</b>
                <p>Many enemies change resistance while shielded, stunned or in a new phase. The dossier has a tab for each state the wiki lists.</p>
              </li>
              <li>
                <b>Resistance can drop below zero.</b>
                <p>Shred from sets like Viridescent Venerer or from Superconduct lowers it. Below 0%, each extra point only counts for half.</p>
              </li>
              <li>
                <b>DEF climbs with level.</b>
                <p>Every enemy has 500 DEF plus 5 for each level. HP and ATK grow on their own curves; slide the level in the dossier to see them.</p>
              </li>
              <li>
                <b>Energy drops at HP marks.</b>
                <p>Elites and bosses drop orbs and particles as their HP falls past set marks, not only when they die. Orbs give three times a particle.</p>
              </li>
            </ul>
          </section>
          {/* DOSSIER (genshin-enemies.css "DOSSIER"): a <dialog> holding one panel, centred on desktop, a sheet from
               the bottom on phones. Left = the stage (archive art + facts); right = the numbers. Only #enIn is swapped. */}
          <dialog className="en-dlg" id="enDlg" aria-labelledby="enDName">
            <div className="en-panel" id="enPanel">
              <div className="gi-grip" id="enGrip" aria-hidden="true" />
              <header className="en-d-bar" id="enDBar">
                <span className="en-d-ttl">
                  <b>Enemy archive</b>
                  <span id="enDPos" />
                </span>
                {' '}
                <div className="en-d-keys">
                  <button type="button" className="gi-key en-sq" id="enDPrev" aria-label="Previous enemy" title="Previous (left arrow)">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  {' '}
                  <button type="button" className="gi-key en-sq" id="enDNext" aria-label="Next enemy" title="Next (right arrow)">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  {' '}
                  <span className="en-d-sep" aria-hidden="true" />
                  {' '}
                  <button type="button" className="gi-key en-d-copy" id="enDCopy">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                    </svg>
                    <span>Copy link</span>
                  </button>
                  {' '}
                  <button type="button" className="gi-key en-sq" id="enDClose" aria-label="Close">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
              </header>
              <div className="en-d-body" id="enDBody" tabIndex={-1} autoFocus>
                <div className="en-in" id="enIn" />
              </div>
            </div>
          </dialog>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the page's notes and "how it works" box. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="enQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="enQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee has fought every enemy here (with bombs)! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/enemies.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">How many drops do I get per kill?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>This page lists what an enemy carries, not how many per kill. That depends on your World Level.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">What does “Yours” mean?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>The characters you picked on Daily domains. Their materials come first in the hunt list.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/abyss.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why does an enemy have several resistance tabs?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Many enemies change resistance while shielded, stunned or in a new phase. There’s a tab for each state the wiki lists.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where do the numbers come from?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Resistances, HP and ATK come straight from the Genshin Impact Wiki’s tables; HP and ATK match the game’s own level curves. Checked daily.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/enemies">
            <a className="gi-box gi-card" href="/genshin-impact/all-events#abyss">
              <div>
                <b>All events</b>
                <p>This cycle's Spiral Abyss floors, chamber by chamber, and the Theater season.</p>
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
                <p>Every nation's world bosses and weekly bosses, and what they drop.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">Resistances, HP and ATK come straight from the wiki's tables (HP and ATK match the game's own level curves). Drops list what an enemy carries, not how many per kill: that depends on your world level. Enemies that share a drop table on the wiki show that table's materials. "Yours" follows the characters you picked on Daily domains.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Enemy list, resistances, level scaling, energy drops, attacks and archive art: the Genshin Impact Wiki (Fandom, CC BY-SA). Archive titles, lore, tips, drops, icons and who uses each drop: Project Amber (gi.yatta.moe). Checked daily.</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>369</b>
    {' '}enemies
  </li>
  <li data-gk="" inert>
    <b>120</b>
    {' '}elites
  </li>
  <li data-gk="" inert>
    <b>48</b>
    {' '}world bosses
  </li>
  <li data-gk="" inert>
    <b>14</b>
    {' '}weekly bosses
  </li>
  <li data-gk="" inert>
    <b>43</b>
    {' '}with an immunity
  </li>
  <li data-gk="" inert>
    Newest:{' '}
    <b>7.2</b>
  </li>
</>
);
const GK2 = (
<>
  <span>Klee found 369 enemies! 43 of them are immune to an element, so check before you fight.</span>
</>
);
const GK3 = (
<>
  <span>40 enemies in Spiral Abyss floors 9 to 12 (7.1) and Imaginarium Theater season 29, toughest first. Tap one for its resistances.</span>
</>
);
const GK4 = (
<>
  <button type="button" className="en-nc gi-box" data-e="radiant_moonfly" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Radiant Moonfly</b>
      <span className="en-nc-where">
        <span>
          Abyss 12-2
          <b>Lv. 98</b>
        </span>
        <span>
          Theater
          <b>Lv. 100</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc" style={{ "--c": "#ef8a4c" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          70
        </span>
        <span className="en-rc" style={{ "--c": "#a5c83b" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          70
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-nc gi-box" data-e="chimeric_winged_lion" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Chimeric Winged Lion</b>
      <span className="en-nc-where">
        <span>
          Abyss 12-3
          <b>Lv. 100</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc" style={{ "--c": "#5fd3b4" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          50
        </span>
        <span className="en-rc" style={{ "--c": "#b48ef0" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          50
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-nc gi-box" data-e="secret_source_automaton_overseer_device" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Secret Source Automaton: Overseer Device</b>
      <span className="en-nc-where">
        <span>
          Abyss 12-3
          <b>Lv. 100</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc is-flat">10% to all</span>
      </span>
    </span>
  </button>
  <div className="en-nc gi-box is-off" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Battle-Hardened Elite Treasure Hoarder</b>
      <span className="en-nc-where">
        <span>
          Abyss 12-2
          <b>Lv. 98</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc is-flat">Not in the archive yet</span>
      </span>
    </span>
  </div>
  <div className="en-nc gi-box is-off" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Battle-Hardened Chimeric Volkodlak Archer</b>
      <span className="en-nc-where">
        <span>
          Abyss 12-1
          <b>Lv. 95</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc is-flat">Not in the archive yet</span>
      </span>
    </span>
  </div>
  <button type="button" className="en-nc gi-box" data-e="iniquitous_baptist" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Iniquitous Baptist</b>
      <span className="en-nc-where">
        <span>
          Abyss 12-1
          <b>Lv. 95</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc is-flat">10% to all</span>
      </span>
    </span>
  </button>
  <button type="button" className="en-nc gi-box" data-e="shadowy_husk_standard_bearer" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Shadowy Husk: Standard Bearer</b>
      <span className="en-nc-where">
        <span>
          Abyss 12-1
          <b>Lv. 95</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc" style={{ "--c": "#ef8a4c" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          30
        </span>
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          30
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-nc gi-box" data-e="shadowy_husk_defender" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Shadowy Husk: Defender</b>
      <span className="en-nc-where">
        <span>
          Abyss 12-1
          <b>Lv. 95</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc" style={{ "--c": "#98d8f0" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          30
        </span>
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          30
        </span>
      </span>
    </span>
  </button>
  <div className="is-extra en-nc gi-box is-off" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Battle-Hardened Samachurl</b>
      <span className="en-nc-where">
        <span>
          Theater
          <b>Lv. 95</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc is-flat">Not in the archive yet</span>
      </span>
    </span>
  </div>
  <button type="button" className="is-extra en-nc gi-box" data-e="oprichniki_fireblade_shock_trooper" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Oprichniki Fireblade Shock Trooper</b>
      <span className="en-nc-where">
        <span>
          Abyss 11-3
          <b>Lv. 92</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc is-low" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          -20
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="is-extra en-nc gi-box" data-e="oprichniki_thunderblitz_gvardiya" data-gk="" inert>
    <span className="en-nc-art">
      <img width="72" height="72" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-nc-txt">
      <b>Oprichniki Thunderblitz Gvardiya</b>
      <span className="en-nc-where">
        <span>
          Abyss 11-3
          <b>Lv. 92</b>
        </span>
      </span>
      {' '}
      <span className="en-nc-res">
        <span className="en-rc is-low" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          -20
        </span>
      </span>
    </span>
  </button>
</>
);
const GK5 = (
<>
  <button type="button" className="gi-tab active" data-v="" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="common" data-gk="" inert>Common 187</button>
  <button type="button" className="gi-tab" data-v="elite" data-gk="" inert>Elite 120</button>
  <button type="button" className="gi-tab" data-v="boss" data-gk="" inert>World bosses 48</button>
  <button type="button" className="gi-tab" data-v="weekly" data-gk="" inert>Weekly bosses 14</button>
</>
);
const GK6 = (
<>
  <button type="button" className="gi-tab active" data-v="" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="pyro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Pyro
  </button>
  <button type="button" className="gi-tab" data-v="hydro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Hydro
  </button>
  <button type="button" className="gi-tab" data-v="anemo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Anemo
  </button>
  <button type="button" className="gi-tab" data-v="electro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Electro
  </button>
  <button type="button" className="gi-tab" data-v="dendro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Dendro
  </button>
  <button type="button" className="gi-tab" data-v="cryo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Cryo
  </button>
  <button type="button" className="gi-tab" data-v="geo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Geo
  </button>
  <button type="button" className="gi-tab" data-v="physical" data-gk="" inert>
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor" />
    Phys
  </button>
</>
);
const GK7 = (
<>
  <button type="button" className="gi-tab active" data-v="" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="pyro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Pyro
  </button>
  <button type="button" className="gi-tab" data-v="hydro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Hydro
  </button>
  <button type="button" className="gi-tab" data-v="anemo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Anemo
  </button>
  <button type="button" className="gi-tab" data-v="electro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Electro
  </button>
  <button type="button" className="gi-tab" data-v="dendro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Dendro
  </button>
  <button type="button" className="gi-tab" data-v="cryo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Cryo
  </button>
  <button type="button" className="gi-tab" data-v="geo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Geo
  </button>
  <button type="button" className="gi-tab" data-v="physical" data-gk="" inert>
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor" />
    Phys
  </button>
</>
);
const GK8 = (
<>
  <button type="button" className="gi-tab active" data-v="" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="elemental-lifeforms" data-gk="" inert>Elemental Lifeforms</button>
  <button type="button" className="gi-tab" data-v="hilichurls" data-gk="" inert>Hilichurls</button>
  <button type="button" className="gi-tab" data-v="the-abyss" data-gk="" inert>The Abyss</button>
  <button type="button" className="gi-tab" data-v="fatui" data-gk="" inert>Fatui</button>
  <button type="button" className="gi-tab" data-v="automatons" data-gk="" inert>Automatons</button>
  <button type="button" className="gi-tab" data-v="other-human-factions" data-gk="" inert>Other Human Factions</button>
  <button type="button" className="gi-tab" data-v="mystical-beasts" data-gk="" inert>Mystical Beasts</button>
  <button type="button" className="gi-tab" data-v="enemies-of-note" data-gk="" inert>Enemies of Note</button>
  <button type="button" className="gi-tab" data-v="beasts" data-gk="" inert>Beasts</button>
</>
);
const GK9 = (
<>
  <h3 className="en-fam" data-gk="" inert>
    <span>Elemental Lifeforms</span>
    <small>44</small>
  </h3>
  <button type="button" className="en-tile is-boss" data-e="anemo_hypostasis" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Anemo Hypostasis</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#5fd3b4" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="cryo_hypostasis" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Cryo Hypostasis</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#98d8f0" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="dendro_hypostasis" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Dendro Hypostasis</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#a5c83b" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="electro_hypostasis" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Electro Hypostasis</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#b48ef0" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="frostnight_herra" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Frostnight Herra</b>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="geo_hypostasis" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Geo Hypostasis</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#efc35e" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="hydro_hypostasis" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Hydro Hypostasis</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#4cb8ef" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="hydro_tulpa" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Hydro Tulpa</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#4cb8ef" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="pyro_hypostasis" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Pyro Hypostasis</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#ef8a4c" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="rhodeia_of_loch" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Rhodeia of Loch</b>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="thunder_manifestation" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Thunder Manifestation</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#b48ef0" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="blazing_brilliance_frostnight_scion" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Blazing Brilliance: Frostnight Scion</b>
      <span className="en-tile-res">
        <span className="en-rc is-imm" style={{ "--c": "#ef8a4c" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="gi-key en-grid-more" data-fam="Elemental Lifeforms" data-gk="" inert>Show all 44 Elemental Lifeforms</button>
  <h3 className="en-fam" data-gk="" inert>
    <span>Hilichurls</span>
    <small>30</small>
  </h3>
  <button type="button" className="en-tile is-elite" data-e="anemo_hilichurl_rogue" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Anemo Hilichurl Rogue</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#5fd3b4" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          50
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="blazing_axe_mitachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Blazing Axe Mitachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          30
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="crackling_axe_mitachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Crackling Axe Mitachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          30
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="frostarm_lawachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Frostarm Lawachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#98d8f0" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          70
        </span>
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          50
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="hydro_hilichurl_rogue" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <i className="en-now-tag">Now</i>
    {' '}
    <span className="en-tile-foot">
      <b>Hydro Hilichurl Rogue</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#4cb8ef" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          50
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="ice_shieldwall_mitachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Ice Shieldwall Mitachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          30
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="rock_shieldwall_mitachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Rock Shieldwall Mitachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          30
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="stonehide_lawachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Stonehide Lawachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#efc35e" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          70
        </span>
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          50
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="thunderhelm_lawachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Thunderhelm Lawachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#b48ef0" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          70
        </span>
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          50
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="wooden_shieldwall_mitachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Wooden Shieldwall Mitachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#c9ccd2" } as React.CSSProperties}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor" />
          30
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-common" data-e="anemo_samachurl" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-foot">
      <b>Anemo Samachurl</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#5fd3b4" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          50
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-common" data-e="cryo_hilichurl_grenadier" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-foot">
      <b>Cryo Hilichurl Grenadier</b>
    </span>
  </button>
  <button type="button" className="gi-key en-grid-more" data-fam="Hilichurls" data-gk="" inert>Show all 30 Hilichurls</button>
  <h3 className="en-fam" data-gk="" inert>
    <span>The Abyss</span>
    <small>44</small>
  </h3>
  <button type="button" className="en-tile is-boss" data-e="golden_wolflord" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Golden Wolflord</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#ef8a4c" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          25
        </span>
        <span className="en-rc" style={{ "--c": "#4cb8ef" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          25
        </span>
        <span className="en-rc" style={{ "--c": "#5fd3b4" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          25
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="iniquitous_baptist" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <i className="en-now-tag">Now</i>
    {' '}
    <span className="en-tile-foot">
      <b>Iniquitous Baptist</b>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="lord_of_the_hidden_depths_whisperer_of_nightmares" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <i className="en-now-tag">Now</i>
    {' '}
    <span className="en-tile-foot">
      <b>Lord of the Hidden Depths: Whisperer of Nightmares</b>
    </span>
  </button>
  <button type="button" className="en-tile is-boss" data-e="tenebrous_papilla" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">World boss</span>
    {' '}
    <span className="en-tile-foot">
      <b>Tenebrous Papilla</b>
      <span className="en-tile-res">
        <span className="en-rc" style={{ "--c": "#ef8a4c" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          20
        </span>
        <span className="en-rc" style={{ "--c": "#4cb8ef" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          20
        </span>
        <span className="en-rc" style={{ "--c": "#5fd3b4" } as React.CSSProperties}>
          <img width="12" height="12" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          20
        </span>
      </span>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="abyss_herald_frost_fall" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Abyss Herald: Frost Fall</b>
    </span>
  </button>
  <button type="button" className="en-tile is-elite" data-e="abyss_herald_wicked_torrents" data-gk="" inert>
    <span className="en-tile-art">
      <img width="160" height="160" referrerPolicy="strict-origin-when-cross-origin" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
    </span>
    {' '}
    <span className="en-tile-cls">Elite</span>
    {' '}
    <span className="en-tile-foot">
      <b>Abyss Herald: Wicked Torrents</b>
    </span>
  </button>
</>
);
const GK10 = (
<>
  <div className="en-hunt-grid" data-gk="" inert>
    <div className="gi-box en-hr">
      <div className="en-hr-head">
        <span className="en-hr-tiers">
          <span className="gi-tile r1">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
          <span className="gi-tile r2">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
          <span className="gi-tile r3">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </span>
        <span className="en-hr-name">
          <b>Energy Nectar</b>
          <small>9 characters · 16 weapons</small>
        </span>
      </div>
      <div className="en-hr-by">
        <span className="gi-label">Dropped by</span>
        <span className="en-hr-minis">
          <button type="button" className="en-mini is-common" data-e="cryo_whopperflower">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="electro_whopperflower">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="pyro_whopperflower">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
        </span>
      </div>
      <div className="en-hr-who">
        <span className="gi-label">Needed by</span>
        <span className="en-faces">
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
        </span>
      </div>
    </div>
    <div className="gi-box en-hr">
      <div className="en-hr-head">
        <span className="en-hr-tiers">
          <span className="gi-tile r1">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
          <span className="gi-tile r2">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
          <span className="gi-tile r3">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </span>
        <span className="en-hr-name">
          <b>Forbidden Curse Scroll</b>
          <small>9 characters · 17 weapons</small>
        </span>
      </div>
      <div className="en-hr-by">
        <span className="gi-label">Dropped by</span>
        <span className="en-hr-minis">
          <button type="button" className="en-mini is-common" data-e="anemo_samachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="cryo_samachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="dendro_samachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="electro_samachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="geo_samachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="hydro_samachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
        </span>
      </div>
      <div className="en-hr-who">
        <span className="gi-label">Needed by</span>
        <span className="en-faces">
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
        </span>
      </div>
    </div>
    <div className="gi-box en-hr">
      <div className="en-hr-head">
        <span className="en-hr-tiers">
          <span className="gi-tile r1">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
          <span className="gi-tile r2">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
          <span className="gi-tile r3">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </span>
        <span className="en-hr-name">
          <b>Golden Raven Insignia</b>
          <small>9 characters · 19 weapons</small>
        </span>
      </div>
      <div className="en-hr-by">
        <span className="gi-label">Dropped by</span>
        <span className="en-hr-minis">
          <button type="button" className="en-mini is-common" data-e="treasure_hoarders_crusher">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="treasure_hoarders_cryo_potioneer">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="treasure_hoarders_electro_potioneer">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="treasure_hoarders_gravedigger">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="treasure_hoarders_handyman">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="treasure_hoarders_hydro_potioneer">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <span className="en-plus">+5</span>
        </span>
      </div>
      <div className="en-hr-who">
        <span className="en-faces">
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
        </span>
      </div>
    </div>
    <div className="gi-box en-hr">
      <div className="en-hr-head">
        <span className="en-hr-tiers">
          <span className="gi-tile r1">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
          <span className="gi-tile r2">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
          <span className="gi-tile r3">
            <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
          </span>
        </span>
        <span className="en-hr-name">
          <b>Ominous Mask</b>
          <small>9 characters · 17 weapons</small>
        </span>
      </div>
      <div className="en-hr-by">
        <span className="gi-label">Dropped by</span>
        <span className="en-hr-minis">
          <button type="button" className="en-mini is-common" data-e="anemo_samachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-elite" data-e="blazing_axe_mitachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-elite" data-e="crackling_axe_mitachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="cryo_hilichurl_grenadier">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="cryo_hilichurl_shooter">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <button type="button" className="en-mini is-common" data-e="cryo_samachurl">
            <img width="36" height="36" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
          </button>
          <span className="en-plus">+21</span>
        </span>
      </div>
      <div className="en-hr-who">
        <span className="en-faces">
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r5">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
          <a className="en-face">
            <span className="gi-tile r4">
              <img width="40" height="40" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </a>
        </span>
      </div>
    </div>
  </div>
</>
);
const GK11 = (
<>
  <button type="button" className="gi-tab active" data-v="Pyro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Pyro
  </button>
  <button type="button" className="gi-tab" data-v="Hydro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Hydro
  </button>
  <button type="button" className="gi-tab" data-v="Anemo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Anemo
  </button>
  <button type="button" className="gi-tab" data-v="Electro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Electro
  </button>
  <button type="button" className="gi-tab" data-v="Dendro" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Dendro
  </button>
  <button type="button" className="gi-tab" data-v="Cryo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Cryo
  </button>
  <button type="button" className="gi-tab" data-v="Geo" data-gk="" inert>
    <img width="15" height="15" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Geo
  </button>
  <button type="button" className="gi-tab" data-v="Physical" data-gk="" inert>
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor" />
    Phys
  </button>
</>
);
const GK12 = (
<>
  <div className="en-lane en-lane--0" data-gk="" inert>
    <header>
      <b>Immune</b>
      <span>Its damage does nothing</span>
      <em>5</em>
    </header>
    <div className="en-lane-list">
      <button type="button" className="en-bc" data-e="blazing_brilliance_frostnight_scion">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Blazing Brilliance: Frostnight Scion</span>
        <span className="en-bc-v">
          <b>Immune</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="large_pyro_slime">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Large Pyro Slime</span>
        <span className="en-bc-v">
          <b>Immune</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="pyro_hypostasis">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Pyro Hypostasis</span>
        <span className="en-bc-v">
          <b>Immune</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="pyro_slime">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Pyro Slime</span>
        <span className="en-bc-v">
          <b>Immune</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="pyro_specter">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Pyro Specter</span>
        <span className="en-bc-v">
          <b>Immune</b>
        </span>
      </button>
    </div>
  </div>
  <div className="en-lane en-lane--1" data-gk="" inert>
    <header>
      <b>Resists</b>
      <span>Above the usual 10%</span>
      <em>35</em>
    </header>
    <div className="en-lane-list">
      <button type="button" className="en-bc" data-e="electro_regisvine">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Electro Regisvine</span>
        <span className="en-bc-v">
          <b>310%</b>
          <small>Shielded</small>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="pyro_regisvine">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Pyro Regisvine</span>
        <span className="en-bc-v">
          <b>170%</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="cryo_regisvine">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Cryo Regisvine</span>
        <span className="en-bc-v">
          <b>110%</b>
          <small>Shielded</small>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="pyro_whopperflower">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Pyro Whopperflower</span>
        <span className="en-bc-v">
          <b>75%</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="fluid_avatar_of_lava">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Fluid Avatar of Lava</span>
        <span className="en-bc-v">
          <b>70%</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="holawaqa_ngoubou">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Holawaqa Ngoubou</span>
        <span className="en-bc-v">
          <b>70%</b>
        </span>
      </button>
      <button type="button" className="en-bc is-extra" data-e="secret_source_automaton_hunter_seeker">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Secret Source Automaton: Hunter-Seeker</span>
        <span className="en-bc-v">
          <b>50%</b>
        </span>
      </button>
      <button type="button" className="en-bc is-extra" data-e="cryo_whopperflower">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Cryo Whopperflower</span>
        <span className="en-bc-v">
          <b>35%</b>
        </span>
      </button>
      <button type="button" className="en-bc is-extra" data-e="electro_whopperflower">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Electro Whopperflower</span>
        <span className="en-bc-v">
          <b>35%</b>
        </span>
      </button>
    </div>
  </div>
  <div className="en-lane en-lane--2" data-gk="" inert>
    <header>
      <b>Takes more</b>
      <span>Below 10%</span>
      <em>3</em>
    </header>
    <div className="en-lane-list">
      <button type="button" className="en-bc" data-e="juvenile_tree_segment">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Juvenile Tree Segment</span>
        <span className="en-bc-v">
          <b>-20%</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="rugged_elder_leshy">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Rugged Elder Leshy</span>
        <span className="en-bc-v">
          <b>-20%</b>
        </span>
      </button>
      <button type="button" className="en-bc" data-e="childe">
        <span className="en-bc-art">
          <img width="32" height="32" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'/%3E" alt="" />
        </span>
        <span className="en-bc-n">Childe</span>
        <span className="en-bc-v">
          <b>0%</b>
        </span>
      </button>
    </div>
  </div>
</>
);
