// /coc/tools/leaderboards: the page body (and anything it puts after the page, like dialogs), as React markup.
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
            <img className="tb-icon" src="/icons/leaderboards.webp" alt="" />
            {' '}
            <div className="tb-copy">
              <h1 className="tb-title">
                Leader
                <em>boards</em>
              </h1>
              <p className="tb-desc">The world’s and the Philippines’ top 200, and what the best players equip.</p>
            </div>
          </div>
        </div>
        {/* LEADERBOARDS + EQUIPMENT (Oct 2026). Built by coc-stats.js from
                   /coc-lobby-stats.json, which a GitHub Action rebuilds every morning
                   (scripts/lobby-stats.mjs). Plan: docs/coc-lobby-plan.md. */}
        <section className="am st" id="leaderboards" aria-labelledby="st-lb-title">
          <header className="am-head">
            <div>
              <h2 className="am-title" id="st-lb-title">Leaderboards</h2>
              <div className="cv-say">
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p>
                  <b>Villager</b>
                  The top 200 by trophies or points, Chief. The arrows show the change since yesterday.
                </p>
              </div>
            </div>
            {/* Region: World has players only; the Philippines has all five boards.
                       More countries come with the switcher (docs/coc-lobby-plan.md step 4). */}
            {' '}
            <label className="am-vh" htmlFor="stRegion">Region</label>
            {' '}
            <select className="gd-input st-region" id="stRegion" defaultValue="global">
              <option value="global">World</option>
              <option value="ph">Philippines</option>
            </select>
          </header>
          <div className="am-part">
            <div className="gd-chips" id="stTabs" role="group" aria-label="Leaderboard" />
            <ol className="st-list" id="stList" />
            {' '}
            <button type="button" className="am-btn st-more" id="stMore" hidden>Show more</button>
            {' '}
            <p className="gd-error" id="stError" hidden>Couldn’t load the leaderboards. Refresh to try again.</p>
          </div>
        </section>
        <section className="am st" id="equipment" aria-labelledby="st-eq-title">
          <header className="am-head">
            <div>
              <h2 className="am-title" id="st-eq-title">What the world’s top 200 equip</h2>
              <div className="cv-say">
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Villager</b>
                  <span id="stEqIntro">The equipment on each hero of the world’s top 200 players right now.</span>
                </p>
              </div>
            </div>
          </header>
          <div className="am-part">
            <div className="st-heroes" id="stHeroes" />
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
                <summary>Where do these numbers come from?</summary>
                <p>From Supercell’s official Clash of Clans API. We save the Philippines’ top 200 rankings and the profiles of the world’s top 200 players once a day.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Does this show the equipment people attack with?</summary>
                <p>Not exactly. The API shows what each hero has equipped right now, not what was used in a given attack. For top players the two are usually the same.</p>
              </details>
              <details className="t18-faq-item">
                <summary>How do I get on the Philippines leaderboard?</summary>
                <p>Set your in-game location to the Philippines and finish in the country’s top 200 by trophies. Clans need their clan location set to the Philippines.</p>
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
