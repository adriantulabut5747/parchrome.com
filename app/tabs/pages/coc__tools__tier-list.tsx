// /coc/tools/tier-list: the page body (and anything it puts after the page, like dialogs), as React markup.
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
            <img className="tb-icon" src="/clashofclans/coctools/army-camp.webp" alt="" />
            {' '}
            <div className="tb-copy">
              <h1 className="tb-title">
                CoC{' '}
                <em>tier list</em>
              </h1>
              <p className="tb-desc">Rank every troop or every piece of hero equipment, then share the link or save the picture.</p>
            </div>
          </div>
        </div>
        {/* TIER LIST MAKER (troops + equipment, merged Oct 21 2026) -- the army
                   maker's box look (.am). ?type=equipment picks the list (no type =
                   troops); coc-tierlist.js builds the rows, pool and filter chips from
                   coc-army-data.json or coc-equipment.json, and shows only the
                   [data-mode] blocks for that list. The ranking lives in the address
                   (?r=S:0,7&cat=dark / ?type=equipment&r=S:fireball&hero=2), so the
                   address IS the share link. The two keys under the header switch
                   lists: a page load, after a "clear this board?" check. */}
        <section className="am tl" id="tierlist" aria-labelledby="tl-title">
          <header className="am-head">
            <div>
              <h2 className="am-title" id="tl-title">
                <span data-mode="troops">Troops tier list</span>
                <span data-mode="equipment" hidden>Hero equipment tier list</span>
              </h2>
              <div className="cv-say" data-mode="troops">
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p>
                  <b>Villager</b>
                  Drag a troop into S to F, or tap it and then tap a tier. Tap a tier’s name to rename it.
                </p>
              </div>
              <div className="cv-say" data-mode="equipment" hidden>
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p>
                  <b>Villager</b>
                  Drag a piece into S to D, or tap it and then tap a tier. Tap a tier’s name to rename it.
                </p>
              </div>
            </div>
            <div className="am-head-tools">
              <button type="button" className="am-btn" id="tlEdit" aria-pressed="false">
                <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" />
                </svg>
                {' '}
                <span className="am-btn-text">Edit tiers</span>
              </button>
              {' '}
              <button type="button" className="am-btn am-paste-btn" id="tlImportBtn" aria-expanded="false" aria-controls="tlImport">
                <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 4h6v3H9z" />
                  <path d="M15 5.5h2a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V7A1.5 1.5 0 0 1 7 5.5h2" />
                  <path d="M9 12h6M9 15.5h4" />
                </svg>
                {' '}
                <span className="am-btn-text">Import list</span>
              </button>
            </div>
          </header>
          {/* Load a tier list someone shared (the army maker's Import army
                     field, same classes): hidden until "Import list". */}
          <form className="am-import" id="tlImport" autoComplete="off" hidden>
            <label className="am-vh" htmlFor="tlImportInput">Tier list link</label>
            {' '}
            <input id="tlImportInput" className="am-import-input" type="text" inputMode="url" placeholder="Paste a Parchrome tier list link" spellCheck="false" autoCapitalize="none" />
            {' '}
            <button type="submit" className="am-btn">
              <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              {' '}
              <span className="am-btn-text">Load list</span>
            </button>
          </form>
          <div className="first-layer tl-modes" role="group" aria-label="Rank">
            <button type="button" data-type="troops">Troops</button>
            {' '}
            <button type="button" data-type="equipment">Equipment</button>
          </div>
          <div className="gd-chips tl-heroes" id="tlHeroes" role="group" aria-label="Filter" />
          <div className="tl-board" id="tlBoard">
            <button type="button" className="am-btn tl-add" id="tlAdd">+ Add tier</button>
          </div>
          <div className="tl-pool-head">
            <h3 className="tl-pool-label">
              Unranked{' '}
              <span id="tlLeft" />
            </h3>
            <div className="tl-actions">
              {/* Icons: the army maker's (.am-ico). */}
              {' '}
              <button type="button" className="am-btn" id="tlReset">
                <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 2.64-6.36L3 8.27" />
                  <path d="M3 3v5.27h5.27" />
                </svg>
                {' '}
                <span className="am-btn-text">Reset</span>
              </button>
              {' '}
              <button type="button" className="am-btn" id="tlCopy">
                <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                {' '}
                <span className="am-btn-text">Copy link</span>
              </button>
              {' '}
              <button type="button" className="am-btn am-btn-main" id="tlPng">
                <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                </svg>
                {' '}
                <span className="am-btn-text">Download image</span>
              </button>
            </div>
          </div>
          <div className="tl-pool tl-zone" id="tlPool" data-tier="" />
          <p className="am-toast" id="tlToast" role="status" aria-live="polite" />
        </section>
        {/* Lower sections: the clan card and the FAQ, on the page's own flat
                     background (no panel or divider since Oct 2026; the live events moved
                     to the red band above the footer). Styles: .t18-lower in th-layouts.css. */}
        <div className="t18-lower">
          {/* FAQ: native <details>/<summary> accordion -- no script needed, works
           with the keyboard, and the answers stay in the page text (search
           engines read them). Header uses the same small-caps label as "Live
           events". Written for this guide, Sep 2026. */}
          {/* More on troops: the article (an .art-next card, greyed
                     "Coming soon" until articles.json says live) and the two tools
                     with real troops data (.tc-card, as on the Tools page). */}
          <section className="tl-more" aria-labelledby="tl-more-label" data-mode="troops">
            <div className="cc-label-row">
              <h2 className="cc-label" id="tl-more-label">More on troops</h2>
            </div>
            <div className="art-next" data-article="troop-tier-list" data-label="Our tier list" />
            <div className="tc-grid">
              <a className="tc-card" href="/coc/tools/army-maker">
                <img className="tc-mark" src="/clashofclans/coctools/army-camp.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                {' '}
                <span className="tc-icon">
                  <img src="/clashofclans/coctools/army-camp.webp" alt="" loading="lazy" decoding="async" />
                </span>
                {' '}
                <span className="tc-text">
                  <span className="tc-name">Army Maker</span>
                  <span className="tc-desc">Build and share armies with every troop</span>
                </span>
                {' '}
                <svg className="tc-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              {' '}
              <a className="tc-card" href="/coc/town-hall-18/army">
                <img className="tc-mark" src="/icons/th18icon.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                {' '}
                <span className="tc-icon">
                  <img src="/icons/th18icon.png" alt="" loading="lazy" decoding="async" />
                </span>
                {' '}
                <span className="tc-text">
                  <span className="tc-name">TH18 Army Comps</span>
                  <span className="tc-desc">Popular armies and attack strategies for Town Hall 18</span>
                </span>
                {' '}
                <svg className="tc-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </section>
          <section className="tl-more" aria-labelledby="tl-more-label-eq" data-mode="equipment" hidden>
            <div className="cc-label-row">
              <h2 className="cc-label" id="tl-more-label-eq">More on equipment</h2>
            </div>
            <div className="art-next" data-article="equipment-tier-list" data-label="Our tier list" />
            <div className="tc-grid">
              <a className="tc-card" href="/coc/tools/equipment">
                <img className="tc-mark" src="/icons/fireball.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                {' '}
                <span className="tc-icon">
                  <img src="/icons/fireball.webp" alt="" loading="lazy" decoding="async" />
                </span>
                {' '}
                <span className="tc-text">
                  <span className="tc-name">Hero Equipment</span>
                  <span className="tc-desc">Stats, ore costs and tips for every piece</span>
                </span>
                {' '}
                <svg className="tc-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              {' '}
              <a className="tc-card" href="/coc/tools/leaderboards#equipment">
                <img className="tc-mark" src="/icons/leaderboards.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                {' '}
                <span className="tc-icon">
                  <img src="/icons/leaderboards.webp" alt="" loading="lazy" decoding="async" />
                </span>
                {' '}
                <span className="tc-text">
                  <span className="tc-name">What the top 200 equip</span>
                  <span className="tc-desc">The world’s best players’ equipment, updated daily</span>
                </span>
                {' '}
                <svg className="tc-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </section>
          <section className="t18-faq" aria-labelledby="t18-faq-label">
            <div className="cc-label-row">
              <h2 className="cc-label t18-faq-label" id="t18-faq-label">Frequently asked questions</h2>
            </div>
            <div className="t18-faq-list">
              <details className="t18-faq-item">
                <summary>How do I share my tier list?</summary>
                <p>
                  Press{' '}
                  <b>Copy link</b>
                  . The link holds your whole ranking and your tier names, so whoever opens it sees the same list. To load a link someone sent you, press{' '}
                  <b>Import list</b>
                  {' '}and paste it.
                </p>
              </details>
              <details className="t18-faq-item">
                <summary>Can I rank hero equipment instead of troops?</summary>
                <p>
                  Yes. Press{' '}
                  <b>Equipment</b>
                  {' '}above the board. It’s one list at a time, so switching clears the board you’re on; copy its link first if you want to keep it.
                </p>
              </details>
              <details className="t18-faq-item">
                <summary>Can I make a list for one category or one hero?</summary>
                <p>Yes. For troops, choose Elixir, Dark Elixir or Super Troops. For equipment, pick a hero. The link and the image keep that choice.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Can I add more tiers or rename them?</summary>
                <p>
                  Yes.{' '}
                  <b>+ Add tier</b>
                  {' '}adds a row under the last one, up to 10, and the × at a row’s top right removes it. What was in it goes back to Unranked. Tap a tier’s name to change it to any text, up to 20 letters.
                </p>
              </details>
              <details className="t18-faq-item">
                <summary>Is my list saved?</summary>
                <p>It’s saved in the page’s address. Bookmark it or copy the link before you leave, or it’s gone.</p>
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
