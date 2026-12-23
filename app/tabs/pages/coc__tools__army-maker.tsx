// /coc/tools/army-maker: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

import { ToolBanner } from '~/sections/coc/Banner';
import '~/sections/coc/tools.css';

export function Body() {
  return (
    <>
      <div className="coc-content">
        <ToolBanner title="Army maker" icon="/clashofclans/coctools/army-camp.webp" about="Build &amp; share">
          Tap a row to add units, then open the finished army in Clash of Clans.
        </ToolBanner>
        {/* The two things that set an army up (Town Hall, an army link), the sheet, then armies to start from (#amTop).
           The Town Hall menu, sheet, tray, pickers and army list are built by coc-armymaker.wire.ts from
           coc-army-data.json (Town Hall 19 comes from scripts/coc-th19.mjs). */}
        <section className="am ct" id="armyMaker" aria-label="Army maker">
          <div className="am-head-tools">
            <div className="am-ths" id="amThs" />
            {' '}
            <button type="button" className="am-btn am-paste-btn" data-act="paste" aria-expanded="false" aria-controls="amImport">
              <span className="am-btn-text">Paste an army link</span>
            </button>
          </div>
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
            <div className="am-army" id="amBar">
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
            </div>
          </div>
          <section className="am-top" id="amTop" aria-live="polite" hidden />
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
