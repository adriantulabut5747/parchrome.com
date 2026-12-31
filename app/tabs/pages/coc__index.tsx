// /coc/: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.
import { rebase } from '~/legacy/rebase';
import { Guides } from '~/sections/coc/Guides';
import { ToolsSection } from '~/sections/coc/ToolsSection';
import { TrackerSection } from '~/sections/coc/TrackerSection';

export function Body() {
  return (
    <>
      {/* Live timers strip (Oct 2026; replaced the claims). coc-events.js fills
         every [data-event]: data-label="phrase" gives "Ends in" / "Starts in" /
         "Refreshes in" / "Resets in", data-timer="long" spells the units out
         ("2 days 4 hours"). Both sets must stay identical -- the loop slides
         the track by exactly half. Sits under the hero at every width (Oct 20;
         .hero-section has order:-1), at the bottom of the first screen. */}
      <div className="ch-ticker" aria-hidden="true">
        <div className="ch-ticker-viewport">
          <div className="ch-ticker-track">
            <div className="ch-ticker-set">
              <span data-event="raid">
                <b>Raid Weekend</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="cwl">
                <b>Clan War League</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="trader">
                <b>Trader</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="season">
                <b data-name="">Battle Pass</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="legend">
                <b>Legend League</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="clangames">
                <b>Clan Games</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
            </div>
            <div className="ch-ticker-set">
              <span data-event="raid">
                <b>Raid Weekend</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="cwl">
                <b>Clan War League</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="trader">
                <b>Trader</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="season">
                <b data-name="">Battle Pass</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="legend">
                <b>Legend League</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
              {' '}
              <span data-event="clangames">
                <b>Clan Games</b>
                {' '}
                <em data-label="phrase" />
                {' '}
                <em data-timer="long" />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-section">
        {/* TOP LEFT CLAN BADGE (place inside .hero-section) */}
        {/* Supercell Fan Kit art, saved locally from
         media.ffycdn.net/eu/supercell/3VgYNDGwkKJpsie1Hw4a.png?width=2400
         (re-saved as JPG q82: the PNG was 5.2 MB). On phones the crop is aimed
         at the King chess piece -- see .hero-video in the 970px block. */}
        {' '}
        <img className="hero-video" src="/clashofclans/home/coc-hero.webp" alt="" />
        {' '}
        {/* HERO OVERLAY — rebuilt. Everything that used to sit here (the
             "Ascendere Clan" pill and an empty .hero-content) is gone; the
             background image above is the only thing kept. The copy, stats and
             action buttons below were merged in from the old standalone
             .ql-wrap ("Quality Over Quantity") block, which is now deleted --
             they were two halves of one idea living in different places. */}
        <div className="hero-overlay">
          <div className="ch-hero">
            {/* LEFT: kicker, headline, copy, actions, proof */}
            <div className="ch-hero-left">
              {/* Dec 21 2026: "Clash of Clans" -> "Tested bases" (the top bar already names the game; this names the promise). */}
              <div className="ch-kicker">
                <span>Tested bases</span>
                {' '}
                <span>
                  TH <b>8 – 18</b>
                </span>
              </div>
              {/* The headline is the promise, not the category list. "Bases.
                   Armies. Guides." named what is here; "Stop copying bases that
                   don't work" is the reason to stay, and it was already the
                   first line of the paragraph -- promoted, not invented. The
                   white lines keep the one-shot shine (.ch-title-line); the red
                   line is flat colour with a glow (.ch-title em). */}
              <h1 className="ch-title">
                <span className="ch-title-line">
                  Stop copying
                  <br />
                  bases that
                </span>
                <br />
                <em>don't work.</em>
              </h1>
              <p className="ch-desc">Every base here has held up in real attacks. Pick your Town Hall and copy it straight into the game.</p>
            </div>
            {/* RIGHT (Oct 24 2026, Adrian: the left was cramped): the Raid Weekend
                 clock across the top, then Base layouts and Army Maker side by side
                 under it (HOT tags + arrow keys removed Nov 12 2026, Adrian: the whole card is the link). Leaderboards
                 and Army Maker went (World top 10 and the tools band below cover
                 them). Each card: the screenshot on top, a footer strip with the
                 nav icon on a key, the name, a live count (data-count-from) and an
                 arrow key. Below 1150px only the clock shows (the bottom nav carries
                 Layouts / Armies); on phones it sits at the banner's foot.
                 Dec 21 2026: on desktop the six live clocks (.ch-clocks) took this
                 column; the two cards went. */}
            <div className="ch-hero-cards">
              {/* LIVE CLOCKS (Dec 21 2026, Adrian: "list all the clocks we have, like the
                   marquee but more detailed"). Desktop shows all six. At 1150px and under they are one
                   line (Dec 25 2026, Adrian): Raid Weekend first, and the small key at its end
                   shows the next one. Each tile: a ring that fills as the stretch runs, the
                   countdown, how far in (Day 3 of 3) and the local time it flips. Same
                   schedule as the ticker (window.cocEvent). Script: "LIVE CLOCKS" in
                   coc__index.3. */}
              <ol className="ch-clocks" id="chClocks" aria-label="Live in Clash">
                <li className="ch-clock is-shown" data-clock="raid" data-days="3">
                  <span className="ch-clock-ring">
                    <svg viewBox="0 0 70 70" aria-hidden="true">
                      <circle cx="35" cy="35" r="32" />
                      <circle className="ch-clock-arc" cx="35" cy="35" r="32" pathLength={100} />
                    </svg>
                    <span className="ch-clock-pic">
                      <img src="/clashofclans/coctools/capital-hall-10.webp" alt="" width="461" height="428" decoding="async" />
                    </span>
                  </span>
                  <b className="ch-clock-name">Raid Weekend</b>
                  <b className="ch-clock-time" role="timer">--:--:--</b>
                  <span className="ch-clock-till" />
                  <span className="ch-clock-step" />
                  <span className="ch-clock-when" />
                </li>
                <li className="ch-clock" data-clock="clangames" data-days="6">
                  <span className="ch-clock-ring">
                    <svg viewBox="0 0 70 70" aria-hidden="true">
                      <circle cx="35" cy="35" r="32" />
                      <circle className="ch-clock-arc" cx="35" cy="35" r="32" pathLength={100} />
                    </svg>
                    <span className="ch-clock-pic">
                      <img src="/clashofclans/home/clock-clan-games.webp" alt="" width="128" height="128" decoding="async" />
                    </span>
                  </span>
                  <b className="ch-clock-name">Clan Games</b>
                  <b className="ch-clock-time" role="timer">--:--:--</b>
                  <span className="ch-clock-till" />
                  <span className="ch-clock-step" />
                  <span className="ch-clock-when" />
                </li>
                <li className="ch-clock" data-clock="cwl" data-days="8">
                  <span className="ch-clock-ring">
                    <svg viewBox="0 0 70 70" aria-hidden="true">
                      <circle cx="35" cy="35" r="32" />
                      <circle className="ch-clock-arc" cx="35" cy="35" r="32" pathLength={100} />
                    </svg>
                    <span className="ch-clock-pic">
                      <img src="/clashofclans/home/clock-war-league.webp" alt="" width="128" height="128" decoding="async" />
                    </span>
                  </span>
                  <b className="ch-clock-name">War League</b>
                  <b className="ch-clock-time" role="timer">--:--:--</b>
                  <span className="ch-clock-till" />
                  <span className="ch-clock-step" />
                  <span className="ch-clock-when" />
                </li>
                <li className="ch-clock" data-clock="trader">
                  <span className="ch-clock-ring">
                    <svg viewBox="0 0 70 70" aria-hidden="true">
                      <circle cx="35" cy="35" r="32" />
                      <circle className="ch-clock-arc" cx="35" cy="35" r="32" pathLength={100} />
                    </svg>
                    <span className="ch-clock-pic">
                      <img src="/clashofclans/home/clock-trader.webp" alt="" width="128" height="128" decoding="async" />
                    </span>
                  </span>
                  <b className="ch-clock-name">Trader</b>
                  <b className="ch-clock-time" role="timer">--:--:--</b>
                  <span className="ch-clock-till" />
                  <span className="ch-clock-step" />
                  <span className="ch-clock-when" />
                </li>
                <li className="ch-clock" data-clock="legend">
                  <span className="ch-clock-ring">
                    <svg viewBox="0 0 70 70" aria-hidden="true">
                      <circle cx="35" cy="35" r="32" />
                      <circle className="ch-clock-arc" cx="35" cy="35" r="32" pathLength={100} />
                    </svg>
                    <span className="ch-clock-pic">
                      <img src="/clashofclans/leagues/legend.webp" alt="" width="96" height="96" decoding="async" />
                    </span>
                  </span>
                  <b className="ch-clock-name">Legend League</b>
                  <b className="ch-clock-time" role="timer">--:--:--</b>
                  <span className="ch-clock-till" />
                  <span className="ch-clock-step" />
                  <span className="ch-clock-when" />
                </li>
                <li className="ch-clock" data-clock="season">
                  <span className="ch-clock-ring">
                    <svg viewBox="0 0 70 70" aria-hidden="true">
                      <circle cx="35" cy="35" r="32" />
                      <circle className="ch-clock-arc" cx="35" cy="35" r="32" pathLength={100} />
                    </svg>
                    <span className="ch-clock-pic">
                      <img src="/clashofclans/home/clock-pass.webp" alt="" width="128" height="128" decoding="async" />
                    </span>
                  </span>
                  <b className="ch-clock-name">Battle Pass</b>
                  <b className="ch-clock-time" role="timer">--:--:--</b>
                  <span className="ch-clock-till" />
                  <span className="ch-clock-step" />
                  <span className="ch-clock-when" />
                </li>
              </ol>
              <button type="button" className="ch-clock-next" id="chClockNext" aria-label="Next timer" title="Next timer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m8 9 4-4 4 4M8 15l4 4 4-4" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* The hero parallax script was removed (Oct 2026): the banner no longer moves on scroll. */}
      <style dangerouslySetInnerHTML={{ __html: rebase(CSS0) }} />
      <div className="coc-content">
        {/* Bases Grid */}
        <div className="grid-container">
          <style dangerouslySetInnerHTML={{ __html: rebase(CSS1) }} />
          {/* Town Hall + Clash tools cards: shared with /coc/tools/. */}
          <link rel="stylesheet" href="/coc-cards.css?v=20261211cl" />
          {/* Popular Articles strip: shared with every game section. */}
          {/* Most picked equipment + Top players of the week + FAQ (coc-lobby.css). */}
          <link rel="stylesheet" href="/coc-lobby.css?v=20261211cl" />
          <link rel="stylesheet" href="/coc-villager.css?v=20261101ed" />
          {/* The .ql-wrap "Quality Over Quantity" block that used to sit here (its
         own <style> block plus markup) was merged into the hero section at the
         top of this page. Its copy, stats and the two action buttons now live
         there; the Super Wizard portrait and the side decoration art were
         dropped in the process. */}
          {/* SEAM TICKER. The divider between the hero and the first section is a
         thin band of slow-scrolling mono caps -- the same voice as the hero's
         kicker line and the reference site's data strip -- rather than a
         decorative edge or a bare rule. It moves, so the seam has some life,
         and it says something, so it isn't pure ornament. Two identical sets
         in the track: the animation slides exactly one set's width, so the
         loop is seamless. aria-hidden because every line here is restated in
         real content elsewhere on the page. */}
          <style dangerouslySetInnerHTML={{ __html: rebase(CSS2) }} />
          <div className="layouts-army-container">
            <div className="layouts-box">
              {/* Town Halls first (Oct 2026): the bases are what most visitors came for. */}
              {/* Same heading as the Articles band (.lob-head). .lob-head--first adds
            the 80/56px gap under the ticker that .layouts-title-box used to. */}
              <div className="lob-head lob-head--first" id="featured-townhalls">
                <div className="lob-head-text">
                  <h2 className="lob-title">
                    Featured Meta{' '}
                    <em>Layouts</em>
                  </h2>
                  <div className="cv-say">
                    <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                    <p>
                      <b>Villager</b>
                      Hey Chief! Every base here is curated by Parcore, once the #1 Legend League player in PH rankings.
                    </p>
                  </div>
                </div>
              </div>
              {/* .th-pick (Oct 2026): at >=1200px the cards become a quiet one-column
             rail beside a big preview of one featured base (style + script just
             before the Articles band). Below 1200px it is the normal grid and
             the preview is hidden. */}
              <div className="th-pick">
                <div className="layouts-list">
                  {/* Whole tile is the link (so it's an <a>, nothing interactive
               inside). TH18 and TH17 get .th-card--wide -- they span two
               columns on wide screens (see .layouts-list). Phones (Oct 12, his
               pick): TH18 is a full-width banner (.th-card--feat) and the TH8
               "Coming soon" card closes the last row, so the rest pair up two
               per row. Both styles live in coc-cards.css. */}
                  {' '}
                  <a className="th-card th-card--wide th-card--feat" href="/coc/town-hall-18/layouts">
                    <picture>
                      <source media="(min-width: 971px)" srcSet="/clashofclans/th18layouts/th18-25.webp" />
                      <img className="th-bg" src="/clashofclans/home/th18-face.webp" alt="" loading="lazy" decoding="async" />
                    </picture>
                    {' '}
                    <span className="th-tag">Latest</span>
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th18icon.png" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">18</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th18-layouts.json">21 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card th-card--wide" href="/coc/town-hall-17/layouts">
                    <img className="th-bg" src="/clashofclans/th17layouts/th17-4-compresso.jpg" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th17icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">17</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th17-layouts.json">30 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card" href="/coc/town-hall-16/layouts">
                    <img className="th-bg" src="/clashofclans/home/th16-3.webp" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th16icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">16</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th16-layouts.json">24 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card" href="/coc/town-hall-15/layouts">
                    <img className="th-bg" src="/clashofclans/home/th15-5_watermarked.webp" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th15icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">15</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th15-layouts.json">34 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card" href="/coc/town-hall-14/layouts">
                    <img className="th-bg" src="/clashofclans/home/th14-6_watermarked.webp" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th14icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">14</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th14-layouts.json">12 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card" href="/coc/town-hall-13/layouts">
                    <img className="th-bg" src="/clashofclans/home/th13-3_watermarked.webp" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th13icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">13</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th13-layouts.json">39 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card" href="/coc/town-hall-12/layouts">
                    <img className="th-bg" src="/clashofclans/home/th12-3_watermarked.webp" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th12icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">12</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th12-layouts.json">13 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card" href="/coc/town-hall-11/layouts">
                    <img className="th-bg" src="/clashofclans/home/th11-2_watermarked.webp" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th11icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">11</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th11-layouts.json">22 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card" href="/coc/town-hall-10/layouts">
                    <img className="th-bg" src="/clashofclans/home/th10-4_watermarked.webp" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th10icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">10</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th10-layouts.json">23 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  <a className="th-card" href="/coc/town-hall-9/layouts">
                    <img className="th-bg" src="/clashofclans/home/th9-4_watermarked.webp" alt="" loading="lazy" decoding="async" />
                    {' '}
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th9icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">9</span>
                        {' '}
                        <span className="th-count">
                          <span data-count-from="/th9-layouts.json">26 layouts</span>
                          {' '}
                          <svg className="th-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                  {' '}
                  {/* Phones only (hidden on desktop: coc-cards.css + the picker block). */}
                  {' '}
                  <a className="th-card th-card--soon" href="/coc/town-hall-8/layouts">
                    <div className="th-foot">
                      <img className="th-icon" src="/icons/th8icon.webp" alt="" />
                      {' '}
                      <div className="th-meta">
                        <span className="th-label">Town Hall</span>
                        {' '}
                        <span className="th-name">8</span>
                        {' '}
                        <span className="th-count">Coming soon</span>
                      </div>
                    </div>
                  </a>
                </div>
                {/* One real base per TH (ids in the picker script's PICK map; the
               sharp art in clashofclans/home/pick/ is that same base). Says
               each fact once: the row already names the TH and its count. */}
                <div className="pk-view">
                  <div className="pk-shots" />
                  {/* The liked flame's ember fill (same gradient as the TH pages). */}
                  {' '}
                  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
                    <defs>
                      <linearGradient id="heartActiveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#ffd36b" />
                        <stop offset=".55" stopColor="#ff8a3d" />
                        <stop offset="1" stopColor="#e2531f" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {' '}
                  <div className="pk-info">
                    <div className="pk-id">
                      <img id="pkIcon" src="/icons/th18icon.png" alt="" width="56" height="56" />
                      {' '}
                      <div>
                        <span className="pk-title" id="pkTitle">Town Hall 18 · Base 1</span>
                        {' '}
                        <span className="pk-cc" id="pkCc" />
                      </div>
                    </div>
                    <div className="pk-actions">
                      {/* The TH pages' flame like, on the same counter: one tap here
                     counts on /coc/town-hall-NN/layouts too, and vice versa. */}
                      {' '}
                      <button type="button" className="pk-like" id="pkLike" aria-pressed="false" aria-label="Like this base" title="Like this base">
                        <svg viewBox="0 0 24 24" className="pk-flame" aria-hidden="true">
                          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                        </svg>
                        <span id="pkLikeN" hidden>0</span>
                      </button>
                      {' '}
                      <a className="ch-btn ch-btn-primary pk-btn" id="pkCopy" href="/coc/town-hall-18/layouts" target="_blank" rel="noopener">Copy layout</a>
                      {' '}
                      <a className="pk-all" id="pkAll" href="/coc/town-hall-18/layouts">All TH18 bases</a>
                    </div>
                  </div>
                </div>
              </div>
              <style dangerouslySetInnerHTML={{ __html: rebase(CSS3) }} />
              {/* TRACKER + TOOLS (Oct 24 2026, Adrian): phones read the tracker first, desktop
         the tools first. One copy of each; .lob-swap is a flex column and
         desktop sets the tracker's order to 2 (CSS right after this wrapper). */}
              <div className="lob-swap">
                <TrackerSection />
                {/* PARCHROME TOOLS (Dec 21 2026 redesigns): app/sections/coc/ToolsSection.tsx */}
                <ToolsSection />
              </div>
              {/* /.lob-swap */}
              <style dangerouslySetInnerHTML={{ __html: rebase(CSS4) }} />
              <Guides />
          {/* CSS */}
          <style dangerouslySetInnerHTML={{ __html: rebase(CSS6) }} />
          <style dangerouslySetInnerHTML={{ __html: rebase(CSS7) }} />
          {/* LOBBY SECTION (Oct 2026): the world's top 10 players of the week, from
         /coc-lobby-home.json (GitHub Action, scripts/lobby-stats.mjs). Built by
         coc-lobby.js, styled by coc-lobby.css; hidden until the data loads. The
         "Most picked equipment" section that sat above it moved to
         /coc/tools/equipment (Dec 21 2026). Plan: docs/coc-lobby-plan.md. */}
          {/* TOP PLAYERS OF THE WEEK (Oct 24 2026, was "Current top 10 in the world").
         One compact board: 1-5 | 6-10 side by side on desktop, one column on
         phones; each row = rank, badge, name + clan, move since last week, trophies.
         The data is saved once a week, Sunday 22:00 UTC, seven hours before the
         league reset (lobby-stats.yml), so it's the week's final standings. */}
          <section className="gt" id="worldTop" aria-labelledby="gtTitle" hidden>
            {/* Background: Supercell Fan Kit dungeon gate, cropped to 16:9 and re-saved as WebP (321 KB -> 63 KB) from
           media.ffycdn.net/eu/supercell/fo2MFqkEpyPJEMYQJn1h.png */}
            {' '}
            <img className="gt-bg" src="/clashofclans/coctools/world-top-bg.webp" alt="" loading="lazy" decoding="async" />
            {' '}
            <div className="gt-inner">
              <div className="gt-top">
                <div className="lb-head">
                  {/* Dec 21 2026: the secondary (ivory) eyebrow, as on the hero; the wire adds the week. */}
                  <p className="lb-kicker lb-kicker--ivory" id="gtKicker">
                    <span>
                      Global top <b>10</b>
                    </span>
                  </p>
                  <h2 className="lb-title" id="gtTitle">
                    Top players{' '}
                    <em>of the week</em>
                  </h2>
                  <div className="cv-say">
                    <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                    <p>
                      <b>Villager</b>
                      Whoa… the world’s 10 best when this week’s leaderboard closed. Tap a player to see their profile.
                    </p>
                  </div>
                </div>
                {' '}
                <a className="art-all" href="/coc/tools/leaderboards?region=global">
                  Full leaderboard
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
              <ol className="gt-board" id="gtBoard" />
            </div>
          </section>
            </div>
          </div>
          {/* Clan-tag copy is unrelated to this grid but lived in a script
           tag here before; kept as-is. */}
        </div>
      </div>
    </>
  );
}

