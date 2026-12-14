import { More } from './parts';
import { Wired } from './Wired';
import { wire } from './Nations.wire';

export function Nations() {
  return (
    <Wired className="gi gi--klee na" wire={wire}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css) on the painted map (art/teyvat-map.webp, Adrian's pick for the
               player card). Icon = seelie.me's trace of the in-game "map" menu icon (_tools/genshin/seelie-icons.json). */}
          <header className="gi-tb na-tb">
            <img className="gi-tb-art na-tb-art" src="/images/genshin/art/teyvat-map.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="https://static.wikia.nocookie.net/gensin-impact/images/8/80/Emblem_Mondstadt.png/revision/latest/scale-to-width-down/64?cb=20201116194623" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Nations of{' '}
                  <em>Teyvat</em>
                </h1>
                <p className="gi-tb-desc">Every region the Traveler has reached: who rules it, who comes from it, and what you farm there.</p>
                <ul className="gi-tb-facts" id="naFacts">
                  {GK1}
                </ul>
              </div>
            </div>
          </header>
          {/* THE ROAD: a drawn map (genshin-nations.js "MAP", SVG; not to scale, placed from each nation's official
               one-line description) + the nations in release order. Click either to open a nation below. */}
          <section className="gi-sec" id="road" aria-labelledby="naRoadT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="naRoadT">
                  The Traveler's{' '}
                  <em>road.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Hover a region to read where it is, then tap it to open it below. Mondstadt is Klee’s home!</span>
              </p>
            </div>
            <div className="gi-box na-road-box">
              <div className="na-map-wrap">
                <span className="na-scale">Not to scale</span>
                {' '}
                <div className="na-map" id="naMap" data-gk-class="is-in">
                  {GK2}
                </div>
                <div className="na-peek" id="naPeek" aria-live="polite">
                  {GK3}
                </div>
              </div>
              <div className="na-road-side">
                <span className="gi-label">In release order</span>
                {' '}
                <ol className="na-stops" id="naRoad">
                  {GK4}
                </ol>
              </div>
            </div>
          </section>
          {/* THE NATION (?n=<key>): tray, then the dossier. The hero keeps one height for every
               nation (measure() in genshin-nations.js), so switching never moves the tray. */}
          <section className="gi-sec" id="nation" aria-label="Nation">
            <div className="na-bar">
              <div className="gi-tray na-tabs" id="naTabs" role="tablist" aria-label="Nations">
                {GK5}
              </div>
            </div>
            <div className="na-dossier" id="naDossier">
              <div className="gi-box na-hero" id="naHero" data-gk-style="--nc: #5fd3b4; min-height: 443px">
                {GK6}
              </div>
              <div id="naBody">
                {GK7}
              </div>
            </div>
          </section>
          {/* SIDE BY SIDE: every nation in one board, a row opens it. */}
          <section className="gi-sec" id="compare" aria-labelledby="naBoardT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="naBoardT">
                  Side by{' '}
                  <em>side.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Every region’s numbers side by side. Tap a row and Klee opens that region above!</span>
              </p>
            </div>
            <div className="gi-box na-board-box">
              <div className="na-board" id="naBoard" role="table" aria-label="Nations compared">
                {GK8}
              </div>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the page's notes and "how it works" box. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="naQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="naQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee wants to visit every region (with Jean’s permission)! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/discover.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Is this the game’s real map?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. It’s a drawing: each region sits where its official description puts it.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/characters.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why are some characters in no region?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Characters are counted by the nation the game lists them under. The Traveler, Aloy, Skirk and Nicole aren’t tied to one.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why doesn’t “Open today” match my clock?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>It follows the server you pick. The game day starts at 04:00 server time, so Asia, America and Europe change at different hours.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where do the facts come from?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Nation facts, versions and bosses: the Genshin Impact Wiki. Characters, materials and who uses them: Project Amber. Checked daily.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/nations">
            <a className="gi-box gi-card" href="/genshin-impact/farm">
              <div>
                <b>Daily domains</b>
                <p>Which domains are open today on your server, and who of yours needs them.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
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
          </More>
          <p className="gi-note">The map is a drawing, not the game's map: each nation sits where its official description puts it. Characters are counted by the nation the game lists them under; the Traveler, Aloy, Skirk and Nicole aren't tied to one. "Open today" follows the server you pick (the game day starts at 04:00 server time).</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Nation facts, versions and boss lists: the Genshin Impact Wiki (Fandom, CC BY-SA). Characters, materials and who uses them: Project Amber (gi.yatta.moe). Checked daily.</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <li data-gk="" inert>
    <b>8</b>
    regions
  </li>
  <li data-gk="" inert>
    <b>117</b>
    characters
  </li>
  <li data-gk="" inert>
    <b>47</b>
    world bosses
  </li>
  <li data-gk="" inert>
    <b>14</b>
    weekly bosses
  </li>
  <li data-gk="" inert>
    <b>63</b>
    local specialties
  </li>
</>
);
const GK2 = (
<>
  <svg viewBox="0 0 1000 520" aria-hidden="false" role="group" data-gk="" {...{ inert: true }} />
</>
);
const GK3 = (
<>
  <span className="gi-label" data-gk="" inert>Prologue · Version 1.0</span>
  <b data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    Mondstadt
  </b>
  <p data-gk="" inert>A city of freedom that lies in the northeast of Teyvat.</p>
  <small data-gk="" inert>Opened Sep 28, 2020</small>
</>
);
const GK4 = (
<>
  <li data-gk="" inert>
    <button type="button" className="na-stop active" data-n="mondstadt" aria-pressed="true">
      <span className="na-stop-v">1.0</span>
      {' '}
      <span className="na-stop-t">
        <b>Mondstadt</b>
        <small>Welcome To Teyvat</small>
      </span>
      {' '}
      <span className="na-stop-d">Sep 28, 2020</span>
    </button>
  </li>
  <li data-gk="" inert>
    <button type="button" className="na-stop" data-n="liyue" aria-pressed="false">
      <span className="na-stop-v">1.0</span>
      {' '}
      <span className="na-stop-t">
        <b>Liyue</b>
        <small>Welcome To Teyvat</small>
      </span>
      {' '}
      <span className="na-stop-d">Sep 28, 2020</span>
    </button>
  </li>
  <li data-gk="" inert>
    <button type="button" className="na-stop" data-n="inazuma" aria-pressed="false">
      <span className="na-stop-v">2.0</span>
      {' '}
      <span className="na-stop-t">
        <b>Inazuma</b>
        <small>The Immovable God and the Eternal Euthymia</small>
      </span>
      {' '}
      <span className="na-stop-d">Jul 21, 2021</span>
    </button>
  </li>
  <li data-gk="" inert>
    <button type="button" className="na-stop" data-n="sumeru" aria-pressed="false">
      <span className="na-stop-v">3.0</span>
      {' '}
      <span className="na-stop-t">
        <b>Sumeru</b>
        <small>The Morn a Thousand Roses Brings</small>
      </span>
      {' '}
      <span className="na-stop-d">Aug 24, 2022</span>
    </button>
  </li>
  <li data-gk="" inert>
    <button type="button" className="na-stop" data-n="fontaine" aria-pressed="false">
      <span className="na-stop-v">4.0</span>
      {' '}
      <span className="na-stop-t">
        <b>Fontaine</b>
        <small>As Light Rain Falls Without Reason</small>
      </span>
      {' '}
      <span className="na-stop-d">Aug 16, 2023</span>
    </button>
  </li>
  <li data-gk="" inert>
    <button type="button" className="na-stop" data-n="natlan" aria-pressed="false">
      <span className="na-stop-v">5.0</span>
      {' '}
      <span className="na-stop-t">
        <b>Natlan</b>
        <small>Flowers Resplendent on the Sun-Scorched Sojourn</small>
      </span>
      {' '}
      <span className="na-stop-d">Aug 28, 2024</span>
    </button>
  </li>
  <li data-gk="" inert>
    <button type="button" className="na-stop" data-n="nodkrai" aria-pressed="false">
      <span className="na-stop-v">Luna I</span>
      {' '}
      <span className="na-stop-t">
        <b>Nod-Krai</b>
        <small>A Dance of Snowy Tides and Hoarfrost Groves</small>
      </span>
      {' '}
      <span className="na-stop-d">Sep 10, 2025</span>
    </button>
  </li>
  <li data-gk="" inert>
    <button type="button" className="na-stop" data-n="snezhnaya" aria-pressed="false">
      <span className="na-stop-v">7.0</span>
      {' '}
      <span className="na-stop-t">
        <b>Snezhnaya</b>
        <small>Everwinter Without Mercy</small>
      </span>
      {' '}
      <span className="na-stop-d">Aug 12, 2026</span>
    </button>
  </li>
</>
);
const GK5 = (
<>
  <button type="button" className="gi-tab active" role="tab" data-n="mondstadt" aria-selected="true" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Mondstadt</span>
  </button>
  <button type="button" className="gi-tab" role="tab" data-n="liyue" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Liyue</span>
  </button>
  <button type="button" className="gi-tab" role="tab" data-n="inazuma" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Inazuma</span>
  </button>
  <button type="button" className="gi-tab" role="tab" data-n="sumeru" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Sumeru</span>
  </button>
  <button type="button" className="gi-tab" role="tab" data-n="fontaine" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Fontaine</span>
  </button>
  <button type="button" className="gi-tab" role="tab" data-n="natlan" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Natlan</span>
  </button>
  <button type="button" className="gi-tab" role="tab" data-n="nodkrai" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Nod-Krai</span>
  </button>
  <button type="button" className="gi-tab" role="tab" data-n="snezhnaya" aria-selected="false" data-gk="" inert>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
    <span>Snezhnaya</span>
  </button>
</>
);
const GK6 = (
<>
  <div className="na-hero-art" style={{ "--img": "none" } as React.CSSProperties} aria-hidden="true" data-gk="" inert />
  <div className="na-hero-copy" data-gk="" inert>
    <p className="gi-eyebrow">Prologue · Version 1.0</p>
    <h2 className="na-name">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Mondstadt
    </h2>
    <p className="na-tag">A city of freedom that lies in the northeast of Teyvat.</p>
    <dl className="na-facts">
      <div>
        <dt>Archon</dt>
        <dd>
          Barbatos{' '}
          <small>(Venti)</small>
        </dd>
      </div>
      <div>
        <dt>Element</dt>
        <dd>
          <span className="na-el">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
            Anemo
          </span>
        </dd>
      </div>
      <div>
        <dt>Ideal</dt>
        <dd>Freedom</dd>
      </div>
      <div>
        <dt>Capital</dt>
        <dd>Mondstadt City</dd>
      </div>
      <div>
        <dt>Governed by</dt>
        <dd>Knights of Favonius</dd>
      </div>
      <div>
        <dt>Festivals</dt>
        <dd>Windblume Festival, Ludi Harpastum, Weinlesefest</dd>
      </div>
    </dl>
    <ul className="na-stats">
      <li>
        <b>24</b>
        <span>characters</span>
        <small>10 five-star · 14 four-star</small>
      </li>
      <li>
        <b>5</b>
        <span>world bosses</span>
      </li>
      <li>
        <b>3</b>
        <span>weekly bosses</span>
      </li>
      <li>
        <b>9</b>
        <span>specialties</span>
      </li>
      <li>
        <b>4</b>
        <span>artifact domains</span>
      </li>
    </ul>
  </div>
  <figure className="na-god" data-gk="" inert>
    <ul className="ch-grid na-god-card">
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <span className="ch-tags">
          <span className="na-archon-tag">Archon</span>
        </span>
        {' '}
        <div className="ch-foot">
          <b>Venti</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Anemo · Bow</span>
        </div>
      </li>
    </ul>
    <figcaption>Barbatos, the Anemo Archon</figcaption>
  </figure>
  <p className="na-opened" data-gk="" inert>
    <span>Welcome To Teyvat</span>
    <b>Sep 28, 2020</b>
  </p>
</>
);
const GK7 = (
<>
  <section className="na-sec" data-gk="" inert>
    <header className="gi-sec-head">
      <div>
        <h3 className="gi-title">
          People of{' '}
          <em>Mondstadt.</em>
        </h3>
        <p className="mch-sec-sub">24 playable characters call it home, across 6 elements.</p>
      </div>
      {' '}
      <a className="gi-key gi-all">
        All in Characters
        <svg viewBox="0 0 24 24" aria-hidden="true" />
      </a>
    </header>
    <div className="na-mix" role="img">
      <span style={{ "--k": "5", "--c": "#ef8a4c" } as React.CSSProperties}>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <b>5</b>
      </span>
      <span style={{ "--k": "3", "--c": "#4cb8ef" } as React.CSSProperties}>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <b>3</b>
      </span>
      <span style={{ "--k": "5", "--c": "#5fd3b4" } as React.CSSProperties}>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <b>5</b>
      </span>
      <span style={{ "--k": "3", "--c": "#b48ef0" } as React.CSSProperties}>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <b>3</b>
      </span>
      <span style={{ "--k": "6", "--c": "#98d8f0" } as React.CSSProperties}>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <b>6</b>
      </span>
      <span style={{ "--k": "2", "--c": "#efc35e" } as React.CSSProperties}>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        <b>2</b>
      </span>
    </div>
    <ul className="ch-grid na-people">
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Albedo</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Geo · Sword</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Diluc</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Pyro · Claymore</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Durin</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Pyro · Sword</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Eula</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Cryo · Claymore</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Jean</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Anemo · Sword</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Klee</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Pyro · Catalyst</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Lohen</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Cryo · Polearm</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Mona</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Hydro · Catalyst</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Varka</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Anemo · Claymore</span>
        </div>
      </li>
      <li className="ch-card r5">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <span className="ch-tags">
          <span className="na-archon-tag">Archon</span>
        </span>
        {' '}
        <div className="ch-foot">
          <b>Venti</b>
          <span className="ch-stars">★★★★★</span>
          <span className="ch-info">Anemo · Bow</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Amber</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Pyro · Bow</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Barbara</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Hydro · Catalyst</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Bennett</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Pyro · Sword</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Dahlia</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Hydro · Sword</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Diona</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Cryo · Bow</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Fischl</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Electro · Bow</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Kaeya</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Cryo · Sword</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Lisa</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Electro · Catalyst</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Mika</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Cryo · Polearm</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Noelle</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Geo · Claymore</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot">
          <b>Prune</b>
          <span className="ch-stars">★★★★</span>
          <span className="ch-info">Anemo · Catalyst</span>
        </div>
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot" />
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot" />
      </li>
      <li className="ch-card r4">
        <img className="ch-art" width="320" height="512" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='512'/%3E" alt="" />
        {' '}
        <span className="ch-els">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
        </span>
        {' '}
        <div className="ch-foot" />
      </li>
    </ul>
  </section>
</>
);
const GK8 = (
<>
  <div className="na-row na-row--h" role="row" data-gk="" inert>
    <span className="na-c" role="columnheader">Nation</span>
    <span className="na-c" role="columnheader">Opened</span>
    <span className="na-c" role="columnheader">Characters</span>
    <span className="na-c" role="columnheader">Elements</span>
    <span className="na-c" role="columnheader">World bosses</span>
    <span className="na-c" role="columnheader">Weekly</span>
    <span className="na-c" role="columnheader">Specialties</span>
    <span className="na-c" role="columnheader">Artifact sets</span>
    <span className="na-c" role="columnheader">Talent books</span>
  </div>
  <button type="button" className="na-row is-on" data-n="mondstadt" role="row" data-gk="" inert>
    <span className="na-c na-c-n" role="cell">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Mondstadt
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>1.0</b>
      <small>2020</small>
    </span>
    {' '}
    <span className="na-c na-c-bar" role="cell">
      <b>24</b>
      <i style={{ "--w": "100%" } as React.CSSProperties} />
    </span>
    {' '}
    <span className="na-c" role="cell">
      <div className="na-mix na-mix--sm" role="img">
        <span style={{ "--k": "5", "--c": "#ef8a4c" } as React.CSSProperties} />
        <span style={{ "--k": "3", "--c": "#4cb8ef" } as React.CSSProperties} />
        <span style={{ "--k": "5", "--c": "#5fd3b4" } as React.CSSProperties} />
        <span style={{ "--k": "3", "--c": "#b48ef0" } as React.CSSProperties} />
        <span style={{ "--k": "6", "--c": "#98d8f0" } as React.CSSProperties} />
        <span style={{ "--k": "2", "--c": "#efc35e" } as React.CSSProperties} />
      </div>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>5</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>3</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>9</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>12</b>
    </span>
    {' '}
    <span className="na-c na-c-books" role="cell">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="na-row" data-n="liyue" role="row" data-gk="" inert>
    <span className="na-c na-c-n" role="cell">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Liyue
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>1.0</b>
      <small>2020</small>
    </span>
    {' '}
    <span className="na-c na-c-bar" role="cell">
      <b>21</b>
      <i style={{ "--w": "87.5%" } as React.CSSProperties} />
    </span>
    {' '}
    <span className="na-c" role="cell">
      <div className="na-mix na-mix--sm" role="img">
        <span style={{ "--k": "5", "--c": "#ef8a4c" } as React.CSSProperties} />
        <span style={{ "--k": "2", "--c": "#4cb8ef" } as React.CSSProperties} />
        <span style={{ "--k": "3", "--c": "#5fd3b4" } as React.CSSProperties} />
        <span style={{ "--k": "2", "--c": "#b48ef0" } as React.CSSProperties} />
        <span style={{ "--k": "2", "--c": "#a5c83b" } as React.CSSProperties} />
        <span style={{ "--k": "4", "--c": "#98d8f0" } as React.CSSProperties} />
        <span style={{ "--k": "3", "--c": "#efc35e" } as React.CSSProperties} />
      </div>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>6</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>2</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>9</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>16</b>
    </span>
    {' '}
    <span className="na-c na-c-books" role="cell">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="na-row" data-n="inazuma" role="row" data-gk="" inert>
    <span className="na-c na-c-n" role="cell">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Inazuma
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>2.0</b>
      <small>2021</small>
    </span>
    {' '}
    <span className="na-c na-c-bar" role="cell">
      <b>17</b>
      <i style={{ "--w": "70.83333333333334%" } as React.CSSProperties} />
    </span>
    {' '}
    <span className="na-c" role="cell">
      <div className="na-mix na-mix--sm" role="img">
        <span style={{ "--k": "2", "--c": "#ef8a4c" } as React.CSSProperties} />
        <span style={{ "--k": "2", "--c": "#4cb8ef" } as React.CSSProperties} />
        <span style={{ "--k": "4", "--c": "#5fd3b4" } as React.CSSProperties} />
        <span style={{ "--k": "4", "--c": "#b48ef0" } as React.CSSProperties} />
        <span style={{ "--k": "1", "--c": "#a5c83b" } as React.CSSProperties} />
        <span style={{ "--k": "1", "--c": "#98d8f0" } as React.CSSProperties} />
        <span style={{ "--k": "3", "--c": "#efc35e" } as React.CSSProperties} />
      </div>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>7</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>2</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>9</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>4</b>
    </span>
    {' '}
    <span className="na-c na-c-books" role="cell">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="na-row" data-n="sumeru" role="row" data-gk="" inert>
    <span className="na-c na-c-n" role="cell">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Sumeru
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>3.0</b>
      <small>2022</small>
    </span>
    {' '}
    <span className="na-c na-c-bar" role="cell">
      <b>14</b>
      <i style={{ "--w": "58.333333333333336%" } as React.CSSProperties} />
    </span>
    {' '}
    <span className="na-c" role="cell">
      <div className="na-mix na-mix--sm" role="img">
        <span style={{ "--k": "1", "--c": "#ef8a4c" } as React.CSSProperties} />
        <span style={{ "--k": "2", "--c": "#4cb8ef" } as React.CSSProperties} />
        <span style={{ "--k": "2", "--c": "#5fd3b4" } as React.CSSProperties} />
        <span style={{ "--k": "3", "--c": "#b48ef0" } as React.CSSProperties} />
        <span style={{ "--k": "5", "--c": "#a5c83b" } as React.CSSProperties} />
        <span style={{ "--k": "1", "--c": "#98d8f0" } as React.CSSProperties} />
      </div>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>6</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>3</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>9</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>6</b>
    </span>
    {' '}
    <span className="na-c na-c-books" role="cell">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
  <button type="button" className="na-row" data-n="fontaine" role="row" data-gk="" inert>
    <span className="na-c na-c-n" role="cell">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E" alt="" />
      Fontaine
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>4.0</b>
      <small>2023</small>
    </span>
    {' '}
    <span className="na-c na-c-bar" role="cell">
      <b>13</b>
      <i style={{ "--w": "54.166666666666664%" } as React.CSSProperties} />
    </span>
    {' '}
    <span className="na-c" role="cell">
      <div className="na-mix na-mix--sm" role="img">
        <span style={{ "--k": "2", "--c": "#ef8a4c" } as React.CSSProperties} />
        <span style={{ "--k": "3", "--c": "#4cb8ef" } as React.CSSProperties} />
        <span style={{ "--k": "1", "--c": "#5fd3b4" } as React.CSSProperties} />
        <span style={{ "--k": "1", "--c": "#b48ef0" } as React.CSSProperties} />
        <span style={{ "--k": "1", "--c": "#a5c83b" } as React.CSSProperties} />
        <span style={{ "--k": "4", "--c": "#98d8f0" } as React.CSSProperties} />
        <span style={{ "--k": "1", "--c": "#efc35e" } as React.CSSProperties} />
      </div>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>6</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>2</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>8</b>
    </span>
    {' '}
    <span className="na-c" role="cell">
      <b>6</b>
    </span>
    {' '}
    <span className="na-c na-c-books" role="cell">
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
      <span className="gi-tile r4">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
      </span>
    </span>
  </button>
</>
);
