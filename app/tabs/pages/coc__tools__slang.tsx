// /coc/tools/slang: the page body (and anything it puts after the page, like dialogs), as React markup.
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
            <img className="tb-icon" src="/icons/Book_of_Everything.webp" alt="" />
            {' '}
            <div className="tb-copy">
              <h1 className="tb-title">
                CoC{' '}
                <em>glossary</em>
              </h1>
              <p className="tb-desc">Slang and terms from clan chat and war, and what they mean.</p>
            </div>
          </div>
        </div>
        {/* GUIDE -- one box holding this page's content (the army maker's box
           look). Built by coc-guides.js from its JSON file; the markup here is
           only the frame. */}
        <section className="am gd" id="guide" aria-labelledby="gd-title">
          <header className="am-head">
            <div>
              <h2 className="am-title" id="gd-title">Clash of Clans glossary</h2>
              <div className="cv-say">
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p>
                  <b>Villager</b>
                  Every word you’ll hear in clan chat and war, Chief, and what it means.
                </p>
              </div>
            </div>
          </header>
          <div className="gd-gloss-body">
            <div className="gd-gloss-tools">
              <label className="am-vh" htmlFor="glossSearch">Search terms</label>
              {' '}
              <input className="gd-input" id="glossSearch" type="search" placeholder="Search terms, e.g. Queen Charge" autoComplete="off" spellCheck="false" />
              {' '}
              <div className="gd-chips" id="glossFilters" role="group" aria-label="Filter terms" />
            </div>
            <div id="glossList" data-src="/coc-glossary.json" />
            <p className="gd-empty" id="glossEmpty" hidden>
              No terms match “
              <span id="glossQ" />
              ”.
            </p>
          </div>
        </section>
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
                <summary>Are these official names?</summary>
                <p>No. Most of them are community slang. The game itself doesn’t use them.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Can’t find a term?</summary>
                <p>
                  The search checks both the term and its meaning. If it’s still missing, tell us on our{' '}
                  <b>Discord</b>
                  {' '}and we’ll add it.
                </p>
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
