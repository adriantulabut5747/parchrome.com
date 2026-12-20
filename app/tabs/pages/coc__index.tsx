// /coc/: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.
import { rebase } from '~/legacy/rebase';

export function Body() {
  return (
    <>
      {/* Live timers strip (Oct 2026; replaced the claims). coc-events.js fills
         every [data-event]: data-label="phrase" gives "Ends in" / "Starts in" /
         "Refreshes in" / "Resets in", data-timer="long" spells the units out
         ("2 days 4 hours"). Both sets must stay identical -- the loop slides
         the track by exactly half. The "Live in Clash right now" section below
         uses the same script. Sits under the hero at every width (Oct 20;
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
              <div className="ch-kicker">
                <span>Clash of Clans</span>
                {' '}
                <span>Town Hall 8 – 18</span>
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
              {/* RAID WEEKEND CLOCK (Oct 24 2026; replaced the Layouts / Armies / Tools
                   proof row). Counts down to the end of the raid, or to the next one, every
                   second. The schedule is coc-events.js's (window.cocEvent: Fri 07:00 ->
                   Mon 07:00 UTC), so it can never disagree with the live band's Raid
                   Weekend tile. The three day bars fill as the weekend runs. Art: the wiki's
                   Raid Medal (the in-game raid icon) and the Capital Hall 10 render.
                   Script: "RAID CLOCK" right below. */}
              <section className="ch-raid" id="chRaid" aria-labelledby="chRaidT">
                <img className="ch-raid-hall" src="/clashofclans/coctools/capital-hall-10.webp" alt="" width="461" height="428" decoding="async" />
                {' '}
                <div className="ch-raid-head">
                  <span className="ch-raid-medal">
                    <img src="/clashofclans/coctools/raid-medal.webp" alt="" width="130" height="127" />
                  </span>
                  {' '}
                  <span className="ch-raid-name">
                    <h2 className="ch-raid-t" id="chRaidT">Raid Weekend</h2>
                    {' '}
                    <span className="ch-raid-state" id="chRaidState">Next raid in</span>
                  </span>
                  {' '}
                  <span className="ch-raid-chip">Live</span>
                </div>
                <div className="ch-raid-clock" role="timer" aria-describedby="chRaidState">
                  <span className="ch-raid-u">
                    <b data-u="d">-</b>
                    <small>Days</small>
                  </span>
                  {' '}
                  <span className="ch-raid-u">
                    <b data-u="h">--</b>
                    <small>Hours</small>
                  </span>
                  {' '}
                  <span className="ch-raid-u">
                    <b data-u="m">--</b>
                    <small>Mins</small>
                  </span>
                  {' '}
                  <span className="ch-raid-u">
                    <b data-u="s">--</b>
                    <small>Secs</small>
                  </span>
                </div>
                <div className="ch-raid-foot">
                  <ol className="ch-raid-days" aria-hidden="true">
                    <li>
                      <span>
                        <i />
                      </span>
                      Fri
                    </li>
                    <li>
                      <span>
                        <i />
                      </span>
                      Sat
                    </li>
                    <li>
                      <span>
                        <i />
                      </span>
                      Sun
                    </li>
                  </ol>
                  {' '}
                  <span className="ch-raid-when" id="chRaidWhen" />
                </div>
              </section>
              {/* LIVE CLOCKS (Dec 21 2026, Adrian: "list all the clocks we have, like the
                   marquee but more detailed"). Desktop only, in place of the raid card and
                   the Base layouts / Army Maker cards; at 1150px and under the raid card
                   above comes back. Each tile: a ring that fills as the stretch runs, the
                   countdown, how far in (Day 3 of 3) and the local time it flips. Same
                   schedule as the ticker (window.cocEvent). Script: "LIVE CLOCKS" in
                   coc__index.3. */}
              <ol className="ch-clocks" id="chClocks" aria-label="Live in Clash">
                <li className="ch-clock" data-clock="raid" data-days="3">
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
                  <span className="ch-clock-step" />
                  <span className="ch-clock-when" />
                </li>
              </ol>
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
          <link rel="stylesheet" href="/article-cards.css?v=20261211cl" />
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
                          <span data-count-from="/th12-layouts.json">16 layouts</span>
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
                          <span data-count-from="/th9-layouts.json">30 layouts</span>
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
                <div className="clashguide-container">
                  {/* CLAN TRACKER (v4, Oct 24 2026 -- Adrian: the search is the focal point; the
           phone is a still card of Ascendere's war, refreshed every 2 minutes).
           Grid items: copy, console, phone -- phones keep that order, so search
           results open in the phone right under the field. Nothing is fetched for
           the search until Scout is pressed. */}
                  <div className="cl-feature-inner">
                    <div className="cl-feature-copy">
                      <p className="lb-kicker">Clan tracker</p>
                      <h2 className="cl-feature-title">
                        Track any{' '}
                        <em>clan</em>
                      </h2>
                      <div className="cv-say">
                        <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                        <p>
                          <b>Villager</b>
                          Scout any clan by name or #tag, Chief. Tap Show and its war score stays on the phone, live from Supercell.
                        </p>
                      </div>
                    </div>
                    {/* One raised box: Clan / Player switch, the field + Scout key, the hint,
             quick picks. setMode() swaps the placeholder and hint per mode. */}
                    <form className="cl-track is-clan" id="clTrack" role="search" noValidate>
                      <div className="cl-track-head">
                        <div className="cl-track-modes" role="radiogroup" aria-label="Search for">
                          <button type="button" role="radio" aria-checked="true" data-mode="clan">Clan</button>
                          {' '}
                          <button type="button" role="radio" aria-checked="false" data-mode="player" tabIndex={-1}>Player</button>
                        </div>
                      </div>
                      <div className="cl-track-bar">
                        <svg className="cl-track-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="11" cy="11" r="7" />
                          <path d="M20 20l-3.5-3.5" />
                        </svg>
                        {' '}
                        <span className="cl-track-hash" aria-hidden="true">#</span>
                        {' '}
                        <input type="text" id="clTrackInput" aria-label="Clan name or #tag" placeholder="Clan name or #tag" autoComplete="off" autoCapitalize="none" spellCheck="false" maxLength={50} enterKeyHint="search" />
                        {' '}
                        <button type="submit" className="cl-track-go">
                          <span>Scout</span>
                          {' '}
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </button>
                      </div>
                      <p className="cl-track-hint" id="clTrackHint">
                        <span>The tag sits under the clan’s name in game.</span>
                        {' '}
                        <button type="button" className="cl-track-try" data-mode="clan" data-try="#2GYPGPJP9">Try Ascendere</button>
                      </p>
                    </form>
                    <div className="cl-feature-device">
                      <div className="cl-phone">
                        {/* The phone's screen: Ascendere's war as one still card (script:
                 "WAR CARD" below). A search fades it out (.is-results) for the
                 results list. */}
                        <div className="cl-phone-screen" id="clPhoneScreen">
                          <a className="cl-phone-shot cl-phone-war" href="/coc/clan/2GYPGPJP9" data-clan-tag="2GYPGPJP9" aria-label="Ascendere’s war, live. Open the clan in the tracker">
                            <span className="wc is-idle" id="chWar" aria-hidden="true" />
                          </a>
                          {' '}
                          <div className="cl-phone-results" id="clPhoneResults" hidden>
                            <div className="cl-phone-bar">
                              <span id="clPhoneTitle">Results</span>
                              {' '}
                              <button type="button" id="clPhoneBack">Close</button>
                            </div>
                            <ul className="cl-phone-list" id="clPhoneList" aria-live="polite" />
                          </div>
                        </div>
                        <div className="cl-phone-portrait" aria-hidden="true">
                          <img className="cl-phone-frame" src="/clashofclans/coctools/phone-frame.png" alt="" />
                        </div>
                      </div>
                      <p className="cl-stage-cap">
                        <b>Tracked live</b>
                        {' '}through Supercell’s official Clash of Clans API.
                      </p>
                    </div>
                  </div>
                </div>
                {/* PARCHROME TOOLS: nine animated cards (art = real game pictures +
             CSS effects). Built by _tools/tool-cards/build_cards.py into
             /tool-cards.css + /tool-cards.js and the TOOL CARDS block below. */}
                <section className="pt-band" id="clash-tools" aria-labelledby="ptTitle">
                  <img className="pt-band-bg" src="/clashofclans/home/army-maker-bg.webp" alt="" loading="lazy" decoding="async" />
                  {' '}
                  <div className="lob-head">
                    <div className="lob-head-text">
                      <h2 className="lob-title" id="ptTitle">
                        Parchrome{' '}
                        <em>tools.</em>
                      </h2>
                      <div className="cv-say">
                        <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                        <p>
                          <b>Villager</b>
                          Builder made all of these. Please sign your approval here… and here… and here…
                        </p>
                      </div>
                    </div>
                    {' '}
                    <a className="art-all" href="/coc/tools/">
                      All tools
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  </div>
                  {/* TOOL CARDS: generated by _tools/tool-cards/build_cards.py */}
                  <div className="ptc-wrap">
                    <div className="ptc-grid">
                      <a className="ptc ptc-pl" href="/coc/tools/player-tracker">
                        <div className="ptc-art pl-art" data-go="pl-go" data-clock="plh-lens" aria-hidden="true">
                          <div className="ptc-layer ptc-far">
                            <div className="pl-glow" />
                            <i className="dc-star" />
                            <i className="dc-star" />
                            <i className="dc-star" />
                            <i className="dc-star" />
                          </div>
                          <div className="ptc-layer ptc-mid">
                            <div className="pl-scene">
                              <div className="fx-rays pl-rays" />
                              <div className="pl-win pl-base">
                                <div className="pl-reel">
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/legend.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/pekka.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/wizard.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/dragon.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/skeleton.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/titan.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/valkyrie.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/electro.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/archer.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/witch.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/golem.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/barbarian.webp" alt="" />
                                  <img loading="lazy" decoding="async" src="/clashofclans/leagues/legend.webp" alt="" />
                                </div>
                              </div>
                              {' '}
                              <img className="pl-shine" src="/clashofclans/leagues/legend.webp" alt="" />
                              {' '}
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "-5deg", "--d": "44px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "28deg", "--d": "45px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "62deg", "--d": "35px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "81deg", "--d": "49px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "116deg", "--d": "38px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "159deg", "--d": "42px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "186deg", "--d": "42px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "213deg", "--d": "37px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "242deg", "--d": "50px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "270deg", "--d": "47px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "303deg", "--d": "35px" } as React.CSSProperties} />
                              <i className="fx-st pl-st" style={{ left: "42px", top: "56px", width: "10px", "--r": "335deg", "--d": "45px" } as React.CSSProperties} />
                              {' '}
                              <div className="pl-mag">
                                <div className="pl-win">
                                  <div className="pl-reel">
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/legend.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/pekka.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/wizard.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/dragon.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/skeleton.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/titan.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/valkyrie.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/electro.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/archer.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/witch.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/golem.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/barbarian.webp" alt="" />
                                    <img loading="lazy" decoding="async" src="/clashofclans/leagues/legend.webp" alt="" />
                                  </div>
                                </div>
                              </div>
                              <div className="pl-lens">
                                <svg viewBox="0 0 60 60">
                                  <path d="M40 40 L55 55" stroke="#060708" strokeWidth="9" strokeLinecap="round" />
                                  <path d="M40 40 L55 55" stroke="#5b4636" strokeWidth="5.5" strokeLinecap="round" />
                                  <circle cx="24" cy="24" r="21" fill="rgba(190,210,255,.07)" stroke="#060708" strokeWidth="6" />
                                  <circle cx="24" cy="24" r="21" fill="none" stroke="#d6d9df" strokeWidth="3" />
                                  <path d="M11 17 A14 14 0 0 1 20 10" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="ptc-copy">
                          <div className="ptc-name">
                            <b className="ptc-hot">Hot</b>
                            Player Tracker
                            <svg viewBox="0 0 24 24">
                              <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                          </div>
                          <p className="ptc-desc">
                            <span className="ptc-long">Any player or clan by tag, live from the game.</span>
                            <span className="ptc-short">Look up any player or clan by their tag.</span>
                          </p>
                        </div>
                      </a>
                      {' '}
                      <a className="ptc ptc-eq" href="/coc/tools/equipment">
                        <div className="ptc-art eq-art" data-go="eq-go" data-clock="eqh-heat" aria-hidden="true">
                          <div className="ptc-layer ptc-far">
                            <div className="eq-glow" />
                            <i className="eq-wind" style={{ left: "45px", height: "25px", "--t": "1.68s", "--d": "-0.96s" } as React.CSSProperties} />
                            <i className="eq-wind" style={{ left: "49px", height: "27px", "--t": "1.78s", "--d": "-1.02s" } as React.CSSProperties} />
                            <i className="eq-wind" style={{ left: "68px", height: "18px", "--t": "1.30s", "--d": "-0.74s" } as React.CSSProperties} />
                            <i className="eq-wind" style={{ left: "74px", height: "15px", "--t": "1.78s", "--d": "-0.46s" } as React.CSSProperties} />
                            <i className="eq-wind" style={{ left: "50px", height: "15px", "--t": "1.90s", "--d": "-1.48s" } as React.CSSProperties} />
                            <div className="eq-hot">
                              <i className="eq-wind" style={{ left: "99px", height: "16px", "--t": "0.56s", "--d": "-2.00s" } as React.CSSProperties} />
                              <i className="eq-wind" style={{ left: "47px", height: "16px", "--t": "0.75s", "--d": "-0.69s" } as React.CSSProperties} />
                              <i className="eq-wind" style={{ left: "94px", height: "18px", "--t": "0.84s", "--d": "-0.64s" } as React.CSSProperties} />
                              <i className="eq-wind" style={{ left: "75px", height: "29px", "--t": "0.76s", "--d": "-1.85s" } as React.CSSProperties} />
                              <i className="eq-wind" style={{ left: "82px", height: "15px", "--t": "0.81s", "--d": "-1.18s" } as React.CSSProperties} />
                              <i className="eq-wind" style={{ left: "55px", height: "17px", "--t": "0.80s", "--d": "-1.17s" } as React.CSSProperties} />
                              <i className="eq-wind" style={{ left: "98px", height: "26px", "--t": "0.84s", "--d": "-1.13s" } as React.CSSProperties} />
                            </div>
                          </div>
                          <div className="ptc-layer ptc-mid">
                            <i className="eq-trail" />
                            {' '}
                            <div className="eq-ball">
                              <img loading="lazy" decoding="async" src="/clashofclans/coctools/units/fireball.webp" alt="" />
                              <i className="eq-core" />
                            </div>
                          </div>
                          <div className="ptc-layer ptc-near">
                            <i className="eq-em" style={{ left: "86px", top: "101px", "--dx": "3px", "--dy": "-87px", "--rot": "12deg", "--t": "1.70s", "--d": "-0.22s", width: "2px", height: "2px" } as React.CSSProperties} />
                            <i className="eq-ash" style={{ left: "49px", top: "92px", "--dx": "-13px", "--dy": "-109px", "--rot": "-1deg", "--t": "2.68s", "--d": "-0.05s", width: "3px", height: "2px" } as React.CSSProperties} />
                            <i className="eq-ash" style={{ left: "50px", top: "97px", "--dx": "5px", "--dy": "-95px", "--rot": "188deg", "--t": "2.31s", "--d": "-0.84s", width: "3px", height: "2px" } as React.CSSProperties} />
                            <i className="eq-em" style={{ left: "61px", top: "75px", "--dx": "7px", "--dy": "-94px", "--rot": "-21deg", "--t": "2.17s", "--d": "-1.39s", width: "2px", height: "2px" } as React.CSSProperties} />
                            <i className="eq-em" style={{ left: "69px", top: "94px", "--dx": "3px", "--dy": "-73px", "--rot": "-30deg", "--t": "2.22s", "--d": "-1.26s", width: "2px", height: "2px" } as React.CSSProperties} />
                            <i className="eq-em" style={{ left: "61px", top: "84px", "--dx": "-6px", "--dy": "-101px", "--rot": "20deg", "--t": "1.95s", "--d": "-0.50s", width: "1.5px", height: "1.5px" } as React.CSSProperties} />
                            <i className="eq-em" style={{ left: "53px", top: "97px", "--dx": "-5px", "--dy": "-76px", "--rot": "98deg", "--t": "2.19s", "--d": "-0.22s", width: "2.5px", height: "2.5px" } as React.CSSProperties} />
                            <i className="eq-ash" style={{ left: "87px", top: "74px", "--dx": "-15px", "--dy": "-102px", "--rot": "75deg", "--t": "2.10s", "--d": "-2.04s", width: "3px", height: "1.5px" } as React.CSSProperties} />
                            <i className="eq-em" style={{ left: "88px", top: "96px", "--dx": "15px", "--dy": "-85px", "--rot": "-123deg", "--t": "2.02s", "--d": "-0.15s", width: "2.5px", height: "2.5px" } as React.CSSProperties} />
                            <i className="eq-em" style={{ left: "78px", top: "87px", "--dx": "-13px", "--dy": "-92px", "--rot": "60deg", "--t": "1.95s", "--d": "-1.35s", width: "2px", height: "2px" } as React.CSSProperties} />
                            <i className="eq-ash" style={{ left: "65px", top: "101px", "--dx": "-5px", "--dy": "-106px", "--rot": "126deg", "--t": "2.13s", "--d": "-1.91s", width: "3px", height: "2px" } as React.CSSProperties} />
                            <i className="eq-ash" style={{ left: "86px", top: "101px", "--dx": "1px", "--dy": "-87px", "--rot": "-80deg", "--t": "2.49s", "--d": "-2.15s", width: "3px", height: "1.5px" } as React.CSSProperties} />
                            <i className="eq-em" style={{ left: "52px", top: "92px", "--dx": "2px", "--dy": "-103px", "--rot": "-101deg", "--t": "2.00s", "--d": "-1.90s", width: "1.5px", height: "1.5px" } as React.CSSProperties} />
                            <i className="eq-ash" style={{ left: "76px", top: "76px", "--dx": "15px", "--dy": "-102px", "--rot": "195deg", "--t": "2.66s", "--d": "-0.73s", width: "3px", height: "2px" } as React.CSSProperties} />
                            <div className="eq-hot">
                              <i className="eq-em" style={{ left: "82px", top: "78px", "--dx": "-10px", "--dy": "-97px", "--rot": "-163deg", "--t": "1.40s", "--d": "-1.06s", width: "2px", height: "2px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "59px", top: "102px", "--dx": "-1px", "--dy": "-99px", "--rot": "54deg", "--t": "0.81s", "--d": "-0.02s", width: "2px", height: "2px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "78px", top: "86px", "--dx": "14px", "--dy": "-73px", "--rot": "104deg", "--t": "0.98s", "--d": "-0.83s", width: "2px", height: "2px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "86px", top: "74px", "--dx": "5px", "--dy": "-71px", "--rot": "-115deg", "--t": "1.19s", "--d": "-0.40s", width: "3px", height: "3px" } as React.CSSProperties} />
                              <i className="eq-ash" style={{ left: "52px", top: "93px", "--dx": "10px", "--dy": "-110px", "--rot": "144deg", "--t": "1.28s", "--d": "-0.34s", width: "3px", height: "2px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "52px", top: "88px", "--dx": "-11px", "--dy": "-89px", "--rot": "68deg", "--t": "0.89s", "--d": "-0.87s", width: "2px", height: "2px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "58px", top: "88px", "--dx": "9px", "--dy": "-73px", "--rot": "-145deg", "--t": "0.94s", "--d": "-0.29s", width: "3px", height: "3px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "64px", top: "97px", "--dx": "-1px", "--dy": "-103px", "--rot": "-100deg", "--t": "1.04s", "--d": "-0.19s", width: "3px", height: "3px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "62px", top: "100px", "--dx": "-15px", "--dy": "-105px", "--rot": "81deg", "--t": "1.34s", "--d": "-0.59s", width: "2px", height: "2px" } as React.CSSProperties} />
                              <i className="eq-ash" style={{ left: "88px", top: "95px", "--dx": "1px", "--dy": "-93px", "--rot": "-36deg", "--t": "1.29s", "--d": "-0.51s", width: "2px", height: "2px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "60px", top: "83px", "--dx": "10px", "--dy": "-96px", "--rot": "-193deg", "--t": "1.34s", "--d": "-0.35s", width: "3px", height: "3px" } as React.CSSProperties} />
                              <i className="eq-ash" style={{ left: "74px", top: "85px", "--dx": "-7px", "--dy": "-88px", "--rot": "71deg", "--t": "1.04s", "--d": "-0.38s", width: "3px", height: "1.5px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "49px", top: "87px", "--dx": "9px", "--dy": "-104px", "--rot": "12deg", "--t": "0.84s", "--d": "-0.76s", width: "2px", height: "2px" } as React.CSSProperties} />
                              <i className="eq-em" style={{ left: "53px", top: "98px", "--dx": "-13px", "--dy": "-79px", "--rot": "-191deg", "--t": "0.87s", "--d": "-0.84s", width: "2.5px", height: "2.5px" } as React.CSSProperties} />
                            </div>
                          </div>
                        </div>
                        <div className="ptc-copy">
                          <div className="ptc-name">
                            <b className="ptc-hot">Hot</b>
                            Equipment
                            <svg viewBox="0 0 24 24">
                              <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                          </div>
                          <p className="ptc-desc">
                            <span className="ptc-long">Stats, ore costs and tips for all 42 hero items.</span>
                            <span className="ptc-short">All 42 hero items: stats, ore and tips.</span>
                          </p>
                        </div>
                      </a>
                      {' '}
                      <a className="ptc ptc-army" href="/coc/tools/army-maker">
                        <div className="ptc-art am-art" data-go="am-go" data-clock="amh-camp" aria-hidden="true">
                          <div className="ptc-layer ptc-far">
                            <div className="am-light" />
                            <i className="am-mote" />
                            <i className="am-mote" />
                            <i className="am-mote" />
                          </div>
                          <div className="ptc-layer ptc-mid">
                            <div className="am-ring" />
                            <div className="am-camp">
                              <img loading="lazy" decoding="async" src="/clashofclans/coctools/army-camp.webp" alt="" />
                            </div>
                          </div>
                          <div className="ptc-layer ptc-near">
                            <img className="am-t am-t0" src="/clashofclans/coctools/units/rocket-balloon.webp" alt="" />
                            <img className="am-t am-t1" src="/clashofclans/coctools/units/super-minion.webp" alt="" />
                            <img className="am-t am-t2" src="/clashofclans/coctools/units/healer.webp" alt="" />
                          </div>
                        </div>
                        <div className="ptc-copy">
                          <div className="ptc-name">
                            <b className="ptc-hot">Hot</b>
                            Army Maker
                            <svg viewBox="0 0 24 24">
                              <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                          </div>
                          <p className="ptc-desc">
                            <span className="ptc-long">Build an army for TH8 to TH18, open it in game.</span>
                            <span className="ptc-short">Build an army and open it in the game.</span>
                          </p>
                        </div>
                      </a>
                      {' '}
                      <a className="ptc ptc-dc" href="/coc/tools/damage-calculator">
                        <div className="ptc-art dc-art" data-go="dc-go" data-clock="dch-hp" aria-hidden="true">
                          <div className="ptc-layer ptc-far">
                            <div className="dc-glow" />
                            <i className="dc-star" />
                            <i className="dc-star" />
                            <i className="dc-star" />
                            <i className="dc-star" />
                          </div>
                          <div className="ptc-layer ptc-mid">
                            <div className="dc-ring" />
                            <div className="dc-mono">
                              <img loading="lazy" decoding="async" src="/clashofclans/buildings/monolith/1.webp" alt="" />
                            </div>
                            {' '}
                            <svg className="dc-bolt" viewBox="0 0 50 76">
                              <path className="glow" pathLength="1" d="M4 0 L15 19 L9 25 L25 45 L19 51 L42 74" />
                              <path className="core" pathLength="1" d="M4 0 L15 19 L9 25 L25 45 L19 51 L42 74" />
                            </svg>
                          </div>
                          <div className="ptc-layer ptc-near">
                            <div className="dc-bar">
                              <i className="dc-ghost" />
                              <i className="dc-fill" />
                            </div>
                            <b className="dc-dmg">−720</b>
                            <b className="dc-dmg">−720</b>
                            <b className="dc-dmg">−720</b>
                            <b className="dc-dmg">−720</b>
                            <b className="dc-dmg">−720</b>
                            <b className="dc-dmg">−720</b>
                            <b className="dc-dmg">−720</b>
                            <div className="dc-stamp">
                              <span>Destroyed</span>
                            </div>
                          </div>
                        </div>
                        <div className="ptc-copy">
                          <div className="ptc-name">
                            <b className="ptc-hot">Hot</b>
                            Damage Calculator
                            <svg viewBox="0 0 24 24">
                              <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                          </div>
                          <p className="ptc-desc">
                            <span className="ptc-long">Spell and equipment damage on any building.</span>
                            <span className="ptc-short">Spell and equipment damage on any building.</span>
                          </p>
                        </div>
                      </a>
                    </div>
                    <div className="ptm-list">
                      <a className="ptm" href="/coc/tools/legend-tracker">
                        <img src="/icons/legend-trophy.webp" alt="" width="32" height="32" loading="lazy" decoding="async" />
                        <span className="ptm-copy">
                          <b>Legend Tracker</b>
                          <span>Every Legend attack, with trophies each.</span>
                        </span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </a>
                      {' '}
                      <a className="ptm" href="/coc/tools/war-planner">
                        <img src="/icons/war-planner.webp" alt="" width="32" height="32" loading="lazy" decoding="async" />
                        <span className="ptm-copy">
                          <b>War Planner</b>
                          <span>Give every attacker a target, share the plan.</span>
                        </span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </a>
                      {' '}
                      <a className="ptm" href="/coc/tools/leaderboards">
                        <img src="/icons/leaderboards.webp" alt="" width="32" height="32" loading="lazy" decoding="async" />
                        <span className="ptm-copy">
                          <b>Leaderboards</b>
                          <span>This week’s top 200 in PH and the world.</span>
                        </span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </a>
                      {' '}
                      <a className="ptm" href="/coc/tools/walls">
                        <img src="/clashofclans/coctools/walls/wall-18.webp" alt="" width="32" height="32" loading="lazy" decoding="async" />
                        <span className="ptm-copy">
                          <b>Wall Calculator</b>
                          <span>Wall upgrade costs with Hammer Jam savings.</span>
                        </span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </a>
                      {' '}
                      <a className="ptm" href="/coc/tools/tier-list">
                        <img src="/clashofclans/coctools/units/dragon.webp" alt="" width="32" height="32" loading="lazy" decoding="async" />
                        <span className="ptm-copy">
                          <b>Clash Tier List</b>
                          <span>Rank anything in Clash from S to F, share it.</span>
                        </span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </a>
                      {' '}
                      <a className="ptm" href="/coc/tools/slang">
                        <img src="/icons/Book_of_Everything.webp" alt="" width="32" height="32" loading="lazy" decoding="async" />
                        <span className="ptm-copy">
                          <b>Glossary</b>
                          <span>Clash slang and terms in plain English.</span>
                        </span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  {/* /TOOL CARDS */}
                </section>
              </div>
              {/* /.lob-swap */}
              <style dangerouslySetInnerHTML={{ __html: rebase(CSS4) }} />
              {/* ARTICLES (Oct 2026): a full-width band one step lighter than the
            page. article-cards.js builds every live CoC article as a slide,
            newest first (.art-slide, playvalorant.com "The latest" layout): 3 on
            desktop, 1 on phones; the arrows move one and the line fills. To put
            one first, give it "lead": true in /articles.json. */}
              <section className="as-band" id="coc-articles" aria-labelledby="asTitle">
                {/* Title + link on one row on phones too (.lob-head--row), playvalorant's
             "The latest | Go to news page" header. No subtitle: the slides say it. */}
                <div className="lob-head lob-head--row">
                  <h2 className="lob-title" id="asTitle">
                    Clash{' '}
                    <em>guides.</em>
                  </h2>
                  {' '}
                  <a className="art-all" href="/articles/coc/">
                    All articles
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
                <div className="art-track" id="cocArticles" data-game="coc" data-live="" data-variant="slide" data-order="random" />
                <div className="art-pager">
                  <div className="art-progress" data-for="cocArticles" aria-hidden="true">
                    <span />
                  </div>
                  <div className="art-nav" data-for="cocArticles">
                    <button type="button" aria-label="Previous article">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 12H5M11 6l-6 6 6 6" />
                      </svg>
                    </button>
                    {' '}
                    <button type="button" aria-label="Next article">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
          {/* CSS */}
          <style dangerouslySetInnerHTML={{ __html: rebase(CSS5) }} />
          <style dangerouslySetInnerHTML={{ __html: rebase(CSS6) }} />
          <style dangerouslySetInnerHTML={{ __html: rebase(CSS7) }} />
          {/* LOBBY SECTIONS (Oct 2026). Live numbers so the lobby changes every day:
         each hero's top equipment and the world's top 10 players, from
         /coc-lobby-home.json (GitHub Action, scripts/lobby-stats.mjs). Built by
         coc-lobby.js, styled by coc-lobby.css. Both start hidden and only show
         once the data has loaded. Plan: docs/coc-lobby-plan.md. */}
          <section className="hm" id="heroMeta" aria-labelledby="hmTitle" hidden>
            <img className="hm-bg" src="/clashofclans/coctools/firebg0.webp" alt="" loading="lazy" decoding="async" />
            {' '}
            <div className="hm-inner">
              <div className="hm-top">
                <div className="lb-head">
                  <p className="lb-kicker" id="hmKicker">Global top 200</p>
                  <h2 className="lb-title" id="hmTitle">
                    Most picked equipment{' '}
                    <span className="lb-nw">
                      in{' '}
                      <em>Legend League</em>
                    </span>
                  </h2>
                  <div className="cv-say">
                    <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                    <p>
                      <b>Villager</b>
                      This is what the world’s top 200 players put on each hero this week. Tap an item for its stats.
                    </p>
                  </div>
                </div>
                {/* Link + one joined ‹ › control (desktop). Phones: the link sits on
               its own row under the text and the row is swiped. */}
                <div className="hm-actions">
                  <a className="art-all" href="/coc/tools/leaderboards#equipment">
                    All equipment stats
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  {' '}
                  <div className="hm-nav" role="group" aria-label="Scroll heroes">
                    <button type="button" id="hmPrev" aria-label="Previous heroes" disabled>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 6l-6 6 6 6" />
                      </svg>
                    </button>
                    {' '}
                    <button type="button" id="hmNext" aria-label="Next heroes">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="hm-grid" id="hmGrid" />
            </div>
          </section>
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
                  <p className="lb-kicker" id="gtKicker">Global top 10</p>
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
          {/* FAQ (Oct 24 2026 rebuild; was the TH pages' shared .t18-faq cards). Its own
         look (coc-lobby.css "FAQ"): help desk on the left (title, then the site's
         shared feedback box, built into <div data-feedback> by 11layout.js),
         the questions on the right, level with the feedback box. Native <details name="qa">:
         opening one closes the others with no script, keyboard-friendly, and
         the answers stay in the page text for search engines. */}
          <section className="qa" id="faq" aria-labelledby="qaTitle">
            <div className="qa-inner">
              <div className="qa-side">
                <p className="lb-kicker lb-kicker--still">
                  <span>Help desk · 5 answers</span>
                </p>
                <h2 className="lb-title" id="qaTitle">
                  Ask the{' '}
                  <em>Villager</em>
                </h2>
                <div className="cv-say">
                  <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                  <p>
                    <b>Villager</b>
                    I can tell you a thing or two, Chief! Don’t see your question? Send it with the form.
                  </p>
                </div>
                <div data-feedback="" />
              </div>
              <div className="qa-list" id="qaList">
                <details className="qa-item" name="qa">
                  <summary>
                    <span className="qa-ico">
                      <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="qa-q">How do I copy a base into my game?</span>
                    <i className="qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="qa-a">
                    <p>
                      Open your Town Hall under{' '}
                      <b>Featured Town Halls</b>
                      {' '}and tap{' '}
                      <b>Copy Layout</b>
                      {' '}under any base. Clash of Clans opens with the layout loaded: save it to one of your layout slots and it’s yours.
                    </p>
                  </div>
                </details>
                <details className="qa-item" name="qa">
                  <summary>
                    <span className="qa-ico">
                      <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="qa-q">Why won’t Copy Layout open the game?</span>
                    <i className="qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="qa-a">
                    <p>
                      Discord, Facebook and Messenger open links in their own built-in browser, which can’t launch the game. Tap the{' '}
                      <b>⋮</b>
                      {' '}menu, choose{' '}
                      <b>Open in Chrome</b>
                      {' '}(or your usual browser), then tap Copy Layout again.
                    </p>
                  </div>
                </details>
                <details className="qa-item" name="qa">
                  <summary>
                    <span className="qa-ico">
                      <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="qa-q">Can I use a base made for a different Town Hall?</span>
                    <i className="qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="qa-a">
                    <p>Only one level away. Base links work one Town Hall up or down, and anything you haven’t unlocked yet is left out. Any further than that and the link won’t copy.</p>
                  </div>
                </details>
                <details className="qa-item" name="qa">
                  <summary>
                    <span className="qa-ico">
                      <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="qa-q">Are these bases good for war, CWL and trophy pushing?</span>
                    <i className="qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="qa-a">
                    <p>Yes. Quality over quantity: a base only goes up after it has proven itself, so every layout here is built to hold in war, CWL and on the ladder.</p>
                  </div>
                </details>
                <details className="qa-item" name="qa">
                  <summary>
                    <span className="qa-ico">
                      <img src="/clashofclans/coctools/raid-medal.webp" alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="qa-q">How do I join Ascendere?</span>
                    <i className="qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="qa-a">
                    <p>
                      Join our{' '}
                      <b>Global Chat</b>
                      {' '}and tell us you’re interested. We’ll set you up with a quick tryout: we pick a base, you attack it, and a clean three-star earns your spot. You’ll need{' '}
                      <b>Town Hall 11</b>
                      {' '}or higher.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </section>
          {/* Clan-tag copy is unrelated to this grid but lived in a script
           tag here before; kept as-is. */}
        </div>
      </div>
      {/* Live band: the six events again, on a deep-red band that sits flush on
         the footer (layout borrowed from supercell.com's careers band). Outside
         .coc-content so it runs edge to edge. The Dragon Warden pokes out of the
         top edge with a few bricks knocked loose. coc-events.js fills every
         [data-event] on the page, so these need no script of their own.
         Styles: .t18-band in th-layouts.css. */}
      <section className="cc-section t18-band" id="events-section" aria-labelledby="t18-band-label">
        <div className="t18-band-body">
          <div className="cc-label-row">
            <div className="t18-band-head">
              <p className="t18-band-kicker">Clan events</p>
              <h2 className="cc-label" id="t18-band-label">Live in Clash right now</h2>
            </div>
            {' '}
            <span className="cc-label-note">Your local time</span>
          </div>
          <ul className="t18-clock" aria-label="Clan events">
            <li className="t18-tag t18-clock-tag" data-event="raid">
              <span className="cc-event-icon">
                <img src="/clashofclans/coctools/raid-medal.webp" alt="" loading="lazy" decoding="async" />
              </span>
              {' '}
              <span className="t18-clock-text">
                <span className="t18-tag-name">Raid Weekend</span>
                <span className="t18-clock-line">
                  <em data-label="phrase" />
                  {' '}
                  <b className="t18-tag-time" data-timer="">--</b>
                </span>
              </span>
              {' '}
              <span className="t18-clock-bar" aria-hidden="true">
                <i data-progress="" />
              </span>
              {' '}
              <span className="t18-clock-date" data-date="" />
            </li>
            <li className="t18-tag t18-clock-tag" data-event="cwl">
              <span className="cc-event-icon">
                <img src="/clashofclans/coctools/cwl2.webp" alt="" loading="lazy" decoding="async" />
              </span>
              {' '}
              <span className="t18-clock-text">
                <span className="t18-tag-name">Clan War League</span>
                <span className="t18-clock-line">
                  <em data-label="phrase" />
                  {' '}
                  <b className="t18-tag-time" data-timer="">--</b>
                </span>
              </span>
              {' '}
              <span className="t18-clock-bar" aria-hidden="true">
                <i data-progress="" />
              </span>
              {' '}
              <span className="t18-clock-date" data-date="" />
            </li>
            <li className="t18-tag t18-clock-tag" data-event="clangames">
              <span className="cc-event-icon">
                <img src="/clashofclans/coctools/clangames2.webp" alt="" loading="lazy" decoding="async" />
              </span>
              {' '}
              <span className="t18-clock-text">
                <span className="t18-tag-name">Clan Games</span>
                <span className="t18-clock-line">
                  <em data-label="phrase" />
                  {' '}
                  <b className="t18-tag-time" data-timer="">--</b>
                </span>
              </span>
              {' '}
              <span className="t18-clock-bar" aria-hidden="true">
                <i data-progress="" />
              </span>
              {' '}
              <span className="t18-clock-date" data-date="" />
            </li>
            <li className="t18-tag t18-clock-tag" data-event="trader">
              <span className="cc-event-icon">
                <img src="/clashofclans/coctools/trader2.webp" alt="" loading="lazy" decoding="async" />
              </span>
              {' '}
              <span className="t18-clock-text">
                <span className="t18-tag-name">Trader Shop</span>
                <span className="t18-clock-line">
                  <em data-label="phrase" />
                  {' '}
                  <b className="t18-tag-time" data-timer="">--</b>
                </span>
              </span>
              {' '}
              <span className="t18-clock-bar" aria-hidden="true">
                <i data-progress="" />
              </span>
              {' '}
              <span className="t18-clock-date" data-date="" />
            </li>
            <li className="t18-tag t18-clock-tag" data-event="season">
              <span className="cc-event-icon">
                <img src="/clashofclans/coctools/battlepass.webp" alt="" loading="lazy" decoding="async" />
              </span>
              {' '}
              <span className="t18-clock-text">
                <span className="t18-tag-name" data-name="short">Battle Pass</span>
                <span className="t18-clock-line">
                  <em data-label="phrase" />
                  {' '}
                  <b className="t18-tag-time" data-timer="">--</b>
                </span>
              </span>
              {' '}
              <span className="t18-clock-bar" aria-hidden="true">
                <i data-progress="" />
              </span>
              {' '}
              <span className="t18-clock-date" data-date="" />
            </li>
            <li className="t18-tag t18-clock-tag" data-event="legend">
              <span className="cc-event-icon">
                <img src="/clashofclans/coctools/legend-league.png" alt="" loading="lazy" decoding="async" />
              </span>
              {' '}
              <span className="t18-clock-text">
                <span className="t18-tag-name">Legend League</span>
                <span className="t18-clock-line">
                  <em data-label="phrase" />
                  {' '}
                  <b className="t18-tag-time" data-timer="">--</b>
                </span>
              </span>
              {' '}
              <span className="t18-clock-bar" aria-hidden="true">
                <i data-progress="" />
              </span>
              {' '}
              <span className="t18-clock-date" data-date="" />
            </li>
          </ul>
        </div>
        <div className="t18-band-art" aria-hidden="true">
          <img src="/clashofclans/coctools/wardendragon-tight.webp" alt="" loading="lazy" decoding="async" />
          {' '}
          {/* Embers: sparks rising off the fire orb in his hand and his wings, over a slow orb glow. */}
          {' '}
          <span className="t18-band-fx">
            <span className="t18-ember" />
            <span className="t18-ember" />
            <span className="t18-ember" />
            <span className="t18-ember" />
            <span className="t18-ember" />
            <span className="t18-ember" />
            <span className="t18-ember" />
            <span className="t18-ember" />
          </span>
        </div>
      </section>
    </>
  );
}

const CSS0 = "\n/* ===================================================\n   COC HERO\n\n   Structure: .hero-overlay is the in-flow element that defines the\n   section's height, and .hero-video is the absolutely-positioned art\n   behind it. That is what lets the hero grow with its content instead of\n   being pinned to a fixed band.\n\n   Layout follows the reference the section was redesigned against: a\n   small mono kicker, a statement headline with one phrase in the accent,\n   readable body copy, a primary + secondary button pair, a proof row under\n   a hairline, and a flush 2x2 of image cards with solid chip labels.\n   Desktop puts copy left / cards right; mobile stacks and centres.\n\n   Accent is #c23b3b throughout -- headline phrase, primary button, card\n   chips, kicker dots. Everything else is neutral so those read as one\n   system rather than competing.\n   =================================================== */\n/* auto, not a fixed 80vh: the section has overflow:hidden, so a fixed\n   height silently cropped the bottom of the stack on shorter screens --\n   at 700px tall the proof row was landing inside the 63px band the stepped\n   divider overlaps, and being sliced by it. The 80vh floor moved to\n   .hero-overlay (min-height there still centres the content when it is\n   shorter than the floor, but lets the box grow when it is taller). */\n.hero-section {\n  min-height: 0;\n  max-height: none;\n  height: auto;\n  text-align: left;\n  background: #0c0c0d;\n}\n\n/* King fade-in: animates from near-black to the element's own filter\n   (no \"to\" keyframe, so desktop's 0.64 and the phone's 0.86 both work). */\n@keyframes ch-king-in {\n  from { filter: brightness(0.1) saturate(0.6); }\n}\n.hero-video.is-lit { animation: ch-king-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both; }\n\n.hero-video {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  margin: 0;\n  display: block;\n  object-fit: cover;\n  /* 54% x (was 50%): nudges the art left so the King sits a little clear\n     of the cards, between them and the copy. */\n  object-position: 54% 30%;\n  z-index: 0;\n  filter: brightness(0.64) saturate(0.9);\n}\n\n.hero-overlay {\n  position: relative;\n  inset: auto;\n  z-index: 2;\n  height: auto;\n  /* Hugs its content (Nov 12 2026, Adrian: the full-screen banner \"looks so boring\" and hid everything below). */\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  /* stretch, not center: an older .hero-overlay rule near the top of the\n     file sets align-items:center and would otherwise fall through, which\n     shrink-wraps .ch-hero to its content and makes its margins meaningless. */\n  align-items: stretch;\n  /* 48px clears the fixed secondary top bar at >=971px. Sides = the page column. */\n  /* Nov 12 2026: the top 48px sits under the fixed 64px bar, so 150 / 104 leaves the same ~104px of visible air\n     above and below the tallest column (the Raid Weekend + cards stack) (it was ~50 above vs ~120 below). */\n  padding: 150px var(--coc-side) 104px;\n  /* Dark where the copy needs contrast (left), lighter toward the cards\n     (right) -- they carry their own scrim. The first layer is a soft warm\n     light on the King (he stands at ~48% across, between the copy and the\n     cards, ~45% after the 54% nudge), and the left-to-right fade eases off around him (Oct 2026). */\n  background:\n    radial-gradient(ellipse 22% 42% at 45% 46%, rgba(255, 200, 140, 0.12) 0%, rgba(255, 200, 140, 0) 100%),\n    linear-gradient(to bottom, rgba(10,10,11,0.42) 0%, rgba(10,10,11,0.45) 55%, rgba(10,10,11,0.65) 85%, rgba(10,10,11,0.88) 100%),\n    linear-gradient(to right, rgba(10,10,11,0.94) 0%, rgba(10,10,11,0.82) 30%, rgba(10,10,11,0.42) 48%, rgba(10,10,11,0.5) 62%, rgba(10,10,11,0.2) 100%);\n  overflow: hidden;\n}\n\n/* Ambient light behind the headline: a soft red radial that drifts a few\n   percent and breathes over ~14s. This is what keeps the dark left half\n   from reading as a flat black slab. It lives on a pseudo-element, not on\n   .hero-video, because the parallax script owns that image's transform\n   and a CSS animation on it would fight the scroll handler. transform +\n   opacity only, so it stays on the compositor. */\n.hero-overlay::before {\n  content: \"\";\n  position: absolute;\n  z-index: 0;\n  pointer-events: none;\n  left: -10%;\n  top: 10%;\n  width: 60%;\n  height: 80%;\n  background: radial-gradient(ellipse at center, rgba(194, 59, 59, 0.16) 0%, rgba(194, 59, 59, 0.06) 40%, transparent 68%);\n  animation: ch-ambient 14s ease-in-out infinite alternate;\n}\n\n@keyframes ch-ambient {\n  from { transform: translate(0, 0) scale(1);     opacity: 0.7; }\n  to   { transform: translate(6%, -5%) scale(1.12); opacity: 1;   }\n}\n\n/* No side margin: hero-overlay's padding is already the page column\n   (--coc-side). Never margin auto -- that makes flexbox shrink-wrap this grid. */\n.ch-hero {\n  position: relative;\n  z-index: 1;\n  max-width: 1280px;\n  display: grid;\n  margin: 0;\n  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);\n  align-items: center;\n  gap: 56px;\n}\n\n/* LEFT COLUMN ------------------------------------------------------- */\n.ch-hero-left {\n  min-width: 0;\n}\n\n/* KICKER. A plain mono line with accent dots, like the reference's\n   \"LAST 7 DAYS . 86 ADDED\" strip -- replaces the glass pill + logo, which\n   was a second piece of chrome above a headline that already needs none,\n   and duplicated the \"Clash of Clans\" the secondary top bar shows anyway. */\n.ch-kicker {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px 20px;\n  margin-bottom: 22px;\n  font-family: 'Oxanium', sans-serif;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 2.2px;\n  text-transform: uppercase;\n  color: #8b9099;\n}\n\n.ch-kicker span {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  white-space: nowrap;\n}\n\n/* The dots pulse like a live indicator. Two dots, offset by half a cycle,\n   so they alternate rather than blink in unison. */\n.ch-kicker span::before {\n  content: \"\";\n  flex-shrink: 0;\n  width: 5px;\n  height: 5px;\n  border-radius: 0;\n  background: #c23b3b;\n  box-shadow: 0 0 6px rgba(194, 59, 59, 0.8);\n  animation: ch-dot-pulse 2.6s ease-in-out infinite;\n}\n.ch-kicker span:nth-child(2)::before { animation-delay: 1.3s; }\n\n@keyframes ch-dot-pulse {\n  /* no box-shadow here: it would repaint every frame (see cc-dot in coc-clan-clock.css) */\n  0%, 100% { opacity: 0.55; transform: scale(0.9); }\n  50%      { opacity: 1;    transform: scale(1.15); }\n}\n\n/* TITLE ------------------------------------------------------------- */\n/* Size matches /web-resources/'s .hero-title exactly, so the two\n   hero headlines on the site are the same scale. Negative tracking is the\n   \"pulled-in\" display setting esports sites use for impact. */\n.ch-title {\n  font-family: 'Orbitron Title', sans-serif;\n  font-size: calc(clamp(33px, 3.6vw, 60px) + 5px); /* +3px Nov 1 2026 (Adrian) */\n  font-weight: 900;\n  line-height: 1.02;\n  letter-spacing: -1px;\n  text-transform: uppercase;\n  margin: 0 0 22px;\n}\n\n/* Sheen across the white lines only -- the red line is flat colour (see em\n   below). Loops now: a 1.7s sweep, a long hold, a sweep back, a long hold,\n   on a 10s cycle. The hold is most of the cycle on purpose -- a highlight\n   that passes every few seconds reads as light moving across a surface;\n   one that never stops reads as a loading bar. background-position stays\n   inside 100% -> 0%: with a 250% background any value outside that range\n   leaves a hole clean through the text, not an unhighlighted patch, and\n   the ping-pong shape is what lets it loop without a visible reset jump. */\n.ch-title-line {\n  font-family: inherit; /* same reset as the em below -- else Oxanium */\n  display: inline-block;\n  background-repeat: no-repeat;\n  background-size: 250% 100%;\n  color: transparent;\n  -webkit-background-clip: text;\n          background-clip: text;\n  animation: ch-title-shine 10s cubic-bezier(0.3, 0.7, 0.3, 1) 0.5s infinite both;\n  background-image: linear-gradient(100deg,\n    #c7ccd4 0%, #eef0f3 30%, #ffffff 42%, #eef0f3 54%, #c7ccd4 100%);\n  filter: drop-shadow(0 3px 12px rgba(0, 0, 0, 0.55));\n}\n\n/* The glow breathes -- shadow radius and alpha only, colour never moves,\n   so it reads as the light behind the word swelling, not the word itself\n   changing. */\n/* font-family: inherit -- the page's `* { font-family: oxanium }` reset\n   (line ~75) otherwise wins over inheritance and set this line in a\n   different face from the white lines above it. */\n.ch-title em {\n  font-family: inherit;\n  font-style: normal;\n  color: #c23b3b;\n  text-shadow: 0 0 18px rgba(194, 59, 59, 0.4), 2px 4px 8px rgba(0, 0, 0, 0.4);\n  animation: ch-red-breathe 4.5s ease-in-out infinite alternate;\n}\n\n@keyframes ch-title-shine {\n  0%   { background-position: 100% 0; }\n  17%  { background-position: 0% 0; }\n  50%  { background-position: 0% 0; }\n  67%  { background-position: 100% 0; }\n  100% { background-position: 100% 0; }\n}\n\n@keyframes ch-red-breathe {\n  from { text-shadow: 0 0 18px rgba(194, 59, 59, 0.40), 2px 4px 8px rgba(0, 0, 0, 0.4); }\n  to   { text-shadow: 0 0 30px rgba(194, 59, 59, 0.75), 2px 4px 8px rgba(0, 0, 0, 0.4); }\n}\n\n/* COPY -------------------------------------------------------------- */\n.ch-desc {\n  font-family: 'Sora', sans-serif;\n  font-size: 15.5px;\n  font-weight: 400;\n  line-height: 1.65;\n  color: #a3a7ae;\n  max-width: 500px;\n  margin: 0; /* last in the column since the search went: a bottom margin pushed the text off-centre */\n  text-wrap: balance; /* no lone \"player.\" on the last line */\n}\n\n.ch-desc strong {\n  font-family: inherit;\n  color: #e2e5ea;\n  font-weight: 600;\n}\n\n\n/* RAID WEEKEND CLOCK (Oct 24 2026) --------------------------------------\n   A raised box on the hero art, glass so the art reads through it (the Genshin\n   lobby's Today panel), with the Capital Hall standing up out of its top-right\n   corner. Inside: the Raid Medal on a key, the name + state, then four sunken\n   wells (days / hours / mins / secs) in the title face with a flip-clock split,\n   then the three raid days as bars that fill as the weekend runs. Live (Fri-Mon):\n   the red \"Live\" chip shows, the digits go bright and the bars fill red. Between\n   raids everything sits a step quieter. */\n.ch-raid {\n  position: relative;\n  max-width: 520px;\n  box-sizing: border-box;\n  padding: 14px 16px;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background:\n    radial-gradient(90% 120% at 100% 0%, rgba(214, 170, 74, 0.1), transparent 60%),\n    rgba(17, 18, 21, 0.8);\n  -webkit-backdrop-filter: blur(14px);\n  backdrop-filter: blur(14px);\n  box-shadow: var(--lb-shadow), 0 24px 60px -24px rgba(0, 0, 0, 0.8);\n}\n.ch-raid-hall {\n  position: absolute;\n  right: -24px;\n  top: -26px;\n  width: 96px;\n  height: auto;\n  pointer-events: none;\n  filter: drop-shadow(0 12px 18px rgba(0, 0, 0, 0.6));\n  animation: ch-raid-float 6s ease-in-out infinite alternate;\n}\n@keyframes ch-raid-float { to { transform: translateY(-5px); } }\n.ch-raid-head {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 66px 12px 0;\n}\n.ch-raid-medal {\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  box-sizing: border-box;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n}\n.ch-raid-medal img { width: 28px; height: auto; filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.5)); }\n.ch-raid-name { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\n.ch-raid-t {\n  margin: 0;\n  font: 900 17px/1 'Oxanium', sans-serif;\n  letter-spacing: 0.2px;\n  text-transform: uppercase;\n  color: #fff;\n}\n.ch-raid-state { font: 700 9.5px/1 'Sora', sans-serif; letter-spacing: 1.8px; text-transform: uppercase; color: #8b9099; }\n.ch-raid-chip {\n  display: none;\n  align-items: center;\n  gap: 6px;\n  margin-left: auto;\n  padding: 5px 8px 5px 7px;\n  border: 2px solid var(--lb-red-edge);\n  border-radius: 4px;\n  background: var(--lb-red);\n  box-shadow: var(--lb-btn-red);\n  font: 800 9.5px/1 'Sora', sans-serif;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n  color: #fff;\n}\n.ch-raid-chip::before {\n  content: '';\n  width: 6px;\n  height: 6px;\n  background: #fff;\n  animation: ch-dot-pulse 1.6s ease-in-out infinite;\n}\n.ch-raid.is-live .ch-raid-chip { display: inline-flex; }\n.ch-raid-clock {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 8px;\n}\n.ch-raid-u {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 4px 8px;\n  overflow: hidden;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-well);\n  box-shadow: var(--lb-ring-well);\n}\n/* The split of a flip clock: a hairline across each well, behind the digits. */\n.ch-raid-u::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 37%;\n  height: 1px;\n  background: rgba(0, 0, 0, 0.6);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04);\n}\n.ch-raid-u b {\n  font: 900 28px/1 'Oxanium', sans-serif;\n  letter-spacing: -0.5px;\n  font-variant-numeric: tabular-nums;\n  color: #d9dce1;\n}\n.ch-raid-u small { font: 700 8.5px/1 'Sora', sans-serif; letter-spacing: 1.8px; text-transform: uppercase; color: #6f747c; }\n.ch-raid.is-live .ch-raid-u b { color: #fff; text-shadow: 0 0 18px rgba(232, 106, 106, 0.35); }\n.ch-raid-foot {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-top: 12px;\n}\n.ch-raid-days {\n  flex: 1;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 6px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.ch-raid-days li {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font: 700 9px/1 'Sora', sans-serif;\n  letter-spacing: 1.4px;\n  text-transform: uppercase;\n  color: #6f747c;\n}\n.ch-raid-days span {\n  height: 6px;\n  overflow: hidden;\n  border: 1px solid var(--lb-edge);\n  border-radius: 2px;\n  background: var(--lb-well);\n  box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.4);\n}\n.ch-raid-days i {\n  display: block;\n  width: 0;\n  height: 100%;\n  background: linear-gradient(90deg, #8f2a2a, var(--lb-red-text));\n  transition: width 0.6s ease;\n}\n.ch-raid.is-live .ch-raid-days li { color: #c9ccd2; }\n.ch-raid-when { flex: none; font: 600 11.5px/1 'Sora', sans-serif; color: #9aa0a8; }\n\n/* Jump targets for the hero buttons: clear the fixed top bar + secondary\n   bar (~88px) with a little air, so the heading isn't tucked under them. */\n#featured-townhalls,\n#clash-tools { scroll-margin-top: 104px; }\n\n/* Flat controls (Oct 2026; the hard 4px offset shadows went with the store\n   buttons). 48px tall, 10px radius -- same family as the tracker's bar. */\n.ch-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  height: 48px;\n  padding: 0 22px;\n  border-radius: 0;\n  border: 1px solid transparent;\n  font-family: 'Sora', sans-serif;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 1.4px;\n  text-transform: uppercase;\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease,\n              transform 0.15s ease, box-shadow 0.15s ease;\n}\n\n.ch-btn svg {\n  flex-shrink: 0;\n  width: 16px;\n  height: 16px;\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.ch-btn-primary {\n  border: 2px solid var(--lb-red-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-red);\n  box-shadow: var(--lb-btn-red);\n  color: #fff;\n}\n.ch-btn-primary:hover { border-color: var(--lb-red-edge); background: var(--lb-red-hover); }\n.ch-btn-primary:hover svg { transform: translateY(2px); }\n\n.ch-btn-ghost {\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n  color: #e6e8ec;\n  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;\n}\n.ch-btn-ghost:hover {\n  border-color: var(--lb-edge);\n  background: var(--lb-raise-hover);\n  color: #fff;\n}\n.ch-btn:active { transform: scale(0.98); }\n\n.ch-btn:focus-visible {\n  outline: 2px solid #c23b3b;\n  outline-offset: 3px;\n}\n\n/* Every hero loop switches off for people who have asked the OS for less\n   motion. The one-shot title shine used to be the only animation here;\n   now that there are five loops, this is not optional. */\n@media (prefers-reduced-motion: reduce) {\n  .ch-title-line,\n  .ch-title em,\n  .ch-kicker span::before,\n  .hero-overlay::before,\n  .ch-btn-primary svg,\n  .ch-raid-hall,\n  .ch-raid-chip::before {\n    animation: none;\n  }\n}\n\n/* RIGHT COLUMN (Oct 24 2026) --------------------------------------------\n   The Raid Weekend clock across the top, then two cards side by side: Base\n   layouts and Army Maker, each with a HOT tag. All three are the same raised box. A card: the\n   screenshot on top (its own sunken edge under it), then a footer strip --\n   the nav icon on a grey key, the name in the title face, a live count, and\n   an arrow in a well that turns into the red key on hover. */\n.ch-hero-cards {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  min-width: 0;\n  /* width:100% is load-bearing: justify-self:end takes the item out of\n     `stretch`, so without it the column shrinks to its content. */\n  width: 100%;\n  /* 470px (was 560, Oct 24 2026: Adrian wanted the column smaller). */\n  max-width: 470px;\n  justify-self: end;\n}\n.ch-hero-cards .ch-raid {\n  grid-column: 1 / -1;\n  max-width: none;\n}\n\n/* LIVE CLOCKS (Dec 21 2026): six glass tiles, three across, time-limited\n   events first. Sizes follow the column (cqi), which runs ~357px at a 1280\n   window to 470px. Grey throughout (Adrian: the red live tile was \"too\n   colorful\"): the ring fills dark grey for the always-on clocks and a\n   lighter grey for an event that is live; one that hasn't started has an\n   empty ring. */\n.ch-hero-cards .ch-raid { display: none; }\n.ch-clocks {\n  grid-column: 1 / -1;\n  container-type: inline-size;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.ch-clock {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  padding: 14px 4px 12px;\n  box-sizing: border-box;\n  text-align: center;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: rgba(17, 18, 21, 0.82);\n  -webkit-backdrop-filter: blur(14px);\n  backdrop-filter: blur(14px);\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 24px 60px -24px rgba(0, 0, 0, 0.8);\n}\n.ch-clock.is-live { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 24px 60px -24px rgba(0, 0, 0, 0.8); }\n.ch-clock-ring {\n  position: relative;\n  flex: none;\n  width: clamp(54px, 16.7cqi, 70px);\n  aspect-ratio: 1;\n  margin-bottom: 3px;\n}\n.ch-clock-ring svg {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n  fill: none;\n  stroke: #0b0c0e;\n  stroke-width: 5;\n}\n.ch-clock-arc {\n  stroke: transparent;\n  stroke-linecap: round;\n  stroke-dasharray: 100;\n  stroke-dashoffset: 100;\n  transition: stroke-dashoffset 0.6s var(--lb-ease);\n}\n.ch-clock.is-running .ch-clock-arc { stroke: #6f747c; }\n.ch-clock.is-live .ch-clock-arc { stroke: #b4b8bf; }\n.ch-clock-pic {\n  position: absolute;\n  inset: 13%;\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n  border-radius: 50%;\n  background: #121317;\n  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.6);\n}\n.ch-clock-pic img { width: 88%; height: 88%; object-fit: contain; }\n.ch-clock-name,\n.ch-clock-when {\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ch-clock-name {\n  font: 800 clamp(10.5px, 2.75cqi, 11.5px)/1.1 'Oxanium', sans-serif;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  color: #eff2f5;\n}\n.ch-clock-time {\n  font: 800 clamp(14px, 4.1cqi, 17px)/1 'Oxanium', monospace;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  color: #c8cbcd;\n}\n.ch-clock.is-near .ch-clock-time { color: #eff2f5; }\n.ch-clock.is-live .ch-clock-time { color: #fff; }\n.ch-clock-step {\n  font: 700 9.5px/1 'Oxanium', sans-serif;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #8b9099;\n}\n.ch-clock.is-live .ch-clock-step { color: #c8cbcd; }\n.ch-clock-when {\n  margin-top: auto;\n  font: 500 clamp(10px, 2.75cqi, 10.5px)/1.2 'Sora', sans-serif;\n  color: #8b9099;\n}\n@media (prefers-reduced-motion: reduce) {\n  .ch-clock-arc { transition: none; }\n}\n\n/* NARROW DESKTOP / TABLET -------------------------------------------- */\n/* Two columns need real room, and the viewport width isn't the space\n   available: the sidebar takes ~245px of it, so a 1000px window leaves the\n   hero only ~755px. That fits two columns only by squeezing both -- the\n   buttons wrap onto separate lines and the cards shrink. Staying stacked\n   until 1150px (the same threshold the page's old side art used for the\n   same \"is there actually room\" reason) keeps both at full size. */\n@media (max-width: 1150px) {\n  /* Stacking begins at this width, but the height:auto fix for that was only\n     ever applied at max-width:970px below. Between 971-1150px the hero kept\n     the desktop height:75vh while its content switched to a single tall\n     column (headline + paragraph + buttons + stats + four cards) -- more\n     content than 75vh of most laptop/tablet screens holds, and\n     .hero-section's overflow:hidden silently cropped the top of it instead\n     of erroring, which is what made this easy to miss. */\n  .hero-section {\n    min-height: 0;\n    max-height: none;\n    height: auto;\n  }\n\n  .ch-hero {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 32px;\n  }\n  /* Stacked: only the raid clock stays (the bottom nav / menus carry\n     Layouts and Armies), under the copy at the copy's width. */\n  .ch-hero-cards {\n    display: block;\n    max-width: 520px;\n    justify-self: start;\n  }\n  .ch-hero-cards .ch-raid { display: block; }\n  .ch-clocks { display: none; }\n}\n\n/* MOBILE / TABLET ---------------------------------------------------- */\n/* Compact poster (Oct 24 2026, Adrian: \"compress it\"; was a full-screen\n   poster with the King in the middle). The banner is only as tall as its\n   content now: headline + one line of copy on the left with the King peeking\n   in from the right beside them, then the tag search, then the raid clock as\n   one strip. No kicker (the secondary bar already says Clash of Clans) and no\n   Capital Hall / day bars -- the countdown carries the raid on its own. */\n@media (max-width: 970px) {\n  /* Undoes the base 200px letterbox (declared twice, base + mobile). */\n  .hero-section {\n    min-height: 0;\n    max-height: none;\n    margin-top: 0;\n    height: auto;\n  }\n\n  /* The art is a box on the banner's top-right, not the whole banner: the\n     King (~47% across the file) lands in its middle, so he stands to the right\n     of the headline. The mask fades the box's left and bottom edges into the\n     page dark, so there is no seam where the picture stops. */\n  .hero-video {\n    inset: 0 0 auto auto;\n    width: 66%;\n    height: 330px;\n    margin-top: 0;\n    object-position: 38% 18%;\n    filter: brightness(0.9) saturate(1.05);\n    /* King = the focal point (Adrian, Oct 27 2026): zoom in on him, which\n       pushes the Builder's face up and out; the overlay darkens what's left. */\n    transform: translate(3%, -8%) scale(1.45);\n    transform-origin: 60% 56%;\n    -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 38%), linear-gradient(to bottom, #000 62%, transparent 100%);\n    -webkit-mask-composite: source-in;\n            mask-image: linear-gradient(to right, transparent 0%, #000 38%), linear-gradient(to bottom, #000 62%, transparent 100%);\n            mask-composite: intersect;\n  }\n\n  /* No min-height: the banner hugs its content. Layers: dark on the left\n     behind the headline, clear on the King's side, solid page dark from the\n     search down so the bar and clock sit on a calm ground. */\n  .hero-overlay {\n    align-items: stretch;\n    justify-content: flex-start;\n    /* 50px clears the secondary top bar over the banner's top edge. */\n    padding: 50px 5% 20px;\n    min-height: 0;\n    background:\n      linear-gradient(to bottom, rgba(10,10,11,0.85) 0, rgba(10,10,11,0.45) 80px, rgba(10,10,11,0) 140px),\n      radial-gradient(ellipse 34% 150px at 76% 165px, rgba(10,10,11,0) 55%, rgba(10,10,11,0.55) 100%),\n      linear-gradient(to right, rgba(10,10,11,0.9) 0%, rgba(10,10,11,0.6) 46%, rgba(10,10,11,0) 74%),\n      linear-gradient(to bottom, rgba(10,10,11,0) 200px, rgba(10,10,11,0.9) 280px, #0c0c0d 330px);\n  }\n\n  /* Warm light on the King's spot (moves with .hero-video). */\n  .hero-overlay::before {\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 330px;\n    background: radial-gradient(ellipse 30% 36% at 76% 50%,\n      rgba(255, 190, 110, 0.28) 0%,\n      rgba(255, 190, 110, 0) 70%);\n    animation: none;\n    opacity: 1;\n  }\n\n  .ch-hero {\n    display: flex;\n    flex-direction: column;\n    align-items: stretch;\n    gap: 14px;\n    margin: 0;\n  }\n  .ch-hero-left {\n    display: flex;\n    flex-direction: column;\n    container-type: inline-size; /* the title's cqi size below */\n  }\n\n  .ch-kicker { display: none; }\n\n  /* Left ~60%: the King has the rest. */\n  /* Max 3 lines (Adrian, Oct 27 2026): \"STOP COPYING\", the widest line, is\n     ~10.4em in Orbitron, so the size follows the column to keep it on one. */\n  .ch-title {\n    max-width: 84%;\n    font-size: min(36px, calc(84cqi / 10.4 + 2px)); /* +2px Nov 1 2026 (Adrian) */\n    line-height: 1;\n    letter-spacing: -0.5px;\n    margin: 6px 0 10px;\n  }\n  /* Solid white here. The desktop shine is a moving gradient clipped to\n     the letters; paused or under reduced motion it rests on its grey end,\n     which left the headline dimmer than the stat numbers below it. */\n  .ch-title-line {\n    animation: none;\n    background: none;\n    color: #f4f5f7;\n  }\n  /* No red glow: over warm art it blurred the letters into the background.\n     A dark shadow gives the red line its edge instead. */\n  .ch-title em {\n    animation: none;\n    color: #d64545;\n    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);\n  }\n\n  .ch-desc {\n    max-width: 80%; /* 3 lines max down to 320px */\n    font-size: 12px;\n    line-height: 1.5;\n    margin: 0;\n    color: #c3c7cd;\n    text-wrap: pretty;\n  }\n\n\n  /* RAID CLOCK STRIP: medal + name on the left, the four wells on the right,\n     one row. The \"Live\" chip gives way to the state line turning red. */\n  .ch-hero-cards { max-width: none; }\n  .ch-raid {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    max-width: none;\n    padding: 10px 10px 10px 12px;\n    /* It sits on the banner's solid dark foot here: the glass blurred nothing\n       and cost the phone a blur pass every scroll frame. */\n    -webkit-backdrop-filter: none;\n    backdrop-filter: none;\n  }\n  .ch-raid-hall,\n  .ch-raid-chip,\n  .ch-raid.is-live .ch-raid-chip,\n  .ch-raid-foot { display: none; }\n  .ch-raid-head { flex: 1; min-width: 0; margin: 0; gap: 10px; }\n  .ch-raid-medal { width: 34px; height: 34px; }\n  .ch-raid-medal img { width: 22px; }\n  .ch-raid-t { font-size: 14px; white-space: nowrap; }\n  .ch-raid-state { font-size: 8.5px; letter-spacing: 1.4px; white-space: nowrap; }\n  .ch-raid.is-live .ch-raid-state { color: var(--lb-red-text); }\n  .ch-raid-clock { flex: none; grid-template-columns: repeat(4, 42px); gap: 4px; }\n  .ch-raid-u { padding: 7px 0 6px; gap: 4px; }\n  .ch-raid-u::after { top: 40%; }\n  .ch-raid-u b { font-size: 17px; letter-spacing: 0; }\n  .ch-raid-u small { font-size: 7px; letter-spacing: 1px; }\n}\n/* Small phones: the wells drop under the name instead of squeezing it. */\n@media (max-width: 400px) {\n  .ch-raid { flex-wrap: wrap; }\n  .ch-raid-clock { flex: 1 1 100%; grid-template-columns: repeat(4, minmax(0, 1fr)); }\n}\n";

const CSS1 = "\n\n.layouts-army-container { display: flex;}\n\n\n/*reddddd*/\n/* No texture. Two soft light sources on a near-black base -- a wide\n   neutral glow at the top centre (the section reads as lit from the hero\n   above it) and a whisper of the #c23b3b accent at the very top edge so\n   the seam feels intentional. Both fade out well before the cards, so the\n   base screenshots on the tiles are the only busy thing in view. */\n.layouts-box {\n  position: relative;\n  z-index: 3;\n  width: 100%;\n  /* No min-height (was 1200px): it padded the section with ~700px of\n     empty space under the Clash tools grid once Sites we use was removed. */\n  /* No border of its own: the .ch-ticker band directly above carries the\n     seam (its own top and bottom hairlines). The two top glows below still\n     make the section read as lit from above. */\n  background-color: #0a0a0b;\n  background-image:\n    url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='0.5' intercept='-0.215'/%3E%3CfeFuncG type='linear' slope='0.5' intercept='-0.215'/%3E%3CfeFuncB type='linear' slope='0.5' intercept='-0.215'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\"),                /* film grain, see .coc-content */\n    radial-gradient(120% 520px at 50% 0%, rgba(194, 59, 59, 0.07), transparent 60%),\n    radial-gradient(90% 700px at 50% 0%, rgba(255, 255, 255, 0.035), transparent 70%),\n    linear-gradient(180deg, #0d0d0f 0%, #0a0a0b 40%, #08080a 100%);\n  background-repeat: repeat, no-repeat, no-repeat, no-repeat;   /* the grain tiles; the glows don't */\n  background-size: 220px 220px, auto, auto, auto;\n  /* Was 120px -- with nothing placed in it, that read as dead space before\n     the feature banner rather than a deliberate gap. Trimmed to pair with\n     the banner's own top fade (.cl-feature-scrim) instead of doing all the\n     separating work alone. */\n  padding-bottom: 0;\n}\n/* Ported from /web-resources/'s .layouts-title-box system\n   (hwr-css.css ~line 2779) instead of this page's own centered version --\n   left-aligned, a flex column instead of a centered block. No divider\n   (the line + red stub under the subtitle were removed, Oct 2026). This page's four .layouts-title-box instances all have\n   plain text directly inside .layouts-title (no icon, no wrapping <span>)\n   so the gradient clip below is applied straight to .layouts-title itself\n   rather than requiring the child-span markup HWR's version uses -- same\n   look, no markup changes needed at any of the four call sites. */\n/* First heading under the seam ticker. 84 + the box's own 12px padding\n   puts the title text 96px below the band, matching the ~96px between the\n   hero's proof row and the band above it at a standard desktop height.\n   That top figure is not fixed -- the hero is a min-height:80vh box with\n   centred content, so its leftover height splits above and below -- but\n   96 is what a 1080p window lands on, and the two only drift apart on\n   unusually tall or short screens. */\n.layouts-box > .layouts-title-box:first-child {\n  margin-top: 68px;\n}\n/* One rhythm for every section heading on this page (Oct 2026): 56px from\n   the section above, 20px to its own cards (10px on phones). Two classes so\n   it beats coc-cards.css's .tools-title-box, which loads after this. */\n.layouts-box > .layouts-title-box {\n  margin-top: 68px;\n  margin-bottom: 20px;\n}\n.layouts-title-box {\n  /* page-column side insets (--coc-side) -- shared with .layouts-list /\n     .guides-list / .ct-grid below and with the hero, so all stay lined up. */\n  margin: 50px var(--coc-side) 20px var(--coc-side);\n  border-radius: 0;\n  padding: 12px 0;\n  text-align: left;\n  background: transparent;\n  border-bottom: none;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n/* Quiet \"View more\" link, right end of a heading, sitting on the divider. */\n.ltb-more {\n  position: absolute;\n  right: 0;\n  bottom: 12px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font: 500 12px/1 'Sora', sans-serif;\n  color: #7a7d82;\n  text-decoration: none;\n  transition: color 0.2s;\n}\n.ltb-more svg {\n  width: 13px;\n  height: 13px;\n  transition: transform 0.2s;\n}\n.ltb-more:hover,\n.ltb-more:focus-visible {\n  color: #fff;\n}\n.layouts-title-box:has(.ltb-more) .layouts-subtitle {\n  padding-right: 92px; /* keeps a wrapping subtitle clear of the link */\n}\n.ltb-more:hover svg {\n  transform: translateX(2px);\n}\n/* Popular Articles: the title is a link (keeps the gradient -- the parent's\n   background-clip paints through it), and the ‹ › pair sits at the right\n   end with \"View all\" just left of it. Phones hide the pair (they swipe). */\n.layouts-title a {\n  color: inherit;\n  font: inherit; /* a site-wide link rule sets Oxanium */\n  letter-spacing: inherit;\n  text-decoration: none;\n}\n.layouts-title a:hover,\n.layouts-title a:focus-visible {\n  text-decoration: underline;\n  text-decoration-color: #c23b3b;\n  text-underline-offset: 6px;\n}\n.layouts-title-box .art-nav {\n  position: absolute;\n  right: 0;\n  bottom: 8px;\n}\n.layouts-title-box:has(.art-nav) .ltb-more {\n  right: 98px;\n}\n.layouts-title-box:has(.art-nav) .layouts-subtitle {\n  padding-right: 190px;\n}\n.art-track,\n.art-pager {\n  --art-side: var(--coc-side, 5%);\n}\n@media (max-width: 970px) {\n  .layouts-title-box:has(.art-nav) .ltb-more {\n    right: 0;\n  }\n  .layouts-title-box:has(.art-nav) .layouts-subtitle {\n    padding-right: 92px;\n  }\n}\n.layouts-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  /* Matched to /web-resources/'s .layouts-title exactly (was\n     clamp(16px, 2vw, 22px) here) -- one clamp covers both ends since the\n     2vw middle term is what makes it shrink on its own toward mobile,\n     there's no separate mobile override on either page. */\n  font-size: calc(clamp(19px, 2.2vw, 30px) + 2px);\n  font-weight: 900;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n  font-family: 'Orbitron Title', sans-serif;\n  background: linear-gradient(90deg, #ffffff, #c0c9d4);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n.layouts-subtitle {\n  font-family: 'Sora', sans-serif;\n  font-size: 12px;\n  font-weight: 400;\n  color: #7a7d82;\n  letter-spacing: 0.2px;\n  text-transform: none;\n  margin-top: 0;\n}\n@media (max-width: 970px) {\n  .layouts-box > .layouts-title-box:first-child {\n    margin-top: 44px;\n  }\n  .layouts-box > .layouts-title-box {\n    margin-top: 44px;\n    margin-bottom: 12px;\n    gap: 8px;\n  }\n  .layouts-title-box {\n    margin-left: 5%;\n    margin-right: 5%;\n    margin-top: 80px;\n  }\n  .layouts-subtitle {\n    font-size: 11px;\n  }\n}\n\n/* LOBBY SECTION HEADS (Oct 2026) -------------------------------------\n   Statement heading with a red last phrase, like the hero's \"DON'T WORK.\"\n   Used by the Town Hall section and the Articles band; .lob-more is the\n   \"see all\" link. font-family is set on every text element: the page's\n   `* { oxanium }` reset beats inheritance.\n   .lob-head, .lob-title, .lob-go and the Articles band (.as-band) live in\n   coc-hub-menus.css \"CLASH GUIDES BAND\": the TH layouts / army pages show\n   the same band. Only the lobby-only pieces stay here. */\n.lob-head--first { padding-top: 80px; }\n.lob-head-text {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  max-width: 760px;\n  min-width: 0;\n}\n.lob-sub,\n.lob-sub span {\n  margin: 0;\n  font-family: 'Sora', sans-serif;\n  line-height: 1.6;\n  color: #a3a7ae;\n}\n/* font-family inherit: the page's `* { oxanium }` reset beats inheritance. */\n.lob-sub strong {\n  font-family: inherit;\n  font-weight: 600;\n  color: #e6e8ec;\n}\n.lob-more {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-family: 'Sora', sans-serif;\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n  color: #e6e8ec;\n  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;\n}\n.lob-more span { font-family: inherit; }\n.lob-more:hover { border-color: var(--lb-edge); background: var(--lb-raise-hover); color: #fff; }\n.lob-more svg {\n  width: 15px;\n  height: 15px;\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.lob-more:hover svg { transform: translateX(3px); }\n.lob-more:focus-visible { outline: 2px solid #c23b3b; outline-offset: 4px; }\n\n@media (max-width: 970px) {\n  /* TH18 is a small two-per-row card on phones: its \"Latest\" tag moves to\n     the top-right corner, clear of the Town Hall icon. */\n  .layouts-list .th-card .th-tag {\n    top: 6px;\n    right: 6px;\n    left: auto;\n    padding: 2px 6px;\n    font-size: 8px;\n  }\n  .lob-head-text { gap: 8px; }\n  .lob-head--first { padding-top: 56px; }\n  .lob-sub-more { display: none; }\n}\n\n\n";

const CSS2 = "\n.ch-ticker {\n  position: relative;\n  z-index: 3;\n  box-sizing: border-box;\n  height: 36px;\n  margin-top: 0;\n  border-top: 1px solid rgba(255, 255, 255, 0.07);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.07);\n  background: #0e0e10;\n}\n/* The ticker sits after the banner at every width (Oct 20: phones had it\n   above). On phones the hero carries the 38px that clears the secondary bar\n   overlapping .coc-main (see the 970px block below). */\n.hero-section { order: -1; }\n\n/* The mask lives here, not on .ch-ticker -- on the band it would fade the\n   borders and background at the ends too, not just the text. */\n.ch-ticker-viewport {\n  overflow: hidden;\n  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%);\n          mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%);\n}\n\n.ch-ticker-track {\n  display: flex;\n  width: max-content;\n  /* Negative delay starts the loop a third of the way in, so the first\n     item is never sitting under the left-edge fade on load looking cut\n     off. Both sets are identical, so where it starts is invisible. */\n  animation: ch-ticker 130s linear infinite;\n  animation-delay: -24s;\n  will-change: transform;\n  backface-visibility: hidden;\n}\n\n/* Pause on hover -- but only where hover is a real thing. On touch, :hover\n   sticks after a tap, which froze the band until the next tap somewhere\n   else. */\n@media (hover: hover) {\n  .ch-ticker:hover .ch-ticker-track { animation-play-state: paused; }\n}\n\n.ch-ticker-set {\n  display: flex;\n  align-items: center;\n  padding: 12px 0;\n}\n\n/* Same dot as the hero kicker, held still -- pulsing dozens of them would\n   turn the band into a light show. */\n.ch-ticker-set span {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  margin-right: 40px;\n  font-family: 'Oxanium', sans-serif;\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1;\n  letter-spacing: 1.2px;\n  text-transform: uppercase;\n  color: #a3a7ae;\n  white-space: nowrap;\n}\n\n.ch-ticker-set span::before {\n  content: \"\";\n  flex-shrink: 0;\n  width: 5px;\n  height: 5px;\n  border-radius: 0;\n  background: #4a4e55;\n}\n/* Event name brighter than its timer (Oct 12: was all one 9.5px grey). */\n.ch-ticker-set span b,\n.ch-ticker-set span em {\n  font: inherit;\n  color: inherit;\n}\n.ch-ticker-set span b { color: #e6e8ec; }\n\n/* translate3d, not translateX: forces the track onto its own compositor\n   layer for the whole run, so the text is rasterised once and slid, not\n   re-painted at fractional positions every frame (the \"shimmer\" a long\n   marquee gets otherwise). -50% of the track is exactly one set. */\n@keyframes ch-ticker {\n  from { transform: translate3d(0, 0, 0); }\n  to   { transform: translate3d(-50%, 0, 0); }\n}\n\n/* Phones: same strip under the banner, as on desktop (Oct 20). Fixed\n   height so the hero can subtract it and land the ticker right on the\n   bottom nav on load (see .hero-overlay's min-height in the 970px block). */\n@media (max-width: 970px) {\n  :root { --ch-ticker-h: 34px; }\n  .ch-ticker { height: var(--ch-ticker-h); margin-top: 0; display: flex; align-items: center; }\n  .hero-section { margin-top: 32px; }\n  .ch-ticker-viewport { flex: 1; min-width: 0; }\n  .ch-ticker-set { padding: 0; }\n  .ch-ticker-set span { font-size: 9px; letter-spacing: 1px; margin-right: 28px; }\n}\n/* Hero -> Town Halls seam (the ticker used to sit here). */\n.layouts-box { border-top: 1px solid rgba(255, 255, 255, 0.07); }\n\n@media (prefers-reduced-motion: reduce) {\n  .ch-ticker-track { animation: none; }\n}\n";

const CSS3 = "\n    /* TH8 filler is phones-only; the picker's display:flex would show it. */\n    @media (min-width: 971px) { .th-pick .layouts-list .th-card.th-card--soon, .th-pick .th-card .th-tag { display: none; } }\n    /* TOWN HALL PICKER (>=1200px). Placed after coc-cards.css on purpose, so\n       equal-specificity rules here win over the grid's. The rail is quiet --\n       solid rows, colour icon, name, count, arrow -- so the big preview is\n       the only picture (Oct 2026: art-backed rows made the two fight).\n       Below 1200px none of this applies: laptops get the card grid, phones\n       their two-per-row art cards. */\n    .pk-view { display: none; }\n    .pk-view {\n      border: 2px solid var(--lb-edge);\n      border-radius: var(--lb-r);\n      background-color: var(--lb-box);\n      box-shadow: var(--lb-shadow);\n    }\n    .th-pick { margin-bottom: 80px; }\n    .th-pick .layouts-list { margin-top: 0; }\n    @media (max-width: 970px) { .th-pick { margin-bottom: 56px; } }\n    @media (min-width: 1200px) {\n      .th-pick {\n        display: grid;\n        grid-template-columns: 348px minmax(0, 1fr);\n        gap: 32px;\n        margin: 0 var(--coc-side) 80px;\n      }\n      /* One panel, rows split by hairlines (Oct 12): ten separately boxed\n         rows 4px apart read as a cramped settings list. */\n      .th-pick .layouts-list {\n        display: flex;\n        flex-direction: column;\n        gap: 0;\n        margin: 0;\n        background: #121317;\n        overflow: hidden;\n      }\n      .th-pick .th-card,\n      .th-pick .th-card.th-card--wide,\n      .th-pick .th-card:not(.th-card--wide) {\n        grid-column: auto;\n        aspect-ratio: auto;\n        min-height: 0;\n        flex: 1 0 52px;\n        height: auto;\n        flex-direction: row;\n        align-items: center;\n        padding: 0 18px 0 14px;\n        border: 0;\n        background: transparent;\n        transition: background 0.15s ease;\n      }\n      .th-pick .th-card + .th-card { border-top: 1px solid rgba(255, 255, 255, 0.06); }\n      .th-pick .th-card .th-bg,\n      .th-pick .th-card::after { display: none; }\n      .th-pick .th-card:hover {\n        transform: none;\n        background: #17181c;\n      }\n      .th-pick .th-card.is-on { background: #202127; }\n      .th-pick .th-card.is-on .th-name { color: #fff; }\n      .th-pick .th-card .th-foot,\n      .th-pick .th-card.th-card--wide .th-foot,\n      .th-pick .th-card:not(.th-card--wide) .th-foot { flex: 1; min-width: 0; gap: 12px; }\n      .th-pick .th-card .th-icon,\n      .th-pick .th-card.th-card--wide .th-icon,\n      .th-pick .th-card:not(.th-card--wide) .th-icon { width: 30px; height: 30px; filter: none; }\n      .th-pick .th-card:hover .th-icon { transform: none; }\n      /* One line: \"Town Hall 18  [Latest]\" ...... \"21 layouts  >\" */\n      .th-pick .th-card .th-meta {\n        flex: 1;\n        flex-direction: row;\n        align-items: center;\n        gap: 10px;\n        text-shadow: none;\n      }\n      .th-pick .th-card .th-label { display: none; }\n      .th-pick .th-card .th-name,\n      .th-pick .th-card.th-card--wide .th-name,\n      .th-pick .th-card:not(.th-card--wide) .th-name {\n        display: inline-flex;\n        align-items: center;\n        gap: 8px;\n        flex: 1;\n        margin: 0;\n        font-family: 'Sora', sans-serif;\n        font-size: calc(15px + 2px);\n        font-weight: 600;\n        letter-spacing: 0;\n        color: #c9ccd2;\n      }\n      .th-pick .th-card .th-name::before { content: 'Town Hall '; white-space: pre; margin-right: -8px; }\n      /* No \"Latest\" on desktop (Adrian, Oct 27 2026). */\n      .th-pick .th-card .th-tag { display: none; }\n      .th-pick .th-card .th-count,\n      .th-pick .th-card.th-card--wide .th-count,\n      .th-pick .th-card:not(.th-card--wide) .th-count {\n        gap: 10px;\n        font-size: 12.5px;\n        color: #6f747c;\n      }\n      .th-pick .th-card .th-arrow,\n      .th-pick .th-card:not(.th-card--wide) .th-arrow { width: 15px; height: 15px; color: #8b9098; }\n      .th-pick .th-card:hover .th-count,\n      .th-pick .th-card.is-on .th-count { color: #c9ccd2; }\n      .th-pick .th-card:hover .th-arrow,\n      .th-pick .th-card.is-on .th-arrow { color: #fff; }\n\n      /* The preview: every TH's art stacked, .is-on fades in. scale 1.08 from\n         the bottom edge hides the game's blue/white top bar (screenshots). */\n      /* Art on top, title + actions on a solid strip under it (Oct 12):\n         over the busy base screenshot they needed a heavy fade. */\n      .pk-view {\n        display: flex;\n        flex-direction: column;\n        position: relative;\n        min-height: 0;\n        overflow: hidden;\n        background: #121317;\n      }\n      .pk-shots { position: relative; flex: 1; min-height: 0; overflow: hidden; }\n      .pk-shots img {\n        position: absolute;\n        inset: 0;\n        width: 100%;\n        height: 100%;\n        object-fit: cover;\n        transform: scale(1.08);\n        transform-origin: 50% 100%;\n        opacity: 0;\n        transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);\n      }\n      .pk-shots img.is-on { opacity: 1; }\n      .pk-info {\n        display: flex;\n        flex-wrap: wrap;\n        align-items: center;\n        justify-content: space-between;\n        gap: 16px 24px;\n        padding: 16px 20px 16px 22px;\n      }\n      .pk-info {\n        border: 0;\n        border-radius: var(--lb-r);\n        background-color: rgba(0, 0, 0, 0.25);\n        box-shadow: var(--lb-ring-well);\n      }\n      .pk-id { display: flex; align-items: center; gap: 16px; min-width: 0; }\n      .pk-id img {\n        flex: none;\n        width: 44px;\n        height: 44px;\n        object-fit: contain;\n        filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.7));\n      }\n      .pk-id > div { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\n      .pk-title {\n        font-family: 'Sora', sans-serif;\n        font-size: calc(18px + 2px);\n        font-weight: 700;\n        color: #f2f3f5;\n      }\n      .pk-cc {\n        font-family: 'Sora', sans-serif;\n        font-size: 13.5px;\n        color: #c9ccd2;\n      }\n      .pk-cc b { font-family: inherit; font-weight: 600; color: #f2f3f5; }\n      .pk-cc:empty { display: none; }\n      .pk-actions {\n        --pk-control-bg: linear-gradient(180deg, #26282e, #1b1c21);\n        --pk-control-hover-bg: linear-gradient(180deg, #31343b, #24262b);\n        --pk-control-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 10px -4px rgba(0, 0, 0, 0.45);\n        display: flex;\n        align-items: center;\n        gap: 10px;\n      }\n      .pk-all {\n        display: inline-flex;\n        align-items: center;\n        gap: 6px;\n        height: 40px;\n        margin-left: 0;\n        padding: 0 13px;\n        border: 0;\n        border-radius: 0;\n        background: var(--pk-control-bg);\n        box-shadow: var(--pk-control-shadow);\n        font-family: 'Sora', sans-serif;\n        font-size: 13px;\n        font-weight: 600;\n        color: #c9ccd2;\n        text-decoration: none;\n        transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;\n      }\n      .pk-all::after { content: '→'; display: inline-block; transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1); }\n      .pk-all:hover { background: var(--pk-control-hover-bg); color: #eff2f5; }\n      .pk-all:hover::after { transform: translateX(3px); }\n      .pk-all:active { transform: translateY(1px); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45); }\n      .pk-all:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.35); outline-offset: 2px; }\n      .pk-btn,\n      .pk-btn span {\n        font-family: 'Sora', sans-serif;\n        font-size: 14px;\n        font-weight: 600;\n        letter-spacing: 0;\n        text-transform: none;\n      }\n      .pk-btn { height: 46px; padding: 0 20px; }\n      .pk-btn:hover svg { transform: translate(2px, -2px); }\n\n      /* Flame like: the same keycap face as Copy layout, grey outline at\n         rest, ember-filled once lit (th-layouts.css .corner-like). */\n      .pk-like {\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        gap: 7px;\n        min-width: 40px;\n        height: 40px;\n        padding: 0 13px;\n        border: 0;\n        border-radius: 0;\n        background: var(--pk-control-bg);\n        box-shadow: var(--pk-control-shadow);\n        color: #8b9099;\n        font-family: 'Sora', sans-serif;\n        font-size: 13px;\n        font-weight: 600;\n        font-variant-numeric: tabular-nums;\n        cursor: pointer;\n        transition: background 0.15s ease, color 0.15s ease;\n      }\n      .pk-like:hover { background: var(--pk-control-hover-bg); color: #eff2f5; }\n      .pk-like:active { transform: translateY(1px); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45); }\n      .pk-like:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.35); outline-offset: 2px; }\n      .pk-like:disabled { cursor: progress; }\n      .pk-flame {\n        width: 18px;\n        height: 18px;\n        flex: none;\n        fill: none;\n        stroke: currentColor;\n        stroke-width: 1.9;\n        stroke-linecap: round;\n        stroke-linejoin: round;\n        transition: fill 0.15s ease, stroke 0.15s ease;\n      }\n      .pk-like.is-liked { color: #fff; }\n      .pk-like.is-liked .pk-flame {\n        fill: url(#heartActiveFill);\n        stroke: #ffb26b;\n        filter: drop-shadow(0 2px 5px rgba(255, 138, 61, 0.45));\n      }\n      .pk-like.just-liked .pk-flame { animation: pk-like-pop 0.32s cubic-bezier(0.22, 1, 0.36, 1); }\n      @keyframes pk-like-pop { 40% { transform: scale(1.25); } }\n      @media (prefers-reduced-motion: reduce) { .pk-like.just-liked .pk-flame { animation: none; } }\n    }\n    ";

const CSS4 = "\n.lob-swap { display: flex; flex-direction: column; }\n@media (min-width: 971px) {\n  .lob-swap > .clashguide-container { order: 2; }\n  /* the tracker's bottom edge already draws the line the guides band would */\n  .lob-swap + .as-band { border-top: 0; }\n}\n";

const CSS5 = "\n/* FEATURE BANNER (.clashguide-container) ---------------------------------\n   Modelled on Supercell's \"See the latest\" block: a full-bleed photo with\n   a left-side copy column and a tilted landscape phone on the right that\n   runs off the edge. Everything visible is a placeholder for now -- the\n   background photo, the screenshot inside the phone, and both lines of\n   copy -- so the layout can be judged before real content goes in.\n\n   The phone is two layers in a landscape-shaped box: the screenshot sits\n   BEHIND a transparent-screen device frame PNG, so the frame's bezel and\n   rounded screen corners mask it naturally and the screenshot is a plain\n   <img> you can swap. The frame file is portrait, so it lives in an inner\n   wrapper rotated -90deg; the screenshot is placed directly in the\n   landscape box at the frame's screen coordinates (measured from the PNG:\n   left 5% / top 2.5% / 89.21% x 95% of the portrait frame, which after the\n   rotation becomes left 2.5% / top 5.79% / 95% x 89.21% of the box).\n\n   Frame: webmobilefirst.com \"Generic Android device\", free for personal\n   and commercial use, no attribution required. The free file is 380x800;\n   an HD version (1103x2322) is sold on the same page if the edges look\n   soft on a large display. */\n.clashguide-container {\n  position: relative;\n  overflow: hidden;\n  padding: 0;\n  /* Sunken band (Oct 21 2026), the \"Clash guides.\" band's recipe\n     (coc-hub-menus.css .as-band): one step lighter than the page, dark\n     edges top and bottom, a dark lip inside the top. The tools band above\n     no longer fades into it. z-index keeps the light line under the bottom\n     edge from being painted over by the next section. */\n  /* The war on the phone's screen, dimmed behind the band: near-solid under\n     the copy, showing through on the phone's side. Layers sit under the\n     inset lip, so the well's edge stays crisp. */\n  /* Oct 24 2026: the art is recoloured to our red (luminosity over a dark\n     red), so its yellow fire and green grass never show (Adrian). */\n  background:\n    linear-gradient(90deg, #0f1014 0%, rgba(15, 16, 20, 0.95) 38%, rgba(15, 16, 20, 0.78) 100%),\n    url('/clashofclans/tracker-battlefield.webp') 70% 65% / cover no-repeat,\n    #3d1210;\n  background-blend-mode: normal, luminosity, normal;\n  border-top: 2px solid var(--lb-edge);\n  border-bottom: 2px solid var(--lb-edge);\n  /* Raised top (Nov 2 2026, Adrian): the box's light line under the top edge, not the well's dark lip. */\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 -10px 24px -12px rgba(0, 0, 0, 0.85);\n  z-index: 1;\n}\n\n/* Landscape box. Wider than its column on purpose -- the reference runs\n   the phone off the right edge, and .clashguide-container's overflow:hidden\n   is what crops it there. The tilt is a light 3D turn plus a few degrees\n   of roll; transform-origin toward the left keeps the near edge anchored\n   beside the copy. */\n/* left pushes the box further into the section's right edge -- with\n   overflow:hidden on .clashguide-container, that's what crops the phone\n   down to ~60-70% visible instead of the ~95% it was showing before. */\n/* Flat, not tilted. The 3D turn made the frame edge hard to read against\n   a busy background; straight-on it is a clean rectangle sitting in front\n   of the art, and the shadow does the lifting. */\n.cl-phone {\n  position: relative;\n  /* Fully on screen (Oct 2026): it used to run off the right edge, but now\n     the screen shows live search results that can't be cropped. */\n  left: 0;\n  width: 112%;\n  aspect-ratio: 800 / 380;\n  filter: drop-shadow(0 30px 40px rgba(0, 0, 0, 0.55));\n}\n\n/* Placement measured from phone-frame.png's alpha channel: its screen\n   opening (portrait) runs x 17-360 of 380, y 17-782 of 800, which after\n   the -90deg turn is left 2.13% / top 5.0% / 95.75% x 90.53% of this\n   box. The old numbers (2.5% / 5.79% / 95% x 89.21%) sat ~1.5px inside\n   that opening on every side, so the section background showed through\n   as a thin gap all round. Each edge here runs ~0.4% past the opening,\n   under the opaque bezel, so there's no hairline even with anti-aliasing. */\n.cl-phone-screen {\n  position: absolute;\n  z-index: 1;\n  left: 1.7%;\n  top: 4.5%;\n  width: 96.6%;\n  height: 91.4%;\n  overflow: hidden;\n  background: #141519;\n  /* The section centres its copy on phones; the phone UI never is. */\n  text-align: left;\n}\n.cl-phone-shot {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.cl-phone-screen.is-results .cl-phone-shot { opacity: 0; transform: scale(0.98); }\n\n/* WAR CARD (v2, Oct 24 2026 -- Adrian: a still picture instead of the panning\n   war map; no green or yellow, our red/black/iron). The phone shows Ascendere's\n   war as one card: a top bar (war kind, state chip, \"Open clan\"), the face\n   (both badges and names, the score with a red star, the clock in raid-clock\n   wells), then each side's #1 player on a raised plate. Ground = the tracker's\n   battlefield art recoloured red by a luminosity blend, our half lit warm,\n   theirs left cold. Nothing animates. Script: \"WAR CARD\" below.\n   Sizes are in cqw (1cqw = 1% of the screen's width: ~5.7px desktop, ~4.2px\n   phones), so the card scales with the phone. The screen is 44.9cqw tall. */\n.cl-phone-screen { container-type: inline-size; }\n.cl-phone-war {\n  position: relative;\n  overflow: hidden;\n  background: #0d0b0b;\n  color: #fff;\n  text-decoration: none;\n}\n.cl-phone-war:focus-visible { outline: 2px solid #f2f3f5; outline-offset: -4px; }\n.wc {\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  display: flex;\n  flex-direction: column;\n}\n/* /coc/'s `* { Oxanium }` reset beats inheritance: every text element is set. */\n.wc,\n.wc * { font-family: 'Oxanium', sans-serif; }\n.wc::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  background:\n    radial-gradient(55% 80% at 17% 52%, rgba(194, 59, 59, 0.42), transparent 72%),\n    radial-gradient(55% 80% at 83% 52%, rgba(150, 156, 166, 0.1), transparent 72%),\n    linear-gradient(180deg, rgba(7, 7, 8, 0.5), rgba(7, 7, 8, 0.15) 45%, rgba(7, 7, 8, 0.9)),\n    linear-gradient(90deg, rgba(7, 7, 8, 0.2), rgba(7, 7, 8, 0.55) 100%),\n    url('/clashofclans/tracker-battlefield.webp') 50% 62% / cover no-repeat,\n    #3d1210;\n  background-blend-mode: normal, normal, normal, normal, luminosity, normal;\n}\n/* The front line: one red slash down the middle, behind the score. */\n.wc.is-war::after {\n  content: '';\n  position: absolute;\n  z-index: -1;\n  left: 50%;\n  top: -12%;\n  bottom: -12%;\n  width: 0.3cqw;\n  background: linear-gradient(transparent, rgba(232, 106, 106, 0.5) 25%, rgba(232, 106, 106, 0.5) 75%, transparent);\n  box-shadow: 0 0 2.4cqw 0.4cqw rgba(194, 59, 59, 0.45);\n  transform: rotate(14deg);\n}\n.wc-load,\n.wc-note {\n  margin: auto;\n  font: 800 2.4cqw/1.3 'Oxanium', sans-serif;\n  color: #c9ccd2;\n  text-align: center;\n}\n\n/* TOP BAR */\n.wc-top {\n  flex: none;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n  align-items: center;\n  gap: 2cqw;\n  height: 7.4cqw;\n  padding: 0 3.6cqw;\n  border-bottom: 0.35cqw solid #060708;\n  background: rgba(6, 7, 8, 0.74);\n  box-shadow: 0 0.25cqw 0 rgba(255, 255, 255, 0.05);\n}\n.wc .wc-k,\n.wc .wc-open,\n.wc .wc-chip,\n.wc .wc-when,\n.wc .wc-u small,\n.wc .wc-clan small,\n.wc .wc-mvp small,\n.wc .wc-result {\n  font-family: 'Sora', sans-serif;\n  font-weight: 800;\n  letter-spacing: 0.28cqw;\n  text-transform: uppercase;\n}\n.wc-k { overflow: hidden; font-size: 2cqw; line-height: 1; color: #8b9099; white-space: nowrap; text-overflow: ellipsis; }\n.wc-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.8cqw;\n  padding: 0.85cqw 1.4cqw 0.8cqw;\n  border: 0.3cqw solid var(--lb-edge);\n  border-radius: 0.7cqw;\n  background: var(--lb-well);\n  box-shadow: inset 0 0.4cqw 0 rgba(0, 0, 0, 0.35);\n  font-size: 2cqw;\n  line-height: 1;\n  color: #c9ccd2;\n  white-space: nowrap;\n}\n.wc-chip.is-red {\n  border-color: var(--lb-red-edge);\n  background: var(--lb-red);\n  box-shadow: inset 0 0.2cqw 0 rgba(255, 255, 255, 0.28), inset 0 -0.45cqw 0 rgba(0, 0, 0, 0.28);\n  color: #fff;\n}\n.wc-chip.is-red::before { content: ''; width: 0.9cqw; height: 0.9cqw; background: #fff; }\n.wc-open {\n  justify-self: end;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6cqw;\n  font-size: 2cqw;\n  line-height: 1;\n  color: #c9ccd2;\n  white-space: nowrap;\n  transition: color 0.15s ease;\n}\n.wc-open svg { width: 2.2cqw; height: 2.2cqw; transition: transform 0.2s var(--lb-ease); }\n.cl-phone-war:hover .wc-open { color: #fff; }\n.cl-phone-war:hover .wc-open svg { transform: translateX(0.4cqw); }\n\n/* FACE: our clan | score + clock | theirs */\n.wc-face {\n  flex: 1;\n  min-height: 0;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n  align-items: center;\n  gap: 2cqw;\n  padding: 1.4cqw 3.6cqw 0;\n}\n.wc-clan {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.9cqw;\n  min-width: 0;\n  text-align: center;\n}\n.wc-clan img {\n  width: 11.5cqw;\n  height: 11.5cqw;\n  object-fit: contain;\n  filter: drop-shadow(0 1cqw 1.2cqw rgba(0, 0, 0, 0.65));\n}\n.wc-clan.is-us img { filter: drop-shadow(0 0 2.6cqw rgba(232, 106, 106, 0.5)) drop-shadow(0 1cqw 1.2cqw rgba(0, 0, 0, 0.65)); }\n.wc-clan b {\n  max-width: 100%;\n  overflow: hidden;\n  font-size: 2.6cqw;\n  font-weight: 900;\n  line-height: 1.1;\n  letter-spacing: 0.1cqw;\n  text-overflow: ellipsis;\n  text-transform: uppercase;\n  white-space: nowrap;\n  color: #fff;\n  text-shadow: 0 0.4cqw 1cqw rgba(0, 0, 0, 0.7);\n}\n.wc-clan small { font-size: 1.75cqw; line-height: 1; color: #9aa0a8; }\n.wc-clan.is-us small { color: var(--lb-red-text); }\n\n.wc-mid { display: flex; flex-direction: column; align-items: center; gap: 1.2cqw; }\n.wc-score,\n.wc-vs {\n  display: flex;\n  align-items: center;\n  gap: 1.3cqw;\n  font-size: 8cqw;\n  font-weight: 900;\n  line-height: 0.9;\n  letter-spacing: -0.2cqw;\n  font-variant-numeric: tabular-nums;\n  color: #fff;\n  text-shadow: 0 0.6cqw 1.8cqw rgba(0, 0, 0, 0.7);\n}\n.wc-score .is-them { color: #b9bdc4; }\n.wc-score svg {\n  width: 4.2cqw;\n  height: 4.2cqw;\n  fill: var(--lb-red-text);\n  filter: drop-shadow(0 0 1.4cqw rgba(232, 106, 106, 0.65));\n}\n.wc-vs { font-size: 6.4cqw; letter-spacing: 0.4cqw; }\n.wc-when { margin-bottom: -0.2cqw; font-size: 1.6cqw; line-height: 1; color: #8b9099; }\n/* The raid clock's wells (hero .ch-raid-u), minutes only: it's a still card. */\n.wc-clock { display: flex; gap: 0.8cqw; }\n.wc-u {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.6cqw;\n  min-width: 6.6cqw;\n  padding: 0.9cqw 0.8cqw 0.8cqw;\n  overflow: hidden;\n  border: 0.3cqw solid var(--lb-edge);\n  border-radius: 0.8cqw;\n  background: rgba(18, 19, 23, 0.9);\n  box-shadow: inset 0 0.5cqw 0 rgba(0, 0, 0, 0.35);\n}\n.wc-u b { font-size: 2.8cqw; font-weight: 900; line-height: 1; font-variant-numeric: tabular-nums; color: #fff; }\n.wc-u small { font-size: 1.35cqw; line-height: 1; color: #6f747c; }\n.wc-result {\n  padding: 1cqw 1.8cqw 0.9cqw;\n  border: 0.3cqw solid var(--lb-edge);\n  border-radius: 0.8cqw;\n  background: var(--lb-well);\n  box-shadow: inset 0 0.4cqw 0 rgba(0, 0, 0, 0.35);\n  font-size: 1.9cqw;\n  line-height: 1;\n  color: #c9ccd2;\n}\n.wc-result.is-win {\n  border-color: var(--lb-red-edge);\n  background: var(--lb-red);\n  box-shadow: inset 0 0.2cqw 0 rgba(255, 255, 255, 0.28), inset 0 -0.45cqw 0 rgba(0, 0, 0, 0.28);\n  color: #fff;\n}\n\n/* EACH SIDE'S #1: a raised plate under its clan. */\n.wc-mvps {\n  flex: none;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 13cqw;\n  padding: 1.6cqw 3.6cqw 2.8cqw;\n}\n.wc-mvp {\n  display: flex;\n  align-items: center;\n  gap: 1.2cqw;\n  min-width: 0;\n  height: 8.4cqw;\n  box-sizing: border-box;\n  padding: 0 1.8cqw 0 1cqw;\n  border: 0.3cqw solid var(--lb-edge);\n  border-radius: 0.9cqw;\n  background: rgba(20, 21, 24, 0.9);\n  box-shadow: inset 0 0 0 0.15cqw rgba(255, 255, 255, 0.06), inset 0 0.2cqw 0 rgba(255, 255, 255, 0.09), 0 1cqw 2cqw -1cqw rgba(0, 0, 0, 0.85);\n}\n.wc-mvp.is-them { flex-direction: row-reverse; padding: 0 1cqw 0 1.8cqw; text-align: right; }\n.wc-mvp.is-us { box-shadow: inset 0.5cqw 0 0 var(--lb-red), inset 0 0.2cqw 0 rgba(255, 255, 255, 0.09), 0 1cqw 2cqw -1cqw rgba(0, 0, 0, 0.85); }\n.wc-mvp img { flex: none; width: 6cqw; height: 6cqw; object-fit: contain; filter: drop-shadow(0 0.4cqw 0.4cqw rgba(0, 0, 0, 0.5)); }\n.wc-mvp > span { flex: 1; display: flex; flex-direction: column; gap: 0.8cqw; min-width: 0; }\n.wc-mvp small { font-size: 1.55cqw; line-height: 1; color: #8b9099; }\n.wc-mvp.is-us small { color: var(--lb-red-text); }\n.wc-mvp b { overflow: hidden; font-size: 2.2cqw; font-weight: 800; line-height: 1.1; text-overflow: ellipsis; white-space: nowrap; color: #fff; }\n.wc-mvp em { flex: none; display: inline-flex; align-items: center; gap: 0.4cqw; font-size: 2.6cqw; font-style: normal; font-weight: 900; color: #fff; }\n.wc-mvp em svg { width: 2.2cqw; height: 2.2cqw; fill: var(--lb-red-text); }\n.wc-th { flex: none; width: 6cqw; font-size: 1.6cqw; font-style: normal; font-weight: 900; text-align: center; color: #c9ccd2; }\n\n/* NO WAR: the clan alone -- badge, name, its record in wells, top member. */\n.wc-face--solo {\n  grid-template-columns: auto minmax(0, auto);\n  justify-content: center;\n  gap: 3cqw;\n}\n.wc-face--solo .wc-clan img { width: 14cqw; height: 14cqw; }\n.wc-solo { display: flex; flex-direction: column; align-items: flex-start; gap: 1.2cqw; min-width: 0; }\n.wc-solo > b { font-size: 3.6cqw; font-weight: 900; line-height: 1; text-transform: uppercase; color: #fff; }\n.wc-solo > small { font: 800 1.75cqw/1 'Sora', sans-serif; letter-spacing: 0.28cqw; text-transform: uppercase; color: #9aa0a8; }\n.wc-solo .wc-clock { margin-top: 0.6cqw; }\n.wc-solo .wc-u { min-width: 11cqw; }\n.wc-mvps--solo { grid-template-columns: minmax(0, 46cqw); justify-content: center; }\n.wc-note small { display: block; margin-top: 1cqw; font: 800 1.8cqw/1 'Sora', sans-serif; letter-spacing: 0.28cqw; text-transform: uppercase; color: #8b9099; }\n\n/* Results panel: fills the screen and scrolls on its own. The frame PNG\n   above it has pointer-events:none, so wheel and touch reach this. */\n.cl-phone-results {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  background: #141519;\n  animation: cl-results-in 0.3s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.cl-phone-results[hidden] { display: none; }\n@keyframes cl-results-in {\n  from { opacity: 0; transform: translateY(8px); }\n  to   { opacity: 1; transform: none; }\n}\n.cl-phone-bar {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 9px 16px 8px 18px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.07);\n  font-family: 'Sora', sans-serif;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 1.3px;\n  text-transform: uppercase;\n  color: #8b9098;\n}\n.cl-phone-bar span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.cl-phone-bar button {\n  flex-shrink: 0;\n  padding: 4px 10px;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  border-radius: 0;\n  background: transparent;\n  color: #e6e8ec;\n  font: inherit;\n  cursor: pointer;\n}\n.cl-phone-bar button:hover { border-color: rgba(255, 255, 255, 0.3); }\n.cl-phone-list {\n  flex: 1;\n  min-height: 0;\n  margin: 0;\n  padding: 4px 0;\n  list-style: none;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: #3a3d44 transparent;\n}\n.cl-result {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 16px 8px 18px;\n  color: #e6e8ec;\n  text-decoration: none;\n  transition: background 0.15s ease;\n}\n.cl-result:hover,\n.cl-result:focus-visible { background: rgba(255, 255, 255, 0.05); outline: none; }\n.cl-result img {\n  flex-shrink: 0;\n  width: 38px;\n  height: 38px;\n  object-fit: contain;\n}\n.cl-result-th {\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  border-radius: 0;\n  background: #1f2126;\n  font-family: 'Sora', sans-serif;\n  font-size: 11px;\n  font-weight: 800;\n  color: #8b9098;\n}\n.cl-result-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.cl-result-main b {\n  font-family: 'Sora', sans-serif;\n  font-size: 14px;\n  font-weight: 700;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.cl-result-main span,\n.cl-result-meta span {\n  font-family: 'Sora', sans-serif;\n  font-size: 11.5px;\n  color: #8b9098;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.cl-result-meta {\n  flex-shrink: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n  text-align: right;\n}\n.cl-result-meta b {\n  font-family: 'Sora', sans-serif;\n  font-size: 13px;\n  font-weight: 800;\n}\n.cl-result-arrow { flex-shrink: 0; width: 12px; height: 12px; color: #6d7178; }\n/* Clan rows (Oct 24 2026): no link of their own, two grey keys on the right --\n   Tracker (the clan's page) and Show (its war on this phone; \"Showing\" =\n   sunk in, it's already on). Hairlines between rows. */\n.cl-phone-list > li + li { border-top: 1px solid rgba(255, 255, 255, 0.05); }\n.cl-result--clan { padding-top: 10px; padding-bottom: 10px; }\n.cl-result--clan img { width: 36px; height: 36px; }\n.cl-result-keys { flex-shrink: 0; display: flex; gap: 6px; }\n.cl-rkey {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 32px;\n  box-sizing: border-box;\n  padding: 0 11px 1px;\n  border: 2px solid var(--lb-edge);\n  border-radius: 5px;\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n  font: 600 12px/1 'Sora', sans-serif;\n  color: #e6e8ec;\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 0.15s ease;\n}\n.cl-rkey:hover { background: var(--lb-raise-hover); }\n.cl-rkey:active { transform: translateY(1px); box-shadow: var(--lb-btn-down); }\n.cl-rkey:focus-visible { outline: 2px solid #f2f3f5; outline-offset: 2px; }\n.cl-rkey svg { flex-shrink: 0; width: 13px; height: 13px; }\n.cl-rkey--show { justify-content: center; min-width: 96px; } /* Show / Showing keep one width */\n.cl-rkey--show[aria-pressed='true'] {\n  background: var(--lb-well);\n  box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.35);\n  color: #9aa0a8;\n}\n@media (max-width: 520px) {\n  .cl-result--clan { gap: 10px; padding-left: 12px; padding-right: 10px; }\n  .cl-result--clan img { width: 30px; height: 30px; }\n  /* Tracker shrinks to its arrow (its aria-label still names it). */\n  .cl-result-keys .cl-rkey:first-child { gap: 0; padding: 0 8px 1px; font-size: 0; }\n  .cl-rkey { padding: 0 9px 1px; }\n  .cl-rkey--show { min-width: 88px; }\n}\n.cl-phone-note {\n  padding: 18px;\n  font-family: 'Sora', sans-serif;\n  font-size: 13px;\n  line-height: 1.5;\n  color: #a3a7ae;\n}\n\n/* Portrait-shaped wrapper for the portrait frame PNG, rotated to lie\n   across the landscape box. Its width is the box's height (380/800 of the\n   box width) and aspect-ratio gives it the box's width as its height, so\n   after the quarter turn it covers the box exactly. */\n.cl-phone-portrait {\n  position: absolute;\n  z-index: 2;\n  left: 50%;\n  top: 50%;\n  width: calc(100% * 380 / 800);\n  aspect-ratio: 380 / 800;\n  transform: translate(-50%, -50%) rotate(-90deg);\n  pointer-events: none;\n}\n\n.cl-phone-frame {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n\n";

const CSS6 = "\n/* LIVE EVENTS + FAQ SPACING -- their look is in coc-clan-clock.css\n   (shared with every TH layouts / army / tools page); only this page's\n   placement is here. Same --coc-side / 5% side insets as the other sections.\n   - FAQ (.qa): the last section before the Live band; its 112px bottom\n     padding (ONE SPACING RHYTHM below) leaves room for the Warden's head.\n   - Band: --coc-side on desktop already matches; phones get this page's 5%\n     instead of the TH pages' 16px so it lines up with the FAQ above. */\n/* Clash tools -> tracker promo: the grid's 56 margin + the box's 64 padding\n   made a 120 gap. Now 88 on desktop, 64 on phones. */\n.coc-content .tc-grid{ margin-bottom:24px; }\n@media (max-width:970px){\n  .coc-content .tc-grid{ margin-bottom:0; }\n  .cc-section.t18-band{ padding-left:5%; padding-right:5%; }\n  .t18-band .t18-band-art{ right:calc(5% + 12px); }\n}\n";

const CSS7 = "\n/* KEYCAP BUTTONS (Oct 2026, his pick): the Town Hall preview buttons and\n   the tracker's Track + Clan/Player switch use the TH\n   layouts/army pages' buttons (th-layouts.css: .layout-link = \"COPY\n   LAYOUT\", the TH chips' selected key). Values copied from th-layouts.css's\n   --key-* tokens -- keep the two in step. (The hero's two stay red +\n   outlined, his call.) Placed after the picker and tracker styles so it\n   wins over them. */\n.ch-btn.pk-btn {\n  border: 0;\n  border-radius: 0;\n  background: linear-gradient(180deg, #26282e, #1b1c21);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 10px -4px rgba(0, 0, 0, 0.45);\n  color: #c9ccd2;\n  -webkit-backdrop-filter: none;\n          backdrop-filter: none;\n}\n.ch-btn.pk-btn:hover {\n  background: linear-gradient(180deg, #31343b, #24262b);\n  color: #eff2f5;\n}\n.ch-btn.pk-btn:active {\n  transform: translateY(1px);\n  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);\n}\n.ch-btn.pk-btn:focus-visible {\n  outline: 2px solid rgba(255, 255, 255, 0.35);\n  outline-offset: 2px;\n}\n/* Copy layout (Oct 12, his pick): the one red keycap in the preview strip,\n   Sora sentence case like the rest of the block. Hover goes darker, not\n   lighter -- white on a lighter red fell under 4.5:1. */\n.ch-btn.pk-btn {\n  height: 40px;\n  padding: 0 20px;\n  background: linear-gradient(180deg, #c94040, #b23333);\n  color: #fff;\n  font-family: 'Sora', sans-serif;\n  font-size: 14px;\n  font-weight: 600;\n  letter-spacing: 0;\n  text-transform: none;\n}\n.ch-btn.pk-btn:hover { background: linear-gradient(180deg, #b83939, #9e2d2d); color: #fff; }\n\n/* Keep the featured-base actions together as one small control dock. The\n   raised grey keys match the TH cards; Copy layout carries the CoC red. */\n.pk-actions {\n  gap: 6px;\n  padding: 5px;\n  border: 1px solid rgba(255, 255, 255, 0.07);\n  border-radius: var(--lb-r);\n  background: rgba(8, 9, 11, 0.42);\n  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.38);\n}\n.pk-actions .pk-like,\n.pk-actions .pk-all {\n  height: 40px;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-raise);\n  box-shadow: var(--lb-ring-btn);\n  color: #c9ccd2;\n  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;\n}\n.pk-actions .pk-like:hover,\n.pk-actions .pk-all:hover {\n  border-color: var(--lb-edge);\n  background: var(--lb-raise-hover);\n  color: #fff;\n}\n.pk-actions .pk-like:focus-visible,\n.pk-actions .pk-all:focus-visible,\n.pk-actions .pk-btn:focus-visible {\n  outline: 2px solid var(--lb-red-text);\n  outline-offset: 2px;\n}\n.pk-actions .ch-btn.pk-btn {\n  height: 40px;\n  border: 2px solid var(--lb-red-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-red);\n  box-shadow: var(--lb-ring-red);\n  color: #fff;\n}\n.pk-actions .ch-btn.pk-btn:hover {\n  border-color: var(--lb-red-edge);\n  background: var(--lb-red-hover);\n  color: #fff;\n}\n/* FEATURED TOWN HALLS, RAISED (Oct 24 2026, Adrian: \"the boxes don't feel\n   like they belong to the page\", phones most of all). Layout untouched; every\n   piece now wears the site's recipes (11layout.css --lb-*):\n   - phones / laptops: each Town Hall is a key (2px edge, light ring, darker\n     bottom ledge) that presses in on tap; the art dims behind the label;\n     TH8 \"Coming soon\" sits sunken (a well) because it isn't a button yet.\n   - desktop >=1200px: the rail is one sunken well, its rows flat until the\n     picked one rises as the grey key (CoC's tab rule); the preview is one\n     raised box with the art on top and its title + actions as the footer.\n   After the picker + keycap styles on purpose, so equal selectors win. */\n.layouts-list .th-card {\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background-color: var(--lb-box);\n  box-shadow: var(--lb-btn), 0 10px 22px -14px rgba(0, 0, 0, 0.85);\n}\n.layouts-list .th-card:hover {\n  border-color: var(--lb-edge);\n  box-shadow: var(--lb-btn), 0 16px 28px -14px rgba(0, 0, 0, 0.9);\n}\n.layouts-list .th-card .th-tag {\n  padding: 4px 8px 3px;\n  border: 2px solid var(--lb-red-edge);\n  border-radius: 4px;\n  background: var(--lb-red);\n  box-shadow: var(--lb-btn-red);\n}\n@media (max-width: 970px) {\n  .layouts-list .th-card:not(.th-card--feat) .th-bg {\n    filter: brightness(0.62) saturate(0.95);\n  }\n  .layouts-list .th-card:not(.th-card--feat)::after {\n    background: linear-gradient(90deg, rgba(14, 15, 18, 0.94) 0%, rgba(14, 15, 18, 0.7) 55%, rgba(14, 15, 18, 0.35) 100%);\n  }\n  .layouts-list .th-card:not(.th-card--feat):active,\n  .layouts-list .th-card.th-card--feat:active {\n    transform: translateY(1px);\n    border-color: var(--lb-edge);\n    box-shadow: var(--lb-btn-down);\n  }\n  .layouts-list .th-card:not(.th-card--feat) .th-name {\n    font-weight: 900;\n    letter-spacing: 0.2px;\n  }\n  .layouts-list .th-card:not(.th-card--feat) .th-count {\n    color: #9aa0a8;\n  }\n  .layouts-list .th-card.th-card--soon {\n    background: var(--lb-well);\n    box-shadow: var(--lb-ring-well);\n  }\n  .layouts-list .th-card.th-card--soon:active {\n    transform: none;\n    box-shadow: var(--lb-ring-well);\n  }\n}\n@media (min-width: 1200px) {\n  /* Sunken (Nov 12 2026, Adrian): the tool cards' well -- darker than the section, shadow inside the top edge,\n     a faint light line under the bottom one -- so the picked row (the grey key) sits up out of it. */\n  .th-pick .layouts-list {\n    gap: 4px;\n    padding: 6px;\n    border: 2px solid var(--lb-edge);\n    border-radius: var(--lb-r);\n    background: #0d0e11;\n    box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.4), inset 0 14px 22px -14px rgba(0, 0, 0, 0.7), 0 1px 0 rgba(255, 255, 255, 0.05);\n  }\n  .th-pick .th-card + .th-card { border-top: 0; }\n  .th-pick .th-card,\n  .th-pick .th-card.th-card--wide,\n  .th-pick .th-card:not(.th-card--wide) {\n    flex: 1 0 44px;\n    padding: 0 14px 0 10px;\n    border: 2px solid transparent;\n    border-radius: var(--lb-r);\n    background: transparent;\n    box-shadow: none;\n    transition: background-color 0.15s ease, box-shadow 0.15s ease;\n  }\n  .th-pick .th-card:hover {\n    border-color: transparent;\n    background: rgba(255, 255, 255, 0.035);\n    box-shadow: none;\n  }\n  .th-pick .th-card.is-on {\n    border-color: var(--lb-edge);\n    background: var(--lb-raise);\n    box-shadow: var(--lb-btn);\n  }\n  .th-pick .th-card .th-name,\n  .th-pick .th-card.th-card--wide .th-name,\n  .th-pick .th-card:not(.th-card--wide) .th-name {\n    font-family: 'Oxanium', sans-serif; font-style: normal; /* Oxanium on the desktop picker (Nov 1 2026, Adrian); phones keep Orbitron Title */\n    font-size: calc(15px + 2px);\n    font-weight: 800;\n  }\n  .th-pick .th-card:has(.th-tag) .th-name::after {\n    padding: 3px 7px 2px;\n    border: 2px solid var(--lb-red-edge);\n    border-radius: 4px;\n    box-shadow: var(--lb-btn-red);\n    font-family: 'Sora', sans-serif;\n    font-size: 9px;\n    font-weight: 800;\n    letter-spacing: 1.2px;\n  }\n  .pk-view {\n    border: 2px solid var(--lb-edge);\n    border-radius: var(--lb-r);\n    background: var(--lb-box);\n    box-shadow: var(--lb-shadow);\n  }\n  .pk-shots { border-bottom: 2px solid var(--lb-edge); }\n  .pk-info {\n    padding: 14px 16px 14px 18px;\n    border-radius: 0;\n    background: transparent;\n    box-shadow: none;\n  }\n  .pk-title {\n    font-family: 'Oxanium', sans-serif; font-style: normal;\n    font-weight: 800;\n    letter-spacing: 0;\n  }\n  .pk-actions {\n    gap: 8px;\n    padding: 0;\n    border: 0;\n    background: none;\n    box-shadow: none;\n  }\n}\n\n/* PARCHROME TOOLS BAND (Oct 2026: the art that was behind the tracker).\n   Keep the photo as a subdued backdrop for the grouped tool directory.\n   The scrim fades the band into the page. */\n.pt-band {\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  padding: 80px 0;\n}\n.pt-band-bg {\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center;\n  /* Keep the game art as atmosphere behind the content, not a second focal\n     point competing with the tools. */\n  filter: brightness(0.26) saturate(0.7);\n}\n.pt-band::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  background:\n    linear-gradient(to bottom, #0a0a0b 0%, rgba(10, 10, 11, 0) 22%),\n    linear-gradient(to right, rgba(6, 8, 12, 0.9) 0%, rgba(6, 8, 12, 0.82) 40%, rgba(6, 8, 12, 0.72) 75%, rgba(6, 8, 12, 0.68) 100%);\n  pointer-events: none;\n}\n\n/* The cards themselves live in /tool-cards.css; the band only places the grid. */\n.pt-band .ptc-wrap { margin: 0 var(--coc-side); }\n.pt-band .lob-sub { color: #b5b8c0; }\n\n/* Keep the collection link visible without turning it into another red tile. */\n.pt-band .lob-more {\n  min-height: 42px;\n  box-sizing: border-box;\n  padding: 0 13px;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.pt-band .lob-more:focus-visible { outline: 2px solid #c23b3b; outline-offset: 3px; }\n.pt-band .lob-more svg { width: 16px; height: 16px; }\n@media (max-width: 970px) {\n  .pt-band::after {\n    background:\n      linear-gradient(to bottom, #0a0a0b 0%, rgba(10, 10, 11, 0) 18%),\n      linear-gradient(rgba(6, 8, 12, 0.72), rgba(6, 8, 12, 0.72));\n  }\n  .pt-band .ptc-wrap { margin: 0 5%; }\n  .pt-band .lob-more {\n    min-height: 40px;\n    font-size: 12px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .pt-band .lob-more { transition: none; }\n}\n\n/* TRACKER (v4, Oct 24 2026 -- Adrian: the search is the focal point, the\n   phone a still card of Ascendere's war, nothing else moving; the \"On every\n   clan page\" tiles, the plate over the phone, the legend and the radar went).\n   Copy, console and phone are three grid items:\n   - desktop >=1341px: copy over the console on the left, the phone beside them;\n   - narrower: copy, console, phone -- search results open in the phone, so it\n     sits right under the field.\n   Nov 12 2026 (Adrian: \"messy, you don't know which the focal point is\"): the PHONE leads, the copy + search\n   on the left are read second. The console lost its box, red tint, red pool of light and drop shadow, and\n   Scout is the grey key (CoC search keys are grey); the phone keeps the section's only red glow. */\n.cl-feature-inner {\n  position: relative;\n  z-index: 1;\n  display: grid;\n  grid-template-columns: minmax(0, 440px) minmax(0, 1fr);\n  grid-template-rows: 1fr auto auto 1fr;\n  grid-template-areas:\n    '. device'\n    'copy device'\n    'track device'\n    '. device';\n  column-gap: clamp(40px, 5vw, 72px);\n  margin: 0 var(--coc-side);\n  padding: 104px 0;\n  /* .lb-kicker's colours (coc-lobby.css only sets them on .hm / .gt). */\n  --lb-red-hi: #e05252;\n  --lb-muted: #9aa0a8;\n}\n.cl-feature-copy { grid-area: copy; min-width: 0; }\n.cl-feature-title {\n  margin: 0 0 12px;\n  font-family: 'Orbitron Title', sans-serif;\n  font-weight: 900;\n  line-height: 1.1;\n  letter-spacing: -0.5px;\n  text-transform: uppercase;\n  color: #f2f3f5;\n}\n/* Same white Orbitron as the line: /coc/'s `* { Oxanium }` reset beats inheritance. */\n.cl-feature-title em {\n  font-family: 'Orbitron Title', sans-serif; font-weight: 900;\n  color: inherit;\n}\n.cl-feature-text {\n  max-width: 440px;\n  margin: 0;\n  font-family: 'Sora', sans-serif;\n  line-height: 1.6;\n  color: #a3a7ae;\n}\n\n/* SEARCH CONSOLE: plain controls on the section, no box of its own (the phone is the focal point). */\n.cl-track {\n  grid-area: track;\n  position: relative;\n  min-width: 0;\n  margin-top: 28px;\n}\n.cl-track-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 12px;\n}\n.cl-track-modes {\n  display: inline-flex;\n  gap: 2px;\n  padding: 3px;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-well);\n  box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.35);\n}\n.cl-track-modes button {\n  min-width: 84px;\n  padding: 7px 16px;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: #8b9099;\n  font-family: 'Sora', sans-serif;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.cl-track-modes button:hover { background: #17181d; color: #c9ccd2; }\n.cl-track-modes button[aria-checked='true'] {\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n  color: #fff;\n}\n.cl-track-modes button[aria-checked='true']:hover { background: var(--lb-raise-hover); }\n\n.cl-track-bar {\n  display: flex;\n  align-items: center;\n  height: 56px;\n  box-sizing: border-box;\n  padding: 6px 6px 6px 16px;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-well);\n  box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.35);\n  transition: box-shadow 0.2s var(--lb-ease);\n}\n.cl-track-bar:focus-within { box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.35), 0 0 0 2px var(--lb-red-text); }\n.cl-track-icon { flex: none; width: 19px; height: 19px; color: #6d7178; }\n.cl-track.is-clan .cl-track-hash { display: none; }\n.cl-track-hash {\n  margin-left: 10px;\n  color: #6d7178;\n  font-family: 'Sora', sans-serif;\n  font-size: 17px;\n  font-weight: 500;\n}\n/* 16px+: iOS Safari zooms into any smaller input on tap. */\n.cl-track-bar input {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  padding: 0 10px;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: #f2f3f5;\n  caret-color: #d64545;\n  font-family: 'Sora', sans-serif;\n  font-size: 17px;\n  font-weight: 500;\n}\n.cl-track:not(.is-clan) .cl-track-bar input { padding-left: 2px; letter-spacing: 0.5px; text-transform: uppercase; }\n.cl-track-bar input::placeholder { color: #6d7178; font-weight: 400; letter-spacing: 0; text-transform: none; }\n.cl-track-go {\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  height: 40px;\n  padding: 0 16px;\n  border: 2px solid var(--lb-edge);\n  border-radius: var(--lb-r);\n  background: var(--lb-raise);\n  box-shadow: var(--lb-btn);\n  color: #e6e8ec;\n  font-family: 'Sora', sans-serif;\n  font-size: 15px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 0.15s ease, transform 0.1s ease;\n}\n.cl-track-go svg { width: 16px; height: 16px; transition: transform 0.2s var(--lb-ease); }\n.cl-track-go:hover { background: #343642; color: #fff; }\n.cl-track-go:hover svg { transform: translateX(2px); }\n.cl-track-go:active { transform: translateY(1px); box-shadow: var(--lb-btn-down); }\n.cl-track-go[aria-busy='true'] { opacity: 0.7; pointer-events: none; }\n\n/* Help on the left, the example on the right; an error replaces both. */\n.cl-track-hint {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 4px 12px;\n  margin: 12px 2px 0;\n  font-family: 'Sora', sans-serif;\n  font-size: 12.5px;\n  line-height: 1.5;\n  color: #8b9098;\n}\n.cl-track-hint.is-error { color: #f0a3a3; }\n.cl-track-try {\n  flex: none;\n  padding: 0;\n  border: 0;\n  background: none;\n  color: #e6e8ec;\n  font: inherit;\n  font-weight: 600;\n  text-decoration: underline;\n  text-decoration-color: rgba(255, 255, 255, 0.3);\n  text-underline-offset: 3px;\n  cursor: pointer;\n}\n.cl-track-try:hover { text-decoration-color: #c23b3b; }\n\n.cl-track-modes button:focus-visible,\n.cl-track-go:focus-visible,\n.cl-track-try:focus-visible,\n.cl-phone-bar button:focus-visible {\n  outline: 2px solid #f2f3f5;\n  outline-offset: 2px;\n}\n\n/* PHONE: centred in its column, full column width, a red glow pooled under it\n   as if the war on its screen lit the table (kept inside the section's\n   padding, whose overflow:hidden would cut the blur in a hard line). One\n   quiet caption under it says whose war it is. */\n.cl-feature-device {\n  grid-area: device;\n  position: relative;\n  isolation: isolate;\n  align-self: center;\n  min-width: 0;\n}\n.cl-phone { left: 0; width: 100%; margin: 0; }\n/* Desktop: the phone takes part of the right margin, so it reads bigger than the console. */\n@media (min-width: 1341px) and (max-width: 1439px) {\n  .cl-feature-inner { grid-template-columns: minmax(0, 400px) minmax(0, 1fr); }\n}\n@media (min-width: 1341px) {\n  .cl-feature-device { width: calc(100% + var(--coc-side) * 0.6); max-width: 700px; justify-self: center; }\n}\n.cl-feature-device::before {\n  content: '';\n  position: absolute;\n  left: 4%;\n  right: 4%;\n  top: 25%;\n  bottom: 2%;\n  z-index: -1;\n  background: radial-gradient(closest-side, rgba(194, 59, 59, 0.32), rgba(194, 59, 59, 0.12) 55%, rgba(194, 59, 59, 0));\n  filter: blur(26px);\n  pointer-events: none;\n}\n.cl-stage-cap {\n  margin: 18px 0 0;\n  font: 500 12.5px/1.5 'Sora', sans-serif;\n  color: #8b9098;\n  text-align: center;\n}\n.cl-stage-cap b { font-weight: 700; color: #e6e8ec; }\n.cl-stage-cap b::before {\n  content: '';\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  margin-right: 8px;\n  vertical-align: 2px;\n  background: #e05252;\n  box-shadow: 0 0 0 3px rgba(224, 82, 82, 0.18);\n}\n\n/* Stacks below 1340: next to the desktop sidebar two columns leave the\n   phone too small to read (~300px at 1200). */\n@media (max-width: 1340px) {\n  .cl-feature-inner {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-rows: none;\n    grid-template-areas: 'copy' 'track' 'device';\n  }\n  .clashguide-container {\n    background:\n      linear-gradient(rgba(15, 16, 20, 0.86), rgba(15, 16, 20, 0.86)),\n      url('/clashofclans/tracker-battlefield.webp') 60% 65% / cover no-repeat,\n      #3d1210;\n    background-blend-mode: normal, luminosity, normal;\n  }\n  .cl-track { max-width: 560px; }\n  .cl-feature-device { max-width: 560px; margin-top: 36px; }\n  .cl-phone { max-width: 560px; }\n}\n@media (max-width: 970px) {\n  .cl-feature-inner { margin: 0 5%; padding: 72px 0; }\n  /* Phones (Oct 24 2026, Adrian): shorter -- title, the phone, then the search.\n     No help line (an error still shows in its place). */\n  .cl-feature-inner { grid-template-areas: 'copy' 'device' 'track'; }\n  .cl-feature-device { margin: 8px 0 24px; }\n  .cl-stage-cap { margin-top: 12px; }\n  .cl-track-hint:not(.is-error) { display: none; }\n  .cl-track { margin-top: 0; }\n  .cl-track-modes { flex: 1; display: flex; }\n  .cl-track-modes button { flex: 1; min-width: 0; }\n  .pt-band { padding: 56px 0; }\n}\n@media (max-width: 520px) {\n  .cl-track-bar { height: 56px; padding-left: 12px; }\n  .cl-track-go { height: 40px; padding: 0 14px; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cl-phone-results { animation: none; }\n  .cl-phone-shot, .cl-track-go svg, .wc-open svg { transition: none; }\n}\n";
