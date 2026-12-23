// /genshin-impact/enemies: every enemy on one board (what it resists, in words), then the hunt list: who drops what and who
// needs it. Pick the element you attack with and the board groups them into immune, resists and weak. The lists are drawn by
// Enemies.wire.ts; the details panel (?e=<slug>) keeps the old file's markup.
import { elIcon } from './core';
import { Head, More, SI } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Enemies.wire';
import './enemies.css';

const ELS = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo', 'Physical'];
const wait = { 'data-gk': '', inert: true } as const;

export function Enemies() {
  return (
    <Wired className="gi gi--klee en" wire={wire}>
        <div className="gi-frame">
          <Head title="Enemy archive" art={<div className="pb-art en-cards" aria-hidden="true">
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
            </div>}>What every enemy and boss resists, what it's weak to, and what it drops.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span id="enKlee">
                <Swap wait=<>Klee found 000 enemies! 00 of them are immune to an element, so check before you fight.</> own={'Klee is counting every enemy in Teyvat…'} />
              </span>
            </p>
          </div>
          {/* The finder (shared.css). Every choice is kept in the address, so a list can be shared. */}
          <div className="gi-finder">
            <label className="lb-search gi-find" htmlFor="nmQ">
              <span className="gi-vh">Find an enemy, a drop or a character</span>
              {' '}
              <input id="nmQ" className="lb-search-input" type="search" placeholder="Enemy, drop or character" autoComplete="off" spellCheck="false" />
              {' '}
              <span className="lb-search-btn" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                  <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
            </label>
            <div className="gi-tray gi-tray--sm" id="nmCls" role="group" aria-label="Kind of enemy">
              <button type="button" className="gi-tab" data-v="">All</button>
              <button type="button" className="gi-tab" data-v="weekly">Weekly<span className="nm-pc">bosses</span></button>
              <button type="button" className="gi-tab" data-v="boss">World<span className="nm-pc">bosses</span></button>
              <button type="button" className="gi-tab" data-v="elite">Elite</button>
              <button type="button" className="gi-tab" data-v="common">Common</button>
            </div>
            <i className="gi-finder-br" />
            <div className="nm-with">
              <span id="nmWith">I attack with</span>
              <div className="gi-tray gi-tray--sm gi-els" id="nmEl" role="group" aria-labelledby="nmWith">
                {ELS.map(el => (
                  <button key={el} type="button" className="gi-tab" data-v={el.toLowerCase()} aria-label={el} title={el}>
                    {el === 'Physical' ? <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" dangerouslySetInnerHTML={{ __html: SI.phys }} /> : <img src={elIcon(el.toLowerCase())} alt="" />}
                  </button>
                ))}
              </div>
            </div>
            <select className="gi-sel" id="nmFam" aria-label="Family"><option value="">Any family</option></select>
            <select className="gi-sel" id="nmDeals" aria-label="Element it hits with"><option value="">Hits with any</option></select>
            <select className="gi-sel" id="nmSort" aria-label="Order">
              <option value="">Bosses first</option>
              <option value="new">Newest first</option>
              <option value="az">A–Z</option>
            </select>
          </div>
          <div className="gi-sheet" id="archive">
            <div className="nm-head"><span className="gi-count"><span id="nmCount" aria-live="polite">Enemies</span><button type="button" className="gi-clear" id="nmClear" hidden>Clear</button></span><span>Resistances</span><span>Hits with</span><span>Drops</span><span /></div>
            <div id="nmList">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="nm-row" {...wait}><span className="nm-pic" /><span className="nm-name"><b>Enemy name</b><small>Weekly boss</small></span><span className="nm-res">Resists Pyro 00%</span><span className="nm-hits">Pyro</span><span className="nm-drops"><span className="gi-tile r4" /></span></div>
              ))}
            </div>
          </div>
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
                <span>Need a material? Here's who drops it. Pick your characters on Daily domains and theirs come first!</span>
              </p>
            </div>
            <div className="nm-keys">
              <div className="gi-tray gi-tray--sm" id="nmHuntTabs" role="group" aria-label="Materials">
                <button type="button" className="gi-tab" data-v="common">Enemy drops</button>
                <button type="button" className="gi-tab" data-v="boss">Boss drops</button>
              </div>
              <button type="button" className="gi-key" id="nmMine" aria-pressed="false" hidden>Only my characters</button>
              <a className="gi-key" id="nmPick" href="/genshin-impact/farm" hidden data-gk-show="">Pick your characters</a>
            </div>
            <div className="gi-sheet">
              <div className="nm-hhead"><span>Material</span><span>Dropped by</span><span>Needed by</span></div>
              <div id="nmHunt">
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="nm-mat" {...wait}><span className="gi-tiers"><span className="gi-tile r1" /><span className="gi-tile r2" /><span className="gi-tile r3" /></span><span className="nm-name"><b>Material name</b><small>00 characters</small></span></div>
                ))}
              </div>
            </div>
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
          <More here="/genshin-impact/enemies">
            <a className="gi-box gi-card" href="/genshin-impact/abyss">
              <div>
                <b>Spiral Abyss</b>
                <p>This cycle's floors, chamber by chamber.</p>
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
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Enemy list, resistances, level scaling, energy drops, attacks and archive art: the Genshin Impact Wiki (Fandom, CC BY-SA). Archive titles, lore, tips, drops, icons and who uses each drop: Project Amber (gi.yatta.moe). Checked daily.</p>
        </div>
    </Wired>
  );
}
