import { More } from './parts';
import { Wired } from './Wired';
import { wire } from './WishSim.wire';

export function WishSim() {
  return (
    <Wired className="gi gi--klee ws" wire={wire} after={STAGE}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb on the moonlit shore (a night sky to wish on). Icon = Acquaint Fate. */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/art/moonlit-shore.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/wish-simulator.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Wish{' '}
                  <em>simulator</em>
                </h1>
                <p className="gi-tb-desc">Wish on this version's real banners with the game's real odds and pity, and watch every pull fall from the sky. Only pretend Primogems get spent.</p>
                <ul className="gi-tb-facts">
                  <li>
                    <b>0.6%</b>
                    base 5★
                  </li>
                  <li>
                    <b>90</b>
                    wishes, guaranteed
                  </li>
                  <li>
                    Saved on{' '}
                    <b>this device</b>
                  </li>
                </ul>
              </div>
            </div>
          </header>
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
                    <small>
                      <img src="/images/genshin/fate.webp" alt="" width="18" height="18" data-fate="" />
                      ×1
                    </small>
                  </button>
                  {' '}
                  <button type="button" className="ws-wish ws-wish--red" id="wsTen" disabled>
                    <span>Wish ×10</span>
                    <small>
                      <img src="/images/genshin/fate.webp" alt="" width="18" height="18" data-fate="" />
                      ×10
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
                Results only, no animation
              </button>
              {' '}
              <button type="button" className="gi-key ws-reset" id="wsReset">Start over</button>
            </div>
          </section>
          {/* YOUR HAUL: totals, every 5-star with the wish it took, the collection. Filter = wish type. */}
          <section className="gi-sec" id="haul" aria-labelledby="wsHaulT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="wsHaulT">
                  Your{' '}
                  <em>haul.</em>
                </h2>
              </div>
              <div className="gi-tray gi-tray--sm" id="wsHaulTabs" role="tablist" aria-label="Wish type">
                <button type="button" className="gi-tab" data-k="" role="tab">All</button>
                {' '}
                <button type="button" className="gi-tab" data-k="char" role="tab">Character</button>
                {' '}
                <button type="button" className="gi-tab" data-k="weapon" role="tab">Weapon</button>
                {' '}
                <button type="button" className="gi-tab" data-k="std" role="tab">Standard</button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Every character and weapon you’ve pulled here. It’s saved in this browser, so it’s still here next time.</span>
              </p>
            </div>
            <div className="ws-stats" id="wsStats">
              {GK8}
            </div>
            <div className="gi-box ws-road">
              <div className="ws-box-head">
                <span className="gi-label">Every 5★ and the wish it landed on</span>
                <span className="ws-road-key" id="wsRoadKey" />
              </div>
              <div className="ws-road-row" id="wsRoad">
                {GK9}
              </div>
            </div>
            <div className="gi-box ws-own">
              <div className="ws-box-head">
                <span className="gi-label">Collection</span>
                {' '}
                <div className="gi-tray gi-tray--sm" id="wsOwnTabs" role="tablist" aria-label="Collection">
                  <button type="button" className="gi-tab active" data-t="c" role="tab" aria-selected="true">Characters</button>
                  {' '}
                  <button type="button" className="gi-tab" data-t="w" role="tab" aria-selected="false">Weapons</button>
                </div>
              </div>
              <div className="ws-own-grid" id="wsOwn">
                {GK10}
              </div>
            </div>
          </section>
          {/* HISTORY: the game's wish history table (Item type / Item name / Wish type / Time) + the pity each one took. */}
          <section className="gi-sec" id="history" aria-labelledby="wsHistT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="wsHistT">
                  Wish{' '}
                  <em>history.</em>
                </h2>
              </div>
              <div className="gi-tray gi-tray--sm" id="wsHistTabs" role="tablist" aria-label="Wish type">
                <button type="button" className="gi-tab" data-k="char" role="tab">Character</button>
                {' '}
                <button type="button" className="gi-tab" data-k="weapon" role="tab">Weapon</button>
                {' '}
                <button type="button" className="gi-tab" data-k="std" role="tab">Standard</button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee lets Bennett press Wish. Then the bad luck is his!</span>
              </p>
            </div>
            <div className="gi-box ws-hist">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Item type</th>
                    <th scope="col">Item name</th>
                    <th scope="col">Wish type</th>
                    <th scope="col">Pity</th>
                    <th scope="col">Time</th>
                  </tr>
                </thead>
                <tbody id="wsHistBody">
                  {GK11}
                </tbody>
              </table>
              <div className="ws-pager">
                <button type="button" className="gi-arrow" id="wsPrev" aria-label="Newer">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
                {' '}
                <span id="wsPage">1 / 1</span>
                {' '}
                <button type="button" className="gi-arrow" id="wsNext" aria-label="Older">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </section>
          {/* ODDS: one card per wish type, each with its own drawn chance-per-wish chart (genshin-wishsim.js "ODDS"). */}
          <section className="gi-sec" id="odds" aria-labelledby="wsOddsT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="wsOddsT">
                  How the{' '}
                  <em>odds work.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>On a character wish, each pull has a 0.6% chance of a 5★, and pull 90 always gives one. Here’s how the rest works.</span>
              </p>
            </div>
            <div className="ws-odds" id="wsOdds">
              {GK12}
            </div>
            <div className="gi-faq ws-faq">
              <details name="ws-faq">
                <summary>Is this the game's real luck?</summary>
                <p>The base rates, hard pity, 50/50, 75/25 and Epitomized Path are HoYoverse's published rules. Soft pity isn't published: the rising chance from wish 74 (63 on the weapon wish) is the community's model, measured from millions of logged wishes. The game's own random numbers stay secret, so no simulator can predict your next pull.</p>
              </details>
              <details name="ws-faq">
                <summary>How does Capturing Radiance work here?</summary>
                <p>HoYoverse says it lifts the 50/50 to a 55% consolidated chance, and that losing three 50/50s in a row guarantees the next one. The exact counter isn't published, so the simulator uses the community's model: each loss adds one, each win takes one off, and at three the next 50/50 is won by Radiance. That lands at about 54.5% over many wishes.</p>
              </details>
              <details name="ws-faq">
                <summary>Do pity and the guarantee carry over?</summary>
                <p>Yes, like in the game. Both character wishes share one pity and one guarantee, and they carry to the next version's banners. The weapon wish and the Standard wish each keep their own. Epitomized Path's Fate Point resets when the weapon wish ends.</p>
              </details>
              <details name="ws-faq">
                <summary>What do duplicates turn into?</summary>
                <p>A repeat 4★ character unlocks a Constellation and gives 2 Masterless Starglitter (5 once they're at C6); a repeat 5★ gives 10 (25 past C6). Every 4★ weapon gives 2 Starglitter, every 5★ weapon 10, every 3★ weapon 15 Masterless Stardust.</p>
              </details>
              <details name="ws-faq">
                <summary>Why do the 3★ reveals come first?</summary>
                <p>A ten-wish shows its pulls from the lowest rarity up, so the best one comes last. The summary afterwards lists them best first, characters before weapons, like the game's result screen.</p>
              </details>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the page's own boxes and notes. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="wsQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="wsQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee has made a LOT of pretend wishes! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/codes.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Does this spend my real Primogems?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. Only pretend ones get spent. Nothing here touches your game account.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where are my pulls saved?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>In this browser, on this device: your haul, history and pity. Start over wipes them all.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/banners.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Which banners can I wish on?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>This version’s real banners, with their featured characters and weapons, plus the Standard wish.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/wish-simulator.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Can I skip the falling-star animation?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes. Turn on “Skip 3★ reveals” to jump past the common pulls, or “Results only, no animation” to skip it all.</p>
                </div>
              </details>
            </div>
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
          <p className="gi-note">A simulation for fun: no real Primogems, no account, nothing sent anywhere. Your wishes, pity and collection stay in this browser. The banners are the live ones from our Genshin feed; the Standard pool is the wiki's current list.</p>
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
const GK8 = (
<>
  <div className="ws-stat" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'/%3E" alt="" />
    <span className="gi-label">Wishes</span>
    <b>0</b>
    <small>0 Primogems</small>
  </div>
  <div className="ws-stat" data-gk="" inert>
    <span className="gi-label">5★</span>
    <b>0</b>
    <small>None yet</small>
  </div>
  <div className="ws-stat" data-gk="" inert>
    <span className="gi-label">4★</span>
    <b>0</b>
    <small>None yet</small>
  </div>
  <div className="ws-stat" data-gk="" inert>
    <span className="gi-label">Average 5★ pity</span>
    <b>–</b>
    <small>Model: 62.3, weapon 53.3</small>
  </div>
  <div className="ws-stat" data-gk="" inert>
    <span className="gi-label">50/50</span>
    <b>
      0
      <i>–</i>
      0
    </b>
    <small>Won – lost</small>
  </div>
  <div className="ws-stat" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'/%3E" alt="" />
    <span className="gi-label">Starglitter</span>
    <b>0</b>
    <small>0 Stardust</small>
  </div>
</>
);
const GK9 = (
<>
  <p className="ws-empty" data-gk="" inert>No 5★ yet. On average one lands on wish 62 (53 on the weapon wish).</p>
</>
);
const GK10 = (
<>
  <p className="ws-empty" data-gk="" inert>Nothing here yet. Make a wish.</p>
</>
);
const GK11 = (
<>
  <tr data-gk="" inert><td colSpan={5} className="ws-empty">No wishes on this type yet.</td></tr>
</>
);
const GK12 = (
<>
  <article className="gi-box ws-odd" data-gk="" inert>
    <h3>Character Event Wish</h3>
    {' '}
    <svg viewBox="0 0 180 62" preserveAspectRatio="none" aria-hidden="true" />
    {' '}
    <p className="ws-odd-axis">
      <span>Wish 1</span>
      <span>Soft pity 74</span>
      <span>90</span>
    </p>
    <ul>
      <li>
        <span>5★ base / average</span>
        <b>0.6% / 1.6%</b>
      </li>
      <li>
        <span>Hard pity</span>
        <b>90</b>
      </li>
      <li>
        <span>Featured 5★</span>
        <b>50/50, ~55% with Radiance</b>
      </li>
      <li>
        <span>After a loss</span>
        <b>Next 5★ featured</b>
      </li>
    </ul>
  </article>
  <article className="gi-box ws-odd" data-gk="" inert>
    <h3>Weapon Event Wish</h3>
    {' '}
    <svg viewBox="0 0 160 62" preserveAspectRatio="none" aria-hidden="true" />
    {' '}
    <p className="ws-odd-axis">
      <span>Wish 1</span>
      <span>Soft pity 63</span>
      <span>80</span>
    </p>
    <ul>
      <li>
        <span>5★ base / average</span>
        <b>0.7% / 1.85%</b>
      </li>
      <li>
        <span>Hard pity</span>
        <b>80 (model: 77)</b>
      </li>
      <li>
        <span>Featured 5★</span>
        <b>75%, either weapon</b>
      </li>
      <li>
        <span>Epitomized Path</span>
        <b>1 Fate Point = your pick</b>
      </li>
    </ul>
  </article>
  <article className="gi-box ws-odd" data-gk="" inert>
    <h3>Standard Wish</h3>
    {' '}
    <svg viewBox="0 0 180 62" preserveAspectRatio="none" aria-hidden="true" />
    {' '}
    <p className="ws-odd-axis">
      <span>Wish 1</span>
      <span>Soft pity 74</span>
      <span>90</span>
    </p>
    <ul>
      <li>
        <span>5★ base / average</span>
        <b>0.6% / 1.6%</b>
      </li>
      <li>
        <span>Hard pity</span>
        <b>90</b>
      </li>
      <li>
        <span>5★ pool</span>
        <b>8 characters, 10 weapons</b>
      </li>
      <li>
        <span>4★ pool</span>
        <b>51 characters, 18 weapons</b>
      </li>
    </ul>
  </article>
</>
);

// THE STAGE (genshin-wishsim.js "STAGE"): a modal dialog over everything. The canvas draws the night sky,
// the meteors and every spark; the reveal and the summary are HTML on top of it.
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