const CSS0 = "\n/* ===================================================\n   COC HERO\n\n   Structure: .hero-overlay is the in-flow element that defines the\n   section's height, and .hero-video is the absolutely-positioned art\n   behind it. That is what lets the hero grow with its content instead of\n   being pinned to a fixed band.\n\n   Layout follows the reference the section was redesigned against: a\n   small mono kicker, a statement headline with one phrase in the accent,\n   readable body copy, a primary + secondary button pair, a proof row under\n   a hairline, and a flush 2x2 of image cards with solid chip labels.\n   Desktop puts copy left / cards right; mobile stacks and centres.\n\n   Accent is #c23b3b throughout -- headline phrase, primary button, card\n   chips, kicker dots. Everything else is neutral so those read as one\n   system rather than competing.\n   =================================================== */\n/* auto, not a fixed 80vh: the section has overflow:hidden, so a fixed\n   height silently cropped the bottom of the stack on shorter screens --\n   at 700px tall the proof row was landing inside the 63px band the stepped\n   divider overlaps, and being sliced by it. The 80vh floor moved to\n   .hero-overlay (min-height there still centres the content when it is\n   shorter than the floor, but lets the box grow when it is taller). */\n.hero-section {\n  min-height: 0;\n  max-height: none;\n  height: auto;\n  text-align: left;\n  background: #0c0c0d;\n}\n\n/* King fade-in: animates from near-black to the element's own filter\n   (no \"to\" keyframe, so desktop's 0.64 and the phone's 0.86 both work). */\n@keyframes ch-king-in {\n  from { filter: brightness(0.1) saturate(0.6); }\n}\n.hero-video.is-lit { animation: ch-king-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both; }\n\n.hero-video {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  margin: 0;\n  display: block;\n  object-fit: cover;\n  /* 54% x (was 50%): nudges the art left so the King sits a little clear\n     of the cards, between them and the copy. */\n  object-position: 54% 30%;\n  z-index: 0;\n  filter: brightness(0.64) saturate(0.9);\n}\n\n.hero-overlay {\n  position: relative;\n  inset: auto;\n  z-index: 2;\n  height: auto;\n  /* Hugs its content (Nov 12 2026, Adrian: the full-screen banner \"looks so boring\" and hid everything below). */\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  /* stretch, not center: an older .hero-overlay rule near the top of the\n     file sets align-items:center and would otherwise fall through, which\n     shrink-wraps .ch-hero to its content and makes its margins meaningless. */\n  align-items: stretch;\n  /* 48px clears the fixed secondary top bar at >=971px. Sides = the page column. */\n  /* Nov 12 2026: the top 48px sits under the fixed 64px bar, so 150 / 104 leaves the same ~104px of visible air\n     above and below the tallest column (the Raid Weekend + cards stack) (it was ~50 above vs ~120 below). */\n  padding: 150px var(--coc-side) 104px;\n  /* Dark where the copy needs contrast (left), lighter toward the cards\n     (right) -- they carry their own scrim. The first layer is a soft warm\n     light on the King (he stands at ~48% across, between the copy and the\n     cards, ~45% after the 54% nudge), and the left-to-right fade eases off around him (Oct 2026). */\n  background:\n    radial-gradient(ellipse 22% 42% at 45% 46%, rgba(255, 200, 140, 0.12) 0%, rgba(255, 200, 140, 0) 100%),\n    linear-gradient(to bottom, rgba(10,10,11,0.42) 0%, rgba(10,10,11,0.45) 55%, rgba(10,10,11,0.65) 85%, rgba(10,10,11,0.88) 100%),\n    linear-gradient(to right, rgba(10,10,11,0.94) 0%, rgba(10,10,11,0.82) 30%, rgba(10,10,11,0.42) 48%, rgba(10,10,11,0.5) 62%, rgba(10,10,11,0.2) 100%);\n  overflow: hidden;\n}\n\n/* Ambient light behind the headline: a soft red radial that drifts a few\n   percent and breathes over ~14s. This is what keeps the dark left half\n   from reading as a flat black slab. It lives on a pseudo-element, not on\n   .hero-video, because the parallax script owns that image's transform\n   and a CSS animation on it would fight the scroll handler. transform +\n   opacity only, so it stays on the compositor. */\n.hero-overlay::before {\n  content: \"\";\n  position: absolute;\n  z-index: 0;\n  pointer-events: none;\n  left: -10%;\n  top: 10%;\n  width: 60%;\n  height: 80%;\n  background: radial-gradient(ellipse at center, rgba(194, 59, 59, 0.16) 0%, rgba(194, 59, 59, 0.06) 40%, transparent 68%);\n  animation: ch-ambient 14s ease-in-out infinite alternate;\n}\n\n@keyframes ch-ambient {\n  from { transform: translate(0, 0) scale(1);     opacity: 0.7; }\n  to   { transform: translate(6%, -5%) scale(1.12); opacity: 1;   }\n}\n\n/* No side margin: hero-overlay's padding is already the page column\n   (--coc-side). Never margin auto -- that makes flexbox shrink-wrap this grid. */\n.ch-hero {\n  position: relative;\n  z-index: 1;\n  max-width: 1280px;\n  display: grid;\n  margin: 0;\n  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);\n  align-items: center;\n  gap: 56px;\n}\n\n/* LEFT COLUMN ------------------------------------------------------- */\n.ch-hero-left {\n  min-width: 0;\n}\n\n/* KICKER (Dec 21 2026, Adrian: use the Genshin hero's \"Klee's guide to\" colour here). Two eyebrows in\n   that lockup style -- the title face, wide tracking, warm ivory lit from the King's side -- sitting\n   tight over the headline at 0.26 of its size, so they read as part of it rather than as a separate\n   strip. One still red diamond between them (the pulsing dots read as \"live\", and nothing here is). */\n.ch-kicker,\n.lb-kicker.lb-kicker--ivory {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 14px;\n  margin-bottom: 14px;\n  font: 900 calc((clamp(33px, 3.6vw, 60px) + 5px) * 0.26)/1 'Orbitron Title', sans-serif;\n  letter-spacing: 0.24em;\n  text-transform: uppercase;\n  color: var(--lb-ivory);\n  text-shadow: var(--lb-ivory-glow);\n}\n/* Section eyebrows (coc-lobby.css's .lb-kicker) sit over ~39px titles, not the hero's 57px; no live square. */\n.lb-kicker.lb-kicker--ivory { overflow: visible; font-size: clamp(10px, 0.82vw, 12px); }\n.lb-kicker.lb-kicker--ivory::before { content: none; }\n\n.ch-kicker span,\n.lb-kicker--ivory span {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3em; /* flex drops the spaces between words and <b> */\n  font-family: inherit; /* the page's * { font-family: oxanium } reset would win otherwise */\n  white-space: nowrap;\n}\n.ch-kicker span + span,\n.lb-kicker--ivory span + span { color: var(--lb-ivory-dim); }\n/* The old import (.legacy/css/coc__index.1.css) still gives every eyebrow a pulsing square. */\n.ch-kicker span::before { content: none; }\n/* Digits in the clocks' face: the title face's 8 reads as a B at this size. */\n.ch-kicker b,\n.lb-kicker--ivory b { font: 800 1em/1 'Oxanium', sans-serif; letter-spacing: 0.12em; }\n.ch-kicker span + span::before,\n.lb-kicker--ivory span + span::before {\n  content: \"\";\n  animation: none;\n  box-shadow: none;\n  flex-shrink: 0;\n  width: 6px;\n  height: 6px;\n  margin-right: 0.4em;\n  background: var(--lb-red);\n  transform: rotate(45deg);\n}\n\n\n/* TITLE ------------------------------------------------------------- */\n/* Size matches /web-resources/'s .hero-title exactly, so the two\n   hero headlines on the site are the same scale. Negative tracking is the\n   \"pulled-in\" display setting esports sites use for impact. */\n.ch-title {\n  font-family: 'Orbitron Title', sans-serif;\n  font-size: calc(clamp(33px, 3.6vw, 60px) + 5px); /* +3px Nov 1 2026 (Adrian) */\n  font-weight: 900;\n  line-height: 1.02;\n  letter-spacing: -1px;\n  text-transform: uppercase;\n  margin: 0 0 22px;\n}\n\n/* Sheen across the white lines only -- the red line is flat colour (see em\n   below). Loops now: a 1.7s sweep, a long hold, a sweep back, a long hold,\n   on a 10s cycle. The hold is most of the cycle on purpose -- a highlight\n   that passes every few seconds reads as light moving across a surface;\n   one that never stops reads as a loading bar. background-position stays\n   inside 100% -> 0%: with a 250% background any value outside that range\n   leaves a hole clean through the text, not an unhighlighted patch, and\n   the ping-pong shape is what lets it loop without a visible reset jump. */\n.ch-title-line {\n  font-family: inherit; /* same reset as the em below -- else Oxanium */\n  display: inline-block;\n  background-repeat: no-repeat;\n  background-size: 250% 100%;\n  color: transparent;\n  -webkit-background-clip: text;\n          background-clip: text;\n  animation: ch-title-shine 10s cubic-bezier(0.3, 0.7, 0.3, 1) 0.5s infinite both;\n  background-image: linear-gradient(100deg,\n    #c7ccd4 0%, #eef0f3 30%, #ffffff 42%, #eef0f3 54%, #c7ccd4 100%);\n  filter: drop-shadow(0 3px 12px rgba(0, 0, 0, 0.55));\n}\n\n/* The glow breathes -- shadow radius and alpha only, colour never moves,\n   so it reads as the light behind the word swelling, not the word itself\n   changing. */\n/* font-family: inherit -- the page's `* { font-family: oxanium }` reset\n   (line ~75) otherwise wins over inheritance and set this line in a\n   different face from the white lines above it. */\n.ch-title em {\n  font-family: inherit;\n  font-style: normal;\n  color: #c23b3b;\n  text-shadow: 0 0 18px rgba(194, 59, 59, 0.4), 2px 4px 8px rgba(0, 0, 0, 0.4);\n  animation: ch-red-breathe 4.5s ease-in-out infinite alternate;\n}\n\n@keyframes ch-title-shine {\n  0%   { background-position: 100% 0; }\n  17%  { background-position: 0% 0; }\n  50%  { background-position: 0% 0; }\n  67%  { background-position: 100% 0; }\n  100% { background-position: 100% 0; }\n}\n\n@keyframes ch-red-breathe {\n  from { text-shadow: 0 0 18px rgba(194, 59, 59, 0.40), 2px 4px 8px rgba(0, 0, 0, 0.4); }\n  to   { text-shadow: 0 0 30px rgba(194, 59, 59, 0.75), 2px 4px 8px rgba(0, 0, 0, 0.4); }\n}\n\n/* COPY -------------------------------------------------------------- */\n.ch-desc {\n  font-family: 'Sora', sans-serif;\n  font-size: 15.5px;\n  font-weight: 400;\n  line-height: 1.65;\n  color: #a3a7ae;\n  max-width: 500px;\n  margin: 0; /* last in the column since the search went: a bottom margin pushed the text off-centre */\n  text-wrap: balance; /* no lone \"player.\" on the last line */\n}\n\n.ch-desc strong {\n  font-family: inherit;\n  color: #e2e5ea;\n  font-weight: 600;\n}\n\n\n\n/* Jump targets for the hero buttons: clear the fixed top bar + secondary\n   bar (~88px) with a little air, so the heading isn't tucked under them. */\n#featured-townhalls,\n#clash-tools { scroll-margin-top: 104px; }\n\n/* Flat controls (Oct 2026; the hard 4px offset shadows went with the store\n   buttons). 48px tall, 10px radius -- same family as the tracker's bar. */\n.ch-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  height: 48px;\n  padding: 0 22px;\n  border-radius: 0;\n  border: 1px solid transparent;\n  font-family: 'Sora', sans-serif;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 1.4px;\n  text-transform: uppercase;\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease,\n              transform 0.15s ease, box-shadow 0.15s ease;\n}\n\n.ch-btn svg {\n  flex-shrink: 0;\n  width: 16px;\n  height: 16px;\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.ch-btn-primary {\n  border: 2px solid var(--lb-red-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-red);\n  box-shadow: var(--lb-btn-red);\n  color: #fff;\n}\n.ch-btn-primary:hover { border-color: var(--lb-red-edge); background: var(--lb-red-hover); }\n.ch-btn-primary:hover svg { transform: translateY(2px); }\n\n.ch-btn-ghost {\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n  color: #e6e8ec;\n  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;\n}\n.ch-btn-ghost:hover {\n  border-color: var(--lb-edge);\n  background: var(--lb-raise-hover);\n  color: #fff;\n}\n.ch-btn:active { transform: scale(0.98); }\n\n.ch-btn:focus-visible {\n  outline: 2px solid #c23b3b;\n  outline-offset: 3px;\n}\n\n/* Every hero loop switches off for people who have asked the OS for less\n   motion. The one-shot title shine used to be the only animation here;\n   now that there are five loops, this is not optional. */\n@media (prefers-reduced-motion: reduce) {\n  .ch-title-line,\n  .ch-title em,\n  .hero-overlay::before,\n  .ch-btn-primary svg {\n    animation: none;\n  }\n}\n\n/* RIGHT COLUMN (Oct 24 2026) --------------------------------------------\n   The Raid Weekend clock across the top, then two cards side by side: Base\n   layouts and Army Maker, each with a HOT tag. All three are the same raised box. A card: the\n   screenshot on top (its own sunken edge under it), then a footer strip --\n   the nav icon on a grey key, the name in the title face, a live count, and\n   an arrow in a well that turns into the red key on hover. */\n.ch-hero-cards {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  min-width: 0;\n  /* width:100% is load-bearing: justify-self:end takes the item out of\n     `stretch`, so without it the column shrinks to its content. */\n  width: 100%;\n  /* 470px (was 560, Oct 24 2026: Adrian wanted the column smaller). */\n  max-width: 470px;\n  justify-self: end;\n}\n\n/* LIVE CLOCKS (Dec 21 2026): six glass tiles, three across, time-limited\n   events first. Sizes follow the column (cqi), which runs ~357px at a 1280\n   window to 470px. Grey throughout (Adrian: the red live tile was \"too\n   colorful\"): the ring fills dark grey for the always-on clocks and a\n   lighter grey for an event that is live; one that hasn't started has an\n   empty ring. At 1150px and under: one line with a switch, below. */\n.ch-clock-till,\n.ch-clock-next { display: none; }\n.ch-clocks {\n  grid-column: 1 / -1;\n  container-type: inline-size;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.ch-clock {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  padding: 14px 4px 12px;\n  box-sizing: border-box;\n  text-align: center;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: rgba(17, 18, 21, 0.82);\n  -webkit-backdrop-filter: blur(14px);\n  backdrop-filter: blur(14px);\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 24px 60px -24px rgba(0, 0, 0, 0.8);\n}\n.ch-clock.is-live { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 24px 60px -24px rgba(0, 0, 0, 0.8); }\n.ch-clock-ring {\n  position: relative;\n  flex: none;\n  width: clamp(54px, 16.7cqi, 70px);\n  aspect-ratio: 1;\n  margin-bottom: 3px;\n}\n.ch-clock-ring svg {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n  fill: none;\n  stroke: #0b0c0e;\n  stroke-width: 5;\n}\n.ch-clock-arc {\n  stroke: transparent;\n  stroke-linecap: round;\n  stroke-dasharray: 100;\n  stroke-dashoffset: 100;\n  transition: stroke-dashoffset 0.6s var(--lb-ease);\n}\n.ch-clock.is-running .ch-clock-arc { stroke: #6f747c; }\n.ch-clock.is-live .ch-clock-arc { stroke: #b4b8bf; }\n.ch-clock-pic {\n  position: absolute;\n  inset: 13%;\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n  border-radius: 50%;\n  background: #121317;\n  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.6);\n}\n.ch-clock-pic img { width: 88%; height: 88%; object-fit: contain; }\n.ch-clock-name,\n.ch-clock-when {\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n/* Clock titles in the secondary ivory (Dec 21 2026, Adrian), as in the Town Hall pages' clock band. */\n.ch-clock-name {\n  font: 900 clamp(9.5px, 2.5cqi, 10.5px)/1.1 'Orbitron Title', sans-serif;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--lb-ivory);\n  text-shadow: var(--lb-ivory-glow);\n}\n.ch-clock-time {\n  font: 800 clamp(14px, 4.1cqi, 17px)/1 'Oxanium', monospace;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  color: #c8cbcd;\n}\n.ch-clock.is-near .ch-clock-time { color: #eff2f5; }\n.ch-clock.is-live .ch-clock-time { color: #fff; }\n.ch-clock-step {\n  font: 700 9.5px/1 'Oxanium', sans-serif;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #8b9099;\n}\n.ch-clock.is-live .ch-clock-step { color: #c8cbcd; }\n.ch-clock-when {\n  margin-top: auto;\n  font: 500 clamp(10px, 2.75cqi, 10.5px)/1.2 'Sora', sans-serif;\n  color: #8b9099;\n}\n@media (prefers-reduced-motion: reduce) {\n  .ch-clock-arc { transition: none; }\n}\n\n/* NARROW DESKTOP / TABLET -------------------------------------------- */\n/* Two columns need real room, and the viewport width isn't the space\n   available: the sidebar takes ~245px of it, so a 1000px window leaves the\n   hero only ~755px. That fits two columns only by squeezing both -- the\n   buttons wrap onto separate lines and the cards shrink. Staying stacked\n   until 1150px (the same threshold the page's old side art used for the\n   same \"is there actually room\" reason) keeps both at full size. */\n@media (max-width: 1150px) {\n  /* Stacking begins at this width, but the height:auto fix for that was only\n     ever applied at max-width:970px below. Between 971-1150px the hero kept\n     the desktop height:75vh while its content switched to a single tall\n     column (headline + paragraph + buttons + stats + four cards) -- more\n     content than 75vh of most laptop/tablet screens holds, and\n     .hero-section's overflow:hidden silently cropped the top of it instead\n     of erroring, which is what made this easy to miss. */\n  .hero-section {\n    min-height: 0;\n    max-height: none;\n    height: auto;\n  }\n\n  .ch-hero {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 32px;\n  }\n  /* Stacked: only the raid clock stays (the bottom nav / menus carry\n     Layouts and Armies), under the copy at the copy's width. */\n  .ch-hero-cards {\n    display: flex;\n    align-items: center;\n    box-sizing: border-box;\n    max-width: 520px;\n    justify-self: start;\n    border: 2px solid var(--lb-edge);\n    border-radius: var(--lb-r);\n    background: var(--lb-box);\n    box-shadow: var(--lb-shadow);\n  }\n  /* One timer on one line: ring | name over \"Ends in\" | the time | the key that shows the next one. */\n  .ch-clocks { display: block; flex: 1; min-width: 0; }\n  .ch-clock { display: none; }\n  .ch-clock.is-shown {\n    display: grid;\n    grid-template: 'ring name time' auto 'ring till time' auto / 38px minmax(0, 1fr) auto;\n    align-items: center;\n    gap: 3px 9px;\n    padding: 9px 0 9px 11px;\n    border: 0;\n    background: none;\n    box-shadow: none;\n    -webkit-backdrop-filter: none;\n            backdrop-filter: none;\n    text-align: left;\n  }\n  .ch-clock-ring { grid-area: ring; width: 38px; margin: 0; }\n  .ch-clock-name { grid-area: name; align-self: end; font: 600 14px/1.25 'Sora', sans-serif; letter-spacing: 0; text-transform: none; text-shadow: none; color: #f2f3f5; }\n  .ch-clock-till { display: block; grid-area: till; align-self: start; font: 400 12px/1.25 'Sora', sans-serif; color: #a3a7ae; }\n  .ch-clock.is-live .ch-clock-till { color: var(--lb-red-text); }\n  .ch-clock-time { grid-area: time; font-size: 17px; color: #fff; }\n  .ch-clock-step,\n  .ch-clock-when { display: none; }\n  .ch-clock-next {\n    display: grid;\n    place-items: center;\n    flex: none;\n    width: 44px;\n    height: 44px;\n    margin-left: -8px; /* its icon is small: the room goes to the name */\n    padding: 0;\n    border: 0;\n    border-radius: 6px;\n    background: none;\n    color: #8b9099;\n    cursor: pointer;\n  }\n  .ch-clock-next svg { width: 18px; height: 18px; }\n  .ch-clock-next:active { color: #fff; }\n  .ch-clock-next:focus-visible { outline: 2px solid #f2f3f5; outline-offset: -4px; }\n}\n@media (max-width: 1150px) and (hover: hover) { .ch-clock-next:hover { color: #fff; } }\n@media (max-width: 350px) {\n  .ch-clock.is-shown { grid-template-columns: 28px minmax(0, 1fr) auto; column-gap: 7px; }\n  .ch-clock-ring { width: 28px; }\n  .ch-clock-name { font-size: 13px; }\n  .ch-clock-time { font-size: 15px; }\n}\n\n/* MOBILE / TABLET ---------------------------------------------------- */\n/* Compact poster (Oct 24 2026, Adrian: \"compress it\"; was a full-screen\n   poster with the King in the middle). The banner is only as tall as its\n   content now: headline + one line of copy on the left with the King peeking\n   in from the right beside them, then the tag search, then the raid clock as\n   one strip. No kicker (the secondary bar already says Clash of Clans) and no\n   Capital Hall / day bars -- the countdown carries the raid on its own. */\n@media (max-width: 970px) {\n  /* Undoes the base 200px letterbox (declared twice, base + mobile). */\n  .hero-section {\n    min-height: 0;\n    max-height: none;\n    margin-top: 0;\n    height: auto;\n  }\n\n  /* The art is a box on the banner's top-right, not the whole banner: the\n     King (~47% across the file) lands in its middle, so he stands to the right\n     of the headline. The mask fades the box's left and bottom edges into the\n     page dark, so there is no seam where the picture stops. */\n  .hero-video {\n    inset: 0 0 auto auto;\n    width: 66%;\n    height: 330px;\n    margin-top: 0;\n    object-position: 38% 18%;\n    filter: brightness(0.9) saturate(1.05);\n    /* King = the focal point (Adrian, Oct 27 2026): zoom in on him, which\n       pushes the Builder's face up and out; the overlay darkens what's left. */\n    transform: translate(3%, -8%) scale(1.45);\n    transform-origin: 60% 56%;\n    -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 38%), linear-gradient(to bottom, #000 62%, transparent 100%);\n    -webkit-mask-composite: source-in;\n            mask-image: linear-gradient(to right, transparent 0%, #000 38%), linear-gradient(to bottom, #000 62%, transparent 100%);\n            mask-composite: intersect;\n  }\n\n  /* No min-height: the banner hugs its content. Layers: dark on the left\n     behind the headline, clear on the King's side, solid page dark from the\n     search down so the bar and clock sit on a calm ground. */\n  .hero-overlay {\n    align-items: stretch;\n    justify-content: flex-start;\n    /* 50px clears the secondary top bar over the banner's top edge. */\n    padding: 50px 5% 20px;\n    min-height: 0;\n    background:\n      linear-gradient(to bottom, rgba(10,10,11,0.85) 0, rgba(10,10,11,0.45) 80px, rgba(10,10,11,0) 140px),\n      radial-gradient(ellipse 34% 150px at 76% 165px, rgba(10,10,11,0) 55%, rgba(10,10,11,0.55) 100%),\n      linear-gradient(to right, rgba(10,10,11,0.9) 0%, rgba(10,10,11,0.6) 46%, rgba(10,10,11,0) 74%),\n      linear-gradient(to bottom, rgba(10,10,11,0) 200px, rgba(10,10,11,0.9) 280px, #0c0c0d 330px);\n  }\n\n  /* Warm light on the King's spot (moves with .hero-video). */\n  .hero-overlay::before {\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 330px;\n    background: radial-gradient(ellipse 30% 36% at 76% 50%,\n      rgba(255, 190, 110, 0.28) 0%,\n      rgba(255, 190, 110, 0) 70%);\n    animation: none;\n    opacity: 1;\n  }\n\n  .ch-hero {\n    display: flex;\n    flex-direction: column;\n    align-items: stretch;\n    gap: 14px;\n    margin: 0;\n  }\n  .ch-hero-left {\n    display: flex;\n    flex-direction: column;\n    container-type: inline-size; /* the title's cqi size below */\n  }\n\n  .ch-kicker { display: none; }\n\n  /* Left ~60%: the King has the rest. */\n  /* Max 3 lines (Adrian, Oct 27 2026): \"STOP COPYING\", the widest line, is\n     ~10.4em in Orbitron, so the size follows the column to keep it on one. */\n  .ch-title {\n    max-width: 84%;\n    font-size: min(36px, calc(84cqi / 10.4 + 2px)); /* +2px Nov 1 2026 (Adrian) */\n    line-height: 1;\n    letter-spacing: -0.5px;\n    margin: 6px 0 10px;\n  }\n  /* Solid white here. The desktop shine is a moving gradient clipped to\n     the letters; paused or under reduced motion it rests on its grey end,\n     which left the headline dimmer than the stat numbers below it. */\n  .ch-title-line {\n    animation: none;\n    background: none;\n    color: #f4f5f7;\n  }\n  /* No red glow: over warm art it blurred the letters into the background.\n     A dark shadow gives the red line its edge instead. */\n  .ch-title em {\n    animation: none;\n    color: #d64545;\n    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);\n  }\n\n  .ch-desc {\n    max-width: 60%; /* stops before the King */\n    font-size: 14px;\n    line-height: 1.5;\n    margin: 0;\n    color: #c3c7cd;\n    text-wrap: pretty;\n  }\n\n\n  /* RAID CLOCK STRIP: medal + name on the left, the four wells on the right,\n     one row. The \"Live\" chip gives way to the state line turning red. */\n  .ch-hero-cards { max-width: none; }\n}\n";

