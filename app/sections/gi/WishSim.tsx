import { Head, More } from './parts';
import { Wired } from './Wired';
import { wire } from './WishSim.wire';
import './wishsim.css';

export function WishSim() {
  return (
    <Wired className="gi gi--klee ws" wire={wire} after={STAGE}>
        <div className="gi-frame">
          <Head title="Wish simulator" art="/images/genshin/art/moonlit-shore.webp">Wish on the live banners with the game's real odds and pity, for free.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span>Pretend Primogems, real heartbreak! Klee lost the 50/50 to Diluc. Now Klee knows why he never smiles.</span>
            </p>
          </div>
          {/* THE WISH SCREEN (genshin-wishsim.js "BANNER CARD"): the wishes as a tray, the banner (featured art, name,
               featured 4-stars / Epitomized Path, end time), pity wells, the two wish keys. Fixed height on desktop. */}
          <section className="gi-sec ws-first" id="wish" aria-labelledby="wsT">
            <h2 className="gi-vh" id="wsT">Make a wish</h2>
            <div className="wsb" id="wsBanner">
              <div className="wsb-art" id="wsArt" aria-hidden="true">
                {GK1}
              </div>
              <div className="wsb-info">
                <div className="gi-tray gi-tray--sm wsb-tray" id="wsTabs" role="tablist" aria-label="Wish">
                  {GK2}
                </div>
                <div className="wsb-body">
                  <p className="wsb-tag" id="wsType" />
                  <h3 className="wsb-name" id="wsName">{'\u00a0'}</h3>
                  <p className="wsb-sub" id="wsSub">
                    {GK3}
                  </p>
                  <div className="wsb-feat" id="wsFeat">
                    {GK4}
                  </div>
                </div>
                <p className="wsb-end" id="wsEndRow">
                  {GK5}
                </p>
              </div>
              <div className="wsb-hud" id="wsHud">
                {GK6}
              </div>
              <div className="wsb-acts">
                <p className="wsb-spent" id="wsSpent">
                  {GK7}
                </p>
                <div className="wsb-keys">
                  <button type="button" className="ws-wish" id="wsOne" disabled>
                    <span>Wish ×1</span>
                    <small><img src="/images/genshin/fate.webp" alt="" width="18" height="18" data-fate="" />1</small>
                  </button>
                  {' '}
                  <button type="button" className="ws-wish ws-wish--red" id="wsTen" disabled>
                    <span>Wish ×10</span>
                    <small>
                      <img src="/images/genshin/fate.webp" alt="" width="18" height="18" data-fate="" />10
                    </small>
                  </button>
                </div>
              </div>
            </div>
            <div className="ws-opts">
              <button type="button" className="ws-opt" id="wsQuick" aria-pressed="false">
                <i aria-hidden="true" />
                Skip 3★ reveals
              </button>
              {' '}
              <button type="button" className="ws-opt" id="wsInstant" aria-pressed="false">
                <i aria-hidden="true" />
                Skip the animation
              </button>
              {' '}
              <button type="button" className="gi-key ws-reset" id="wsReset">Start over</button>
            </div>
          </section>
          {/* YOUR WISHES: the totals, every 5-star with the wish it took, then what you own or the list of every pull. */}
          <section className="gi-sec" id="haul" aria-labelledby="wsHaulT">
            <header className="gi-sec-head">
              <div><h2 className="gi-title" id="wsHaulT">Your <em>wishes.</em></h2></div>
              <div className="gi-tray gi-tray--sm" id="wsHaulTabs" role="tablist" aria-label="Wish type">
                <button type="button" className="gi-tab" data-k="" role="tab">All</button>
                <button type="button" className="gi-tab" data-k="char" role="tab">Character</button>
                <button type="button" className="gi-tab" data-k="weapon" role="tab">Weapon</button>
                <button type="button" className="gi-tab" data-k="std" role="tab">Standard</button>
              </div>
            </header>
            <div className="gi-sheet">
              <div className="wz-none" id="wsNone"><img src="/images/genshin/sticker/paimon-sleep.webp" alt="" loading="lazy" decoding="async" /><p>Nothing yet. Make a wish and everything you pull shows up here.</p></div>
              <div id="wsBoard" hidden>
                <div className="wz-stats" id="wsStats" />
                <div className="wz-part">
                  <div className="ws-box-head"><h3>Every 5★ and the wish it took</h3><span className="ws-road-key" id="wsRoadKey" /></div>
                  <div className="ws-road-row" id="wsRoad" tabIndex={0} role="group" aria-label="Every 5-star" />
                </div>
                <div className="wz-part">
                  <div className="ws-box-head">
                    <div className="gi-tray gi-tray--sm" id="wsOwnTabs" role="tablist" aria-label="What to show">
                      <button type="button" className="gi-tab" data-t="c" role="tab">Characters</button>
                      <button type="button" className="gi-tab" data-t="w" role="tab">Weapons</button>
                      <button type="button" className="gi-tab" data-t="h" role="tab">History</button>
                    </div>
                  </div>
                  <div className="ws-own-grid" id="wsOwn" />
                  <div className="wz-hist" id="wsHist" hidden>
                    <table>
                      <thead><tr><th scope="col">Item</th><th scope="col">Wish</th><th scope="col">Pity</th><th scope="col">Time</th></tr></thead>
                      <tbody id="wsHistBody" />
                    </table>
                    <div className="ws-pager">
                      <button type="button" className="gi-key gi-arrow" id="wsPrev" aria-label="Newer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
                      <span id="wsPage">1 / 1</span>
                      <button type="button" className="gi-key gi-arrow" id="wsNext" aria-label="Older"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* ODDS: a column per wish, its chance drawn wish by wish on top. */}
          <section className="gi-sec" id="odds" aria-labelledby="wsOddsT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="wsOddsT">The <em>odds.</em></h2></div></header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p><b>Klee</b><span>The bars grow when a 5★ gets close. Klee waits for the tall ones!</span></p>
            </div>
            <div className="gi-sheet"><div className="wz-odds" id="wsOdds" tabIndex={0} role="group" aria-label="The odds of each wish" /></div>
          </section>
          <More here="/genshin-impact/wish-simulator">
            <a className="gi-box gi-card" href="/genshin-impact/banners">
              <div>
                <b>Banners</b>
                <p>What's on the wishes right now, and when they end.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/reruns">
              <div>
                <b>Rerun tracker</b>
                <p>How long each 5★ has been away from the wishes.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Rates, rules, soft-pity model and the Standard pool: the Genshin Impact Wiki (Fandom, CC BY-SA), checked Oct 26 2026.</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <div className="wsb-layer is-in" data-gk="" inert>
    <img className="wsb-img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='800'/%3E" alt="" />
  </div>
</>
);
const GK2 = (
<>
  <button type="button" className="gi-tab active" role="tab" data-code="c1" aria-selected="true" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    Furina
  </button>
  <button type="button" className="gi-tab" role="tab" data-code="w" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    Weapons
  </button>
  <button type="button" className="gi-tab" role="tab" data-code="s" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    Standard
  </button>
</>
);
const GK3 = (
<>
  <span data-gk="" inert>Endless Solo of Solitude</span>
  <i data-gk="" inert>·</i>
  <span className="wsb-el" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Hydro
  </span>
  <i data-gk="" inert>·</i>
  <span data-gk="" inert>Sword</span>
</>
);
const GK4 = (
<>
  <span className="gi-label" data-gk="" inert>Featured 4★ · 50% of every 4★</span>
  <div className="wsb-fours" data-gk="" inert>
    <span className="wsb-four r4">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      <img className="wsb-four-el" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
    <span className="wsb-four r4">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
      <img className="wsb-four-el" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    </span>
  </div>
</>
);
const GK5 = (
<>
  <span className="gi-label" data-gk="" inert>Version 7.2 · ends in</span>
  <b data-end-srv="1795514340" data-gk="" inert>10d 4h</b>
</>
);
const GK6 = (
<>
  <div className="wsb-well" data-gk="" inert>
    <span className="gi-label">5★ pity</span>
    <b>
      0
      <small>/ 90</small>
    </b>
    <i className="wsb-bar">
      <i style={{ width: "0%" }} />
    </i>
    <small>
      This wish:{' '}
      <b>0.6%</b>
    </small>
  </div>
  <div className="wsb-well" data-gk="" inert>
    <span className="gi-label">4★ pity</span>
    <b>
      0
      <small>/ 10</small>
    </b>
    <i className="wsb-bar">
      <i style={{ width: "0%" }} />
    </i>
    <small>50% featured</small>
  </div>
  <div className="wsb-well" data-gk="" inert>
    <span className="gi-label">Next 5★</span>
    <b>
      50/50
      <small />
    </b>
    <small>
      <span className="wsb-pips">
        <i className="" />
        <i className="" />
        <i className="" />
      </span>
      Radiance 0/3
    </small>
  </div>
</>
);
const GK7 = (
<>
  <img width="18" height="18" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" data-gk="" inert />
  <b data-gk="" inert>0</b>
  <span data-gk="" inert>spent here · 0 wishes</span>
</>
);
const STAGE = (
  <dialog className="ws-stage" id="wsStage" aria-label="Wish results">
      <canvas className="ws-sky" id="wsSky" aria-hidden="true" />
      <div className="ws-flash" id="wsFlash" aria-hidden="true" />
      <div className="ws-reveal" id="wsReveal" />
      <div className="ws-sum" id="wsSum" hidden />
      <div className="ws-end" id="wsEnd" hidden>
        <button type="button" className="gi-key" data-act="close">Close</button>
        {' '}
        <button type="button" className="gi-key gi-key--red" data-act="again">Wish ×1 again</button>
      </div>
      <p className="ws-hint" id="wsHint" aria-hidden="true">Tap to continue</p>
      {' '}
      <button type="button" className="ws-skip" id="wsSkip">
        Skip
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l7 6-7 6M13 6l7 6-7 6" />
        </svg>
      </button>
      {' '}
      <p className="gi-vh" id="wsSay" aria-live="assertive" />
    </dialog>
);
