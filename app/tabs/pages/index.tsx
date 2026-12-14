// /: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.
import { rebase } from '~/legacy/rebase';

export function Body() {
  return (
    <>
      <div className="hm-first">
        {/* ---- HERO ---- */}
        <section className="hero-section" id="heroSection" aria-label="Parchrome">
          <img className="hero-video" src="/icons/jett-valorant.gif?v=3" alt="" />
          {' '}
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">
                <span className="hero-title-beta">Beta</span>
                <span className="hero-title-word">Parchrome</span>
                <span className="hero-title-line">
                  Your Unfair
                  <br />
                  advantage
                </span>
              </h1>
              <p className="hero-tagline">
                <span className="hero-tagline-main">All your gaming needs in one link, We skip the junk part so you don't have to, prioritizing quality over quantity.</span>
              </p>
              <div className="hero-searchbar-wrap lb-search" id="heroSearchbarWrap">
                <input type="text" id="heroSearchInput" className="hero-searchbar lb-search-input" placeholder="Search games, guides, resources..." readOnly tabIndex={-1} aria-hidden="true" />
                {' '}
                <button type="button" className="hero-searchbar-btn lb-search-btn" aria-label="Open search">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
        {/* ---- JUMP TO A GAME: the bar in the old smoke section. The launcher
           comes from sidebar.json (each entry's "short" name is the label). ---- */}
        <section className="hm-jump" id="jump" aria-label="Recently added">
          <div className="hm-embers" id="hmEmbers" aria-hidden="true" />
          <div className="hm-in">
            <h2 className="hm-title hm-pt-head" id="ptTitle">
              Recently Added{' '}
              <svg viewBox="-1.44 -1.44 26.88 26.88" fill="none" aria-hidden="true">
                <path d="M11 19L17 12L11 5" stroke="#8f1f1f" strokeWidth="2.208" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 19L13 12L7 5" stroke="#8f1f1f" strokeWidth="2.208" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </h2>
            <ul className="hm-pt" aria-labelledby="ptTitle">
              <li>
                <a className="hm-pt-card" href="/coc/town-hall-18/layouts">
                  <div className="hm-pt-img">
                    <span className="hm-pt-tag">New</span>
                    <img src="/icons/home/th16-layouts.webp" alt="" width="960" height="540" decoding="async" />
                    <span className="hm-pt-badge">
                      <img src="/icons/cocicon.jpg" alt="" />
                    </span>
                  </div>
                  <div className="hm-pt-info">
                    <h3 className="hm-pt-title">Tournament Layouts</h3>
                    <p className="hm-pt-sub">Clash of Clans</p>
                  </div>
                </a>
              </li>
              <li>
                <a className="hm-pt-card" href="/coc/tools/player-tracker">
                  <div className="hm-pt-img">
                    <img src="/icons/home/tracker-ranks.webp" alt="" width="960" height="540" decoding="async" />
                    <span className="hm-pt-badge">
                      <img src="/icons/cocicon.jpg" alt="" />
                    </span>
                  </div>
                  <div className="hm-pt-info">
                    <h3 className="hm-pt-title">Player Tracker</h3>
                    <p className="hm-pt-sub">Clash of Clans</p>
                  </div>
                </a>
              </li>
              <li>
                <a className="hm-pt-card" href="/call-of-duty-mobile/attachments">
                  <div className="hm-pt-img">
                    <img src="/icons/home/codm-loadouts.webp" alt="" width="960" height="540" decoding="async" />
                    <span className="hm-pt-badge">
                      <img src="/icons/codm.png" alt="" />
                    </span>
                  </div>
                  <div className="hm-pt-info">
                    <h3 className="hm-pt-title">Attachments</h3>
                    <p className="hm-pt-sub">Call of Duty: Mobile</p>
                  </div>
                </a>
              </li>
              <li>
                <a className="hm-pt-card" href="/minecraft/java/worlds">
                  <div className="hm-pt-img">
                    <img src="/icons/home/mc-hcpc.webp" alt="" width="960" height="540" decoding="async" />
                    <span className="hm-pt-badge">
                      <img src="/icons/minecraft.png" alt="" />
                    </span>
                  </div>
                  <div className="hm-pt-info">
                    <h3 className="hm-pt-title">Java Worlds</h3>
                    <p className="hm-pt-sub">Minecraft</p>
                  </div>
                </a>
              </li>
            </ul>
            <div className="hm-pt-dots" id="ptDots" />
          </div>
        </section>
      </div>
      {/* /.hm-first */}
      <div id="homeBelow">
        {/* ============================================================
           FEATURED GAMES — one wide tile per game (icon + name left on the dark fade, art right).
           Built at runtime from sidebar.json (the same file as the sidebar):
           every entry whose "card" has a "tile" gets a tile, in sidebar order
           (live games, then the "upcoming" ones as "Coming soon" tiles);
           Triple A entries (no tile yet) are summed up in the grid's last cell,
           the "Also on the way" well (count + icon stack + names).
           card fields: name (tileName wins if set), sub, tile, glow (the hover
           glow + rule colour), soon. Tile pictures: /icons/tiles/*.webp, baked by
           _tools/game-tiles/build.py (art + blur + colour fade in one image).
           Lives inside .latest-section2 so the hero search hides it along
           with everything else below the carousel.
           ============================================================ */}
        <section className="gg-section" id="guides" aria-labelledby="ggTitle">
          <div className="hm-head">
            <h2 className="hm-title" id="ggTitle">Featured Games</h2>
            <p className="hm-head-sub" id="ggLede" />
          </div>
          <div className="gg-grid" id="ggGrid" aria-busy="true">
            {/* placeholders until sidebar.json arrives; same size as a tile so nothing jumps */}
            <div className="gg-tile gg-ph" />
            <div className="gg-tile gg-ph" />
            <div className="gg-tile gg-ph" />
            <div className="gg-tile gg-ph" />
            <div className="gg-tile gg-ph" />
            <div className="gg-tile gg-ph" />
          </div>
        </section>
        <style dangerouslySetInnerHTML={{ __html: rebase(CSS0) }} />
        {/* ---- LATEST ARTICLES: every live article, built by article-cards.js from
           /articles.json, in that file's order (data-order="json") (same cards as /coc/ and /articles/). Publishing an
           article there puts it here too. ---- */}
        <section className="hm-latest" id="latest" aria-labelledby="latestTitle">
          <div className="hm-in">
            <div className="hm-latest-head">
              <div className="hm-head">
                <h2 className="hm-title" id="latestTitle">Latest Articles</h2>
              </div>
              {' '}
              <a className="art-all" href="/articles/">
                All articles
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
            <div className="art-track" id="hmArticles" data-game="all" data-live="" data-variant="slide" data-order="json" />
            <div className="art-pager">
              <div className="art-progress" data-for="hmArticles" aria-hidden="true">
                <span />
              </div>
              <div className="art-nav" data-for="hmArticles">
                <button type="button" aria-label="Previous article">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>
                {' '}
                <button type="button" aria-label="Next article">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
        {/* ---- FEATURED TOPICS: one group of compact tiles per section (the
           games in sidebar order). Built from home.json ("featured"); the
           CODM/Genshin/Tekken/Valorant groups come from game-nav.json, so a page
           added there (or taken out of "soon") shows up here too. ---- */}
        <section className="hm-ft" id="topics" aria-labelledby="topicsTitle">
          <div className="hm-in">
            <div className="hm-head">
              <h2 className="hm-title" id="topicsTitle">Featured Topics</h2>
              <p className="hm-head-sub">Every guide and tool on Parchrome.</p>
            </div>
            <div id="ftGroups" aria-busy="true">
              <div className="ft-group">
                <div className="ft-grid">
                  <div className="ft-ph" />
                  <div className="ft-ph" />
                  <div className="ft-ph" />
                  <div className="ft-ph" />
                  <div className="ft-ph" />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ---- ABOUT: what Parchrome is, on a laptop + phone mockup.
           The two screens are real captures of /coc/town-hall-18/layouts
           (desktop) and /articles/ (phone): /icons/home/screen-*.webp.
           Re-shoot them when those pages change a lot. ---- */}
        <section className="hm-about" id="about" aria-labelledby="aboutTitle">
          <div className="hm-in hm-about-grid">
            <div className="hm-device" aria-hidden="true">
              <div className="hm-shape" />
              <div className="hm-laptop">
                <div className="hm-laptop-lid">
                  <div className="hm-laptop-screen">
                    <img src="/icons/home/screen-laptop.webp" alt="" width="1280" height="800" loading="lazy" decoding="async" />
                  </div>
                </div>
                <div className="hm-laptop-base" />
              </div>
              <div className="hm-phone">
                <img src="/icons/home/screen-phone.webp" alt="" width="400" height="867" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="hm-about-copy">
              <h2 className="hm-about-title" id="aboutTitle">We skip the junk part, so you don't have to</h2>
              <p>Parchrome is a free hub of game guides and tools that actually work. We keep the best and leave the rest out.</p>
              <ul className="hm-about-points">
                <li>
                  <b>Everything is tested first.</b>
                  {' '}Nothing goes on a page until we've used it ourselves.
                </li>
                <li>
                  <b>Made by real players.</b>
                  {' '}Each game's guides and tools are built by someone who plays that game seriously.
                </li>
                <li>
                  <b>Live timers keep you on time.</b>
                  {' '}See when events and resets end without opening the game.
                </li>
                <li>
                  <b>Fewer taps, faster answers.</b>
                  {' '}Every page is built to get you to the right base, guide or tool quickly.
                </li>
              </ul>
              <div className="hm-actions">
                <a className="hm-btn" href="/coc/">Browse Clash of Clans</a>
                {' '}
                <a className="hm-btn hm-btn-ghost" href="/articles/">Read the articles</a>
              </div>
              <p className="hm-note">Parchrome works just as well on a phone. Add it to your home screen from your browser's menu to keep it one tap away.</p>
            </div>
          </div>
          <div className="hm-in">
            {/* Numbers band: real counts only, read from the JSON the site already
               runs on (sidebar.json, home.json groups, articles.json)
               by the page script. "–" until loaded. */}
            <ul className="hm-stats" id="hmStats" aria-label="Parchrome in numbers">
              <li className="hm-stat">
                <b data-stat="games">–</b>
                <span>games with guides</span>
              </li>
              <li className="hm-stat">
                <b data-stat="pages">–</b>
                <span>guides and tools</span>
              </li>
              <li className="hm-stat">
                <b data-stat="articles">–</b>
                <span>
                  <a href="/articles/">articles written</a>
                </span>
              </li>
            </ul>
            <div className="hm-perks">
              <div className="hm-perks-head">
                <h3>Why players use Parchrome</h3>
                <p>Four promises every page on the site is held to.</p>
                {' '}
                <a className="hm-btn hm-btn-sm hm-btn-ghost" href="#feedback">Request a guide</a>
              </div>
              <ul className="hm-perks-list">
                <li>
                  <span className="hm-perk-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="4" y="11" width="16" height="10" rx="2.2" />
                      <path d="M8 11V7.5a4 4 0 0 1 7.7-1.6" />
                      <path d="M12 15v2" />
                    </svg>
                  </span>
                  {' '}
                  <h4>Free, with no account</h4>
                  <p>Every page is free to use, and nothing asks you to sign up.</p>
                </li>
                <li>
                  <span className="hm-perk-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z" />
                      <path d="M8.5 11h7M8.5 14h4" />
                    </svg>
                  </span>
                  {' '}
                  <h4>We listen to you</h4>
                  <p>Your requests and feedback decide what we build next.</p>
                </li>
                <li>
                  <span className="hm-perk-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3 19 6v5.2c0 4.4-2.9 8.2-7 9.8-4.1-1.6-7-5.4-7-9.8V6l7-3Z" />
                      <path d="m9 12 2.2 2.2L15.5 10" />
                    </svg>
                  </span>
                  {' '}
                  <h4>Proven and tested</h4>
                  <p>Every guide and tool is tried and tested before it goes live.</p>
                </li>
                <li>
                  <span className="hm-perk-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
                    </svg>
                  </span>
                  {' '}
                  <h4>Quality over quantity</h4>
                  <p>We'd rather list ten bases that work than a hundred that don't.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ---- FEEDBACK + FAQ ---- */}
        <section className="hm-help" id="feedback" aria-label="Feedback and common questions">
          <div className="hm-in hm-help-grid">
            <div className="hm-fb">
              <h2 className="hm-title">Send feedback</h2>
              <p className="hm-lede">Suggest a guide or a game, report a bug, or rate the site.</p>
              <div data-feedback="" />
            </div>
            <div className="hm-faq">
              <h2 className="hm-title">Common questions</h2>
              <p className="hm-lede">Quick answers before you dive in.</p>
              <div className="hm-faq-list">
                <details className="hm-q" name="faq">
                  <summary>
                    Is Parchrome free?
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="hm-a">
                    <p>Yes. Every page is free, and you never need an account to use it.</p>
                  </div>
                </details>
                <details className="hm-q" name="faq">
                  <summary>
                    How do I copy a base layout into Clash of Clans?
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="hm-a">
                    <p>Open your Town Hall's layouts page and tap Copy layout on the base you want. The link opens Clash of Clans and offers to save the base, so open it on the device the game is installed on. Army comps work the same way.</p>
                  </div>
                </details>
                <details className="hm-q" name="faq">
                  <summary>
                    How often are layouts and guides updated?
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="hm-a">
                    <p>New bases and guides go up as the games update. Fresh bases carry a red NEW tag on their page, and the banner above the game rows tells you when a Town Hall gets new ones.</p>
                  </div>
                </details>
                <details className="hm-q" name="faq">
                  <summary>
                    Can I suggest a game or guide?
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="hm-a">
                    <p>Yes. Use the feedback form on this page.</p>
                  </div>
                </details>
                <details className="hm-q" name="faq">
                  <summary>
                    Why isn't my game on Parchrome yet?
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="hm-a">
                    <p>A game gets its own page once there is enough solid content for it. The Coming soon cards under Featured Games show which games are next.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* /#homeBelow */}
    </>
  );
}

