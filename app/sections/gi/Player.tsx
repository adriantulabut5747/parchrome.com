import { Wired } from './Wired';
import { wire } from './Player.wire';

export function Player() {
  return (
    <Wired className="gi gi--klee gp" wire={wire}>
        <div className="gi-frame">
          {/* PLAYER LOOKUP (Oct 23 2026). One page for every player: /genshin-impact/player/<UID>
               (site/_redirects 200 rule) reads the UID from the address; with no UID it's the search.
               Data: /api/genshin (netlify/functions/genshin-api.mjs -> Enka.Network) + the id maps in
               /genshin-enka-map.json (scripts/genshin-feed.py). Built by genshin-player.js. */}
          {/* NO UID: the search. */}
          <div id="gpHome" hidden data-gk-show="">
            <header className="gi-tb gp-tb">
              <img className="gi-tb-art" src="/images/genshin/namecard/lookup.webp" alt="" fetchPriority="high" />
              {' '}
              <div className="gi-tb-body">
                <img className="gi-tb-icon" src="/images/genshin/nav/player.webp" alt="" width="76" height="76" />
                {' '}
                <div className="gi-tb-copy">
                  <h1 className="gi-title">
                    <span className="gi-vh">Genshin Impact </span>
                    Player{' '}
                    <em>lookup</em>
                  </h1>
                  <p className="gi-tb-desc">Any player's profile card and showcase by UID: Adventure Rank, Spiral Abyss, and every shown character's build, weapon and artifacts.</p>
                </div>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Try your own UID first, then a friend’s. They’ll never know Klee peeked!</span>
              </p>
            </div>
            {/* The search (Oct 28 2026, Adrian: "simplify it, make it look more professional"): one
                 focused panel on the Mondstadt map. The UID field is the only thing to do; recent
                 lookups sit right under it as chips (genshin-player.js); the foot says what a lookup
                 gives you. Replaced the empty profile card (grey medals + a tray of dashes). */}
            <section className="gp-first" aria-labelledby="gpLookT">
              <div className="gi-box gp-search">
                <div className="gp-card-art" aria-hidden="true">
                  <img src="/images/genshin/art/teyvat-map.webp" alt="" decoding="async" />
                </div>
                <div className="gp-search-main">
                  <p className="gi-label gp-search-k">Search by UID · every server</p>
                  <h2 className="gp-search-t" id="gpLookT">Find any Traveler</h2>
                  <form className="gi-look-form" id="gpLook" autoComplete="off" noValidate>
                    <label className="gi-uid">
                      <span className="gi-vh">Player UID</span>
                      {' '}
                      <input type="text" inputMode="numeric" maxLength={10} placeholder="UID, like 800123456" spellCheck="false" />
                      {' '}
                      <span className="gi-uid-server" />
                    </label>
                    {' '}
                    <button type="submit" className="gi-key gi-key--red" aria-label="Search">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="11" cy="11" r="6.5" />
                        <path d="m20 20-4.2-4.2" />
                      </svg>
                      <span className="gi-key-t">Track</span>
                    </button>
                  </form>
                  <p className="gi-look-status" aria-live="polite">Your UID is in the bottom right of the Paimon Menu.</p>
                  {/* Recent lookups (this browser): face, nickname, UID. */}
                  <div className="gp-recent" id="gpRecent" hidden>
                    <span className="gi-label">Recent</span>
                    {' '}
                    <div className="gp-recent-list" id="gpRecentList" />
                    {' '}
                    <button type="button" className="gp-recent-x" id="gpRecentClear">Clear</button>
                  </div>
                </div>
                <ul className="gp-gets" aria-label="What a lookup shows">
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.4l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />
                    </svg>
                    <span>
                      <b>Profile</b>
                      <small>AR, World Level, achievements</small>
                    </span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 20a8 8 0 1 1 8-8 6 6 0 0 1-6 6 4.5 4.5 0 0 1-4.5-4.5A3 3 0 0 1 12.5 10a1.6 1.6 0 0 1 1.5 1.6" />
                    </svg>
                    <span>
                      <b>Endgame</b>
                      <small>Abyss and Theater progress</small>
                    </span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M14.5 4h5.5v5.5L10 19.5 4.5 14zM7 16.5 4 19.5M11 7l6 6" />
                    </svg>
                    <span>
                      <b>Builds</b>
                      <small>Weapon, artifacts, final stats</small>
                    </span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
                    </svg>
                    <span>
                      <b>Build card</b>
                      <small>Save a build as a picture</small>
                    </span>
                  </li>
                </ul>
              </div>
            </section>
            {/* Three drawn tips. The server rows
                 light up as a UID is typed (genshin-player.js); data-s = GI.uidServer's names. */}
            <section className="gi-sec gp-tips-sec" aria-labelledby="gpHowT">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="gpHowT">
                    Before you{' '}
                    <em>search.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>No builds? The player has to turn on “Show Character Details”. Kaeya keeps his off.</span>
                </p>
              </div>
              <div className="gp-tips">
                <article className="gi-box gp-tip">
                  <div className="gp-tip-art gp-pm" aria-hidden="true">
                    <div className="gp-pm-grid">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    {' '}
                    <span className="gp-pm-uid">
                      UID{' '}
                      <b>800123456</b>
                    </span>
                  </div>
                  <p className="gp-rec-k">
                    <i className="gp-n">1</i>
                    Paimon Menu
                  </p>
                  <h3>Where the UID is</h3>
                  <p>Open the Paimon Menu: the UID is the number in the bottom right corner. It's 9 or 10 digits.</p>
                </article>
                <article className="gi-box gp-tip">
                  <ul className="gp-tip-art gp-srv" aria-label="UID first digit and server">
                    <li data-s="America">
                      <b>6</b>
                      America
                    </li>
                    <li data-s="Europe">
                      <b>7</b>
                      Europe
                    </li>
                    <li data-s="Asia">
                      <b>8</b>
                      Asia
                    </li>
                    <li data-s="TW · HK · MO">
                      <b>9</b>
                      TW · HK · MO
                    </li>
                    <li data-s="China">
                      <b>1-3</b>
                      China
                    </li>
                    <li data-s="China (B)">
                      <b>5</b>
                      China (B)
                    </li>
                  </ul>
                  <p className="gp-rec-k">
                    <i className="gp-n">2</i>
                    Server
                  </p>
                  <h3>The first digit is the server</h3>
                  <p>Type a UID above and its server lights up here. A 10-digit UID carries it in the second digit.</p>
                </article>
                <article className="gi-box gp-tip">
                  <div className="gp-tip-art gp-noshow-art" aria-hidden="true">
                    <div className="gp-ghosts">
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="gp-switch">
                      <span>Show Character Details</span>
                      <i />
                    </div>
                  </div>
                  <p className="gp-rec-k">
                    <i className="gp-n">3</i>
                    Profile
                  </p>
                  <h3>Builds need the showcase</h3>
                  <p>Builds only appear for characters in the player's Character Showcase, with "Show Character Details" turned on.</p>
                </article>
              </div>
            </section>
            {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
                 feedback box (11layout.js). Answers follow the page's own boxes and notes. */}
            <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="gpQaT">
              <div className="gi-qa-side">
                <header className="gi-sec-head">
                  <div>
                    <h2 className="gi-title" id="gpQaT">
                      Ask{' '}
                      <em>Klee.</em>
                    </h2>
                  </div>
                </header>
                <div className="gi-klee">
                  <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                  <p>
                    <b>Klee</b>
                    <span>Don’t see your question? Send it to Klee with the form.</span>
                  </p>
                </div>
                <div data-feedback="" />
              </div>
              <div className="gi-qa-list">
                <details className="gi-qa-item" name="qa">
                  <summary>
                    <span className="gi-qa-ico">
                      <img src="/images/genshin/nav/player.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                    </span>
                    <span className="gi-qa-q">Where do I find a UID?</span>
                    <i className="gi-qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="gi-qa-a">
                    <p>Open the Paimon Menu: it’s the number in the bottom right corner, 9 or 10 digits long.</p>
                  </div>
                </details>
                <details className="gi-qa-item" name="qa">
                  <summary>
                    <span className="gi-qa-ico">
                      <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                    </span>
                    <span className="gi-qa-q">Why can’t I see someone’s builds?</span>
                    <i className="gi-qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="gi-qa-a">
                    <p>Builds only appear for characters in the player’s Character Showcase, with “Show Character Details” turned on in game.</p>
                  </div>
                </details>
                <details className="gi-qa-item" name="qa">
                  <summary>
                    <span className="gi-qa-ico">
                      <img src="/images/genshin/nav/discover.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                    </span>
                    <span className="gi-qa-q">What does the first digit mean?</span>
                    <i className="gi-qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="gi-qa-a">
                    <p>The server: 6 America, 7 Europe, 8 Asia, 9 TW · HK · MO, 1 to 3 and 5 China. A 10-digit UID carries it in the second digit.</p>
                  </div>
                </details>
                <details className="gi-qa-item" name="qa">
                  <summary>
                    <span className="gi-qa-ico">
                      <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                    </span>
                    <span className="gi-qa-q">Does the player know I looked them up?</span>
                    <i className="gi-qa-tog" aria-hidden="true" />
                  </summary>
                  <div className="gi-qa-a">
                    <p>No. The lookup only reads what their profile already shows everyone, through Enka.Network. Your recent lookups stay in this browser.</p>
                  </div>
                </details>
              </div>
            </section>
          </div>
          {/* A UID: the player. The card (its UID line is the search + Copy / Link / Refresh), then the showcase. Every state (loading, not found,
               maintenance...) is drawn into #gpCard by genshin-player.js. */}
          <div id="gpPlayer" hidden>
            <article className="gp-card is-loading" id="gpCard" aria-live="polite" />
            <section className="gi-sec gp-show" id="showcase" aria-labelledby="gpShowT" hidden>
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="gpShowT">
                    Character{' '}
                    <em>showcase.</em>
                  </h2>
                  <p className="mch-sec-sub" id="gpShowSub">The characters this player shows on their profile.</p>
                </div>
              </header>
              <div className="gi-tray gp-chars" id="gpChars" role="tablist" aria-label="Characters" />
              <div id="gpBuild" />
              {/* CARD STUDIO, under the card (Oct 23 2026): three labelled groups (Picture, Text, Style)
                   and the save keys along the foot. Everything is a class or a style on the card, so the
                   page and the downloaded picture always match; remembered in this browser
                   (genshin-player.js "CARD STUDIO"). */}
              <div className="gi-box gp-studio" id="gpCardBar" hidden>
                {/* Phones (Oct 28 2026): the save keys come first and the options fold away in here;
                     desktop opens it and hides the summary (genshin-player.js "CARD STUDIO"). */}
                <details className="gp-st-more" id="gpStMore">
                  <summary className="gp-st-sum">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                      <circle cx="16" cy="7" r="2" />
                      <circle cx="10" cy="17" r="2" />
                    </svg>
                    <span>Customize the card</span>
                    <small>Picture, text, shape, colour</small>
                  </summary>
                  <div className="gp-st-grid">
                    <section className="gp-st-grp" aria-labelledby="gpStPic">
                      <h3 className="gi-label" id="gpStPic">Picture</h3>
                      <div className="gp-st-art">
                        <span className="gp-st-thumb" id="gpArtThumb" aria-hidden="true" />
                        {' '}
                        <span>
                          <b id="gpArtSrc">Official wish art</b>
                          <small id="gpArtHint" aria-live="polite" />
                        </span>
                      </div>
                      <div className="gp-st-keys">
                        <button type="button" className="gi-key" id="gpArtUp">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 14v6h14v-6" />
                          </svg>
                          <span>Upload</span>
                        </button>
                        {' '}
                        <button type="button" className="gi-key" id="gpArtMove" aria-pressed="false">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
                          </svg>
                          <span>Move</span>
                        </button>
                        {' '}
                        <button type="button" className="gi-key" id="gpArtReset" title="Reset the position" aria-label="Reset the picture's position">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5" />
                          </svg>
                        </button>
                        {' '}
                        <button type="button" className="gi-key" id="gpArtDel" hidden>
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                          <span>Remove</span>
                        </button>
                        {' '}
                        <input type="file" id="gpArtFile" accept="image/*" hidden />
                      </div>
                      {' '}
                      <label className="gp-st-zoom" id="gpZoomRow" hidden>
                        <span className="gi-label">Zoom</span>
                        <input type="range" id="gpZoom" min="50" max="300" step="1" />
                        <output id="gpZoomV" htmlFor="gpZoom" />
                      </label>
                      {' '}
                      <label className="gp-st-field" id="gpCreditRow" hidden>
                        <span className="gi-label">Artist credit</span>
                        <span className="gi-uid gp-st-in">
                          <input type="text" id="gpCredit" maxLength={40} placeholder="Artist's name or @handle" spellCheck="false" />
                        </span>
                      </label>
                    </section>
                    <section className="gp-st-grp" aria-labelledby="gpStText">
                      <h3 className="gi-label" id="gpStText">Text</h3>
                      {' '}
                      <label className="gi-uid gp-st-in">
                        <span className="gi-vh">Caption on the card</span>
                        <input type="text" id="gpCaption" maxLength={40} placeholder="Caption: your name, a team, a quote" spellCheck="false" />
                      </label>
                      {' '}
                      <div className="gi-tray gi-tray--sm gp-opts" role="group" aria-label="What the card shows">
                        <button type="button" className="gi-tab" data-opt="uid">UID</button>
                        {' '}
                        <button type="button" className="gi-tab" data-opt="name">Username</button>
                        {' '}
                        <button type="button" className="gi-tab" data-opt="rolls">Roll counts</button>
                        {' '}
                        <button type="button" className="gi-tab" data-opt="brk">Substat breakdown</button>
                      </div>
                    </section>
                    <section className="gp-st-grp" aria-labelledby="gpStStyle">
                      <h3 className="gi-label" id="gpStStyle">Style</h3>
                      <div className="gi-tray gi-tray--sm gp-shape" role="radiogroup" aria-label="Card shape">
                        <button type="button" className="gi-tab" role="radio" data-shape="land">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="3" y="6.5" width="18" height="11" rx="1.5" />
                          </svg>
                          Landscape
                        </button>
                        {' '}
                        <button type="button" className="gi-tab" role="radio" data-shape="port">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="6.5" y="3" width="11" height="18" rx="1.5" />
                          </svg>
                          Portrait
                        </button>
                      </div>
                      <div className="gi-tray gi-tray--sm gp-shape" role="radiogroup" aria-label="Card colour">
                        <button type="button" className="gi-tab" role="radio" data-ada="0">
                          <i className="gp-dot gp-dot--el" />
                          Element colour
                        </button>
                        {' '}
                        <button type="button" className="gi-tab" role="radio" data-ada="1">
                          <i className="gp-dot gp-dot--art" />
                          From the art
                        </button>
                      </div>
                    </section>
                  </div>
                </details>
                <div className="gp-st-foot">
                  <span className="gi-label">Save as a picture</span>
                  {' '}
                  <p className="gi-look-status gp-card-st" id="gpCardSt" aria-live="polite" />
                  <div className="gi-acts">
                    <button type="button" className="gi-key gi-key--red" id="gpDl">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
                      </svg>
                      <span>Download</span>
                    </button>
                    {' '}
                    <button type="button" className="gi-key" id="gpDl2" title="Twice the size, for big screens">
                      <span>2x</span>
                    </button>
                    {' '}
                    <button type="button" className="gi-key" id="gpCopyImg" hidden>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                      </svg>
                      <span>Copy image</span>
                    </button>
                    {' '}
                    <button type="button" className="gi-key" id="gpShareImg" hidden>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 13v7h14v-7" />
                      </svg>
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
            {/* Every build side by side (2+ characters with details). A row picks that character above. */}
            <section className="gi-sec gp-roster" id="gpRoster" aria-labelledby="gpRosterT" hidden>
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="gpRosterT">
                    Every build at a{' '}
                    <em>glance.</em>
                  </h2>
                  <p className="mch-sec-sub">Pick a row to open that build above.</p>
                </div>
              </header>
              <div className="gi-box gp-table-wrap">
                <table className="gp-table">
                  <thead>
                    <tr>
                      <th scope="col">Character</th>
                      <th scope="col">Lv</th>
                      <th scope="col">Cons</th>
                      <th scope="col">Talents</th>
                      <th scope="col">Weapon</th>
                      <th scope="col">Sets</th>
                      <th scope="col">CRIT</th>
                      <th scope="col">CV</th>
                    </tr>
                  </thead>
                  <tbody id="gpRosterBody" />
                </table>
              </div>
            </section>
            {/* The namecards the player shows on their profile (showNameCardIdList). */}
            <section className="gi-sec gp-ncs" id="gpNamecards" aria-labelledby="gpNcT" hidden>
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="gpNcT">
                    Namecard{' '}
                    <em>collection.</em>
                  </h2>
                  <p className="mch-sec-sub" id="gpNcSub" />
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Tap any namecard to see it full size and where it comes from.</span>
                </p>
              </div>
              <ul className="gp-nc-list" id="gpNcList" />
            </section>
            {/* A namecard, big: name, type, and its in-game text + source (yatta, fetched on open). */}
            <dialog className="gp-dlg" id="gpNcDlg" aria-labelledby="gpDlgT">
              <form method="dialog">
                <button className="gi-key gp-dlg-x" aria-label="Close">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </form>
              <div className="gp-dlg-art">
                <img alt="" id="gpDlgImg" />
              </div>
              <div className="gp-dlg-body">
                <p className="gi-label" id="gpDlgType" />
                <h3 id="gpDlgT" />
                <p className="gp-dlg-src" id="gpDlgSrc" />
                <p className="gp-dlg-desc" id="gpDlgDesc" />
              </div>
            </dialog>
          </div>
          <p className="gi-note">Player data comes from Enka.Network, which reads the in-game profile. Parchrome doesn't store any player's data; recent searches stay in your browser.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Player data and pictures: Enka.Network.</p>
        </div>
    </Wired>
  );
}
