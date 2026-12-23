// /coc/tools/player-tracker: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

import { ToolBanner } from '~/sections/coc/Banner';
import '~/sections/coc/tracker.css';

export function Body() {
  return (
    <>
      <div className="coc-content">
        <ToolBanner title="Player tracker" icon="/clashofclans/leagues/legend.webp" about="Players &amp; clans">
          See any player’s heroes and attacks, or any clan’s members and wars, live from the game.
        </ToolBanner>
        {/* One field for everything (Dec 22 2026): a player's or clan's #tag, a clan's name, or the link the game
            copies. coc-tracker.wire.ts fills the card (the one match, else the last thing opened here) and the list
            (more clans by that name, else the other recent lookups). Styles: sections/coc/tracker.css. */}
        <div className="pf">
          <section className="pf-hero" aria-label="Look up a player or clan">
            <div className="pf-main">
              <form className="pf-form" id="ptSearch" role="search" noValidate>
                <label className="pt-sr" htmlFor="ptTag">Player tag, clan tag or clan name</label>
                <svg className="pf-glass" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
                <input id="ptTag" name="q" type="search" enterKeyHint="search" autoComplete="off" autoCorrect="off" spellCheck="false" placeholder="#tag or clan name" aria-describedby="ptSay" />
                <button type="submit" className="th-soon-btn th-soon-btn--primary">Search</button>
              </form>
              <div className="cv-say pf-say">
                <img className="cv-face" id="ptFace" src="/images/coc/villager/face-flat.webp" alt="" width="44" height="44" decoding="async" />
                <p id="ptSay" role="status">
                  <b>Villager</b>
                  <span>Your #tag is under your name in the game, Chief. Paste it here, or type a clan’s name.</span>
                </p>
              </div>
            </div>
            <div className="pf-card" id="ptCard" aria-busy="true">
              <i className="pt-sk" style={{ width: '34%' }} />
              <i className="pt-sk" style={{ width: '70%', height: 72 }} />
              <i className="pt-sk" style={{ height: 52 }} />
              <i className="pt-sk" style={{ height: 56 }} />
            </div>
          </section>
          <section className="pf-more" aria-labelledby="pt-list-title">
            <div className="pf-more-head">
              <h2 id="pt-list-title">Recently viewed</h2>
              <a href="/coc/tools/leaderboards">
                No tag? Browse the top players
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
              </a>
            </div>
            <ul className="pf-list" id="ptList">
              {[0, 1].map(i => (
                <li key={i}>
                  <div className="pf-row" aria-hidden="true">
                    <i className="pt-sk" style={{ width: 40, height: 40 }} />
                    <i className="pt-sk" />
                    <i className="pt-sk" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
        {/* Lower sections: the clan card and the FAQ, on the page's own flat
                     background (no panel or divider since Oct 2026; the live events moved
                     to the red band above the footer). Styles: .t18-lower in th-layouts.css. */}
        <div className="t18-lower" />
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
