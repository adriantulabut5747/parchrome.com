import { More } from './parts';
import { Swap, Wired } from './Wired';
import { wire } from './Scorer.wire';

export function Scorer() {
  return (
    <Wired className="gi gi--klee as" wire={wire}>
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb on the Tools namecard. Icon = the nav's Gladiator's circlet. */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/namecard/tools.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/artifact-scorer.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Artifact{' '}
                  <em>scorer</em>
                </h1>
                <p className="gi-tb-desc">Type in a 5★ artifact and see its crit value, how many rolls went where, and what its remaining upgrades can still do. Numbers, not verdicts.</p>
                <ul className="gi-tb-facts">
                  <li>
                    <b>5★</b>
                    artifacts
                  </li>
                  <li>
                    <b>4</b>
                    roll tiers per substat
                  </li>
                  <li>
                    Odds from{' '}
                    <b>the game's</b>
                    {' '}drop tables
                  </li>
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span>Klee’s crit circlet rolled DEF five times. Let’s see if yours did better!</span>
            </p>
          </div>
          {/* THE SCORER (genshin-scorer.js): inputs | the drawn card + numbers. Everything is in the address. */}
          <section className="gi-sec as-first" id="score" aria-labelledby="asT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="asT">
                  Score your{' '}
                  <em>artifact.</em>
                </h2>
              </div>
              <div className="gi-acts">
                <button type="button" className="gi-key" id="asRandom">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <circle cx="9" cy="9" r="1.2" />
                    <circle cx="15" cy="15" r="1.2" />
                    <circle cx="15" cy="9" r="1.2" />
                    <circle cx="9" cy="15" r="1.2" />
                  </svg>
                  Roll a random one
                </button>
                {' '}
                <button type="button" className="gi-key" id="asCopy" data-copy="">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                  </svg>
                  <span>Copy</span>
                </button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Pick the piece and main stat, type its four substats, and the card scores it as you type.</span>
              </p>
            </div>
            <div className="as-grid">
              {/* INPUTS */}
              <div className="gi-box as-in">
                <div className="as-field">
                  <span className="gi-label">Piece</span>
                  {' '}
                  <div className="gi-tray gi-tray--sm as-slots" id="asSlots" role="tablist" aria-label="Artifact slot">
                    {GK1}
                  </div>
                </div>
                <div className="as-field">
                  <span className="gi-label">Main stat</span>
                  {' '}
                  <div className="as-chips" id="asMain" role="group" aria-label="Main stat">
                    {GK2}
                  </div>
                </div>
                <div className="as-field">
                  <label className="as-lv-l" htmlFor="asLv">
                    <span className="gi-label">Level</span>
                    <output id="asLvN">+20</output>
                  </label>
                  {' '}
                  <input type="range" className="gi-range" id="asLv" min="0" max="20" step="1" value="20" />
                  {' '}
                  <p className="as-ticks" aria-hidden="true">
                    <span>+0</span>
                    <span>+4</span>
                    <span>+8</span>
                    <span>+12</span>
                    <span>+16</span>
                    <span>+20</span>
                  </p>
                </div>
                <div className="as-field">
                  <span className="gi-label">Substats</span>
                  {' '}
                  <div className="as-subs" id="asSubs">
                    {GK3}
                  </div>
                </div>
                <div className="as-field">
                  <span className="gi-label">Stats you want</span>
                  {' '}
                  <div className="as-chips" id="asWant" role="group" aria-label="Stats you want">
                    {GK4}
                  </div>
                  <div className="as-pres" id="asPresets" role="group" aria-label="Quick picks">
                    {GK5}
                  </div>
                </div>
                <div className="as-field">
                  <label className="as-sel as-set">
                    <span className="gi-label">Set (optional, for the card)</span>
                    <select id="asSet">
                      <option value="">No set (just the numbers)</option>
                    </select>
                  </label>
                </div>
                {' '}
                <button type="button" className="as-reset" id="asReset">Start over with the example</button>
              </div>
              {/* RESULTS */}
              <div className="as-res">
                <div className="as-card" id="asCard" aria-live="polite">
                  {GK6}
                </div>
                <div className="as-nums">
                  <div className="gi-box as-num">
                    <span className="gi-label">Crit value</span>
                    <b id="asCv">
                      <Swap wait={GK7} own={'0'} />
                    </b>
                    <small id="asCvNote" />
                  </div>
                  <div className="gi-box as-num">
                    <span className="gi-label">Roll value</span>
                    <b id="asRv">
                      <Swap wait={GK8} own={'0%'} />
                    </b>
                    <small id="asRvNote" />
                  </div>
                  <div className="gi-box as-num">
                    <span className="gi-label">Useful rolls</span>
                    <b id="asUse">
                      <Swap wait={GK9} own={'—'} />
                    </b>
                    <small id="asUseNote" />
                  </div>
                </div>
                <div className="gi-box as-break">
                  <p className="as-warn" id="asWarn" role="status" hidden />
                  <ul className="as-rows" id="asRows">
                    {GK10}
                  </ul>
                  <p className="as-start" id="asStart" />
                </div>
                <div className="gi-box as-left" id="asLeft">
                  {GK11}
                </div>
              </div>
            </div>
          </section>
          {/* HOW ROLLS WORK: the rules the scorer uses, drawn as three steps + the roll table. */}
          <section className="gi-sec" id="rolls" aria-labelledby="asHowT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="asHowT">
                  How rolls{' '}
                  <em>work.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Every upgrade is pure luck. Not even Barbatos can steer it.</span>
              </p>
            </div>
            <ol className="as-how">
              <li className="gi-box">
                <span className="as-how-n">1</span>
                <b>It drops with 3 or 4 substats</b>
                <p>From a domain, 4 only 20% of the time (34% from bosses and strongboxes). A 3-substat piece gets its 4th at +4, which uses up that upgrade.</p>
              </li>
              <li className="gi-box">
                <span className="as-how-n">2</span>
                <b>Five upgrades: +4, +8, +12, +16, +20</b>
                <p>Each one picks one of the four substats at random, 25% each. Nothing steers it: crit is as likely as flat DEF.</p>
              </li>
              <li className="gi-box">
                <span className="as-how-n">3</span>
                <b>Every roll is one of four sizes</b>
                <p>70%, 80%, 90% or 100% of the biggest roll, 25% each. That's how the scorer counts rolls from a value: 10.5% CRIT Rate can only be three rolls.</p>
              </li>
            </ol>
            <div className="gi-box as-table" id="asTable" role="table" aria-label="5-star substat roll values">
              {GK12}
            </div>
            <div className="as-formulas">
              <p className="gi-box">
                <b>Crit value</b>
                {' '}= 2 × CRIT Rate + CRIT DMG, from the substats. Rate counts twice because a CRIT Rate roll is half the size of a CRIT DMG roll.
              </p>
              <p className="gi-box">
                <b>Roll value</b>
                {' '}= each substat you want, as a share of its biggest roll, added up. 100% = one perfect roll; a +20 piece has had 8 or 9 rolls in all.
              </p>
            </div>
          </section>
          {/* DID YOU KNOW: the newer ways to fix an artifact (wiki Artifact page, checked Oct 26 2026). */}
          <section className="gi-sec" aria-labelledby="asTipsT">
            <div className="gi-tips">
              <p className="gi-eyebrow" id="asTipsT">Did you know</p>
              <ul className="gi-box">
                <li>
                  <b>Level to +4 before you judge a 3-liner</b>
                  <p>A 3-substat piece shows its 4th at +4. Cheap to check, and the 4th decides most pieces.</p>
                </li>
                <li>
                  <b>Reshape a near-miss</b>
                  <p>Dust of Enlightenment re-rolls where a piece's upgrades went, with at least 2 of them landing in the two substats you pick (more with Hallowed Exegesis).</p>
                </li>
                <li>
                  <b>Define the piece you need</b>
                  <p>The Artifact Transmuter makes a piece of your set, main stat and two chosen substats, paid in Sanctifying Elixir from old artifacts.</p>
                </li>
              </ul>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the page's own boxes and notes. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="asQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="asQaT">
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
                    <img src="/images/genshin/nav/artifact-scorer.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Is a high crit value always good?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. It only counts CRIT Rate and CRIT DMG. A support who needs Energy Recharge, or a character who lives on Elemental Mastery, can want a piece with no crit at all. Pick the stats you want and read the roll value instead.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/artifacts.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why does a substat say “3 or 4 rolls”?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Some values can be made two ways: three big rolls or four small ones. The scorer checks which fit the piece’s level and shows the likely one; when two are close, it shows both.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/glossary.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why doesn’t my value match any roll?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Check for a typo, and that it’s a 5★ piece: 4★ artifacts roll smaller numbers and stop at +16. The game rounds % stats to one decimal, so type exactly what it shows.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/player.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Can I score a whole build at once?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Look yourself up in the Player lookup: it shows every artifact on your showcased characters with its crit value and roll count.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/artifact-scorer">
            <a className="gi-box gi-card" href="/genshin-impact/player">
              <div>
                <b>Player lookup</b>
                <p>Your showcased characters' builds, every artifact scored.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/artifacts">
              <div>
                <b>Artifacts</b>
                <p>Every set, its bonuses and where it drops.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">5★ artifacts only. Roll counts are worked out from the game's four roll sizes and the piece's level; when a value fits more than one count, the likelier one is shown. Odds use the domain drop rates (20% four-substat pieces); upgrade odds are the same everywhere.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Roll values, main stat values and drop odds: the Genshin Impact Wiki's Artifact pages (Fandom, CC BY-SA). Set names and art: Project Amber (gi.yatta.moe).</p>
        </div>
    </Wired>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <button type="button" className="gi-tab" data-slot="flower" role="tab" aria-selected="false" data-gk="" inert>Flower</button>
  <button type="button" className="gi-tab" data-slot="plume" role="tab" aria-selected="false" data-gk="" inert>Plume</button>
  <button type="button" className="gi-tab active" data-slot="sands" role="tab" aria-selected="true" data-gk="" inert>Sands</button>
  <button type="button" className="gi-tab" data-slot="goblet" role="tab" aria-selected="false" data-gk="" inert>Goblet</button>
  <button type="button" className="gi-tab" data-slot="circlet" role="tab" aria-selected="false" data-gk="" inert>Circlet</button>
</>
);
const GK2 = (
<>
  <button type="button" className="as-chip" data-main="hpp" aria-pressed="false" data-gk="" inert>HP%</button>
  <button type="button" className="as-chip is-on" data-main="atkp" aria-pressed="true" data-gk="" inert>ATK%</button>
  <button type="button" className="as-chip" data-main="defp" aria-pressed="false" data-gk="" inert>DEF%</button>
  <button type="button" className="as-chip" data-main="er" aria-pressed="false" data-gk="" inert>Energy Recharge</button>
  <button type="button" className="as-chip" data-main="em" aria-pressed="false" data-gk="" inert>Elemental Mastery</button>
</>
);
const GK3 = (
<>
  <div className="as-sub" data-gk="" inert>
    <label className="as-sel">
      <span className="gi-vh">Substat 1</span>
      <select data-i="0" data-f="k">
        <option>Pick a stat</option>
        <option>HP</option>
        <option>ATK</option>
      </select>
    </label>
    {' '}
    <label className="as-val">
      <span className="gi-vh">Value</span>
      <input data-i="0" data-f="v" type="text" />
      <span>%</span>
    </label>
  </div>
  <div className="as-sub" data-gk="" inert>
    <label className="as-sel">
      <span className="gi-vh">Substat 2</span>
      <select data-i="1" data-f="k">
        <option>Pick a stat</option>
        <option>HP</option>
        <option>ATK</option>
      </select>
    </label>
    {' '}
    <label className="as-val">
      <span className="gi-vh">Value</span>
      <input data-i="1" data-f="v" type="text" />
      <span>%</span>
    </label>
  </div>
  <div className="as-sub" data-gk="" inert>
    <label className="as-sel">
      <span className="gi-vh">Substat 3</span>
      <select data-i="2" data-f="k">
        <option>Pick a stat</option>
        <option>HP</option>
        <option>ATK</option>
      </select>
    </label>
    {' '}
    <label className="as-val">
      <span className="gi-vh">Value</span>
      <input data-i="2" data-f="v" type="text" />
      <span>%</span>
    </label>
  </div>
  <div className="as-sub" data-gk="" inert>
    <label className="as-sel">
      <span className="gi-vh">Substat 4</span>
      <select data-i="3" data-f="k">
        <option>None yet</option>
        <option>HP</option>
        <option>ATK</option>
      </select>
    </label>
    {' '}
    <label className="as-val">
      <span className="gi-vh">Value</span>
      <input data-i="3" data-f="v" type="text" />
      <span />
    </label>
  </div>
</>
);
const GK4 = (
<>
  <button type="button" className="as-chip" data-want="hp" aria-pressed="false" data-gk="" inert>HP</button>
  <button type="button" className="as-chip" data-want="atk" aria-pressed="false" data-gk="" inert>ATK</button>
  <button type="button" className="as-chip" data-want="def" aria-pressed="false" data-gk="" inert>DEF</button>
  <button type="button" className="as-chip" data-want="hpp" aria-pressed="false" data-gk="" inert>HP%</button>
  <button type="button" className="as-chip is-on" data-want="atkp" aria-pressed="true" data-gk="" inert>ATK%</button>
  <button type="button" className="as-chip" data-want="defp" aria-pressed="false" data-gk="" inert>DEF%</button>
  <button type="button" className="as-chip" data-want="er" aria-pressed="false" data-gk="" inert>ER</button>
  <button type="button" className="as-chip" data-want="em" aria-pressed="false" data-gk="" inert>EM</button>
  <button type="button" className="as-chip is-on" data-want="cr" aria-pressed="true" data-gk="" inert>CRIT Rate</button>
  <button type="button" className="as-chip is-on" data-want="cd" aria-pressed="true" data-gk="" inert>CRIT DMG</button>
</>
);
const GK5 = (
<>
  <button type="button" className="as-pre" data-pre="cr.cd.atkp" data-gk="" inert>Crit + ATK%</button>
  <button type="button" className="as-pre" data-pre="cr.cd.hpp" data-gk="" inert>Crit + HP%</button>
  <button type="button" className="as-pre" data-pre="cr.cd.defp" data-gk="" inert>Crit + DEF%</button>
  <button type="button" className="as-pre" data-pre="cr.cd.em" data-gk="" inert>Crit + EM</button>
  <button type="button" className="as-pre" data-pre="cr.cd.er" data-gk="" inert>Crit + ER</button>
  <button type="button" className="as-pre" data-pre="em.er" data-gk="" inert>EM + ER</button>
  <button type="button" className="as-pre" data-pre="hpp.er" data-gk="" inert>HP% + ER</button>
</>
);
const GK6 = (
<>
  <div className="as-card-top" data-gk="" inert>
    <img className="as-card-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'/%3E" alt="" />
    {' '}
    <p className="as-card-name">Sands of Eon</p>
    <p className="as-card-type">Sands of Eon</p>
    <p className="as-card-mk">ATK%</p>
    <p className="as-card-mv">46.6%</p>
    <p className="as-card-stars">★★★★★</p>
  </div>
  <div className="as-card-body" data-gk="" inert>
    <span className="as-card-lv">+20</span>
    {' '}
    <ul className="as-card-subs">
      <li className="is-want">
        <span>CRIT Rate+10.5%</span>
        <span className="as-pips">
          <i className="t3" />
          <i className="t2" />
          <i className="t1" />
        </span>
      </li>
      <li className="is-want">
        <span>CRIT DMG+21.0%</span>
        <span className="as-pips">
          <i className="t3" />
          <i className="t2" />
          <i className="t1" />
        </span>
      </li>
      <li className="">
        <span>Energy Recharge+11.0%</span>
        <span className="as-pips">
          <i className="t2" />
          <i className="t1" />
        </span>
      </li>
      <li className="">
        <span>DEF+23</span>
        <span className="as-pips">
          <i className="t3" />
        </span>
      </li>
    </ul>
  </div>
</>
);
const GK7 = (
<>
  <span>42.0</span>
</>
);
const GK8 = (
<>
  <span>540%</span>
</>
);
const GK9 = (
<>
  <span>6</span>
  <small>/9</small>
</>
);
const GK10 = (
<>
  <li className="is-want" data-gk="" inert>
    <span className="as-r-k">CRIT Rate</span>
    {' '}
    <span className="as-r-v">10.5%</span>
    {' '}
    <span className="as-r-n">
      <b>3</b>
      {' '}rolls
    </span>
    {' '}
    <span className="as-r-q">
      <i style={{ width: "90%" }} />
      <b>90%</b>
    </span>
  </li>
  <li className="is-want" data-gk="" inert>
    <span className="as-r-k">CRIT DMG</span>
    {' '}
    <span className="as-r-v">21.0%</span>
    {' '}
    <span className="as-r-n">
      <b>3</b>
      {' '}rolls
    </span>
    {' '}
    <span className="as-r-q">
      <i style={{ width: "90%" }} />
      <b>90%</b>
    </span>
  </li>
  <li className="" data-gk="" inert>
    <span className="as-r-k">Energy Recharge</span>
    {' '}
    <span className="as-r-v">11.0%</span>
    {' '}
    <span className="as-r-n">
      <b>2</b>
      {' '}rolls
    </span>
    {' '}
    <span className="as-r-q">
      <i style={{ width: "85%" }} />
      <b>85%</b>
    </span>
  </li>
  <li className="" data-gk="" inert>
    <span className="as-r-k">DEF</span>
    {' '}
    <span className="as-r-v">23</span>
    {' '}
    <span className="as-r-n">
      <b>1</b>
      {' '}roll
    </span>
    {' '}
    <span className="as-r-q">
      <i style={{ width: "99%" }} />
      <b>99%</b>
    </span>
  </li>
</>
);
const GK11 = (
<>
  <p className="as-left-done" data-gk="" inert>Fully levelled: no upgrades left. Its numbers are final, unless you Reshape it with Dust of Enlightenment.</p>
</>
);
const GK12 = (
<>
  <div className="as-tr as-th" data-gk="" inert>
    <span>Substat</span>
    <span>70%</span>
    <span>80%</span>
    <span>90%</span>
    <span>100%</span>
    <span>Appears</span>
  </div>
  <div className="as-tr" data-gk="" inert>
    <span>HP</span>
    <span>209.13</span>
    <span>239.00</span>
    <span>268.88</span>
    <span>298.75</span>
    <span>
      14%
      <small>weight 6</small>
    </span>
  </div>
  <div className="as-tr" data-gk="" inert>
    <span>ATK</span>
    <span>13.62</span>
    <span>15.56</span>
    <span>17.51</span>
    <span>19.45</span>
    <span>
      14%
      <small>weight 6</small>
    </span>
  </div>
  <div className="as-tr" data-gk="" inert>
    <span>DEF</span>
    <span>16.20</span>
    <span>18.52</span>
    <span>20.83</span>
    <span>23.15</span>
    <span>
      14%
      <small>weight 6</small>
    </span>
  </div>
  <div className="as-tr" data-gk="" inert>
    <span>HP%</span>
    <span>4.08%</span>
    <span>4.66%</span>
    <span>5.25%</span>
    <span>5.83%</span>
    <span>
      9%
      <small>weight 4</small>
    </span>
  </div>
  <div className="as-tr" data-gk="" inert>
    <span>ATK%</span>
    <span>4.08%</span>
    <span>4.66%</span>
    <span>5.25%</span>
    <span>5.83%</span>
    <span>
      9%
      <small>weight 4</small>
    </span>
  </div>
</>
);
