// /coc/tools/player-tracker: the page body (and anything it puts after the page, like dialogs), as React markup.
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
            <img className="tb-icon" src="/clashofclans/coctools/legend-league.png" alt="" />
            {' '}
            <div className="tb-copy">
              <h1 className="tb-title" id="pt-title">
                Player{' '}
                <em>tracker</em>
              </h1>
              <p className="tb-desc">Look up any player by tag, or a clan by name or tag.</p>
            </div>
          </div>
        </div>
        {/* PLAYER SEARCH (Oct 2026): a split card under the tool banner --
                   the form on the left, a cut-out character on the right (standing small in the
                   bottom-right corner on phones). A player tag goes
                   to /coc/player/<TAG>, a clan to /coc/clan/<TAG> (or a name
                   search listed in #ptResults); coc-tracker.js checks it. Under
                   the card: the last players / clans opened on this device
                   (localStorage), or three Featured ones before there are any.
                   Styles: coc-tracker.css. */}
        <section className="pt-search" aria-labelledby="pt-search-title">
          <div className="pt-search-main">
            <h2 className="am-title pt-search-title" id="pt-search-title">Find a player or clan</h2>
            <div className="cv-say">
              <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
              <p>
                <b>Villager</b>
                Pick Player or Clan, then type the #tag, Chief. It’s under the name on their profile.
              </p>
            </div>
            <div className="pt-mode" role="radiogroup" aria-label="Search for">
              <button type="button" role="radio" aria-checked="true" data-mode="player">Player</button>
              {' '}
              <button type="button" role="radio" aria-checked="false" data-mode="clan" tabIndex={-1}>Clan</button>
            </div>
            <form className="pt-form" id="ptSearch" role="search" noValidate>
              <label className="pt-sr" htmlFor="ptTag">Player tag</label>
              {' '}
              <div className="pt-field">
                <span className="pt-field-hash" aria-hidden="true">#</span>
                {' '}
                <input id="ptTag" name="tag" type="text" autoComplete="off" autoCapitalize="characters" spellCheck="false" placeholder="Player tag" aria-describedby="ptSearchMsg ptHelp" />
              </div>
              {' '}
              <button type="submit" className="th-soon-btn th-soon-btn--primary">Look up</button>
            </form>
            <p className="pt-msg" id="ptSearchMsg" role="alert" hidden />
            <ul className="pt-results" id="ptResults" aria-label="Clans found" hidden />
            <p className="pt-help" id="ptHelp">Find a tag in game: tap the player’s name to open their profile. The tag is the code under the name.</p>
            <p className="pt-next">Open a clan and press Track this clan to keep its member changes and war attacks.</p>
          </div>
          <div className="pt-search-art" aria-hidden="true">
            <img src="/clashofclans/tracker-search-art.webp" alt="" decoding="async" />
          </div>
        </section>
        <section className="pt-recent" id="ptRecent" aria-labelledby="pt-recent-title" hidden>
          <h2 id="pt-recent-title">Recently viewed</h2>
          <ul />
        </section>
        {/* Lower sections: the clan card and the FAQ, on the page's own flat
                     background (no panel or divider since Oct 2026; the live events moved
                     to the red band above the footer). Styles: .t18-lower in th-layouts.css. */}
        <div className="t18-lower" />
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
