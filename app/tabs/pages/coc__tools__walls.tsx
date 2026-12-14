// /coc/tools/walls: the page body (and anything it puts after the page, like dialogs), as React markup.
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
            <img className="tb-icon" src="/clashofclans/coctools/th17-wall.webp" alt="" />
            {' '}
            <div className="tb-copy">
              <h1 className="tb-title">
                Wall{' '}
                <em>calculator</em>
              </h1>
              <p className="tb-desc">Work out what it costs to take your walls from one level to another.</p>
            </div>
          </div>
        </div>
        {/* GUIDE -- one box holding this page's content (the army maker's box
           look). Built by coc-guides.js from its JSON file; the markup here is
           only the frame. */}
        <section className="am gd" id="guide" aria-labelledby="gd-title">
          <header className="am-head">
            <div>
              <h2 className="am-title" id="gd-title">Wall upgrade calculator</h2>
              <div className="cv-say">
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p>
                  <b>Villager</b>
                  Pick your walls’ level now, the level you want and how many. We villagers just jump over them anyway.
                </p>
              </div>
            </div>
          </header>
          <div className="am-part gd-part">
            {/* Wall calculator (redesigned Oct 2026). Two scrolling rows of all
                       19 walls: the top row picks the current level, the bottom one the
                       target. Each wall is a radio button (arrow keys move along a row);
                       coc-guides.js builds the rows, greys out targets at or below the
                       current level, joins the walls you'll pay for into one strip, and
                       keeps the inputs in the address so the page can be shared.
                       Styles: "Wall calculator" in coc-guides.css. */}
            <form className="gd-wall" id="wallCalc" autoComplete="off">
              <div className="wl-rows">
                <fieldset className="wl-row-set">
                  <legend className="wl-row-head">
                    <span className="gd-field-label">Current level</span>
                    <b className="wl-row-pick" id="wallFromPick" />
                  </legend>
                  <div className="wl-row" id="wallFrom" data-name="wallFrom" />
                </fieldset>
                <fieldset className="wl-row-set is-target">
                  <legend className="wl-row-head">
                    <span className="gd-field-label">Target level</span>
                    <b className="wl-row-pick" id="wallToPick" />
                    <span className="wl-row-th" id="wallToTh" />
                  </legend>
                  <div className="wl-row" id="wallTo" data-name="wallTo" />
                </fieldset>
              </div>
              <div className="wl-opts">
                <div className="gd-field">
                  <span className="gd-field-label" id="wallCountLabel">Number of walls</span>
                  {' '}
                  <div className="gd-stepper">
                    <button type="button" className="am-btn gd-step" data-step="-1" aria-label="One wall fewer">−</button>
                    {' '}
                    <input className="gd-input" id="wallCount" type="number" min="1" max="325" inputMode="numeric" aria-labelledby="wallCountLabel" defaultValue="50" />
                    {' '}
                    <button type="button" className="am-btn gd-step" data-step="1" aria-label="One wall more">+</button>
                  </div>
                  <div className="wl-quick" aria-label="Quick wall counts">
                    <button type="button" className="am-btn wl-chip" data-count="25">25</button>
                    {' '}
                    <button type="button" className="am-btn wl-chip" data-count="50">50</button>
                    {' '}
                    <button type="button" className="am-btn wl-chip" data-count="100">100</button>
                    {' '}
                    <button type="button" className="am-btn wl-chip" data-count="325">All 325</button>
                  </div>
                </div>
                {/* Discounts: the Gold Pass Builder Boost (10/15/20%) and a
                           Hammer Jam event (50%). They multiply, they don't add: the
                           event halves the price, then the Gold Pass comes off what's
                           left (50% + 20% = 60% off). #wallDisc explains it live. */}
                <div className="wl-disc">
                  <fieldset className="gd-field wl-gp">
                    <legend className="gd-field-label">
                      <img src="/clashofclans/coctools/walls/builder-boost.webp" alt="" width="16" height="16" />
                      Gold Pass
                    </legend>
                    <div className="wl-seg">
                      <label>
                        <input type="radio" name="wallGp" defaultValue="0" defaultChecked />
                        <span>Off</span>
                      </label>
                      {' '}
                      <label>
                        <input type="radio" name="wallGp" defaultValue="10" />
                        <span>10%</span>
                      </label>
                      {' '}
                      <label>
                        <input type="radio" name="wallGp" defaultValue="15" />
                        <span>15%</span>
                      </label>
                      {' '}
                      <label>
                        <input type="radio" name="wallGp" defaultValue="20" />
                        <span>20%</span>
                      </label>
                    </div>
                  </fieldset>
                  <fieldset className="gd-field wl-gp wl-ev">
                    <legend className="gd-field-label">
                      <img src="/clashofclans/coctools/walls/hammer-jam.webp" alt="" width="16" height="16" />
                      Hammer Jam event
                    </legend>
                    <div className="wl-seg wl-seg-2">
                      <label>
                        <input type="radio" name="wallEv" defaultValue="0" defaultChecked />
                        <span>Off</span>
                      </label>
                      {' '}
                      <label>
                        <input type="radio" name="wallEv" defaultValue="50" />
                        <span>50% off</span>
                      </label>
                    </div>
                  </fieldset>
                  <p className="wl-disc-note" id="wallDisc" aria-live="polite" />
                </div>
              </div>
            </form>
            <p className="gd-error" id="wallError" hidden />
            <div className="gd-wall-out" id="wallOut" />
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
                <summary>Can I use elixir for walls?</summary>
                <p>Yes, from level 5 up. The cost is the same in gold or elixir, so the totals here work for either.</p>
              </details>
              <details className="t18-faq-item">
                <summary>How many walls can I have?</summary>
                <p>325 from Town Hall 14 up, 300 at Town Hall 11 to 13, and fewer below that.</p>
              </details>
              <details className="t18-faq-item">
                <summary>What about Wall Rings?</summary>
                <p>Wall Rings replace the gold or elixir for one wall’s upgrade. You need one ring per million of the cost, rounded up: one up to level 12, then 2 for levels 13 and 14, up to 10 for level 19. The Gold Pass doesn’t lower the number of rings.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Does the Gold Pass make walls cheaper?</summary>
                <p>Yes. The Builder Boost from the season challenges lowers wall costs by 10%, 15% or 20%, depending on how far into the season you are. Pick your boost above and the totals update.</p>
              </details>
              <details className="t18-faq-item">
                <summary>How do Hammer Jam and the Gold Pass add up?</summary>
                <p>They multiply, so 50% and 20% make 60% off, not 70%. Hammer Jam halves the price first, then the Gold Pass takes 20% off what’s left: a 10M wall drops to 5M, then to 4M. Not every Hammer Jam has covered walls, so check that the wall price in game shows the discount before you spend.</p>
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