const CSS1 = "\n\n.layouts-army-container { display: flex;}\n\n\n/*reddddd*/\n/* No texture. Two soft light sources on a near-black base -- a wide\n   neutral glow at the top centre (the section reads as lit from the hero\n   above it) and a whisper of the #c23b3b accent at the very top edge so\n   the seam feels intentional. Both fade out well before the cards, so the\n   base screenshots on the tiles are the only busy thing in view. */\n.layouts-box {\n  position: relative;\n  z-index: 3;\n  width: 100%;\n  /* No min-height (was 1200px): it padded the section with ~700px of\n     empty space under the Clash tools grid once Sites we use was removed. */\n  /* No border of its own: the .ch-ticker band directly above carries the\n     seam (its own top and bottom hairlines). The two top glows below still\n     make the section read as lit from above. */\n  /* Was 120px -- with nothing placed in it, that read as dead space before\n     the feature banner rather than a deliberate gap. Trimmed to pair with\n     the banner's own top fade (.cl-feature-scrim) instead of doing all the\n     separating work alone. */\n  padding-bottom: 0;\n}\n/* Ported from /web-resources/'s .layouts-title-box system\n   (hwr-css.css ~line 2779) instead of this page's own centered version --\n   left-aligned, a flex column instead of a centered block. No divider\n   (the line + red stub under the subtitle were removed, Oct 2026). This page's four .layouts-title-box instances all have\n   plain text directly inside .layouts-title (no icon, no wrapping <span>)\n   so the gradient clip below is applied straight to .layouts-title itself\n   rather than requiring the child-span markup HWR's version uses -- same\n   look, no markup changes needed at any of the four call sites. */\n/* First heading under the seam ticker. 84 + the box's own 12px padding\n   puts the title text 96px below the band, matching the ~96px between the\n   hero's proof row and the band above it at a standard desktop height.\n   That top figure is not fixed -- the hero is a min-height:80vh box with\n   centred content, so its leftover height splits above and below -- but\n   96 is what a 1080p window lands on, and the two only drift apart on\n   unusually tall or short screens. */\n.layouts-box > .layouts-title-box:first-child {\n  margin-top: 68px;\n}\n/* One rhythm for every section heading on this page (Oct 2026): 56px from\n   the section above, 20px to its own cards (10px on phones). Two classes so\n   it beats coc-cards.css's .tools-title-box, which loads after this. */\n.layouts-box > .layouts-title-box {\n  margin-top: 68px;\n  margin-bottom: 20px;\n}\n.layouts-title-box {\n  /* page-column side insets (--coc-side) -- shared with .layouts-list /\n     .guides-list / .ct-grid below and with the hero, so all stay lined up. */\n  margin: 50px var(--coc-side) 20px var(--coc-side);\n  border-radius: 0;\n  padding: 12px 0;\n  text-align: left;\n  background: transparent;\n  border-bottom: none;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n/* Quiet \"View more\" link, right end of a heading, sitting on the divider. */\n.ltb-more {\n  position: absolute;\n  right: 0;\n  bottom: 12px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font: 500 12px/1 'Sora', sans-serif;\n  color: #7a7d82;\n  text-decoration: none;\n  transition: color 0.2s;\n}\n.ltb-more svg {\n  width: 13px;\n  height: 13px;\n  transition: transform 0.2s;\n}\n.ltb-more:hover,\n.ltb-more:focus-visible {\n  color: #fff;\n}\n.layouts-title-box:has(.ltb-more) .layouts-subtitle {\n  padding-right: 92px; /* keeps a wrapping subtitle clear of the link */\n}\n.ltb-more:hover svg {\n  transform: translateX(2px);\n}\n/* Popular Articles: the title is a link (keeps the gradient -- the parent's\n   background-clip paints through it), and the ‹ › pair sits at the right\n   end with \"View all\" just left of it. Phones hide the pair (they swipe). */\n.layouts-title a {\n  color: inherit;\n  font: inherit; /* a site-wide link rule sets Oxanium */\n  letter-spacing: inherit;\n  text-decoration: none;\n}\n.layouts-title a:hover,\n.layouts-title a:focus-visible {\n  text-decoration: underline;\n  text-decoration-color: #c23b3b;\n  text-underline-offset: 6px;\n}\n.layouts-title-box .art-nav {\n  position: absolute;\n  right: 0;\n  bottom: 8px;\n}\n.layouts-title-box:has(.art-nav) .ltb-more {\n  right: 98px;\n}\n.layouts-title-box:has(.art-nav) .layouts-subtitle {\n  padding-right: 190px;\n}\n.art-track,\n.art-pager {\n  --art-side: var(--coc-side, 5%);\n}\n@media (max-width: 970px) {\n  .layouts-title-box:has(.art-nav) .ltb-more {\n    right: 0;\n  }\n  .layouts-title-box:has(.art-nav) .layouts-subtitle {\n    padding-right: 92px;\n  }\n}\n.layouts-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  /* Matched to /web-resources/'s .layouts-title exactly (was\n     clamp(16px, 2vw, 22px) here) -- one clamp covers both ends since the\n     2vw middle term is what makes it shrink on its own toward mobile,\n     there's no separate mobile override on either page. */\n  font-size: calc(clamp(19px, 2.2vw, 30px) + 2px);\n  font-weight: 900;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n  font-family: 'Orbitron Title', sans-serif;\n  background: linear-gradient(90deg, #ffffff, #c0c9d4);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n.layouts-subtitle {\n  font-family: 'Sora', sans-serif;\n  font-size: 12px;\n  font-weight: 400;\n  color: #7a7d82;\n  letter-spacing: 0.2px;\n  text-transform: none;\n  margin-top: 0;\n}\n@media (max-width: 970px) {\n  .layouts-box > .layouts-title-box:first-child {\n    margin-top: 44px;\n  }\n  .layouts-box > .layouts-title-box {\n    margin-top: 44px;\n    margin-bottom: 12px;\n    gap: 8px;\n  }\n  .layouts-title-box {\n    margin-left: 5%;\n    margin-right: 5%;\n    margin-top: 80px;\n  }\n  .layouts-subtitle {\n    font-size: 11px;\n  }\n}\n\n/* LOBBY SECTION HEADS (Oct 2026) -------------------------------------\n   Statement heading with a red last phrase, like the hero's \"DON'T WORK.\"\n   Used by the Town Hall section and the Articles band; .lob-more is the\n   \"see all\" link. font-family is set on every text element: the page's\n   `* { oxanium }` reset beats inheritance.\n   .lob-head, .lob-title, .lob-go and the Articles band (.as-band) live in\n   coc-hub-menus.css \"CLASH GUIDES BAND\": the TH layouts / army pages show\n   the same band. Only the lobby-only pieces stay here. */\n.lob-head--first { padding-top: 80px; }\n.lob-head-text {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  max-width: 760px;\n  min-width: 0;\n}\n.lob-sub,\n.lob-sub span {\n  margin: 0;\n  font-family: 'Sora', sans-serif;\n  line-height: 1.6;\n  color: #a3a7ae;\n}\n/* font-family inherit: the page's `* { oxanium }` reset beats inheritance. */\n.lob-sub strong {\n  font-family: inherit;\n  font-weight: 600;\n  color: #e6e8ec;\n}\n.lob-more {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-family: 'Sora', sans-serif;\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n  color: #e6e8ec;\n  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;\n}\n.lob-more span { font-family: inherit; }\n.lob-more:hover { border-color: var(--lb-edge); background: var(--lb-raise-hover); color: #fff; }\n.lob-more svg {\n  width: 15px;\n  height: 15px;\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.lob-more:hover svg { transform: translateX(3px); }\n.lob-more:focus-visible { outline: 2px solid #c23b3b; outline-offset: 4px; }\n\n@media (max-width: 970px) {\n  /* TH18 is a small two-per-row card on phones: its \"Latest\" tag moves to\n     the top-right corner, clear of the Town Hall icon. */\n  .layouts-list .th-card .th-tag {\n    top: 6px;\n    right: 6px;\n    left: auto;\n    padding: 2px 6px;\n    font-size: 8px;\n  }\n  .lob-head-text { gap: 8px; }\n  .lob-head--first { padding-top: 56px; }\n  .lob-sub-more { display: none; }\n}\n\n\n";

