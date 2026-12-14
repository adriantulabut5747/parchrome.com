// /coc/tools/legend-tracker: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <div className="coc-content">
        {/* TOOL BANNER -- same block as every Tools page (coc-tools.css).
                Art: clashofclans/tools-header.webp. */}
        <div className="tb">
          <img className="tb-art" src="/clashofclans/tools-header.webp" alt="" decoding="async" fetchPriority="high" />
          {' '}
          <div className="tb-body">
            <a className="tb-back" href="/coc/tools/">
              <span className="tb-back-text">Back to tools</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 16l4-4-4-4M19 12H9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            {' '}
            <img className="tb-icon" src="/icons/legend-tracker.webp" alt="" />
            {' '}
            <div className="tb-copy">
              <h1 className="tb-title">
                Legend{' '}
                <em>tracker</em>
              </h1>
              <p className="tb-desc">Every Legend League attack and defense of the day, with the trophies each one won or lost.</p>
            </div>
          </div>
        </div>
        {/* LEGEND TRACKER (Oct 25 2026): the search, then #lgView -- the
                   world's top 10 + your watch list with no tag, a player's Legend
                   day with ?tag=. Built by coc-legends.js; data from our Worker
                   and ClashKing's public API. Styles: coc-legends.css. */}
        <section className="am lg-find" id="lgFind" aria-labelledby="lgFindTitle">
          <header className="am-head">
            <div>
              <h2 className="am-title" id="lgFindTitle">Track a Legend player</h2>
              <div className="cv-say">
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p>
                  <b>Villager</b>
                  Type a player tag to open their Legend day, Chief. It updates by itself every few minutes.
                </p>
              </div>
            </div>
            <p className="lg-clock" id="lgClock" />
          </header>
          <form className="lb-search lg-search" id="lgForm" role="search" noValidate>
            <span className="lg-hash" aria-hidden="true">#</span>
            {' '}
            <label className="am-vh" htmlFor="lgTag">Player tag</label>
            {' '}
            <input className="lb-search-input" id="lgTag" type="text" autoComplete="off" autoCapitalize="characters" spellCheck="false" placeholder="Player tag" aria-describedby="lgMsg" />
            {' '}
            <button className="lb-search-btn" type="submit" aria-label="Track">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </form>
          <p className="lg-msg" id="lgMsg" role="alert" hidden />
          <div className="lg-quick" id="lgQuick" hidden />
        </section>
        <div id="lgView" />
        {/* Lower sections: the clan card and the FAQ, on the page's own flat
                     background (no panel or divider since Oct 2026; the live events moved
                     to the red band above the footer). Styles: .t18-lower in th-layouts.css. */}
        <div className="t18-lower">
          {/* FAQ: native <details>/<summary> accordion -- no script needed, works
           with the keyboard, and the answers stay in the page text (search
           engines read them). Header uses the same small-caps label as "Live
           events". Written for this guide, Sep 2026. */}
          <section className="t18-faq" aria-labelledby="t18-faq-label">
            <div className="cc-label-row">
              <h2 className="cc-label t18-faq-label" id="t18-faq-label">Frequently asked questions</h2>
            </div>
            <div className="t18-faq-list">
              <details className="t18-faq-item">
                <summary>When does a Legend day reset?</summary>
                <p>Every day at 05:00 UTC (1:00 PM in the Philippines). Each day you get 8 attacks, and your base can be attacked up to 8 times. The clock at the top counts down to the next reset.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Where do the trophies per attack come from?</summary>
                <p>From ClashKing, a free Clash of Clans bot that records Legend League players every few minutes. The game’s own API only shows a player’s trophies right now, not what each attack won or lost. A hit can take a few minutes to show up here.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Why are there no trophies next to some battles?</summary>
                <p>ClashKing only records players it follows. For anyone else we show the game’s own battle log (about the last 50 battles), which has the stars, the destruction and the army, but not the trophies.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Why does the chart show trophies won and lost, not my trophy count?</summary>
                <p>Your trophy count resets when a Legend season ends, and that reset doesn’t show up in the daily totals. Adding up each day’s net is always right, so the chart shows that. Today’s starting count is your trophies now minus today’s net.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Where is my watch list saved?</summary>
                <p>On this device, in your browser. Nothing is sent to us. Clearing your browser data clears the list.</p>
              </details>
            </div>
          </section>
        </div>
      </div>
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
