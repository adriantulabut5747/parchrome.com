import { More } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Reruns.wire';

export function Reruns() {
  return (
    <Wired className="gi gi--klee" wire={wire}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css), same as Banners. Facts filled from the data. */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/art/fatui-harbingers.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/reruns.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Rerun{' '}
                  <em>tracker</em>
                </h1>
                <p className="gi-tb-desc">Every banner each character has been on since 1.0, how long since their last one, and who's overdue.</p>
                <ul className="gi-tb-facts" id="rtFacts">
                  {GK1}
                </ul>
              </div>
            </div>
          </header>
          {/* LONGEST WAITS: the top five as wish cards. Its own rarity tray. */}
          <section className="gi-sec rt-sec--first">
            <div className="gi-sec-head">
              <div>
                <h2 className="gi-title">
                  Longest{' '}
                  <em>waits.</em>
                </h2>
                <p className="mch-sec-sub" id="rtTopSub">
                  <Swap wait={GK2} own={'The characters with the longest time since their last banner.'} />
                </p>
              </div>
              <div className="gi-tray gi-tray--sm" id="rtTopR" role="group" aria-label="Rarity">
                <button type="button" className="gi-tab" data-v="5">5★</button>
                {' '}
                <button type="button" className="gi-tab" data-v="4">4★</button>
              </div>
            </div>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span id="rtKlee">
                  <Swap wait={GK3} own={"Klee is checking who's waited the longest…"} />
                </span>
              </p>
            </div>
            <div className="rt-top" id="rtTop">
              {GK4}
            </div>
          </section>
          {/* EVERY WISH SINCE 1.0: one column per phase, grouped by version, newest in view. */}
          <section className="gi-sec">
            <div className="gi-sec-head">
              <div>
                <h2 className="gi-title">
                  Every wish since{' '}
                  <em>1.0.</em>
                </h2>
              </div>
              <div className="gi-acts">
                <button type="button" className="gi-key gi-arrow" id="rtRibPrev" aria-label="Older wishes">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="gi-key gi-arrow" id="rtRibNext" aria-label="Newer wishes">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Every face here is a button! Tap one and Klee jumps to that character's history.</span>
              </p>
            </div>
            <div className="gi-box rt-ribbon" id="rtRibbon">
              {GK5}
            </div>
          </section>
          {/* EVERY CHARACTER: rarity + sort, then element + weapon + search (kept in the address).
               One row per character (open it for every run). Timelines share one axis (#rtAxis). */}
          <section className="gi-sec" id="all">
            <div className="gi-sec-head">
              <div>
                <h2 className="gi-title">
                  Every{' '}
                  <em>character.</em>
                </h2>
              </div>
            </div>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee's tip: sort by Longest wait to see who's most overdue for a rerun!</span>
              </p>
            </div>
            <div className="gi-bar rt-bar">
              <div className="gi-tray" id="rtRarity" role="group" aria-label="Rarity">
                <button type="button" className="gi-tab" data-v="5">5★ characters</button>
                {' '}
                <button type="button" className="gi-tab" data-v="4">4★ characters</button>
              </div>
              <div className="gi-tray gi-tray--sm" id="rtSort" role="group" aria-label="Sort by">
                <button type="button" className="gi-tab" data-v="wait">Longest wait</button>
                {' '}
                <button type="button" className="gi-tab" data-v="runs">Most banners</button>
                {' '}
                <button type="button" className="gi-tab" data-v="new">Newest</button>
                {' '}
                <button type="button" className="gi-tab" data-v="az">A–Z</button>
              </div>
            </div>
            <div className="rt-filters">
              <div className="gi-tray gi-tray--sm" id="rtEl" role="group" aria-label="Element">
                {GK6}
              </div>
              <div className="gi-tray gi-tray--sm" id="rtW" role="group" aria-label="Weapon">
                {GK7}
              </div>
              {' '}
              <label className="lb-search rt-find" htmlFor="rtQ">
                <span className="gi-vh">Find a character</span>
                {' '}
                <input id="rtQ" className="lb-search-input" type="search" placeholder="Find a character" autoComplete="off" spellCheck="false" />
                {' '}
                <span className="lb-search-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </label>
            </div>
            <div className="rt-head">
              <span className="rt-count">
                <span id="rtCount">
                  {GK8}
                </span>
                <button type="button" className="rt-clear" id="rtClear" hidden>Clear filters</button>
              </span>
              <div className="rt-axis" id="rtAxis" aria-hidden="true">
                {GK9}
              </div>
              <span className="gi-label">Last banner</span>
              <span className="gi-label">Waiting</span>
            </div>
            <div className="rt-list" id="rtList">
              {GK10}
            </div>
          </section>
          {/* RERUN RECORDS: tiles, then every 5-star comeback by how long it took. */}
          <section className="gi-sec">
            <div className="gi-sec-head">
              <div>
                <h2 className="gi-title">
                  Rerun{' '}
                  <em>records.</em>
                </h2>
              </div>
            </div>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee did the maths on every 5★ comeback since 1.0. Some took years!</span>
              </p>
            </div>
            <div className="rt-recs" id="rtRecs">
              {GK11}
            </div>
            <div className="gi-box rt-hist-box">
              <h3 className="rt-hist-t">How long a 5★ rerun takes</h3>
              <p className="rt-hist-sub" id="rtHistSub">
                {GK12}
              </p>
              <div className="rt-hist" id="rtHist" data-gk-style="--n: 34">
                {GK13}
              </div>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow this page's counting rules (the note below). */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="rtQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="rtQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee counted every banner since 1.0 for this! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">How is the wait counted?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    Days since the character's last banner ended.{' '}
                    <b>× usual</b>
                    {' '}compares that with their average gap between banners, so 2× means they've waited twice as long as they normally do.
                  </p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/banners.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Do Chronicled Wishes count?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>For a 5★, yes: you can aim for them there. For a 4★, no: a Chronicled Wish's 4★s are its pool, not a rate-up, so only Event Wishes count.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/reruns.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Can you tell who's coming back next?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. HoYoverse only says who's next when the next version is announced, and a long wait doesn't promise a rerun. This page shows who's overdue, not who's confirmed.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timeline.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where does the history come from?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>paimon.moe's list of every banner since 1.0, plus Parchrome's live feed, which adds new banners within three hours. Weapon banners aren't tracked yet.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/reruns">
            <a className="gi-box gi-card" href="/genshin-impact/banners">
              <div>
                <b>Current banners</b>
                <p>Who's on the wishes right now, the real rates, and when they end.</p>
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
                <p>Every playable character by nation or newest, with their element, weapon and rarity.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">Waiting = days since the character's last banner ended; "× usual" compares it with their average gap between banners (the bar's middle mark is 1×). Tall marks are Event Wishes, short hollow ones Chronicled Wishes, white is the latest and red is live now; the bands behind the marks are major versions. A 5★'s banners include Chronicled Wishes, since you can aim for them there; standard-banner 5★s (only ever in Chronicled Wishes) aren't listed. A 4★'s runs are the Event Wishes where they were one of the three featured 4★s (a Chronicled Wish's 4★s are its pool, not a rate-up). Weapon banners aren't tracked yet.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Banner history: paimon.moe (MIT License, © 2021 Made Baruna) plus our live feed, refreshed every three hours.</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>64</b>
    limited 5★
  </li>
  <li data-gk="" inert>
    <b>48</b>
    4★
  </li>
  <li data-gk="" inert>
    longest wait{' '}
    <b>Hu Tao, 724 days</b>
  </li>
  <li data-gk="" inert>
    <b>3</b>
    on the wishes now
  </li>
</>
);
const GK2 = (
<>
  <span>The 5★ characters with the longest time since their last banner (Event or Chronicled).</span>
</>
);
const GK3 = (
<>
  <span>Hu Tao has waited longest: 724 days. Come back soon!</span>
</>
);
const GK4 = (
<>
  <button type="button" className="rt-tc r5" data-go="Hu Tao" style={{ "--i": "0" } as React.CSSProperties} data-gk="" inert>
    <img className="rt-tc-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    {' '}
    <span className="rt-tc-rank">1</span>
    {' '}
    <span className="rt-tc-body">
      <b className="rt-tc-name">Hu Tao</b>
      {' '}
      <span className="rt-tc-days">
        <strong>724</strong>
        days
      </span>
      {' '}
      <span className="rt-tc-meta">since v5.1 · Oct 2024</span>
      {' '}
      <span className="rt-meter is-over" style={{ "--p": "100.0%" } as React.CSSProperties}>
        <i />
      </span>
      <span className="rt-tc-meta">2.3× their usual 315 days</span>
    </span>
  </button>
  <button type="button" className="rt-tc r5" data-go="Baizhu" style={{ "--i": "1" } as React.CSSProperties} data-gk="" inert>
    <img className="rt-tc-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    {' '}
    <span className="rt-tc-rank">2</span>
    {' '}
    <span className="rt-tc-body">
      <b className="rt-tc-name">Baizhu</b>
      {' '}
      <span className="rt-tc-days">
        <strong>640</strong>
        days
      </span>
      {' '}
      <span className="rt-tc-meta">since v5.3 · Jan 2025</span>
      {' '}
      <span className="rt-meter is-over" style={{ "--p": "100.0%" } as React.CSSProperties}>
        <i />
      </span>
      <span className="rt-tc-meta">3.4× their usual 189 days</span>
    </span>
  </button>
  <button type="button" className="rt-tc r5" data-go="Ganyu" style={{ "--i": "2" } as React.CSSProperties} data-gk="" inert>
    <img className="rt-tc-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    {' '}
    <span className="rt-tc-rank">3</span>
    {' '}
    <span className="rt-tc-body">
      <b className="rt-tc-name">Ganyu</b>
      {' '}
      <span className="rt-tc-days">
        <strong>640</strong>
        days
      </span>
      {' '}
      <span className="rt-tc-meta">since v5.3 · Jan 2025</span>
      {' '}
      <span className="rt-meter is-over" style={{ "--p": "92.2%" } as React.CSSProperties}>
        <i />
      </span>
      <span className="rt-tc-meta">1.8× their usual 347 days</span>
    </span>
  </button>
  <button type="button" className="rt-tc r5" data-go="Keqing" style={{ "--i": "3" } as React.CSSProperties} data-gk="" inert>
    <img className="rt-tc-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    {' '}
    <span className="rt-tc-rank">4</span>
    {' '}
    <span className="rt-tc-body">
      <b className="rt-tc-name">Keqing</b>
      {' '}
      <span className="rt-tc-days">
        <strong>640</strong>
        days
      </span>
      {' '}
      <span className="rt-tc-meta">since v5.3 · Jan 2025</span>
      {' '}
      <span className="rt-meter" style={{ "--p": "22.5%" } as React.CSSProperties}>
        <i />
      </span>
      <span className="rt-tc-meta">0.5× their usual 1,421 days</span>
    </span>
  </button>
  <button type="button" className="rt-tc r5" data-go="Tartaglia" style={{ "--i": "4" } as React.CSSProperties} data-gk="" inert>
    <img className="rt-tc-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
    {' '}
    <span className="rt-tc-rank">5</span>
    {' '}
    <span className="rt-tc-body">
      <b className="rt-tc-name">Tartaglia</b>
      {' '}
      <span className="rt-tc-days">
        <strong>640</strong>
        days
      </span>
      {' '}
      <span className="rt-tc-meta">since v5.3 · Jan 2025</span>
      {' '}
      <span className="rt-meter is-over" style={{ "--p": "100.0%" } as React.CSSProperties}>
        <i />
      </span>
      <span className="rt-tc-meta">2.2× their usual 286 days</span>
    </span>
  </button>
</>
);
const GK5 = (
<>
  <div className="rt-ver" data-gk="" inert>
    <span className="rt-ver-n">6.5</span>
    <div className="rt-ver-ph">
      <div className="rt-ph">
        <span className="rt-ph-d">Apr 8</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Linnea">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Chasca">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Aino">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Noelle">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
      <div className="rt-ph is-chron">
        <span className="rt-ph-d">Chronicled</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Emilie">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Clorinde">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Sigewinne">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Navia">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Lyney">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
      <div className="rt-ph">
        <span className="rt-ph-d">Apr 28</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Lauma">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Nefer">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Xingqiu">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Kirara">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Jahoda">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="rt-ver" data-gk="" inert>
    <span className="rt-ver-n">6.6</span>
    <div className="rt-ver-ph">
      <div className="rt-ph">
        <span className="rt-ph-d">May 20</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Nicole">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Durin">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Prune">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Fischl">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Razor">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
      <div className="rt-ph">
        <span className="rt-ph-d">Jun 9</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Lohen">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Mavuika">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Mika">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Xiangling">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Bennett">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="rt-ver" data-gk="" inert>
    <span className="rt-ver-n">6.7</span>
    <div className="rt-ver-ph">
      <div className="rt-ph is-chron">
        <span className="rt-ph-d">Chronicled</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Yumemizuki Mizuki">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Wriothesley">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Cyno">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Yae Miko">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <span className="rt-face ">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </span>
        </div>
      </div>
      <div className="rt-ph">
        <span className="rt-ph-d">Jul 1</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Sandrone">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Citlali">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Beidou">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Diona">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Freminet">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
      <div className="rt-ph">
        <span className="rt-ph-d">Jul 21</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Columbina">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Raiden Shogun">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Jahoda">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Ororon">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Sethos">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="rt-ver" data-gk="" inert>
    <span className="rt-ver-n">7.0</span>
    <div className="rt-ver-ph">
      <div className="rt-ph">
        <span className="rt-ph-d">Aug 12</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Odette">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Arlecchino">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Alyosha">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Sucrose">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Lynette">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
      <div className="rt-ph">
        <span className="rt-ph-d">Sep 1</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Flins">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Ineffa">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Aino">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Iansan">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Lan Yan">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="rt-ver" data-gk="" inert>
    <span className="rt-ver-n">7.1</span>
    <div className="rt-ver-ph">
      <div className="rt-ph">
        <span className="rt-ph-d">Sep 23</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Vesna">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Vodyanitsa">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Diona">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Faruzan">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Chongyun">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
      <div className="rt-ph">
        <span className="rt-ph-d">Oct 13</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Skirk">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face " data-go="Escoffier">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Dahlia">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Candace">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Mika">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="rt-ver" data-gk="" inert>
    <span className="rt-ver-n">7.2</span>
    <div className="rt-ver-ph">
      <div className="rt-ph is-now">
        <span className="rt-ph-d">Now</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Furina">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Charlotte">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Rosaria">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
      <div className="rt-ph is-now">
        <span className="rt-ph-d">Now</span>
        {' '}
        <div className="rt-ph-5">
          <button type="button" className="rt-face " data-go="Furina">
            <span className="gi-tile r5">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
        <div className="rt-ph-4">
          <button type="button" className="rt-face is-sm" data-go="Charlotte">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
          <button type="button" className="rt-face is-sm" data-go="Rosaria">
            <span className="gi-tile r4">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</>
);
const GK6 = (
<>
  <button type="button" className="gi-tab active" data-v="" aria-pressed="true" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="Pyro" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-v="Hydro" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-v="Anemo" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-v="Electro" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-v="Dendro" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-v="Cryo" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="gi-tab" data-v="Geo" aria-pressed="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
</>
);
const GK7 = (
<>
  <button type="button" className="gi-tab active" data-v="" aria-pressed="true" data-gk="" inert>All</button>
  <button type="button" className="gi-tab" data-v="Sword" aria-pressed="false" data-gk="" inert>Sword</button>
  <button type="button" className="gi-tab" data-v="Claymore" aria-pressed="false" data-gk="" inert>Claymore</button>
  <button type="button" className="gi-tab" data-v="Polearm" aria-pressed="false" data-gk="" inert>Polearm</button>
  <button type="button" className="gi-tab" data-v="Bow" aria-pressed="false" data-gk="" inert>Bow</button>
  <button type="button" className="gi-tab" data-v="Catalyst" aria-pressed="false" data-gk="" inert>Catalyst</button>
</>
);
const GK8 = (
<>
  <b data-gk="" inert>64</b>
  <span data-gk="" inert>of 64</span>
</>
);
const GK9 = (
<>
  <span className="rt-ax-v" style={{ left: "0%", width: "13.23%" }} data-gk="" inert>1.x</span>
  <span className="rt-ax-v" style={{ left: "13.23%", width: "17.83%" }} data-gk="" inert>2.x</span>
  <span className="rt-ax-v" style={{ left: "31.06%", width: "15.95%" }} data-gk="" inert>3.x</span>
  <span className="rt-ax-v" style={{ left: "47.01%", width: "16.88%" }} data-gk="" inert>4.x</span>
  <span className="rt-ax-v" style={{ left: "63.89%", width: "16.89%" }} data-gk="" inert>5.x</span>
  <span className="rt-ax-v" style={{ left: "80.78%", width: "15.01%" }} data-gk="" inert>6.x</span>
  <span className="rt-ax-v" style={{ left: "95.79%", width: "4.21%" }} data-gk="" inert>7.x</span>
  <span className="rt-ax-y" style={{ left: "4.26%" }} data-gk="" inert>2021</span>
  <span className="rt-ax-y" style={{ left: "20.56%" }} data-gk="" inert>2022</span>
  <span className="rt-ax-y" style={{ left: "36.87%" }} data-gk="" inert>2023</span>
  <span className="rt-ax-y" style={{ left: "53.17%" }} data-gk="" inert>2024</span>
  <span className="rt-ax-y" style={{ left: "69.52%" }} data-gk="" inert>2025</span>
  <span className="rt-ax-y" style={{ left: "85.83%" }} data-gk="" inert>2026</span>
  <span className="rt-ax-now" data-gk="" inert>Today</span>
</>
);
const GK10 = (
<>
  <details className="gi-box rt-row" data-name="Hu Tao" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Hu Tao</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Pyro · Polearm · Liyue</i>
          <em>5 runs</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "6.96%", width: "0.62%" }} />
        <i className="rt-tick" style={{ left: "17.90%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "38.54%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "48.88%", width: "0.92%" }} />
        <i className="rt-tick is-last" style={{ left: "66.68%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>Oct 2024</b>
        <small>v5.1 · 5 runs</small>
      </div>
      <div className="rt-wait">
        <b>724</b>
        <small>days · 2.3× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "100.0%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Baizhu" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Baizhu</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Dendro · Catalyst · Liyue</i>
          <em>3 runs + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "42.29%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "50.76%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "59.18%", width: "0.93%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "70.44%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>Jan 2025</b>
        <small>v5.3 · 3 runs + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>640</b>
        <small>days · 3.4× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "100.0%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Ganyu" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Ganyu</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Cryo · Bow · Liyue</i>
          <em>4 runs + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "4.77%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "21.65%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "31.79%", width: "0.80%" }} />
        <i className="rt-tick" style={{ left: "42.29%", width: "0.93%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "70.44%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>Jan 2025</b>
        <small>v5.3 · 4 runs + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>640</b>
        <small>days · 1.8× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "92.2%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Keqing" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Keqing</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Electro · Sword · Liyue</i>
          <em>1 run + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "6.38%", width: "0.58%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "70.44%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>Jan 2025</b>
        <small>v5.3 · 1 run + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>640</b>
        <small>days · 0.5× usual</small>
        <span className="rt-meter" style={{ "--p": "22.5%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Tartaglia" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Tartaglia</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Hydro · Bow · Snezhnaya</i>
          <em>5 runs + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "1.98%", width: "0.91%" }} />
        <i className="rt-tick" style={{ left: "8.52%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "16.99%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "34.92%", width: "0.80%" }} />
        <i className="rt-tick" style={{ left: "47.92%", width: "0.93%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "70.44%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>Jan 2025</b>
        <small>v5.3 · 5 runs + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>640</b>
        <small>days · 2.2× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "100.0%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Xiao" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Xiao</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Anemo · Polearm · Liyue</i>
          <em>5 runs + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "5.73%", width: "0.64%" }} />
        <i className="rt-tick" style={{ left: "20.74%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "27.27%", width: "0.95%" }} />
        <i className="rt-tick" style={{ left: "37.62%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "55.43%", width: "0.93%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "70.44%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>Jan 2025</b>
        <small>v5.3 · 5 runs + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>640</b>
        <small>days · 2.4× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "100.0%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Xianyun" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Xianyun</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Anemo · Catalyst · Liyue</i>
          <em>2 runs</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "54.51%", width: "0.92%" }} />
        <i className="rt-tick is-last" style={{ left: "73.27%", width: "0.92%" }} />
      </div>
      <div className="rt-last">
        <b>Mar 2025</b>
        <small>v5.5 · 2 runs</small>
      </div>
      <div className="rt-wait">
        <b>577</b>
        <small>days · 1.4× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "72.1%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Arataki Itto" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Arataki Itto</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Geo · Claymore · Inazuma</i>
          <em>4 runs + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "19.78%", width: "0.94%" }} />
        <i className="rt-tick" style={{ left: "28.22%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "35.75%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "56.39%", width: "0.92%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "76.06%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>May 2025</b>
        <small>v5.6 · 4 runs + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>514</b>
        <small>days · 1.7× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "87.1%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Chiori" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Chiori</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Geo · Sword · Inazuma</i>
          <em>2 runs + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "56.39%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "65.77%", width: "0.92%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "76.06%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>May 2025</b>
        <small>v5.6 · 2 runs + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>514</b>
        <small>days · 2.6× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "100.0%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Kaedehara Kazuha" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Kaedehara Kazuha</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Anemo · Sword · Inazuma</i>
          <em>5 runs + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "12.27%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "29.18%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "44.17%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "57.30%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "63.89%", width: "0.92%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "76.06%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>May 2025</b>
        <small>v5.6 · 5 runs + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>514</b>
        <small>days · 1.9× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "97.0%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Kamisato Ayaka" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Kamisato Ayaka</b>
        <span>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
          <i>Cryo · Sword · Inazuma</i>
          <em>4 runs + 1 Chronicled</em>
        </span>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "13.23%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "25.41%", width: "1.85%" }} />
        <i className="rt-tick" style={{ left: "40.42%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "52.63%", width: "0.92%" }} />
        <i className="rt-tick is-chron is-last" style={{ left: "76.06%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>May 2025</b>
        <small>v5.6 · 4 runs + 1 Chronicled</small>
      </div>
      <div className="rt-wait">
        <b>514</b>
        <small>days · 1.6× usual</small>
        <span className="rt-meter is-over" style={{ "--p": "78.8%" } as React.CSSProperties}>
          <i />
        </span>
      </div>
    </summary>
    <div className="rt-runs" />
  </details>
  <details className="gi-box rt-row" data-name="Kamisato Ayato" data-gk="" inert>
    <summary>
      <span className="gi-tile r5">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      {' '}
      <div className="rt-who">
        <b>Kamisato Ayato</b>
      </div>
      <div className="rt-line" aria-hidden="true">
        <i className="rt-tick" style={{ left: "24.49%", width: "0.92%" }} />
        <i className="rt-tick" style={{ left: "36.66%", width: "0.93%" }} />
        <i className="rt-tick" style={{ left: "51.67%", width: "0.93%" }} />
      </div>
      <div className="rt-last">
        <b>May 2025</b>
      </div>
      <div className="rt-wait">
        <b>514</b>
      </div>
    </summary>
  </details>
</>
);
const GK11 = (
<>
  <div className="gi-box rt-rec" data-gk="" inert>
    <span className="gi-label">Longest wait between runs</span>
    <p className="rt-rec-v">
      <b>1,421</b>
      days
    </p>
    <div className="rt-rec-faces">
      <button type="button" className="rt-face " data-go="Keqing">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
    </div>
    <p className="rt-rec-d">Keqing, v1.3 to v5.3</p>
  </div>
  <div className="gi-box rt-rec" data-gk="" inert>
    <span className="gi-label">Quickest comeback</span>
    <p className="rt-rec-v">
      <b>71</b>
      days
    </p>
    <div className="rt-rec-faces">
      <button type="button" className="rt-face " data-go="Yoimiya">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
    </div>
    <p className="rt-rec-d">Yoimiya, v2.8 to v3.2</p>
  </div>
  <div className="gi-box rt-rec" data-gk="" inert>
    <span className="gi-label">Most 5★ banners</span>
    <p className="rt-rec-v">
      <b>7</b>
      banners
    </p>
    <div className="rt-rec-faces">
      <button type="button" className="rt-face " data-go="Venti">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <button type="button" className="rt-face " data-go="Zhongli">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <button type="button" className="rt-face " data-go="Raiden Shogun">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
    </div>
    <p className="rt-rec-d">Venti, Zhongli, Raiden Shogun</p>
  </div>
  <div className="gi-box rt-rec" data-gk="" inert>
    <span className="gi-label">Most featured 4★</span>
    <p className="rt-rec-v">
      <b>17</b>
      Event Wishes
    </p>
    <div className="rt-rec-faces">
      <button type="button" className="rt-face " data-go="Bennett">
        <span className="gi-tile r4">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
    </div>
  </div>
  <div className="gi-box rt-rec" data-gk="" inert>
    <span className="gi-label">Never rerun yet</span>
    <p className="rt-rec-v">
      <b>9</b>
      limited 5★s
    </p>
    <div className="rt-rec-faces">
      <button type="button" className="rt-face " data-go="Zibai">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <button type="button" className="rt-face " data-go="Varka">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <button type="button" className="rt-face " data-go="Linnea">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
      <button type="button" className="rt-face " data-go="Nicole">
        <span className="gi-tile r5">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
        </span>
      </button>
    </div>
  </div>
  <div className="gi-box rt-rec" data-gk="" inert>
    <span className="gi-label">Wish phases since 1.0</span>
    <p className="rt-rec-v">
      <b>109</b>
      Event Wish phases
    </p>
  </div>
</>
);
const GK12 = (
<>
  <span data-gk="" inert>Every time a limited 5★ came back (160 comebacks), by how long it took. Half came back within</span>
  <b data-gk="" inert>253 days</b>
  <span data-gk="" inert>, about 6 versions.</span>
</>
);
const GK13 = (
<>
  <div className="rt-hist-bars" data-gk="" inert>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin" style={{ "--h": "3.7%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>1 comeback</b>
        42–83 days later
        <small>Yoimiya</small>
      </span>
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin" style={{ "--h": "63.0%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>17 comebacks</b>
        126–167 days later
        <small>Tartaglia, Xiao, Alhaitham, Zhongli, Kaedehara Kazuha, Shenhe +11</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "85.2%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>23 comebacks</b>
        168–209 days later
        <small>Raiden Shogun, Arataki Itto, Baizhu, Neuvillette, Xilonen, Mavuika +17</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "100.0%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>27 comebacks</b>
        210–251 days later
        <small>Yoimiya, Wanderer, Furina, Chiori, Clorinde, Ineffa +21</small>
      </span>
    </div>
    <div className="rt-bin is-mid" style={{ "--h": "85.2%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>23 comebacks</b>
        252–293 days later
        <small>Zhongli, Kaedehara Kazuha, Kamisato Ayaka, Yae Miko, Kamisato Ayato, Cyno +17</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "51.9%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>14 comebacks</b>
        294–335 days later
        <small>Escoffier, Kamisato Ayaka, Nahida, Sangonomiya Kokomi, Albedo, Zhongli +8</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "48.1%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>13 comebacks</b>
        336–377 days later
        <small>Yoimiya, Yelan, Navia, Mualani, Klee, Alhaitham +7</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "37.0%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>10 comebacks</b>
        378–419 days later
        <small>Xiao, Hu Tao, Klee, Yae Miko, Tartaglia, Raiden Shogun +4</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "37.0%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>10 comebacks</b>
        420–461 days later
        <small>Arataki Itto, Shenhe, Sigewinne, Zhongli, Hu Tao, Yae Miko +4</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "25.9%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>7 comebacks</b>
        462–503 days later
        <small>Wanderer, Wriothesley, Tartaglia, Yoimiya, Wriothesley, Yumemizuki Mizuki +1</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "14.8%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>4 comebacks</b>
        504–545 days later
        <small>Kamisato Ayaka, Lyney, Venti, Kamisato Ayato</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "3.7%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>1 comeback</b>
        546–587 days later
        <small>Eula</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "3.7%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>1 comeback</b>
        588–629 days later
        <small>Ganyu</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "11.1%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>3 comebacks</b>
        630–671 days later
        <small>Cyno, Sangonomiya Kokomi, Shenhe</small>
      </span>
    </div>
    <div className="rt-bin" style={{ "--h": "11.1%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>3 comebacks</b>
        672–713 days later
        <small>Klee, Albedo, Eula</small>
      </span>
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin" style={{ "--h": "3.7%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>1 comeback</b>
        882–923 days later
        <small>Dehya</small>
      </span>
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin" style={{ "--h": "3.7%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>1 comeback</b>
        1092–1133 days later
        <small>Tighnari</small>
      </span>
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin is-zero" style={{ "--h": "0.0%" } as React.CSSProperties}>
      <i />
    </div>
    <div className="rt-bin" style={{ "--h": "3.7%" } as React.CSSProperties}>
      <i />
      <span className="rt-tip" role="tooltip">
        <b>1 comeback</b>
        1386–1427 days later
        <small>Keqing</small>
      </span>
    </div>
  </div>
  <div className="rt-hist-x" data-gk="" inert>
    <span>0</span>
    <span />
    <span />
    <span />
    <span>4</span>
    <span />
    <span />
    <span />
    <span>8</span>
    <span />
    <span />
    <span />
    <span>12</span>
    <span />
    <span />
    <span />
    <span>16</span>
    <span />
    <span />
    <span />
    <span>20</span>
    <span />
    <span />
    <span />
    <span>24</span>
    <span />
    <span />
    <span />
    <span>28</span>
    <span />
    <span />
    <span />
    <span>32</span>
    <span />
  </div>
  <p className="rt-hist-cap" data-gk="" inert>
    <span className="gi-label">Versions later (42 days each)</span>
    <span className="rt-hist-key">
      <i />
      median
    </span>
  </p>
</>
);