const CSS2 = "\n.ch-ticker {\n  position: relative;\n  z-index: 3;\n  box-sizing: border-box;\n  height: 36px;\n  margin-top: 0;\n  border-top: 1px solid rgba(255, 255, 255, 0.07);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.07);\n  background: #0e0e10;\n}\n/* The ticker sits after the banner at every width (Oct 20: phones had it\n   above). On phones the hero carries the 38px that clears the secondary bar\n   overlapping .coc-main (see the 970px block below). */\n.hero-section { order: -1; }\n\n/* The mask lives here, not on .ch-ticker -- on the band it would fade the\n   borders and background at the ends too, not just the text. */\n.ch-ticker-viewport {\n  overflow: hidden;\n  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%);\n          mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%);\n}\n\n.ch-ticker-track {\n  display: flex;\n  width: max-content;\n  /* Negative delay starts the loop a third of the way in, so the first\n     item is never sitting under the left-edge fade on load looking cut\n     off. Both sets are identical, so where it starts is invisible. */\n  animation: ch-ticker 130s linear infinite;\n  animation-delay: -24s;\n  will-change: transform;\n  backface-visibility: hidden;\n}\n\n/* Pause on hover -- but only where hover is a real thing. On touch, :hover\n   sticks after a tap, which froze the band until the next tap somewhere\n   else. */\n@media (hover: hover) {\n  .ch-ticker:hover .ch-ticker-track { animation-play-state: paused; }\n}\n\n.ch-ticker-set {\n  display: flex;\n  align-items: center;\n  padding: 12px 0;\n}\n\n/* Same dot as the hero kicker, held still -- pulsing dozens of them would\n   turn the band into a light show. */\n.ch-ticker-set span {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  margin-right: 40px;\n  font-family: 'Oxanium', sans-serif;\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1;\n  letter-spacing: 1.2px;\n  text-transform: uppercase;\n  color: #a3a7ae;\n  white-space: nowrap;\n}\n\n.ch-ticker-set span::before {\n  content: \"\";\n  flex-shrink: 0;\n  width: 5px;\n  height: 5px;\n  border-radius: 0;\n  background: #4a4e55;\n}\n/* Event name brighter than its timer (Oct 12: was all one 9.5px grey). */\n.ch-ticker-set span b,\n.ch-ticker-set span em {\n  font: inherit;\n  color: inherit;\n}\n.ch-ticker-set span b { color: #e6e8ec; }\n\n/* translate3d, not translateX: forces the track onto its own compositor\n   layer for the whole run, so the text is rasterised once and slid, not\n   re-painted at fractional positions every frame (the \"shimmer\" a long\n   marquee gets otherwise). -50% of the track is exactly one set. */\n@keyframes ch-ticker {\n  from { transform: translate3d(0, 0, 0); }\n  to   { transform: translate3d(-50%, 0, 0); }\n}\n\n/* Phones: same strip under the banner, as on desktop (Oct 20). Fixed\n   height so the hero can subtract it and land the ticker right on the\n   bottom nav on load (see .hero-overlay's min-height in the 970px block). */\n@media (max-width: 970px) {\n  :root { --ch-ticker-h: 34px; }\n  .ch-ticker { height: var(--ch-ticker-h); margin-top: 0; display: flex; align-items: center; }\n  .ch-ticker-viewport { flex: 1; min-width: 0; }\n  .ch-ticker-set { padding: 0; }\n  .ch-ticker-set span { font-size: 9px; letter-spacing: 1px; margin-right: 28px; }\n}\n/* Hero -> Town Halls seam (the ticker used to sit here). */\n.layouts-box { border-top: 1px solid rgba(255, 255, 255, 0.07); }\n\n@media (prefers-reduced-motion: reduce) {\n  .ch-ticker-track { animation: none; }\n}\n";

