import { Wired } from './Wired';
import { Head, More } from './parts';
import { wire } from './Player.wire';
import sample from './player-card.webp';
import './player.css';

export function Player() {
  return (
    <Wired className="gi gi--klee gp" wire={wire}>
        <div className="gi-frame">
          {/* One page for every player: /genshin-impact/player/<UID> (site/_redirects 200 rule) reads the UID from the
               address; with no UID it's the search. Data: /api/genshin (netlify/functions/genshin-api.mjs, which asks
               Enka.Network) + the id maps in /genshin-enka-map.json. Drawn by Player.wire.ts. */}
          <div id="gpHome" hidden data-gk-show="">
            <Head title="Player lookup" art="/images/genshin/art/floating-city.webp">Look up any player: their profile, builds, weapons and artifacts.</Head>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Try your own UID first, then a friend’s. They’ll never know Klee peeked!</span>
              </p>
            </div>
            <section className="gp-first" aria-labelledby="gpLookT">
              <div className="gi-box gp-search">
                <div className="gp-card-art" aria-hidden="true">
                  <img src="/images/genshin/art/teyvat-map.webp" alt="" decoding="async" />
                </div>
                <div className="gp-search-main">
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
                    <button type="submit" className="gi-key gi-key--red">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="11" cy="11" r="6.5" />
                        <path d="m20 20-4.2-4.2" />
                      </svg>
                      <span className="gi-key-t">Look up</span>
                    </button>
                  </form>
                  <p className="gi-look-status" aria-live="polite">Your UID is in the bottom right of the Paimon Menu. Every server works.</p>
                  {/* Recent lookups (this browser): face, nickname, UID. */}
                  <div className="gp-recent" id="gpRecent" hidden>
                    <span className="gi-label">Recent</span>
                    {' '}
                    <div className="gp-recent-list" id="gpRecentList" />
                    {' '}
                    <button type="button" className="gp-recent-x" id="gpRecentClear">Clear</button>
                  </div>
                </div>
              </div>
            </section>
            <section className="gi-sec" aria-labelledby="plyGetT">
              <header className="gi-sec-head"><div><h2 className="gi-title" id="plyGetT">What you <em>get.</em></h2></div></header>
              <div className="gi-sheet">
                <div className="ply-sample">
                  <figure><img src={sample} alt="An example build card: Klee's portrait, weapon, stats and artifacts" width="1280" height="600" loading="lazy" decoding="async" /></figure>
                  <ul>
                    <li><b>A card for every build</b>Weapon, final stats, artifacts and crit value.</li>
                    <li><b>Yours to save</b>Download or copy it, with your own picture and caption if you like.</li>
                    <li><b>The whole profile</b>Adventure Rank, achievements, Spiral Abyss and namecards.</li>
                  </ul>
                </div>
              </div>
            </section>
            <More here="/genshin-impact/player" />
          </div>
          {/* A UID: the player. Every state (loading, not found, maintenance...) is drawn into #gpCard. */}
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
              {/* Under the card: its shape and the save keys, then the rest folded away. Everything is a class or a style on
                   the card, so the page and the downloaded picture always match; remembered in this browser. */}
              <div className="gi-box gp-studio" id="gpCardBar" hidden>
                <div className="gp-st-foot">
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
                  <p className="gi-look-status gp-card-st" id="gpCardSt" aria-live="polite" />
                  <div className="gi-acts">
                    <button type="button" className="gi-key gi-key--red" id="gpDl">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
                      </svg>
                      <span>Download</span>
                    </button>
                    {' '}
                    <button type="button" className="gi-key" id="gpDl2">
                      <span>Double size</span>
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
                <details className="gp-st-more" id="gpStMore">
                  <summary className="gp-st-sum">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                      <circle cx="16" cy="7" r="2" />
                      <circle cx="10" cy="17" r="2" />
                    </svg>
                    <span>Customize the card</span>
                    <small>Your own picture, a caption, colours</small>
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
                        <input type="text" id="gpCaption" maxLength={40} placeholder="A caption: your name, a team" spellCheck="false" />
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
                      <h3 className="gi-label" id="gpStStyle">Colour</h3>
                      <div className="gi-tray gi-tray--sm gp-shape" role="radiogroup" aria-label="Card colour">
                        <button type="button" className="gi-tab" role="radio" data-ada="0">
                          <i className="gp-dot gp-dot--el" />
                          Element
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
              </div>
            </section>
            {/* Every build side by side (2+ characters with details). A row picks that character above. */}
            <section className="gi-sec gp-roster" id="gpRoster" aria-labelledby="gpRosterT" hidden>
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="gpRosterT">
                    Every{' '}
                    <em>build.</em>
                  </h2>
                  <p className="mch-sec-sub">Pick one to open its card.</p>
                </div>
              </header>
              <div className="gi-sheet">
                <table className="gp-table">
                  <thead>
                    <tr>
                      <th scope="col">Character</th>
                      <th scope="col">Talents</th>
                      <th scope="col">Weapon</th>
                      <th scope="col">Sets</th>
                      <th scope="col">CRIT</th>
                      <th scope="col">Crit value</th>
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
                    Name
                    <em>cards.</em>
                  </h2>
                </div>
              </header>
              <ul className="gp-nc-list" id="gpNcList" />
              <button type="button" className="gi-showall" id="gpNcAll" hidden />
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
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Player data and pictures: Enka.Network.</p>
        </div>
    </Wired>
  );
}
