// /coc/tools/war-planner: the page body (and anything it puts after the page, like dialogs), as React markup.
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
            <img className="tb-icon" src="/icons/war-planner.webp" alt="" />
            {' '}
            <div className="tb-copy">
              <h1 className="tb-title">
                War{' '}
                <em>planner</em>
              </h1>
              <p className="tb-desc">Give every attacker a target in your clan’s war, then send the plan to the clan.</p>
            </div>
          </div>
        </div>
        {/* WAR PLANNER (Oct 25 2026): find a clan, then #wpView -- its
                   war header, the plan board (attackers left, bases right, lines
                   between), warnings, send keys and the line-up. Built by
                   coc-warplan.js from our Worker; the plan lives in the address.
                   Styles: coc-warplan.css. */}
        <section className="am wp-find" id="wpFind" aria-labelledby="wpFindTitle">
          <header className="am-head">
            <div>
              <h2 className="am-title" id="wpFindTitle">Find your clan</h2>
              <div className="cv-say">
                <img className="cv-face" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p>
                  <b>Villager</b>
                  Type your clan’s tag or name, Chief. Regular wars need a public war log; Clan War League days always load.
                </p>
              </div>
            </div>
          </header>
          <form className="lb-search wp-search" id="wpForm" role="search" noValidate>
            <label className="am-vh" htmlFor="wpQuery">Clan tag or name</label>
            {' '}
            <input className="lb-search-input" id="wpQuery" type="text" autoComplete="off" spellCheck="false" placeholder="Clan tag or name" aria-describedby="wpMsg" />
            {' '}
            <button className="lb-search-btn" type="submit" aria-label="Find clan">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </form>
          <p className="wp-msg" id="wpMsg" role="status" hidden />
          <ul className="wp-results" id="wpResults" aria-label="Clans found" hidden />
          <div className="wp-quick" id="wpQuick" />
        </section>
        <div id="wpView" />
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
                <summary>How do I share the plan with my clan?</summary>
                <p>Press Copy link and paste it in clan chat or Discord. The link holds the whole plan, so anyone who opens it sees the same targets, with live stars as the war goes on. Copy as text gives a list you can paste where links don’t work.</p>
              </details>
              <details className="t18-faq-item">
                <summary>What does Best fit do?</summary>
                <p>It goes down the enemy map from the top and gives each base the attacker with the lowest Town Hall that can still match it, closest on the map. That keeps your strongest players free for the bases only they can take. Mirror simply puts #1 on #1, #2 on #2, and so on. Both skip bases that already lost three stars.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Why can’t I load my clan’s war?</summary>
                <p>Supercell only shares a regular war when the clan’s war log is public. A leader or co-leader can switch it on in the clan settings. Clan War League days load either way.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Can two people edit the same plan?</summary>
                <p>Not at the same time. The plan is saved in the link and on your device. Whoever makes the plan sends the link; if it changes, send the new link.</p>
              </details>
              <details className="t18-faq-item">
                <summary>Does it work during CWL?</summary>
                <p>Yes. During the Clan War League it loads the current battle day and the next day’s preparation, so you can plan tomorrow while today is still running. Each CWL war is one attack per player.</p>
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