const CSS3 = "\n    /* TH8 filler is phones-only; the picker's display:flex would show it. */\n    @media (min-width: 971px) { .th-pick .layouts-list .th-card.th-card--soon, .th-pick .th-card .th-tag { display: none; } }\n    /* TOWN HALL PICKER (>=1200px). Placed after coc-cards.css on purpose, so\n       equal-specificity rules here win over the grid's. The rail is quiet --\n       solid rows, colour icon, name, count, arrow -- so the big preview is\n       the only picture (Oct 2026: art-backed rows made the two fight).\n       Below 1200px none of this applies: laptops get the card grid, phones\n       their two-per-row art cards. */\n    .pk-view { display: none; }\n    .pk-view {\n      border: 2px solid var(--lb-edge);\n      border-radius: var(--lb-r);\n      background-color: var(--lb-box);\n      box-shadow: var(--lb-shadow);\n    }\n    .th-pick { margin-bottom: 80px; }\n    .th-pick .layouts-list { margin-top: 0; }\n    @media (max-width: 970px) { .th-pick { margin-bottom: 56px; } }\n    @media (min-width: 1200px) {\n      .th-pick {\n        display: grid;\n        grid-template-columns: 348px minmax(0, 1fr);\n        gap: 32px;\n        margin: 0 var(--coc-side) 80px;\n      }\n      /* One panel, rows split by hairlines (Oct 12): ten separately boxed\n         rows 4px apart read as a cramped settings list. */\n      .th-pick .layouts-list {\n        display: flex;\n        flex-direction: column;\n        gap: 0;\n        margin: 0;\n        background: #121317;\n        overflow: hidden;\n      }\n      .th-pick .th-card,\n      .th-pick .th-card.th-card--wide,\n      .th-pick .th-card:not(.th-card--wide) {\n        grid-column: auto;\n        aspect-ratio: auto;\n        min-height: 0;\n        flex: 1 0 52px;\n        height: auto;\n        flex-direction: row;\n        align-items: center;\n        padding: 0 18px 0 14px;\n        border: 0;\n        background: transparent;\n        transition: background 0.15s ease;\n      }\n      .th-pick .th-card + .th-card { border-top: 1px solid rgba(255, 255, 255, 0.06); }\n      .th-pick .th-card .th-bg,\n      .th-pick .th-card::after { display: none; }\n      .th-pick .th-card:hover {\n        transform: none;\n        background: #17181c;\n      }\n      .th-pick .th-card.is-on { background: #202127; }\n      .th-pick .th-card.is-on .th-name { color: #fff; }\n      .th-pick .th-card .th-foot,\n      .th-pick .th-card.th-card--wide .th-foot,\n      .th-pick .th-card:not(.th-card--wide) .th-foot { flex: 1; min-width: 0; gap: 12px; }\n      .th-pick .th-card .th-icon,\n      .th-pick .th-card.th-card--wide .th-icon,\n      .th-pick .th-card:not(.th-card--wide) .th-icon { width: 30px; height: 30px; filter: none; }\n      .th-pick .th-card:hover .th-icon { transform: none; }\n      /* One line: \"Town Hall 18  [Latest]\" ...... \"21 layouts  >\" */\n      .th-pick .th-card .th-meta {\n        flex: 1;\n        flex-direction: row;\n        align-items: center;\n        gap: 10px;\n        text-shadow: none;\n      }\n      .th-pick .th-card .th-label { display: none; }\n      .th-pick .th-card .th-name,\n      .th-pick .th-card.th-card--wide .th-name,\n      .th-pick .th-card:not(.th-card--wide) .th-name {\n        display: inline-flex;\n        align-items: center;\n        gap: 8px;\n        flex: 1;\n        margin: 0;\n        font-family: 'Sora', sans-serif;\n        font-size: calc(15px + 2px);\n        font-weight: 600;\n        letter-spacing: 0;\n        color: #c9ccd2;\n      }\n      .th-pick .th-card .th-name::before { content: 'Town Hall '; white-space: pre; margin-right: -8px; }\n      /* No \"Latest\" on desktop (Adrian, Oct 27 2026). */\n      .th-pick .th-card .th-tag { display: none; }\n      .th-pick .th-card .th-count,\n      .th-pick .th-card.th-card--wide .th-count,\n      .th-pick .th-card:not(.th-card--wide) .th-count {\n        gap: 10px;\n        font-size: 12.5px;\n        color: #6f747c;\n      }\n      .th-pick .th-card .th-arrow,\n      .th-pick .th-card:not(.th-card--wide) .th-arrow { width: 15px; height: 15px; color: #8b9098; }\n      .th-pick .th-card:hover .th-count,\n      .th-pick .th-card.is-on .th-count { color: #c9ccd2; }\n      .th-pick .th-card:hover .th-arrow,\n      .th-pick .th-card.is-on .th-arrow { color: #fff; }\n\n      /* The preview: every TH's art stacked, .is-on fades in. scale 1.08 from\n         the bottom edge hides the game's blue/white top bar (screenshots). */\n      /* Art on top, title + actions on a solid strip under it (Oct 12):\n         over the busy base screenshot they needed a heavy fade. */\n      .pk-view {\n        display: flex;\n        flex-direction: column;\n        position: relative;\n        min-height: 0;\n        overflow: hidden;\n        background: #121317;\n      }\n      .pk-shots { position: relative; flex: 1; min-height: 0; overflow: hidden; }\n      .pk-shots img {\n        position: absolute;\n        inset: 0;\n        width: 100%;\n        height: 100%;\n        object-fit: cover;\n        transform: scale(1.08);\n        transform-origin: 50% 100%;\n        opacity: 0;\n        transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);\n      }\n      .pk-shots img.is-on { opacity: 1; }\n      .pk-info {\n        display: flex;\n        flex-wrap: wrap;\n        align-items: center;\n        justify-content: space-between;\n        gap: 16px 24px;\n        padding: 16px 20px 16px 22px;\n      }\n      .pk-info {\n        border: 0;\n        border-radius: var(--lb-r);\n        background-color: rgba(0, 0, 0, 0.25);\n        box-shadow: var(--lb-ring-well);\n      }\n      .pk-id { display: flex; align-items: center; gap: 16px; min-width: 0; }\n      .pk-id img {\n        flex: none;\n        width: 44px;\n        height: 44px;\n        object-fit: contain;\n        filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.7));\n      }\n      .pk-id > div { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\n      .pk-title {\n        font-family: 'Sora', sans-serif;\n        font-size: calc(18px + 2px);\n        font-weight: 700;\n        color: #f2f3f5;\n      }\n      .pk-cc {\n        font-family: 'Sora', sans-serif;\n        font-size: 13.5px;\n        color: #c9ccd2;\n      }\n      .pk-cc b { font-family: inherit; font-weight: 600; color: #f2f3f5; }\n      .pk-cc:empty { display: none; }\n      .pk-actions {\n        --pk-control-bg: linear-gradient(180deg, #26282e, #1b1c21);\n        --pk-control-hover-bg: linear-gradient(180deg, #31343b, #24262b);\n        --pk-control-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 10px -4px rgba(0, 0, 0, 0.45);\n        display: flex;\n        align-items: center;\n        gap: 10px;\n      }\n      .pk-all {\n        display: inline-flex;\n        align-items: center;\n        gap: 6px;\n        height: 40px;\n        margin-left: 0;\n        padding: 0 13px;\n        border: 0;\n        border-radius: 0;\n        background: var(--pk-control-bg);\n        box-shadow: var(--pk-control-shadow);\n        font-family: 'Sora', sans-serif;\n        font-size: 13px;\n        font-weight: 600;\n        color: #c9ccd2;\n        text-decoration: none;\n        transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;\n      }\n      .pk-all::after { content: '→'; display: inline-block; transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1); }\n      .pk-all:hover { background: var(--pk-control-hover-bg); color: #eff2f5; }\n      .pk-all:hover::after { transform: translateX(3px); }\n      .pk-all:active { transform: translateY(1px); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45); }\n      .pk-all:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.35); outline-offset: 2px; }\n      .pk-btn,\n      .pk-btn span {\n        font-family: 'Sora', sans-serif;\n        font-size: 14px;\n        font-weight: 600;\n        letter-spacing: 0;\n        text-transform: none;\n      }\n      .pk-btn { height: 46px; padding: 0 20px; }\n      .pk-btn:hover svg { transform: translate(2px, -2px); }\n\n      /* Flame like: the same keycap face as Copy layout, grey outline at\n         rest, ember-filled once lit (th-layouts.css .corner-like). */\n      .pk-like {\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        gap: 7px;\n        min-width: 40px;\n        height: 40px;\n        padding: 0 13px;\n        border: 0;\n        border-radius: 0;\n        background: var(--pk-control-bg);\n        box-shadow: var(--pk-control-shadow);\n        color: #8b9099;\n        font-family: 'Sora', sans-serif;\n        font-size: 13px;\n        font-weight: 600;\n        font-variant-numeric: tabular-nums;\n        cursor: pointer;\n        transition: background 0.15s ease, color 0.15s ease;\n      }\n      .pk-like:hover { background: var(--pk-control-hover-bg); color: #eff2f5; }\n      .pk-like:active { transform: translateY(1px); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45); }\n      .pk-like:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.35); outline-offset: 2px; }\n      .pk-like:disabled { cursor: progress; }\n      .pk-flame {\n        width: 18px;\n        height: 18px;\n        flex: none;\n        fill: none;\n        stroke: currentColor;\n        stroke-width: 1.9;\n        stroke-linecap: round;\n        stroke-linejoin: round;\n        transition: fill 0.15s ease, stroke 0.15s ease;\n      }\n      .pk-like.is-liked { color: #fff; }\n      .pk-like.is-liked .pk-flame {\n        fill: url(#heartActiveFill);\n        stroke: #ffb26b;\n        filter: drop-shadow(0 2px 5px rgba(255, 138, 61, 0.45));\n      }\n      .pk-like.just-liked .pk-flame { animation: pk-like-pop 0.32s cubic-bezier(0.22, 1, 0.36, 1); }\n      @keyframes pk-like-pop { 40% { transform: scale(1.25); } }\n      @media (prefers-reduced-motion: reduce) { .pk-like.just-liked .pk-flame { animation: none; } }\n    }\n    ";

