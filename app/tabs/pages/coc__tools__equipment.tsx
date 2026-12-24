// /coc/tools/equipment: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

import { ToolBanner } from '~/sections/coc/Banner';
import '~/sections/coc/tracker/record.css';
import '~/sections/coc/equipment.css';

export function Body() {
  return (
    <>
      <div className="coc-content eqp-page">
        <ToolBanner title="Hero equipment" icon="/icons/fireball.webp" about="Every level">
          Pick a piece to see what it does, its stats at every level and the ore it costs.
        </ToolBanner>
        {/* The tracker's look (coc/tracker/record.css, .tk-*): one box per hero with its pieces, the most used by the
            world's top 200 first. Filled by coc-guides.wire.ts from coc-equipment.json. */}
        <div className="tk eqp" id="guide">
          <div className="tk-main">
            <p className="eqp-note" id="eqNote">
              The % is how many of the world’s top 200 players use the piece<span id="eqWhen" />. <a href="/coc/tools/leaderboards#equipment">Full stats</a>
            </p>
            <div id="eqGrid" aria-busy="true" data-src="/coc-equipment.json">
              {[0, 1, 2].map(i => (
                <section className="tk-sec" key={i} aria-hidden="true">
                  <div className="tk-wait tk-box">
                    {[0, 1, 2, 3, 4].map(n => <div key={n}><i className="sk pt-sk" /><i className="sk sk-line pt-sk" /><i className="sk sk-line pt-sk" /></div>)}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
        {/* One piece: a <dialog>, centred on PCs, a sheet from the bottom on phones (drag the grip or the header down, or
            pull the content down at its top, to close: cocSheetDrag in th-layouts.wire.ts). Only #eqIn is swapped. */}
        <dialog className="tk eqd" id="eqDlg" aria-labelledby="eqDName">
          <div className="eqd-panel" id="eqPanel">
            <div className="sheet-grip" id="eqGrip" aria-hidden="true" />
            <header className="eqd-bar" id="eqDBar">
              <div className="eqd-ttl">
                <h2 id="eqDName"> </h2>
                <p id="eqDSub" />
              </div>
              <button type="button" className="tk-key" id="eqDPrev" aria-label="Previous piece" title="Previous (left arrow)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <span className="eqd-pos" id="eqDPos" />
              <button type="button" className="tk-key" id="eqDNext" aria-label="Next piece" title="Next (right arrow)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
              <button type="button" className="tk-key eqd-x" id="eqDClose" aria-label="Close">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </header>
            <div className="eqd-body" id="eqDBody" tabIndex={-1}>
              <div className="tk-main eqd-in" id="eqIn" />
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
