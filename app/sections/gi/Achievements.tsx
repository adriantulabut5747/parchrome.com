// /genshin-impact/achievements: a checklist for every achievement. Three numbers, the checklist (what the latest update
// added is its first category), the namecards you're closest to, and your data in and out. Drawn by Achievements.wire.ts.
import { Head, More } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Achievements.wire';
import './achievements.css';

const wait = { 'data-gk': '', inert: true } as const;

export function Achievements() {
  return (
    <Wired className="gi gi--klee ac" wire={wire}>
        <div className="gi-frame">
          <Head title="All achievements" art={<div className="pb-art ac-shelf" aria-hidden="true">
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
            </div>}>Tick what you've done. See the Primogems you have left and the namecards you're closest to.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="acKlee">
                <Swap wait=<>Klee counted 0,000 achievements worth 00,000 Primogems! Tick the ones you've done.</> own={'Klee is counting the achievements…'} />
              </span>
            </p>
          </div>
          <div className="gi-sheet"><ul className="aw-stats" id="awStats">
            {['Ticked', 'Primogems', 'Namecards'].map(x => <li key={x} {...wait}><span>{x}</span><b>0</b><small>of 0,000</small><i /></li>)}
          </ul></div>
          <p className="ac-saved" id="acSaved">Ticks are saved on this device.</p>
          {/* THE CHECKLIST: categories on the left (phones: a picker key that opens them as a sheet), the picked one on the
               right. Search covers every category. Choices are kept in the address (?c=<slug>&show=todo&ver=4&q=).
               A tier = one game id = one tick (UIAF's ids). */}
          <section id="checklist" aria-label="Checklist">
            <div className="gi-finder">
              <label className="lb-search gi-find" htmlFor="acQ">
                <span className="gi-vh">Find an achievement, quest or category</span>
                {' '}
                <input id="acQ" className="lb-search-input" type="search" placeholder="Achievement or quest" autoComplete="off" spellCheck="false" />
                {' '}
                <span className="lb-search-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </label>
              <div className="gi-tray gi-tray--sm" id="acShow" role="group" aria-label="Show">
                <button type="button" className="gi-tab" data-show="">All</button>
                <button type="button" className="gi-tab" data-show="todo">To do</button>
                <button type="button" className="gi-tab" data-show="done">Done</button>
              </div>
              <select className="gi-sel" id="acVer" aria-label="Added in version"><option value="">Any version</option></select>
            </div>
            <div className="ac-list">
              <button type="button" className="gi-box ac-pick" id="acPick" aria-haspopup="dialog" aria-controls="acSheet" />
              {' '}
              <nav className="gi-box ac-rail-box" id="acRailBox" aria-label="Categories">
                <div className="ac-rail-head">
                  <span className="gi-label" id="acRailN">
                    Categories
                  </span>
                  <button type="button" className="ac-rail-close" id="acSheetClose" aria-label="Close">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
                <div className="ac-rail" id="acRail" tabIndex={-1}>
                  {Array.from({ length: 9 }, (_, i) => <span key={i} className="ac-cat" {...wait}><img src="/images/genshin/achievement/O001.webp" alt="" width="40" height="40" /><span className="ac-cat-t"><b>Category name</b><small>0 of 00</small></span></span>)}
                </div>
              </nav>
              <div className="gi-box ac-pane" id="acPane">
                {Array.from({ length: 10 }, (_, i) => <div key={i} className="aw-row" {...wait}><span className="aw-tick"><i /><span><b>Achievement name</b><span>What you have to do for it.</span></span><em>5</em></span></div>)}
              </div>
            </div>
            <dialog className="ac-sheet" id="acSheet" aria-label="Categories" />
          </section>
          <section className="gi-sec" id="namecards" aria-labelledby="acCardsT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="acCardsT">
                  The{' '}
                  <em>namecards.</em>
                </h2>
                <p className="mch-sec-sub" id="acCardsSub">Finish a category to get its namecard.</p>
              </div>
              <div className="gi-acts">
                <div className="gi-tray gi-tray--sm" id="acShelfF" role="group" aria-label="Show">
                  <button type="button" className="gi-tab active" data-shelf="">All</button>
                  <button type="button" className="gi-tab" data-shelf="left">Not yet</button>
                  <button type="button" className="gi-tab" data-shelf="got">Yours</button>
                </div>
              </div>
            </header>
            <ul className="aw-cards" id="awCards">
              {Array.from({ length: 8 }, (_, i) => <li key={i} {...wait}><span className="aw-card"><b>Namecard</b><small>Category</small></span></li>)}
            </ul>
            <button type="button" className="gi-showall" id="awCardsAll" hidden />
          </section>
          {/* YOUR DATA: UIAF (uigf.org's achievement format, v1.1) in and out, so Snap.Hutao and the achievement scanners
               can fill the checklist. The file is also the backup. Only the UID check leaves the browser (Enka). */}
          <section className="gi-sec" id="data" aria-labelledby="acDataT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="acDataT">
                  Your{' '}
                  <em>ticks.</em>
                </h2>
                <p className="mch-sec-sub">New phone or computer? Download your ticks here and load them there.</p>
              </div>
            </header>
            <div className="gi-sheet"><ul id="awData">
              <li>
                <div><h3>Download your ticks</h3><p>One small file with everything you've ticked.</p></div>
                <div className="aw-do"><button type="button" className="gi-key" id="acExport">Download</button></div>
              </li>
              <li>
                <div><h3>Load a file</h3><p>A file from here, or a UIAF file from Snap.Hutao or an achievement scanner. You can also drop it on this box.</p></div>
                <div className="aw-do">
                  <label className="ac-check"><input type="checkbox" id="acReplace" /><span>Replace my ticks</span></label>
                  <label className="gi-key ac-imp">Choose a file<input type="file" id="acImport" accept=".json,application/json" /></label>
                </div>
              </li>
              <li>
                <div><h3>Check with your profile</h3><p className="gi-look-status" aria-live="polite">See how many your in-game profile shows, next to what you've ticked.</p><div className="ac-cmp-out" id="acCmpOut" /></div>
                <form className="gi-look-form" id="acCmp" autoComplete="off" noValidate>
                  <label className="gi-uid"><span className="gi-vh">Your UID</span><input type="text" id="acUid" inputMode="numeric" maxLength={10} placeholder="Your UID" spellCheck="false" /><span className="gi-uid-server" /></label>
                  <button type="submit" className="gi-key">Check</button>
                </form>
              </li>
              <li>
                <div><h3>Start over</h3><p>Clears every tick on this device. Download them first if you might want them back.</p></div>
                <div className="aw-do"><button type="button" className="gi-key" id="acReset"><span>Clear all ticks</span></button></div>
              </li>
            </ul></div>
            <p className="ac-io-msg" id="acIoMsg" aria-live="polite" />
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
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Achievements, medals and namecards: Project Amber (gi.yatta.moe). In-game count: Enka.Network. Checked for new achievements every three hours.</p>
        </div>
    </Wired>
  );
}