const CSS4 = "\n.lob-swap { display: flex; flex-direction: column; }\n@media (min-width: 971px) {\n  .lob-swap > .cpt { order: 2; }\n}\n/* the shared ground runs out into the footer's black */\n.layouts-box::after { content: ''; position: absolute; z-index: -1; inset: auto 0 0; height: 140px; background: linear-gradient(transparent, #000); pointer-events: none; }\n";

const CSS6 = "\n/* SPACING. Clash tools -> tracker promo: the grid's 56 margin + the box's 64 padding\n   made a 120 gap. Now 88 on desktop, 64 on phones. (The FAQ and the Live\n   band below it were removed from /coc/, Dec 21 2026.) */\n.coc-content .tc-grid{ margin-bottom:24px; }\n@media (max-width:970px){\n  .coc-content .tc-grid{ margin-bottom:0; }\n}\n";

const CSS7 = "\n/* KEYCAP BUTTONS (Oct 2026, his pick): the Town Hall preview buttons and\n   the tracker's Track + Clan/Player switch use the TH\n   layouts/army pages' buttons (th-layouts.css: .layout-link = \"COPY\n   LAYOUT\", the TH chips' selected key). Values copied from th-layouts.css's\n   --key-* tokens -- keep the two in step. (The hero's two stay red +\n   outlined, his call.) Placed after the picker and tracker styles so it\n   wins over them. */\n.ch-btn.pk-btn {\n  border: 0;\n  border-radius: 0;\n  background: linear-gradient(180deg, #26282e, #1b1c21);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 10px -4px rgba(0, 0, 0, 0.45);\n  color: #c9ccd2;\n  -webkit-backdrop-filter: none;\n          backdrop-filter: none;\n}\n.ch-btn.pk-btn:hover {\n  background: linear-gradient(180deg, #31343b, #24262b);\n  color: #eff2f5;\n}\n.ch-btn.pk-btn:active {\n  transform: translateY(1px);\n  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);\n}\n.ch-btn.pk-btn:focus-visible {\n  outline: 2px solid rgba(255, 255, 255, 0.35);\n  outline-offset: 2px;\n}\n/* Copy layout (Oct 12, his pick): the one red keycap in the preview strip,\n   Sora sentence case like the rest of the block. Hover goes darker, not\n   lighter -- white on a lighter red fell under 4.5:1. */\n.ch-btn.pk-btn {\n  height: 40px;\n  padding: 0 20px;\n  background: linear-gradient(180deg, #c94040, #b23333);\n  color: #fff;\n  font-family: 'Sora', sans-serif;\n  font-size: 14px;\n  font-weight: 600;\n  letter-spacing: 0;\n  text-transform: none;\n}\n.ch-btn.pk-btn:hover { background: linear-gradient(180deg, #b83939, #9e2d2d); color: #fff; }\n\n/* Keep the featured-base actions together as one small control dock. The\n   raised grey keys match the TH cards; Copy layout carries the CoC red. */\n.pk-actions {\n  gap: 6px;\n  padding: 5px;\n  border: 1px solid rgba(255, 255, 255, 0.07);\n  border-radius: var(--lb-r);\n  background: rgba(8, 9, 11, 0.42);\n  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.38);\n}\n.pk-actions .pk-like,\n.pk-actions .pk-all {\n  height: 40px;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n  color: #c9ccd2;\n  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;\n}\n/* Raised keys press in (Dec 21 2026, Adrian: the well's buttons should read raised). */\n.pk-actions .pk-like:active,\n.pk-actions .pk-all:active,\n.pk-actions .ch-btn.pk-btn:active {\n  transform: translateY(1px);\n  box-shadow: var(--lb-btn-down);\n}\n.pk-actions .pk-like:hover,\n.pk-actions .pk-all:hover {\n  border-color: var(--lb-edge);\n  background: var(--lb-raise-hover);\n  color: #fff;\n}\n.pk-actions .pk-like:focus-visible,\n.pk-actions .pk-all:focus-visible,\n.pk-actions .pk-btn:focus-visible {\n  outline: 2px solid var(--lb-red-text);\n  outline-offset: 2px;\n}\n.pk-actions .ch-btn.pk-btn {\n  height: 40px;\n  border: 2px solid var(--lb-red-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-red);\n  box-shadow: var(--lb-btn-red);\n  color: #fff;\n}\n.pk-actions .ch-btn.pk-btn:hover {\n  border-color: var(--lb-red-edge);\n  background: var(--lb-red-hover);\n  color: #fff;\n}\n/* FEATURED TOWN HALLS, RAISED (Oct 24 2026, Adrian: \"the boxes don't feel\n   like they belong to the page\", phones most of all). Layout untouched; every\n   piece now wears the site's recipes (11layout.css --lb-*):\n   - phones / laptops: each Town Hall is a key (2px edge, light ring, darker\n     bottom ledge) that presses in on tap; the art dims behind the label;\n     TH8 \"Coming soon\" sits sunken (a well) because it isn't a button yet.\n   - desktop >=1200px: the rail is one sunken well, its rows flat until the\n     picked one rises as the grey key (CoC's tab rule); the preview is one\n     raised box with the art on top and its title + actions as the footer.\n   After the picker + keycap styles on purpose, so equal selectors win. */\n.layouts-list .th-card {\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background-color: var(--lb-box);\n  box-shadow: var(--lb-btn), 0 10px 22px -14px rgba(0, 0, 0, 0.85);\n}\n.layouts-list .th-card:hover {\n  border-color: var(--lb-edge);\n  box-shadow: var(--lb-btn), 0 16px 28px -14px rgba(0, 0, 0, 0.9);\n}\n.layouts-list .th-card .th-tag {\n  padding: 4px 8px 3px;\n  border: 2px solid var(--lb-red-edge);\n  border-radius: 4px;\n  background: var(--lb-red);\n  box-shadow: var(--lb-btn-red);\n}\n@media (max-width: 970px) {\n  .layouts-list .th-card:not(.th-card--feat) .th-bg {\n    filter: brightness(0.62) saturate(0.95);\n  }\n  .layouts-list .th-card:not(.th-card--feat)::after {\n    background: linear-gradient(90deg, rgba(14, 15, 18, 0.94) 0%, rgba(14, 15, 18, 0.7) 55%, rgba(14, 15, 18, 0.35) 100%);\n  }\n  .layouts-list .th-card:not(.th-card--feat):active,\n  .layouts-list .th-card.th-card--feat:active {\n    transform: translateY(1px);\n    border-color: var(--lb-edge);\n    box-shadow: var(--lb-btn-down);\n  }\n  .layouts-list .th-card:not(.th-card--feat) .th-name {\n    font-weight: 900;\n    letter-spacing: 0.2px;\n  }\n  .layouts-list .th-card:not(.th-card--feat) .th-count {\n    color: #9aa0a8;\n  }\n  .layouts-list .th-card.th-card--soon {\n    background: var(--lb-well);\n    box-shadow: var(--lb-ring-well);\n  }\n  .layouts-list .th-card.th-card--soon:active {\n    transform: none;\n    box-shadow: var(--lb-ring-well);\n  }\n}\n@media (min-width: 1200px) {\n  /* Sunken (Nov 12 2026, Adrian): the tool cards' well -- darker than the section, shadow inside the top edge,\n     a faint light line under the bottom one -- so the picked row (the grey key) sits up out of it. */\n  .th-pick .layouts-list {\n    gap: 4px;\n    padding: 6px;\n    border: 2px solid var(--lb-edge);\n    border-radius: var(--lb-r);\n    background: #0d0e11;\n    box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.4), inset 0 14px 22px -14px rgba(0, 0, 0, 0.7), 0 1px 0 rgba(255, 255, 255, 0.05);\n  }\n  .th-pick .th-card + .th-card { border-top: 0; }\n  .th-pick .th-card,\n  .th-pick .th-card.th-card--wide,\n  .th-pick .th-card:not(.th-card--wide) {\n    flex: 1 0 44px;\n    padding: 0 14px 0 10px;\n    border: 2px solid transparent;\n    border-radius: var(--lb-r);\n    background: transparent;\n    box-shadow: none;\n    transition: background-color 0.15s ease, box-shadow 0.15s ease;\n  }\n  .th-pick .th-card:hover {\n    border-color: transparent;\n    background: rgba(255, 255, 255, 0.035);\n    box-shadow: none;\n  }\n  .th-pick .th-card.is-on {\n    border-color: var(--lb-edge);\n    background: var(--lb-raise);\n    box-shadow: var(--lb-btn);\n  }\n  .th-pick .th-card .th-name,\n  .th-pick .th-card.th-card--wide .th-name,\n  .th-pick .th-card:not(.th-card--wide) .th-name {\n    font-family: 'Oxanium', sans-serif; font-style: normal; /* Oxanium on the desktop picker (Nov 1 2026, Adrian); phones keep Orbitron Title */\n    font-size: calc(15px + 2px);\n    font-weight: 800;\n  }\n  .th-pick .th-card:has(.th-tag) .th-name::after {\n    padding: 3px 7px 2px;\n    border: 2px solid var(--lb-red-edge);\n    border-radius: 4px;\n    box-shadow: var(--lb-btn-red);\n    font-family: 'Sora', sans-serif;\n    font-size: 9px;\n    font-weight: 800;\n    letter-spacing: 1.2px;\n  }\n  /* Sunken like the rail beside it (Dec 21 2026, Adrian): same well, the art raised out of it like the picked row. */\n  .pk-view {\n    padding: 6px;\n    border: 2px solid var(--lb-edge);\n    border-radius: var(--lb-r);\n    background: #0d0e11;\n    box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.4), inset 0 14px 22px -14px rgba(0, 0, 0, 0.7), 0 1px 0 rgba(255, 255, 255, 0.05);\n  }\n  .pk-shots {\n    border: 2px solid var(--lb-edge);\n    border-radius: var(--lb-r);\n    box-shadow: 0 2px 6px -2px rgba(0, 0, 0, 0.6), 0 10px 22px -14px rgba(0, 0, 0, 0.85);\n  }\n  .pk-shots::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    box-shadow: var(--lb-btn);\n    pointer-events: none;\n  }\n  .pk-info {\n    padding: 12px 6px 6px 12px;\n    border-radius: 0;\n    background: transparent;\n    box-shadow: none;\n  }\n  .pk-title {\n    font-family: 'Oxanium', sans-serif; font-style: normal;\n    font-weight: 800;\n    letter-spacing: 0;\n  }\n  .pk-actions {\n    gap: 8px;\n    padding: 0;\n    border: 0;\n    background: none;\n    box-shadow: none;\n  }\n}\n\n/* PARCHROME TOOLS BAND (Oct 2026: the art that was behind the tracker).\n   Keep the photo as a subdued backdrop for the grouped tool directory.\n   The scrim fades the band into the page. */\n.pt-band {\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  padding: 80px 0;\n}\n.pt-band-bg {\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center;\n  /* Keep the game art as atmosphere behind the content, not a second focal\n     point competing with the tools. */\n  filter: brightness(0.26) saturate(0.7);\n}\n.pt-band::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  background:\n    linear-gradient(to bottom, #0a0a0b 0%, rgba(10, 10, 11, 0) 22%),\n    linear-gradient(to right, rgba(6, 8, 12, 0.9) 0%, rgba(6, 8, 12, 0.82) 40%, rgba(6, 8, 12, 0.72) 75%, rgba(6, 8, 12, 0.68) 100%);\n  pointer-events: none;\n}\n\n/* The cards themselves live in /tool-cards.css; the band only places the grid. */\n.pt-band .ptc-wrap { margin: 0 var(--coc-side); }\n.pt-band .lob-sub { color: #b5b8c0; }\n\n/* Keep the collection link visible without turning it into another red tile. */\n.pt-band .lob-more {\n  min-height: 42px;\n  box-sizing: border-box;\n  padding: 0 13px;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.pt-band .lob-more:focus-visible { outline: 2px solid #c23b3b; outline-offset: 3px; }\n.pt-band .lob-more svg { width: 16px; height: 16px; }\n@media (max-width: 970px) {\n  .pt-band::after {\n    background:\n      linear-gradient(to bottom, #0a0a0b 0%, rgba(10, 10, 11, 0) 18%),\n      linear-gradient(rgba(6, 8, 12, 0.72), rgba(6, 8, 12, 0.72));\n  }\n  .pt-band .ptc-wrap { margin: 0 5%; }\n  .pt-band .lob-more {\n    min-height: 40px;\n    font-size: 12px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .pt-band .lob-more { transition: none; }\n}\n\n/* TRACKER (v4, Oct 24 2026 -- Adrian: the search is the focal point, the\n   phone a still card of Ascendere's war, nothing else moving; the \"On every\n   clan page\" tiles, the plate over the phone, the legend and the radar went).\n   Copy, console and phone are three grid items:\n   - desktop >=1341px: copy over the console on the left, the phone beside them;\n   - narrower: copy, console, phone -- search results open in the phone, so it\n     sits right under the field.\n   Nov 12 2026 (Adrian: \"messy, you don't know which the focal point is\"): the PHONE leads, the copy + search\n   on the left are read second. The console lost its box, red tint, red pool of light and drop shadow, and\n   Scout is the grey key (CoC search keys are grey); the phone keeps the section's only red glow. */\n/* Same white Orbitron as the line: /coc/'s `* { Oxanium }` reset beats inheritance. */\n\n/* SEARCH CONSOLE: plain controls on the section, no box of its own (the phone is the focal point). */\n/* 16px+: iOS Safari zooms into any smaller input on tap. */\n\n/* Help on the left, the example on the right; an error replaces both. */\n\n/* PHONE: centred in its column, full column width, a red glow pooled under it\n   as if the war on its screen lit the table (kept inside the section's\n   padding, whose overflow:hidden would cut the blur in a hard line). One\n   quiet caption under it says whose war it is. */\n/* Desktop: the phone takes part of the right margin, so it reads bigger than the console. */\n\n/* Stacks below 1340: next to the desktop sidebar two columns leave the\n   phone too small to read (~300px at 1200). */\n@media (max-width: 970px) {\n  /* Phones (Oct 24 2026, Adrian): shorter -- title, the phone, then the search.\n     No help line (an error still shows in its place). */\n  /* One quiet box (Dec 25 2026, Adrian: simpler, more professional): what to search on\n     top, the field under a hairline, one key. */\n  .pt-band { padding: 56px 0; }\n}\n";

