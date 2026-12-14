// /coc/tools/army-maker: the page body (and anything it puts after the page, like dialogs), as React markup.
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
                Army{' '}
                <em>maker</em>
              </h1>
              <p className="tb-desc">Build an army for TH8 to TH18, then open it straight in Clash of Clans or share the link.</p>
            </div>
          </div>
        </div>
        {/* ARMY MAKER -- one box (.am) holding the whole tool:
           - Header: title, then the two things that set the army up -- the Town
             Hall picker and "Paste link" (opens a field to load an army link).
           - Your army (.am-army): the army sheet (same as the army cards) and
             what to do with it: Open in game, Copy army link, Share, Clear.
             Tap a unit row (Troops / Spells / Siege / Clan Castle) to open its
             tray of units along the bottom of the screen; tap a hero slot,
             portrait, pet or equipment box to pick in a modal. The tray, the
             modal and everything in the sheet are built by coc-armymaker.js
             from coc-army-data.json; the markup here is only the frame. */}
        <section className="am" id="armyMaker" aria-labelledby="am-title">
          <header className="am-head">
            <div className="am-head-text">
              <h2 className="am-title" id="am-title">Build your army</h2>
              <div className="cv-say">
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p>
                  <b>Villager</b>
                  Tap a row to add units, Chief, then open the army right in Clash of Clans.
                </p>
              </div>
            </div>
            <div className="am-head-tools">
              {/* Town Hall picker: the current TH as a chip with a ▾; tapping
                   it drops down every Town Hall (built by coc-armymaker.js). */}
              <div className="am-ths" id="amThs" />
              {' '}
              <button type="button" className="am-btn am-paste-btn" data-act="paste" aria-expanded="false" aria-controls="amImport">
                <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 4h6v3H9z" />
                  <path d="M15 5.5h2a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V7A1.5 1.5 0 0 1 7 5.5h2" />
                  <path d="M9 12h6M9 15.5h4" />
                </svg>
                {' '}
                <span className="am-btn-text">Import army</span>
              </button>
            </div>
          </header>
          {/* Load an army someone shared: hidden until "Import army". */}
          <form className="am-import" id="amImport" autoComplete="off" hidden>
            <label className="am-vh" htmlFor="amImportInput">Army link</label>
            {' '}
            <input id="amImportInput" className="am-import-input" type="text" inputMode="url" placeholder="Paste a Clash of Clans army link" spellCheck="false" autoCapitalize="none" />
            {' '}
            <button type="submit" className="am-btn">
              <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              {' '}
              <span className="am-btn-text">Load army</span>
            </button>
          </form>
          <div className="am-work">
            {/* Your army */}
            <aside className="am-part am-army" id="amBar" aria-labelledby="am-army-title">
              <div className="am-part-head">
                <h3 className="am-part-title" id="am-army-title">Your army</h3>
                {' '}
                <span className="am-part-note" id="amListNote">Tap a row to edit it</span>
              </div>
              {/* The army sheet: same as the army cards (army-sheet.js ArmySheet). */}
              <div className="am-list has-sheet" id="amList" aria-label="Your army" />
              <div className="am-actions">
                <a className="am-btn am-btn-main" id="amOpen" target="_blank" rel="noopener noreferrer" aria-disabled="true">
                  <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                  </svg>
                  {' '}
                  <span className="am-btn-text">Open in game</span>
                </a>
                {' '}
                <button type="button" className="am-btn" data-act="copy" disabled>
                  <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  {' '}
                  <span className="am-btn-text">Copy army link</span>
                </button>
                {' '}
                {/* Share: a drop-up like the layout cards' share panel --
                   this page's link, or post the game link to Facebook / X /
                   Reddit / WhatsApp (built by the script). */}
                <div className="am-share">
                  <button type="button" className="am-btn" data-act="share" aria-label="Share" aria-haspopup="menu" aria-expanded="false" disabled>
                    <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="18" cy="5" r="2.5" />
                      <circle cx="6" cy="12" r="2.5" />
                      <circle cx="18" cy="19" r="2.5" />
                      <path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" />
                    </svg>
                    {' '}
                    <span className="am-btn-text">Share</span>
                  </button>
                </div>
                {' '}
                <button type="button" className="am-btn am-btn-clear" data-act="clear" aria-label="Clear army" disabled>
                  <svg className="am-ico" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
                  </svg>
                  {' '}
                  <span className="am-btn-text">Clear</span>
                </button>
              </div>
            </aside>
          </div>
          {/* Messages ("Only 2 super troops at a time", "Copied"): pinned to
             the bottom of the screen, so they show wherever you've scrolled. */}
          <p className="am-toast" id="amToast" role="status" aria-live="polite" />
        </section>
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
