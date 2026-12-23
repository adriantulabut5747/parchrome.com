// /coc/tools/equipment: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

import { ToolBanner } from '~/sections/coc/Banner';
import '~/sections/coc/tools.css';

export function Body() {
  return (
    <>
      <div className="coc-content">
        <ToolBanner title="Hero equipment" icon="/icons/fireball.webp" about="Every level">
          Every piece and what it does at each level. Pick a hero, or tap a piece.
        </ToolBanner>
        {/* The six heroes are the filter; under them each hero's pieces, the most used by the world's top 200 first.
           Built by coc-guides.wire.ts from coc-equipment.json. */}
        <section className="gd ct ct-eq" id="guide" aria-label="Hero equipment">
          <div className="eqh" id="eqHero" role="group" aria-label="Show one hero's equipment" />
          <p className="ct-note" id="eqNote" />
          <div id="eqGrid" data-src="/coc-equipment.json" />
        </section>
        {/* INSPECT (Oct 25 2026, the Genshin Artifacts panel in CoC dress; coc-guides.css "EQUIPMENT PANEL"):
                   a <dialog> holding one panel, centred on desktop, a sheet from the bottom on phones (drag the
                   grip / header down, or pull the content down at its top, to close: cocSheetDrag in th-layouts.js).
                   Left = the stage (the piece on a purple (Epic) or blue (Common) glow, its hero's other pieces
                   under it); right = level + stats, top-200 pick rate, pairs, tips, every level. Only #eqIn is swapped. */}
        <dialog className="eq-dlg" id="eqDlg" aria-labelledby="eqDName">
          <div className="eq-panel" id="eqPanel">
            <div className="sheet-grip" id="eqGrip" aria-hidden="true" />
            <header className="eq-d-bar" id="eqDBar">
              <span className="eq-d-ttl">
                <b>Hero equipment</b>
                <span id="eqDPos" />
              </span>
              {' '}
              <div className="eq-d-keys">
                <button type="button" className="eq-key eq-sq" id="eqDPrev" aria-label="Previous piece" title="Previous (left arrow)">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="eq-key eq-sq" id="eqDNext" aria-label="Next piece" title="Next (right arrow)">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                {' '}
                <span className="eq-d-sep" aria-hidden="true" />
                {' '}
                <button type="button" className="eq-key eq-d-copy" id="eqDCopy">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                  </svg>
                  <span>Copy link</span>
                </button>
                {' '}
                <button type="button" className="eq-key eq-sq" id="eqDClose" aria-label="Close">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
            </header>
            <div className="eq-d-body" id="eqDBody" tabIndex={-1}>
              <div className="eq-in" id="eqIn" />
            </div>
          </div>
        </dialog>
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
                <summary>Where do the numbers come from?</summary>
                <p>The Clash of Clans wiki’s level tables, checked on December 22, 2026. Supercell changes equipment in balance updates, so a number can be out of date for a few days after one.</p>
              </details>
              <details className="t18-faq-item">
                <summary>What’s the difference between common, epic and legendary?</summary>
                <p>Common equipment goes up to level 18 and costs Shiny and Glowy Ore. Epic goes up to level 27 and also needs Starry Ore. Legendary, new in December 2026 with the Blizzard Axe, goes up to level 33.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Why does my equipment need a higher Blacksmith?</summary>
                <p>Each Blacksmith level unlocks higher equipment levels. The level table shows the Blacksmith level every upgrade needs.</p>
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
