// /coc/town-hall-17/army: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <div className="coc-content">
        {/* BANNER -- same block as the Tools pages (styles: .tb in th-layouts.css).
                Icon, one-line title, then "Did you know?" (facts in coc-dyk.json).
                #t18Page: "Page 1 of 2" after the title, desktop only; th-layouts.js
                fills it and leaves it hidden when the TH has one page. */}
        <div className="tb">
          <img className="tb-art" src="/clashofclans/tools-header.webp" alt="" decoding="async" fetchPriority="high" />
          {' '}
          <div className="tb-body">
            <img className="tb-icon" src="/clashofclans/th17army/th17-troops.webp" alt="" />
            {' '}
            <div className="tb-copy">
              <div className="tb-head">
                <h1 className="tb-title">
                  TH17{' '}
                  <em>armies</em>
                </h1>
                {' '}
                <span className="tb-page" id="t18Page" hidden />
              </div>
              <div className="t18-dyk" id="t18-dyk" role="button" tabIndex={0} hidden>
                <span className="t18-dyk-label">Did you know?</span>
                {' '}
                <div className="t18-dyk-stage" />
              </div>
            </div>
          </div>
        </div>
        {/* First Layer */}
        <div className="first-layer" data-role="first-layer" />
        {/* Second Layer */}
        <div className="second-layer-container" id="second-layer-container">
          <div className="second-layer" id="second-layer" data-role="second-layer" />
        </div>
        {/* Scroll line for the Town Hall strip (mobile): a full-width hairline
           that doubles as the divider, with a brighter segment showing which
           part of the strip is in view. Driven by th-layouts.js. */}
        <div className="th-rail" id="th-rail" aria-hidden="true">
          <span />
        </div>
        {/* Army grid: empty here -- th-layouts.js builds one card per army
             in th17-army.json (edit that file to add or change an army). */}
        <div className="grid-container" data-armies="/th17-army.json" />
        {/* Page numbers: built by th-layouts.js (Prev / 1 2 / Next, 10 bases a
             page, ?page=2 in the address). Hidden when a TH has one page. */}
        <nav className="pagination-wrap" aria-label="Army pages" hidden>
          <div className="pagination" id="layout-pages" />
        </nav>
        {/* Lower sections: the Clash guides band and the FAQ, on the page's own flat
                     background (no panel or divider since Oct 2026; the live events moved
                     to the red band above the footer). Styles: .t18-lower in th-layouts.css. */}
        <div className="t18-lower">
          {/* Clash guides (Oct 2026): the same band as /coc/'s, every live CoC
         article as a slide, newest first. Markup = coc/index.html's #coc-articles;
         styles in coc-hub-menus.css "CLASH GUIDES BAND" + article-cards.css,
         pulled out to full width by th-layouts.css. */}
          <section className="as-band" id="coc-articles" aria-labelledby="asTitle">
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
          {/* FAQ: native <details>/<summary> accordion -- no script needed, works
           with the keyboard, and the answers stay in the page text (search
           engines read them). Header uses the same small-caps label as "Live
           events". Army answers drafted Sep 2026, for Adrian to review. */}
          <section className="t18-faq" aria-labelledby="t18-faq-label">
            <div className="cc-label-row">
              <h2 className="cc-label t18-faq-label" id="t18-faq-label">Frequently asked questions</h2>
            </div>
            <div className="t18-faq-list">
              <details className="t18-faq-item">
                <summary>How do I copy an army into my game?</summary>
                <p>
                  Tap{' '}
                  <b>Copy Army</b>
                  {' '}under any army. Clash of Clans opens with the troops, spells, heroes and Clan Castle already filled in, so just save it to one of your army slots.
                </p>
              </details>
              <details className="t18-faq-item">
                <summary>Why won’t the Copy Army link open the game?</summary>
                <p>
                  Apps like Discord, Facebook and Messenger open links in their own built-in browser, which can’t launch the game. Tap the{' '}
                  <b>⋮</b>
                  {' '}menu, choose{' '}
                  <b>Open in Chrome</b>
                  {' '}(or your usual browser), then tap Copy Army again.
                </p>
              </details>
              <details className="t18-faq-item">
                <summary>What do the Legend I, II and III badges mean?</summary>
                <p>They mark our three strongest armies right now: Legend I is our top pick, then Legend II and Legend III. It’s our ranking, not the league the army was used in.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Are these armies good for war, CWL and ranked?</summary>
                <p>Yes. Every army here is one we’ve used in war, CWL and ranked battles. Practise a new one in a friendly challenge first, because the same army can fail if the spells and heroes go in at the wrong time.</p>
              </details>
              <details className="t18-faq-item">
                <summary>How do I join Ascendere?</summary>
                <p>
                  Join our{' '}
                  <b>Global Chat</b>
                  {' '}and let us know you’re interested. We’ll reply and set you up with a quick tryout. We pick a base, you attack it, and a clean three-star earns your spot. You’ll need{' '}
                  <b>Town Hall 11</b>
                  {' '}or higher.
                </p>
              </details>
            </div>
          </section>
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

export function Extras() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="heartActiveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd36b" />
            <stop offset=".55" stopColor="#ff8a3d" />
            <stop offset="1" stopColor="#e2531f" />
          </linearGradient>
        </defs>
      </svg>
    </>
  );
}
