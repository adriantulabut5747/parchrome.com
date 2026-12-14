// /articles/coc/: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <main className="ah">
        <div className="ah-head">
          <div>
            <h1 className="ah-title">Clash of Clans</h1>
            <p className="ah-sub">Written by Parcore, former #1 in the Philippines</p>
          </div>
          {' '}
          <label className="lb-search ah-search" htmlFor="artSearch">
            <input className="lb-search-input" type="search" id="artSearch" placeholder="Search articles" aria-label="Search articles" autoComplete="off" />
            {' '}
            <span className="lb-search-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </span>
          </label>
        </div>
        {/* Rows (and the game filter above) are built from /articles.json by article-cards.js. */}
        <div className="art-feed" data-game="coc" />
        <p className="ah-empty" id="artEmpty" hidden />
      </main>
    </>
  );
}
