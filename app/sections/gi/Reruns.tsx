import { Head, More } from './parts';
import { Wired } from './Wired';
import { wire } from './Reruns.wire';
import './reruns.css';

// Shown while the data loads; the drawing code writes over them.
const wait = { 'data-gk': '', inert: true };
const times = (n: number, f: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => f(i));
const Tile = () => <span className="gi-tile r5" />;

export function Reruns() {
  return (
    <Wired className="gi gi--klee" wire={wire}>
        <div className="gi-frame">
          <Head title="Rerun tracker" art="/images/genshin/art/fatui-harbingers.webp">How long since each character's last banner, and every banner they've had since 1.0.</Head>
          {/* LONGEST WAITS: the top five as wish cards. Its own rarity tray. */}
          <section className="gi-sec rr-first" data-needs="">
            <div className="gi-sec-head">
              <div>
                <h2 className="gi-title">
                  Longest{' '}
                  <em>waits.</em>
                </h2>
                <p className="mch-sec-sub">Days since their last banner ended.</p>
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
                <span>A long wait isn't a promise, but Klee is saving Primogems for them anyway! Tap a card to see every banner they had.</span>
              </p>
            </div>
            <div className="rr-topbox">
              <div className="rr-top" id="rtTop">
                {times(5, i => <div key={i} className="rr-card" {...wait}><span><b>Character</b><strong>000 days</strong><small>Usually 000 days</small><small>Last in Jan 2025</small></span></div>)}
              </div>
            </div>
          </section>
          {/* EVERY CHARACTER: rarity, element, sort and search (kept in the address), then one row per character
               (open it for every banner). The marks share one axis (#rtAxis). */}
          <section className="gi-sec rr-box" id="all">
            <div className="gi-sec-head rr-stack">
              <div>
                <h2 className="gi-title">
                  Every{' '}
                  <em>character.</em>
                </h2>
                <p className="mch-sec-sub">Open anyone for all their banners and who they shared them with.</p>
              </div>
              <div className="gi-tray gi-tray--sm rr-sort" data-needs="" id="rtSort" role="group" aria-label="Sort by">
                <button type="button" className="gi-tab" data-v="wait">Longest wait</button>
                {' '}
                <button type="button" className="gi-tab" data-v="runs">Most banners</button>
                {' '}
                <button type="button" className="gi-tab" data-v="new">Newest</button>
                {' '}
                <button type="button" className="gi-tab" data-v="az">A–Z</button>
              </div>
            </div>
            <div className="rr-filters" data-needs="">
              <div className="gi-tray gi-tray--sm rr-rar" id="rtRarity" role="group" aria-label="Rarity">
                <button type="button" className="gi-tab" data-v="5">5★</button>
                {' '}
                <button type="button" className="gi-tab" data-v="4">4★</button>
              </div>
              <div className="gi-tray gi-tray--sm rr-els" id="rtEl" role="group" aria-label="Element" />
              <label className="lb-search rr-find" htmlFor="rtQ">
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
            <div className="gi-sheet">
              <div className="rr-head" data-needs="">
                <span>
                  <span id="rtCount" role="status">Characters</span>
                  <button type="button" className="rr-clear" id="rtClear" hidden>Clear</button>
                </span>
                <div className="rr-axis" id="rtAxis" aria-hidden="true" />
                <span>Last banner</span>
                <span>Waiting</span>
                <span />
              </div>
              <div id="rtList">
                {times(15, i => (
                  <div key={i} className="rr-row" {...wait}>
                    <div className="rr-wait-row"><Tile /><p><b>Character</b><br />Element · Weapon</p><p>000 days</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          {/* EVERY WISH: pick a major version (#rtMajor), then a row per version with its banners. */}
          <section className="gi-sec rr-box" data-needs="">
            <div className="gi-sec-head rr-stack">
              <div>
                <h2 className="gi-title">
                  Every{' '}
                  <em>wish.</em>
                </h2>
                <p className="mch-sec-sub">Who was on the banners in each version. Tap a face for their history.</p>
              </div>
              <div className="gi-tray gi-tray--sm rr-majors" id="rtMajor" role="group" aria-label="Version">
                {times(7, i => <button key={i} type="button" className="gi-tab" {...wait}>0.x</button>)}
              </div>
            </div>
            <div className="gi-sheet" id="rtWishes">
              {times(4, i => (
                <div key={i} className="rr-ver" {...wait}>
                  <h3>0.0</h3>
                  <div className="rr-phs">{times(2, k => <div key={k} className="rr-ph"><span><Tile /><Tile /></span><p><b>Two characters</b>Jan 1 – Jan 21, 2025<br />Three more names</p></div>)}</div>
                </div>
              ))}
            </div>
          </section>
          {/* RERUN RECORDS: a row each, and every 5-star comeback by how long it took. */}
          <section className="gi-sec" data-needs="">
            <div className="gi-sec-head">
              <div>
                <h2 className="gi-title">
                  Rerun{' '}
                  <em>records.</em>
                </h2>
              </div>
            </div>
            <div className="gi-sheet">
              <div className="rr-recs">
                <div id="rtRecs">
                  {times(5, i => <div key={i} className="rr-rec" {...wait}><Tile /><p>Record<b>Character</b>0.0 to 0.0</p><strong>000 days</strong></div>)}
                </div>
                <div className="rr-hist">
                  <h3>How long a 5★ rerun takes</h3>
                  <p id="rtHistSub"><span {...wait}>Limited 5★ characters have come back 000 times. Half of those took 000 days or less.</span></p>
                  <div id="rtHist"><div className="rr-bars" {...wait} /></div>
                </div>
              </div>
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
          <p className="gi-note">Waiting is the days since a character's last banner ended. A 5★'s banners include Chronicled Wishes, since you can aim for them there; 5★s from the standard banner aren't listed. A 4★'s banners are the Event Wishes that featured them, not the Chronicled Wishes that had them in the pool. On the line, a hollow mark is a Chronicled Wish and the light one is their latest.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Banner history: paimon.moe (MIT License, © 2021 Made Baruna) plus our live feed, refreshed every three hours.</p>
        </div>
    </Wired>
  );
}
