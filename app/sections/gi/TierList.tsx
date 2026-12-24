import { useLocation, useNavigate } from 'react-router';
import { Head, More } from './parts';
import { Wired } from './Wired';
import { wire } from './TierList.wire';
import { TIER_COLOURS } from '../tierColours';
import '../tierboard.css';
import './tierlist.css';

export function TierList() {
  // Another list is another address: the tool starts again for it, without a reload (Back too).
  const { key } = useLocation(), navigate = useNavigate();
  return (
    <Wired key={key} className="gi gi--klee tlp" wire={(root, b) => wire(root, b, search => navigate({ search }, { preventScrollReset: true }))}>
        <div className="gi-frame">
          <Head title="Tier list maker" art="/images/genshin/art/fatui-harbingers.webp">Rank characters, weapons or artifact sets your way, then share the link or the picture.</Head>
          {/* THE MAKER: which list, the board, then what is still to rank. The board is the state: it goes in the address
               and in this browser on every change (TierList.wire.ts). */}
          <section className="gi-sec tl is-new no-tiles" id="tierlist" aria-labelledby="tlT">
            <header className="gi-sec-head">
              <div><h2 className="gi-title" id="tlT">Your <em>tier list.</em></h2></div>
              <div className="gi-acts">
                <button type="button" className="gi-key" id="tlEdit" aria-pressed="false">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" /></svg>
                  <span>Edit tiers</span>
                </button>
                {' '}
                <button type="button" className="gi-key" id="tlImportBtn" aria-expanded="false" aria-controls="tlImport">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
                  <span>Open a link</span>
                </button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p><b>Klee</b><span>Drag a picture into a tier, or tap it and pick the tier.</span></p>
            </div>
            <form className="tl-import" id="tlImport" autoComplete="off" hidden>
              <label className="gi-vh" htmlFor="tlImportInput">Tier list link</label>
              {' '}
              <span className="tl-import-well"><input id="tlImportInput" type="text" inputMode="url" placeholder="Paste a tier list link" spellCheck="false" autoCapitalize="none" /></span>
              {' '}
              <button type="submit" className="gi-key gi-key--red">Open it</button>
            </form>
            <div className="tlb-top">
              <div className="gi-tray tl-modes" id="tlModes" role="group" aria-label="What to rank">
                <button type="button" className="gi-tab" data-type="characters"><img src="/images/genshin/nav/characters.webp" alt="" />Characters</button>
                {' '}
                <button type="button" className="gi-tab" data-type="weapons"><img src="/images/genshin/nav/weapons.webp" alt="" />Weapons</button>
                {' '}
                <button type="button" className="gi-tab" data-type="artifacts"><img src="/images/genshin/nav/artifacts.webp" alt="" />Artifacts</button>
              </div>
              <div className="tlb-foot">
                <button type="button" className="gi-key" id="tlReset">Start over</button>
                {' '}
                <button type="button" className="gi-key" id="tlCopy">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
                  <span>Copy link</span>
                </button>
                {' '}
                <button type="button" className="gi-key gi-key--red" id="tlPng">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
                  <span>Save as a picture</span>
                </button>
              </div>
            </div>
            <div className="gi-sheet" id="tlSheet">
              <div className="tl-board" id="tlBoard">
                {ROWS}
                <button type="button" className="gi-key tl-add" id="tlAdd">Add a tier</button>
              </div>
            </div>
            <div className="gi-sheet tlb-pool">
              <div className="gi-finder">
                <h3>Still to rank<span id="tlLeft" /></h3>
                <label className="lb-search gi-find" htmlFor="tlFind">
                  <span className="gi-vh">Find one</span>
                  {' '}
                  <input id="tlFind" className="lb-search-input" type="search" placeholder="Find one" autoComplete="off" spellCheck="false" />
                  {' '}
                  <span className="lb-search-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                  </span>
                </label>
                <div className="gi-tray gi-tray--sm" id="tlFilters" role="group" aria-label="Show">{CHIPS}</div>
              </div>
              <div className="tl-pool tl-zone" id="tlPool" role="group" aria-label="Still to rank" tabIndex={0}>{TILES}</div>
              <p className="gi-none" id="tlNone" hidden />
            </div>
            <div className="tlb-bar" id="tlBar" role="group" aria-label="Pick a tier" hidden>
              <span className="gi-tile" id="tlBarPic" />
              <p id="tlBarName" />
              <button type="button" className="tlb-x" id="tlBarX" aria-label="Never mind"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
              <div className="tlb-to" id="tlBarTo" />
            </div>
            <dialog className="tl-dlg" id="tlConfirm" aria-labelledby="tlConfirmTitle" aria-describedby="tlConfirmText">
              <div className="gi-box tl-dlg-box">
                <h2 className="tl-dlg-title" id="tlConfirmTitle" />
                <p className="tl-dlg-text" id="tlConfirmText" />
                <div className="tl-dlg-acts">
                  <button type="button" className="gi-key" id="tlConfirmNo" autoFocus>Cancel</button>
                  {' '}
                  <button type="button" className="gi-key gi-key--red" id="tlConfirmOk" />
                </div>
              </div>
            </dialog>
            <p className="tl-toast" id="tlToast" role="status" aria-live="polite" />
          </section>
          <More here="/genshin-impact/tier-list">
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
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/artifact-scorer">
              <div>
                <b>Artifact scorer</b>
                <p>Crit value, roll count and upgrade odds for any 5★ piece.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Characters, weapons and artifact sets: Project Amber (gi.yatta.moe) and the Genshin Impact Wiki (Fandom, CC BY-SA).</p>
        </div>
    </Wired>
  );
}

// What stands here while the lists load.
const ROWS = TIER_COLOURS.slice(0, 5).map((rgb, i) => (
  <div className="tl-row" key={rgb} data-gk="" inert style={{ '--tl-rgb': rgb } as React.CSSProperties}>
    <div className="tl-plate"><span className="tl-name">{'SABCD'[i]}</span></div>
    <div className="tl-zone" />
  </div>
));
const CHIPS = Array.from({ length: 8 }, (_, i) => <button type="button" className="gi-tab" key={i} data-gk="" inert>{i ? <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22'/%3E" alt="" /> : 'All'}</button>);
const TILES = Array.from({ length: 60 }, (_, i) => <span className="tl-tile" key={i} data-gk="" />);