const CSS0 = "\n  /* Raised band (box fill + a light line inside the top). The edge above\n     it is the smoke section's bottom edge, the one below is Latest Guides'. */\n  .gg-section {\n    padding: 56px 10% 56px;\n    background: var(--hm-grain), var(--lb-box);\n    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);\n  }\n  .gg-grid {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: clamp(14px, 1.4vw, 20px);\n  }\n  @media (max-width: 1100px) { .gg-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n  @media (max-width: 640px) { .gg-grid { grid-template-columns: minmax(0, 1fr); gap: 12px; } }\n\n  /* A tile = the raised box recipe (2px edge, light ring + top line, soft drop)\n     with the baked art filling it. The art keeps its right edge (the character)\n     whatever the tile's width; only solid colour is lost on the left. */\n  .gg-tile {\n    --glow: #e0302f;\n    position: relative;\n    display: flex;\n    align-items: center;\n    gap: clamp(12px, 1.1vw, 16px);\n    padding-left: clamp(18px, 1.7vw, 26px);\n    aspect-ratio: 5 / 2;\n    isolation: isolate;\n    overflow: hidden;\n    border: 2px solid var(--lb-edge);\n    border-radius: var(--lb-r);\n    background: #0c0d10;\n    box-shadow: var(--lb-shadow);\n    color: #fff;\n    text-decoration: none;\n    transition: transform 0.3s var(--lb-ease), box-shadow 0.3s ease;\n  }\n  .gg-art {\n    position: absolute;\n    inset: 0;\n    z-index: -1;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    object-position: right center;\n    transform-origin: 70% 50%;\n    transition: transform 0.8s var(--lb-ease), filter 0.5s ease;\n  }\n  /* the box's light ring + top line, drawn OVER the art so the edge reads on bright pictures */\n  .gg-tile::after {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    z-index: 3;\n    border-radius: inherit;\n    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.13);\n    pointer-events: none;\n  }\n  /* hover: one sheen sweeps across the glass */\n  .gg-tile::before {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    z-index: 2;\n    background: linear-gradient(105deg, transparent 38%, rgba(255, 255, 255, 0.13) 50%, transparent 62%);\n    transform: translateX(-110%);\n    pointer-events: none;\n  }\n\n  .gg-meta {\n    position: relative;\n    z-index: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: flex-start;\n    min-width: 0;\n    max-width: 52%;\n  }\n  /* the rule that draws out above the name on hover, in the game's colour */\n  .gg-meta::before {\n    content: \"\";\n    width: 26px;\n    height: 3px;\n    margin-bottom: 9px;\n    border-radius: 2px;\n    background: var(--glow);\n    box-shadow: 0 0 10px var(--glow);\n    transform: scaleX(0);\n    transform-origin: left;\n    transition: transform 0.45s var(--lb-ease);\n  }\n  .gg-name {\n    margin: 0;\n    font: 800 clamp(16px, 1.2vw, 19px)/1.16 'Sora', sans-serif;\n    letter-spacing: 0.005em;\n    text-transform: uppercase;\n    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);\n    display: -webkit-box;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n    overflow: hidden;\n  }\n  .gg-sub {\n    max-width: 100%;\n    margin: 7px 0 0;\n    font: 500 12px/1.3 'Sora', sans-serif;\n    color: rgba(255, 255, 255, 0.68);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  /* the game's icon: a small raised badge left of the name */\n  .gg-icon {\n    position: relative;\n    z-index: 1;\n    flex: none;\n    width: clamp(46px, 3.9vw, 58px);\n    height: auto;\n    aspect-ratio: 1;\n    object-fit: cover;\n    border: 2px solid var(--lb-edge);\n    border-radius: 10px;\n    background: #18191d;\n    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.12), 0 10px 20px -8px rgba(0, 0, 0, 0.85);\n    transition: transform 0.45s var(--lb-ease), box-shadow 0.3s ease;\n  }\n\n  a.gg-tile:hover,\n  a.gg-tile:focus-visible {\n    transform: translateY(-3px);\n    box-shadow: var(--lb-shadow-hover), 0 16px 34px -18px var(--glow);\n  }\n  a.gg-tile:hover .gg-art,\n  a.gg-tile:focus-visible .gg-art { transform: scale(1.05); }\n  a.gg-tile:hover::before,\n  a.gg-tile:focus-visible::before { transform: translateX(110%); transition: transform 0.9s var(--lb-ease); }\n  a.gg-tile:hover .gg-meta::before,\n  a.gg-tile:focus-visible .gg-meta::before { transform: scaleX(1); }\n  a.gg-tile:hover .gg-icon,\n  a.gg-tile:focus-visible .gg-icon {\n    transform: translateY(-3px) rotate(-5deg) scale(1.05);\n    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.2), 0 14px 24px -8px rgba(0, 0, 0, 0.9);\n  }\n  a.gg-tile:focus-visible { outline: 2px solid var(--glow); outline-offset: 3px; }\n  a.gg-tile:active { transform: translateY(-1px); transition-duration: 0.1s; }\n\n  /* Coming soon: not a link; the art waits in grey and wakes up when pointed at */\n  .gg-soon .gg-art { filter: grayscale(0.9) brightness(0.62); }\n  .gg-soon .gg-icon { filter: grayscale(1); opacity: 0.75; }\n  .gg-soon .gg-sub { color: rgba(255, 255, 255, 0.5); }\n  .gg-soon:hover .gg-art { filter: grayscale(0.25) brightness(0.8); }\n  .gg-pill {\n    margin-bottom: 9px;\n    padding: 4px 8px;\n    border-radius: 4px;\n    font: 700 9.5px/1 'Sora', sans-serif;\n    letter-spacing: 0.09em;\n    text-transform: uppercase;\n    color: rgba(255, 255, 255, 0.82);\n  }\n\n  /* Also on the way: the grid's last cell, a sunken well the size of a tile.\n     On 2 columns it spans the row so the grid always ends even. */\n  .gg-later {\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    gap: 10px;\n    min-width: 0;\n    padding: 0 clamp(18px, 1.7vw, 26px);\n    border-radius: var(--lb-r);\n    background: var(--lb-well);\n    box-shadow: var(--lb-ring-well);\n  }\n  @media (max-width: 1100px) { .gg-later { grid-column: 1 / -1; padding-block: 18px; } }\n  .gg-later-label {\n    margin: 0;\n    font: 700 10.5px/1 'Sora', sans-serif;\n    letter-spacing: 0.1em;\n    text-transform: uppercase;\n    color: rgba(255, 255, 255, 0.5);\n  }\n  .gg-later-row { display: flex; align-items: center; gap: 14px; }\n  .gg-later-count { font: 800 clamp(24px, 2vw, 30px)/1 'Sora', sans-serif; color: #fff; }\n  /* icons overlap like a hand of cards and fan out when the well is pointed at */\n  .gg-stack { display: flex; min-width: 0; }\n  .gg-stack img {\n    flex: none;\n    width: 34px;\n    height: 34px;\n    margin-left: -9px;\n    border: 2px solid var(--lb-edge);\n    border-radius: 7px;\n    object-fit: cover;\n    background: #18191d;\n    filter: grayscale(0.5) brightness(0.9);\n    box-shadow: 0 4px 10px -4px rgba(0, 0, 0, 0.8);\n    transition: margin 0.4s var(--lb-ease), filter 0.3s ease, transform 0.4s var(--lb-ease);\n  }\n  .gg-stack img:first-child { margin-left: 0; }\n  .gg-later:hover .gg-stack img { margin-left: -2px; filter: none; }\n  .gg-later:hover .gg-stack img:first-child { margin-left: 0; }\n  .gg-stack img:hover { transform: translateY(-3px); }\n  .gg-later-names {\n    margin: 0;\n    font: 500 12px/1.4 'Sora', sans-serif;\n    color: rgba(255, 255, 255, 0.6);\n    display: -webkit-box;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n    overflow: hidden;\n  }\n\n  .gg-ph { background: linear-gradient(90deg, #18181b 25%, #222226 50%, #18181b 75%); background-size: 200% 100%; animation: shimmer 1.2s linear infinite; }\n  .gg-ph::before, .gg-ph::after { display: none; }\n\n  @media (max-width: 970px) {\n    .gg-section { padding: 56px 5% 36px; }\n  }\n  /* phones: one column of shorter tiles (3:1) so nine of them stay a short scroll */\n  @media (max-width: 640px) {\n    .gg-tile { aspect-ratio: 3 / 1; }\n    .gg-tile { gap: 12px; padding-left: 16px; }\n    .gg-meta { max-width: 56%; }\n    .gg-meta::before { margin-bottom: 7px; }\n    .gg-name { font-size: 16px; }\n    .gg-sub { font-size: 11px; margin-top: 4px; }\n    .gg-pill { margin-bottom: 7px; }\n    .gg-icon { width: 44px; border-radius: 9px; }\n    .gg-later { gap: 8px; padding-block: 16px; }\n    .gg-stack img { width: 28px; height: 28px; }\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    .gg-tile, .gg-art, .gg-icon, .gg-tile::before, .gg-meta::before, .gg-stack img { transition: none !important; }\n    a.gg-tile:hover, a.gg-tile:focus-visible { transform: none; }\n    a.gg-tile:hover .gg-art { transform: none; }\n    a.gg-tile:hover .gg-icon { transform: none; }\n    a.gg-tile:hover::before { transform: translateX(-110%); }\n    .gg-ph { animation: none; }\n  }\n  ";
