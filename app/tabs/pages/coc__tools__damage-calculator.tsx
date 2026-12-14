// /coc/tools/damage-calculator: the page body (and anything it puts after the page, like dialogs), as React markup.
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
            <img className="tb-icon" src="/clashofclans/buildings/cannon/15.webp" alt="" />
            {' '}
            <div className="tb-copy">
              <h1 className="tb-title">
                Damage{' '}
                <em>calculator</em>
              </h1>
              <p className="tb-desc">Pick your spells and hero equipment, and see what they leave of every building and hero.</p>
            </div>
          </div>
        </div>
        {/* DAMAGE CALCULATOR -- two boxes (the army maker's .am), side by side
           on desktop and stacked into a tray + board on phones:
           - Your attack (#dcAttack): the spells and hero equipment you bring.
             Sticky beside the board on desktop; on phones it docks above the
             bottom nav as a tray and opens as a sheet.
           - Targets: every building and hero as a card -- its picture at the
             level shown, what your attack leaves of it, and a DESTROYED stamp
             when it's gone. Tap a card to see which attack did what.
           All of it is built by coc-damage-calc.js from coc-damage-calc.json
           (numbers from the Clash of Clans wiki); the markup here is the frame. */}
        <div className="dc" id="damageCalc">
          <div className="dc-scrim" id="dcScrim" hidden />
          {/* Phones (Oct 25 2026, Adrian): a round "Add attack" key bottom-right opens the attack as a
                     bottom sheet (drag the grip / bar down, or pull the list down at its top, to close: cocSheetDrag
                     in th-layouts.js). Desktop keeps the box sticky beside the targets; the key and bar are hidden. */}
          {' '}
          <button type="button" className="dc-fab" id="dcFab" aria-expanded="false" aria-controls="dcAttack" />
          {' '}
          <section className="am dc-attack" id="dcAttack" aria-labelledby="dc-attack-title">
            <div className="sheet-grip" id="dcGrip" aria-hidden="true" />
            <header className="dc-sheet-bar" id="dcBar">
              <span className="dc-sheet-ttl">
                <b>Your attack</b>
                <span id="dcBarTally" />
              </span>
              {' '}
              <button type="button" className="dc-sheet-x" id="dcClose" aria-label="Close">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </header>
            <div className="dc-attack-body" id="dcAttackBody">
              <div className="dc-attack-inner">
                <header className="dc-head">
                  <div>
                    <h2 className="dc-title" id="dc-attack-title">Your attack</h2>
                    <div className="cv-say">
                      <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                      <p>
                        <b>Villager</b>
                        Choose the spells and hero equipment you’re bringing. Each starts at your Town Hall’s max level, and you can lower it.
                      </p>
                    </div>
                  </div>
                  <div className="am-ths" id="dcThs" />
                </header>
                <div className="dc-kit" id="dcKit" />
                <p className="dc-locked" id="dcLocked" hidden />
                <footer className="dc-attack-foot">
                  <p className="dc-tally" id="dcTally" aria-live="polite" />
                  {' '}
                  <button type="button" className="am-btn dc-clear" id="dcClear" hidden>Clear</button>
                </footer>
              </div>
            </div>
          </section>
          <section className="am dc-targets" aria-labelledby="dc-targets-title">
            <header className="dc-head">
              <div>
                <h2 className="dc-title" id="dc-targets-title">Targets</h2>
                <div className="cv-say">
                  <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                  <p>
                    <b>Villager</b>
                    Every building and hero at your Town Hall, with the hitpoints your attack leaves and whether it’s destroyed. Tap a card to see each spell’s damage, or its level to change it.
                  </p>
                </div>
              </div>
            </header>
            <div className="dc-bar">
              <div className="dc-cats" id="dcCats" role="tablist" aria-label="Target type" />
              <div className="dc-find">
                <label className="am-vh" htmlFor="dcSearch">Search targets</label>
                {' '}
                <input id="dcSearch" className="dc-search" type="search" placeholder="Search buildings" autoComplete="off" spellCheck="false" />
                {' '}
                <button type="button" className="dc-sort" id="dcSort" aria-pressed="false" />
              </div>
            </div>
            <div className="dc-grid" id="dcGrid" aria-busy="true">
              <div className="dc-skel" />
              <div className="dc-skel" />
              <div className="dc-skel" />
              <div className="dc-skel" />
              <div className="dc-skel" />
              <div className="dc-skel" />
            </div>
            <p className="dc-foot" id="dcFoot" />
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
