import { More } from './parts';
import { Wired } from './Wired';
import { wire } from './TierList.wire';

export function TierList() {
  return (
    <Wired className="gi gi--klee tlp" wire={wire}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb on the Harbingers art (a lineup, for a ranking page). */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/art/fatui-harbingers.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/tier-list.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Tier list{' '}
                  <em>maker</em>
                </h1>
                <p className="gi-tb-desc">Rank every character, weapon or artifact set your way, then share the link or download the picture.</p>
                <ul className="gi-tb-facts">
                  <li>
                    <b>3</b>
                    lists
                  </li>
                  <li>
                    Drag, or{' '}
                    <b>tap</b>
                    {' '}then tap a tier
                  </li>
                  <li>
                    Saved in the{' '}
                    <b>link</b>
                  </li>
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span>Rank characters, weapons or artifact sets, then share the link or save the picture.</span>
            </p>
          </div>
          {/* THE MAKER (genshin-tierlist.js; behaves like the CoC maker, coc-tierlist.js). The board is the state,
               copied into the address on every change. */}
          <section className="gi-sec tl tl-first" id="tierlist" aria-labelledby="tlT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="tlT">
                  <span data-mode="characters">
                    Characters{' '}
                    <em>tier list.</em>
                  </span>
                  <span data-mode="weapons" hidden>
                    Weapons{' '}
                    <em>tier list.</em>
                  </span>
                  <span data-mode="artifacts" hidden>
                    Artifact sets{' '}
                    <em>tier list.</em>
                  </span>
                </h2>
              </div>
              <div className="gi-acts">
                <button type="button" className="gi-key" id="tlEdit" aria-pressed="false">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" />
                  </svg>
                  <span>Edit tiers</span>
                </button>
                {' '}
                <button type="button" className="gi-key" id="tlImportBtn" aria-expanded="false" aria-controls="tlImport">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 4h6v3H9z" />
                    <path d="M15 5.5h2a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V7A1.5 1.5 0 0 1 7 5.5h2" />
                    <path d="M9 12h6M9 15.5h4" />
                  </svg>
                  <span>Import list</span>
                </button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Drag a picture into a tier, or tap it and then tap the tier.</span>
              </p>
            </div>
            {/* Load a tier list someone shared: hidden until "Import list". */}
            <form className="tl-import" id="tlImport" autoComplete="off" hidden>
              <label className="gi-vh" htmlFor="tlImportInput">Tier list link</label>
              {' '}
              <span className="tl-import-well">
                <input id="tlImportInput" type="text" inputMode="url" placeholder="Paste a Parchrome tier list link" spellCheck="false" autoCapitalize="none" />
              </span>
              {' '}
              <button type="submit" className="gi-key">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                </svg>
                <span>Load list</span>
              </button>
            </form>
            <div className="tl-bar">
              <div className="gi-tray tl-modes" id="tlModes" role="tablist" aria-label="Rank">
                <button type="button" className="gi-tab" data-type="characters" role="tab">
                  <img src="/images/genshin/nav/characters.webp" alt="" />
                  Characters
                </button>
                {' '}
                <button type="button" className="gi-tab" data-type="weapons" role="tab">
                  <img src="/images/genshin/nav/weapons.webp" alt="" />
                  Weapons
                </button>
                {' '}
                <button type="button" className="gi-tab" data-type="artifacts" role="tab">
                  <img src="/images/genshin/nav/artifacts.webp" alt="" />
                  Artifacts
                </button>
              </div>
              <div className="tl-filters" id="tlFilters" role="group" aria-label="Filter">
                {GK1}
              </div>
            </div>
            <div className="tl-board" id="tlBoard">
              <button type="button" className="gi-key tl-add" id="tlAdd">+ Add tier</button>
            </div>
            <div className="tl-pool-head">
              <h3 className="tl-pool-label">
                Unranked{' '}
                <span id="tlLeft" />
              </h3>
              <div className="tl-actions">
                <button type="button" className="gi-key" id="tlReset">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 2.64-6.36L3 8.27" />
                    <path d="M3 3v5.27h5.27" />
                  </svg>
                  <span>Reset</span>
                </button>
                {' '}
                <button type="button" className="gi-key" id="tlCopy">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  <span>Copy link</span>
                </button>
                {' '}
                <button type="button" className="gi-key gi-key--red" id="tlPng">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                  </svg>
                  <span>Download image</span>
                </button>
              </div>
            </div>
            <div className="tl-pool tl-zone" id="tlPool">
              {GK2}
            </div>
            <dialog className="tl-dlg" id="tlConfirm" aria-labelledby="tlConfirmTitle" aria-describedby="tlConfirmText">
              <div className="gi-box tl-dlg-box">
                <h2 className="tl-dlg-title" id="tlConfirmTitle" />
                <p className="tl-dlg-text" id="tlConfirmText" />
                <div className="tl-dlg-acts">
                  <button type="button" className="gi-key" id="tlConfirmNo" autoFocus>Cancel</button>
                  {' '}
                  <button type="button" className="gi-key gi-key--red" id="tlConfirmOk" />
                </div>
              </div>
            </dialog>
            <p className="tl-toast" id="tlToast" role="status" aria-live="polite" />
          </section>
          <section className="gi-sec" aria-labelledby="tlTipsT">
            <div className="gi-tips">
              <p className="gi-eyebrow" id="tlTipsT">How it works</p>
              <ul className="gi-box">
                <li>
                  <b>Your list lives in the link</b>
                  <p>Every move updates the page's address. Copy it and anyone who opens it sees your exact board, tier names included.</p>
                </li>
                <li>
                  <b>Rename and add tiers</b>
                  <p>Tap a letter to rename it (up to 20 letters, like "Abyss MVP"). Add tiers down to I, or remove any with its ×.</p>
                </li>
                <li>
                  <b>Keyboard works too</b>
                  <p>Tab to a tile, press Enter, then 1 to 9 to drop it into that tier, or 0 to send it back to Unranked.</p>
                </li>
              </ul>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the page's own boxes and notes. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="tlQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="tlQaT">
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
                    <img src="/images/genshin/nav/tier-list.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where is my list saved?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>In the link: every move updates the page’s address. Copy it and anyone who opens it sees your exact board, tier names included.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Can I rename or add tiers?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes. Tap a letter to rename it (up to 20 letters, like “Abyss MVP”). Add tiers down to I, or remove any with its ×.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/weapons.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Can I rank weapons and artifact sets too?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes. Switch between Characters, Weapons and Artifacts above the board: three lists, ranked the same way.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/discover.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Can I use it without a mouse?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes. Tab to a tile, press Enter, then 1 to 9 to drop it into that tier, or 0 to send it back to Unranked.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/tier-list">
            <a className="gi-box gi-card" href="/genshin-impact/characters">
              <div>
                <b>All characters</b>
                <p>Every playable character, by nation or newest first.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/artifact-scorer">
              <div>
                <b>Artifact scorer</b>
                <p>Crit value, roll count and upgrade odds for any 5★ piece.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">A blank board to make your own; Parchrome doesn't rank anything here. Weapons start at 3★ (1★ and 2★ are left out). New characters, weapons and sets appear on their own when the game adds them.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Characters, weapons and artifact sets: Project Amber (gi.yatta.moe) and the Genshin Impact Wiki (Fandom, CC BY-SA).</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <button type="button" className="tl-chip" data-filter="" aria-pressed="true" data-gk="" inert>
    <span>All</span>
  </button>
  <button type="button" className="tl-chip tl-el" data-filter="pyro" aria-pressed="false" data-gk="" inert>
    <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Pyro</span>
  </button>
  <button type="button" className="tl-chip tl-el" data-filter="hydro" aria-pressed="false" data-gk="" inert>
    <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Hydro</span>
  </button>
  <button type="button" className="tl-chip tl-el" data-filter="anemo" aria-pressed="false" data-gk="" inert>
    <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Anemo</span>
  </button>
  <button type="button" className="tl-chip tl-el" data-filter="electro" aria-pressed="false" data-gk="" inert>
    <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Electro</span>
  </button>
  <button type="button" className="tl-chip tl-el" data-filter="dendro" aria-pressed="false" data-gk="" inert>
    <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Dendro</span>
  </button>
  <button type="button" className="tl-chip tl-el" data-filter="cryo" aria-pressed="false" data-gk="" inert>
    <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Cryo</span>
  </button>
  <button type="button" className="tl-chip tl-el" data-filter="geo" aria-pressed="false" data-gk="" inert>
    <img width="64" height="64" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Geo</span>
  </button>
</>
);
const GK2 = (
<>
  <button type="button" className="tl-tile r5" data-id="143" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="140" data-tags="hydro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="148" data-tags="electro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="150" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="133" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="129" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="131" data-tags="pyro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="132" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="130" data-tags="geo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="128" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="127" data-tags="geo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="126" data-tags="geo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="125" data-tags="hydro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="123" data-tags="pyro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="124" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="122" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="120" data-tags="electro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="121" data-tags="hydro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="119" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="116" data-tags="electro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="115" data-tags="hydro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="114" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="112" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="113" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="110" data-tags="electro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="111" data-tags="electro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="109" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="108" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="107" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="106" data-tags="pyro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="104" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="105" data-tags="electro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="103" data-tags="geo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="101" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="100" data-tags="geo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="102" data-tags="hydro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="99" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="95" data-tags="hydro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="98" data-tags="electro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="97" data-tags="electro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="96" data-tags="pyro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="94" data-tags="geo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="92" data-tags="pyro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="93" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="90" data-tags="pyro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="91" data-tags="geo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="88" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="89" data-tags="hydro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="86" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="87" data-tags="hydro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="85" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="83" data-tags="anemo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="84" data-tags="pyro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="61" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="82" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="81" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="80" data-tags="cryo" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="79" data-tags="pyro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r5" data-id="78" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    <img className="tl-badge" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
  </button>
  <button type="button" className="tl-tile r4" data-id="77" data-tags="dendro" data-gk="" inert>
    <img width="128" height="128" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
  </button>
</>
);
