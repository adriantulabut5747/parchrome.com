// /articles/coc/crafted-defenses-season-4: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        {/* Banner with the category tag on its bottom edge, then the author
           block + title (Minecraft.net article header, Adrian's pick). */}
        <div className="ap-banner">
          <img src="/clashofclans/articles/crafted-defenses-season-4/banner.webp" width="1920" height="1080" alt="Your heroes have a new problem: the Cake-A-Pult, Hot Candle and Hero Hunter on a red stage" decoding="async" fetchPriority="high" />
          {' '}
          <span className="ap-tag">Guide</span>
        </div>
        <header className="ap-header">
          <div className="ap-author">
            <img className="ap-avatar" src="/icons/parcore-avatar.webp" alt="Parcore" width="96" height="96" decoding="async" />
            {' '}
            <dl>
              <dt>Written by</dt>
              <dd>Parcore</dd>
              <dt>Published</dt>
              <dd>
                <time dateTime="2026-10">Oct 2026</time>
              </dd>
            </dl>
          </div>
          <div className="ap-heading">
            <h1>Cake-A-Pult Is Here: Crafted Defenses Season 4 Explained</h1>
            <p className="ap-read">11 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#what-are-they">What Are Crafted Defenses?</a>
            </li>
            <li>
              <a href="#season-4">Season 4: Open From Town Hall 11</a>
            </li>
            <li>
              <a href="#real-secret">The Real Secret: Hitpoints Before Anything Else</a>
            </li>
            <li>
              <a href="#which-one">Which Crafted Defense Should You Pick?</a>
            </li>
            <li>
              <a href="#cake-a-pult">Cake-A-Pult Explained</a>
            </li>
            <li>
              <a href="#hot-candle">Hot Candle Explained</a>
            </li>
            <li>
              <a href="#hero-hunter">Hero Hunter Explained</a>
            </li>
            <li>
              <a href="#upgrades">How Module Upgrades Work</a>
            </li>
            <li>
              <a href="#season-end">What Happens When the Season Ends?</a>
            </li>
            <li>
              <a href="#counters">How to Beat Each One</a>
            </li>
            <li>
              <a href="#mistakes">Common Mistakes to Avoid</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
            <li>
              <a href="#summary">Summary</a>
            </li>
          </ol>
        </details>
        <div className="ap-body">
          <h2 id="what-are-they">What Are Crafted Defenses?</h2>
          <p>Crafted Defenses are seasonal defenses built from the Crafting Station. Each season brings three new ones. You pick one, upgrade it, and when the season ends, all three leave the game and a new set takes their place.</p>
          <figure className="ap-fig ap-fig-sm">
            <img src="/clashofclans/articles/crafted-defenses-season-4/crafting-station.webp" width="348" height="360" alt="The Crafting Station building" loading="lazy" decoding="async" />
            <figcaption>The Crafting Station: one per base, 3x3 tiles, free to place.</figcaption>
          </figure>
          <ul>
            <li>
              <strong>One per base.</strong>
              {' '}The Crafting Station is free and takes a 3x3 space.
            </li>
            <li>
              <strong>Pick one of three, and swap any time.</strong>
              {' '}Choosing or switching costs nothing.
            </li>
            <li>
              <strong>Three modules each.</strong>
              {' '}Every Crafted Defense has three parts you upgrade separately, such as hitpoints, damage and one special effect. Each module goes from level 1 to 10.
            </li>
            <li>
              <strong>Level 3 to 30.</strong>
              {' '}A new Crafted Defense starts at level 3 (all three modules at level 1) and maxes at level 30 (all three at level 10).
            </li>
          </ul>
          <h2 id="season-4">Season 4: Open From Town Hall 11</h2>
          <p>
            Season 4 opened on August 1, 2026 with three new defenses: the{' '}
            <strong>Cake-A-Pult</strong>
            , the{' '}
            <strong>Hot Candle</strong>
            {' '}and the{' '}
            <strong>Hero Hunter</strong>
            . For the game's anniversary, the Crafting Station is available from Town Hall 11 this season, the widest it has ever been.
          </p>
          <p>Expected end: December 31, 2026. When the season ends, all three defenses are removed and the next set arrives.</p>
          <h2 id="real-secret">The Real Secret: Hitpoints Before Anything Else</h2>
          <p>Most players upgrade damage first. But that is a mistake. A high-level Giant Arrow from the Archer Queen can destroy a Crafted Defense in one shot before it fires a single attack.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/archer-queen.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Archer Queen
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/giant-arrow.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Giant Arrow
            </span>
          </div>
          <p>
            The fix is the Hitpoints module.{' '}
            <strong>Get your Crafted Defense above 2,400 hitpoints and the Giant Arrow can no longer snipe it.</strong>
            {' '}That takes Hitpoints module level 4 (2,500 hitpoints), and only Town Hall 14 and up can reach it. Lower Town Halls are capped: level 1 at TH11, level 2 at TH12, level 3 at TH13. So upgrade Hitpoints as far as your Town Hall allows, and know that below TH14 a high-level Giant Arrow can still snipe it.
          </p>
          <div className="ap-note">
            <b>Rule of thumb</b>
            {' '}
            <p>Hitpoints first, as far as your Town Hall allows. Damage upgrades are wasted on a defense that dies in one arrow.</p>
          </div>
          <h2 id="which-one">Which Crafted Defense Should You Pick?</h2>
          <p>
            <strong>The Cake-A-Pult or the Hot Candle.</strong>
            {' '}They are tied at the top from Town Hall 11 to 18, and the Hero Hunter sits clearly below both. Pick between the two by what you face most: the Cake-A-Pult punishes slow, clumped armies, the Hot Candle punishes heroes and early pushes.
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Defense</th>
                  <th>Verdict</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1 (tie)</td>
                  <td className="ap-def">
                    <img src="/clashofclans/articles/crafted-defenses-season-4/cake-a-pult4.webp" alt="" loading="lazy" />
                    Cake-A-Pult
                  </td>
                  <td>Tied for the top. Heavy splash that hits ground and air, best against slow, clumped troops and Healers.</td>
                </tr>
                <tr>
                  <td>1 (tie)</td>
                  <td className="ap-def">
                    <img src="/clashofclans/articles/crafted-defenses-season-4/hot-candle4-1.webp" alt="" loading="lazy" />
                    Hot Candle
                  </td>
                  <td>Tied for the top. Six flames at once, deadly against heroes and early pushes, weaker as it melts.</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td className="ap-def">
                    <img src="/clashofclans/articles/crafted-defenses-season-4/hero-hunter4.webp" alt="" loading="lazy" />
                    Hero Hunter
                  </td>
                  <td>Below the other two. It does one job, heroes, and does less against everything else.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 id="cake-a-pult">Cake-A-Pult Explained</h2>
          <div className="ap-forms">
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/cake-a-pult1.webp" alt="Cake-A-Pult, level 3–11" loading="lazy" decoding="async" />
              <span>Level 3–11</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/cake-a-pult2.webp" alt="Cake-A-Pult, level 12–20" loading="lazy" decoding="async" />
              <span>Level 12–20</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/cake-a-pult3.webp" alt="Cake-A-Pult, level 21–29" loading="lazy" decoding="async" />
              <span>Level 21–29</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/cake-a-pult4.webp" alt="Cake-A-Pult, level 30" loading="lazy" decoding="async" />
              <span>Level 30</span>
            </div>
          </div>
          <p>The Cake-A-Pult launches cakes at ground and air troops. Every shot does damage twice:</p>
          <ol>
            <li>
              <strong>The cake lands</strong>
              {' '}and deals area damage. This first blast hits either ground or air troops, not both.
            </li>
            <li>
              <strong>It leaves a bomb behind</strong>
              {' '}that explodes 3 seconds later for heavy damage. The bomb hits ground and air troops at the same time.
            </li>
          </ol>
          <p>The bomb is what makes it so strong. Slow troops and clumped support troops, such as Healers, take both hits.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/healer.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Healers
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/golem.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Golems
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/balloon.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Balloons
            </span>
          </div>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Range</th>
                  <th>Attack speed</th>
                  <th>Splash radius</th>
                  <th>Bomb radius</th>
                  <th>Bomb delay</th>
                  <th>Targets</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>3–12 tiles</td>
                  <td>3s</td>
                  <td>2.5 tiles</td>
                  <td>2.5 tiles</td>
                  <td>3s</td>
                  <td>Ground and air</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Its weak spot:</strong>
            {' '}nothing inside 3 tiles gets hit, and fast troops can move out of the bomb's radius before it goes off.
          </p>
          <h3>Module 1: Hitpoints</h3>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Hitpoints</th>
                  <th>Cost (Gold)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>1,600</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>1,800</td>
                  <td>3,000,000</td>
                  <td>4h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>2,150</td>
                  <td>4,000,000</td>
                  <td>6h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>2,500</td>
                  <td>5,000,000</td>
                  <td>8h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>2,700</td>
                  <td>6,000,000</td>
                  <td>10h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>3,150</td>
                  <td>7,000,000</td>
                  <td>16h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>3,800</td>
                  <td>8,000,000</td>
                  <td>1d 16h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>4,300</td>
                  <td>9,000,000</td>
                  <td>3d 2h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>4,950</td>
                  <td>10,000,000</td>
                  <td>5d 6h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>5,800</td>
                  <td>11,000,000</td>
                  <td>9d</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={2}>Total, level 1 to 10</td>
                  <td>63,000,000</td>
                  <td>20d 20h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Module 2: Damage</h3>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Damage per hit</th>
                  <th>Cost (Dark Elixir)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>195</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>210</td>
                  <td>35,000</td>
                  <td>6h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>225</td>
                  <td>45,000</td>
                  <td>8h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>246</td>
                  <td>55,000</td>
                  <td>10h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>264</td>
                  <td>65,000</td>
                  <td>12h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>285</td>
                  <td>75,000</td>
                  <td>18h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>315</td>
                  <td>85,000</td>
                  <td>1d 19h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>333</td>
                  <td>95,000</td>
                  <td>3d 8h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>354</td>
                  <td>105,000</td>
                  <td>5d 18h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>375</td>
                  <td>115,000</td>
                  <td>9d 12h</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={2}>Total, level 1 to 10</td>
                  <td>675,000</td>
                  <td>22d 15h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Module 3: Bomb Damage</h3>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Bomb damage</th>
                  <th>Cost (Elixir)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>400</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>450</td>
                  <td>4,000,000</td>
                  <td>8h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>480</td>
                  <td>5,000,000</td>
                  <td>10h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>510</td>
                  <td>6,000,000</td>
                  <td>11h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>530</td>
                  <td>7,500,000</td>
                  <td>13h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>550</td>
                  <td>9,000,000</td>
                  <td>19h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>600</td>
                  <td>10,500,000</td>
                  <td>1d 22h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>750</td>
                  <td>12,000,000</td>
                  <td>3d 11h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>900</td>
                  <td>13,500,000</td>
                  <td>6d 4h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>950</td>
                  <td>15,000,000</td>
                  <td>10d</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={2}>Total, level 1 to 10</td>
                  <td>82,500,000</td>
                  <td>24d 2h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <p>Maxing all three modules takes 67d 13h of builder time.</p>
          <h2 id="hot-candle">Hot Candle Explained</h2>
          <div className="ap-forms">
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hot-candle1-1.webp" alt="Hot Candle, level 3–11" loading="lazy" decoding="async" />
              <span>Level 3–11</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hot-candle2-1.webp" alt="Hot Candle, level 12–20" loading="lazy" decoding="async" />
              <span>Level 12–20</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hot-candle3-1.webp" alt="Hot Candle, level 21–29" loading="lazy" decoding="async" />
              <span>Level 21–29</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hot-candle4-1.webp" alt="Hot Candle, level 30" loading="lazy" decoding="async" />
              <span>Level 30</span>
            </div>
          </div>
          <p>The Hot Candle fires six flames at once, like a Multi-Archer Tower, and hits ground and air. It is strongest at the start of the attack. As the battle goes on, it melts and fires fewer flames:</p>
          <ol>
            <li>
              <strong>Full candle:</strong>
              {' '}6 flames.
            </li>
            <li>
              <strong>First melt:</strong>
              {' '}4 flames.
            </li>
            <li>
              <strong>Second melt:</strong>
              {' '}3 flames.
            </li>
          </ol>
          <div className="ap-forms">
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hot-candle4-1.webp" alt="Max-level Hot Candle, full" loading="lazy" decoding="async" />
              <span>Full: 6 flames</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hot-candle4-2.webp" alt="Max-level Hot Candle after its first melt" loading="lazy" decoding="async" />
              <span>First melt: 4 flames</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hot-candle4-3.webp" alt="Max-level Hot Candle after its second melt" loading="lazy" decoding="async" />
              <span>Second melt: 3 flames</span>
            </div>
          </div>
          <p>Each flame always does the same damage. The melt only reduces how many flames it fires. The melt timer starts when the attacker deploys the first troop.</p>
          <p>The flames split across the closest troops. With six or more troops in range, each flame takes a different one. With fewer troops, the flames double up. A lone hero takes all six flames at once, which is why the Hot Candle shreds solo hero charges early in an attack.</p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Range</th>
                  <th>Attack speed</th>
                  <th>Damage type</th>
                  <th>Targets</th>
                  <th>Flames (full / 1st melt / 2nd melt)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>10.5 tiles</td>
                  <td>0.5s</td>
                  <td>Single target per flame</td>
                  <td>Ground and air</td>
                  <td>6 / 4 / 3</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Module 1: Hitpoints</h3>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Hitpoints</th>
                  <th>Cost (Elixir)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>1,600</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>1,800</td>
                  <td>3,500,000</td>
                  <td>6h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>2,150</td>
                  <td>4,500,000</td>
                  <td>8h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>2,500</td>
                  <td>5,500,000</td>
                  <td>10h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>2,700</td>
                  <td>6,500,000</td>
                  <td>12h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>3,150</td>
                  <td>7,500,000</td>
                  <td>18h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>3,900</td>
                  <td>8,500,000</td>
                  <td>1d 19h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>4,500</td>
                  <td>10,000,000</td>
                  <td>3d 8h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>5,200</td>
                  <td>11,500,000</td>
                  <td>5d 18h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>6,000</td>
                  <td>13,000,000</td>
                  <td>9d 12h</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={2}>Total, level 1 to 10</td>
                  <td>70,500,000</td>
                  <td>22d 15h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Module 2: Damage</h3>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>DPS per flame</th>
                  <th>Damage per hit</th>
                  <th>Cost (Gold)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>80</td>
                  <td>40</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>100</td>
                  <td>50</td>
                  <td>4,000,000</td>
                  <td>8h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>120</td>
                  <td>60</td>
                  <td>5,000,000</td>
                  <td>10h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>150</td>
                  <td>75</td>
                  <td>6,000,000</td>
                  <td>11h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>160</td>
                  <td>80</td>
                  <td>7,500,000</td>
                  <td>13h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>180</td>
                  <td>90</td>
                  <td>9,000,000</td>
                  <td>19h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>190</td>
                  <td>95</td>
                  <td>10,500,000</td>
                  <td>1d 22h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>210</td>
                  <td>105</td>
                  <td>12,000,000</td>
                  <td>3d 11h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>230</td>
                  <td>115</td>
                  <td>13,500,000</td>
                  <td>6d 4h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>250</td>
                  <td>125</td>
                  <td>15,000,000</td>
                  <td>10d</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={3}>Total, level 1 to 10</td>
                  <td>82,500,000</td>
                  <td>24d 2h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Module 3: Burn Time</h3>
          <p>This module keeps the candle at full strength for longer. The times count from the first troop deployed.</p>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>6 flames</th>
                  <th>4 flames</th>
                  <th>3 flames</th>
                  <th>Cost (Dark Elixir)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>59s</td>
                  <td>60s - 94s</td>
                  <td>95s+</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>61s</td>
                  <td>62s - 98s</td>
                  <td>99s+</td>
                  <td>30,000</td>
                  <td>4h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>63s</td>
                  <td>64s - 102s</td>
                  <td>103s+</td>
                  <td>40,000</td>
                  <td>6h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>65s</td>
                  <td>66s - 106s</td>
                  <td>107s+</td>
                  <td>50,000</td>
                  <td>8h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>67s</td>
                  <td>68s - 110s</td>
                  <td>111s+</td>
                  <td>60,000</td>
                  <td>10h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>69s</td>
                  <td>70s - 114s</td>
                  <td>115s+</td>
                  <td>70,000</td>
                  <td>16h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>71s</td>
                  <td>72s - 118s</td>
                  <td>119s+</td>
                  <td>80,000</td>
                  <td>1d 16h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>73s</td>
                  <td>74s - 122s</td>
                  <td>123s+</td>
                  <td>90,000</td>
                  <td>3d 2h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>75s</td>
                  <td>76s - 126s</td>
                  <td>127s+</td>
                  <td>100,000</td>
                  <td>5d 6h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>77s</td>
                  <td>78s - 131s</td>
                  <td>132s+</td>
                  <td>110,000</td>
                  <td>9d</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={4}>Total, level 1 to 10</td>
                  <td>630,000</td>
                  <td>20d 20h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <p>Maxing all three modules takes 67d 13h of builder time.</p>
          <h2 id="hero-hunter">Hero Hunter Explained</h2>
          <div className="ap-forms">
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hero-hunter1.webp" alt="Hero Hunter, level 3–11" loading="lazy" decoding="async" />
              <span>Level 3–11</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hero-hunter2.webp" alt="Hero Hunter, level 12–20" loading="lazy" decoding="async" />
              <span>Level 12–20</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hero-hunter3.webp" alt="Hero Hunter, level 21–29" loading="lazy" decoding="async" />
              <span>Level 21–29</span>
            </div>
            <div>
              <img src="/clashofclans/articles/crafted-defenses-season-4/hero-hunter4.webp" alt="Hero Hunter, level 30" loading="lazy" decoding="async" />
              <span>Level 30</span>
            </div>
          </div>
          <p>The Hero Hunter fires cards at one target at a time, ground or air. Every hit poisons the target like a Poison Spell, slowing it and dealing extra damage.</p>
          <ul>
            <li>
              <strong>Heroes take double damage</strong>
              {' '}from its cards.
            </li>
            <li>
              <strong>It prefers heroes</strong>
              {' '}whenever it picks a new target. It finishes its current target first, so it does not switch the moment a hero walks into range.
            </li>
            <li>
              <strong>The poison fades fast.</strong>
              {' '}Most of its damage comes from the cards themselves.
            </li>
          </ul>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/barbarian-king.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Barbarian King
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/archer-queen.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Archer Queen
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/minion-prince.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Minion Prince
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/grand-warden.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Grand Warden
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/royal-champion.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Royal Champion
            </span>
          </div>
          <p>Its poison works like a Poison Spell, and the third module raises that spell's level.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/poison-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Poison Spell
            </span>
          </div>
          <p>It ranks last because it does one job. Against an army that is not built around heroes, it is a weaker single-target defense than the other two.</p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Range</th>
                  <th>Attack speed</th>
                  <th>Targets</th>
                  <th>Favorite target</th>
                  <th>Poison duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>9.5 tiles</td>
                  <td>0.6s</td>
                  <td>Ground and air</td>
                  <td>Heroes (2x damage)</td>
                  <td>3s</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Module 1: Hitpoints</h3>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Hitpoints</th>
                  <th>Cost (Dark Elixir)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>1,600</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>1,800</td>
                  <td>40,000</td>
                  <td>8h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>2,150</td>
                  <td>50,000</td>
                  <td>10h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>2,500</td>
                  <td>60,000</td>
                  <td>11h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>2,700</td>
                  <td>70,000</td>
                  <td>13h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>3,150</td>
                  <td>80,000</td>
                  <td>19h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>3,900</td>
                  <td>90,000</td>
                  <td>1d 22h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>4,400</td>
                  <td>100,000</td>
                  <td>3d 11h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>5,200</td>
                  <td>110,000</td>
                  <td>6d 4h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>6,000</td>
                  <td>120,000</td>
                  <td>10d</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={2}>Total, level 1 to 10</td>
                  <td>720,000</td>
                  <td>24d 2h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Module 2: Damage</h3>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>DPS</th>
                  <th>Damage per hit</th>
                  <th>DPS on heroes</th>
                  <th>Cost (Elixir)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>145</td>
                  <td>87</td>
                  <td>290</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>155</td>
                  <td>93</td>
                  <td>310</td>
                  <td>3,000,000</td>
                  <td>4h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>170</td>
                  <td>102</td>
                  <td>340</td>
                  <td>4,000,000</td>
                  <td>6h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>185</td>
                  <td>111</td>
                  <td>370</td>
                  <td>5,000,000</td>
                  <td>8h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>195</td>
                  <td>117</td>
                  <td>390</td>
                  <td>6,000,000</td>
                  <td>10h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>210</td>
                  <td>126</td>
                  <td>420</td>
                  <td>7,000,000</td>
                  <td>16h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>260</td>
                  <td>156</td>
                  <td>520</td>
                  <td>8,000,000</td>
                  <td>1d 16h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>325</td>
                  <td>195</td>
                  <td>650</td>
                  <td>9,000,000</td>
                  <td>3d 2h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>350</td>
                  <td>210</td>
                  <td>700</td>
                  <td>10,000,000</td>
                  <td>5d 6h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>385</td>
                  <td>231</td>
                  <td>770</td>
                  <td>11,000,000</td>
                  <td>9d</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={4}>Total, level 1 to 10</td>
                  <td>63,000,000</td>
                  <td>20d 20h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Module 3: Poison Level</h3>
          <div className="ap-table ap-stats">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Poison Spell level</th>
                  <th>Cost (Gold)</th>
                  <th>Time</th>
                  <th>Town Hall</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>3</td>
                  <td>–</td>
                  <td>–</td>
                  <td>TH11</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>4</td>
                  <td>3,500,000</td>
                  <td>6h</td>
                  <td>TH12</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>5</td>
                  <td>4,500,000</td>
                  <td>8h</td>
                  <td>TH13</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>6</td>
                  <td>5,500,000</td>
                  <td>10h</td>
                  <td>TH14</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>7</td>
                  <td>6,500,000</td>
                  <td>12h</td>
                  <td>TH15</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>8</td>
                  <td>7,500,000</td>
                  <td>18h</td>
                  <td>TH16</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>9</td>
                  <td>8,500,000</td>
                  <td>1d 19h</td>
                  <td>TH17</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>10</td>
                  <td>10,000,000</td>
                  <td>3d 8h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>11</td>
                  <td>11,500,000</td>
                  <td>5d 18h</td>
                  <td>TH18</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>12</td>
                  <td>13,000,000</td>
                  <td>9d 12h</td>
                  <td>TH18</td>
                </tr>
                <tr className="ap-total">
                  <td colSpan={2}>Total, level 1 to 10</td>
                  <td>70,500,000</td>
                  <td>22d 15h</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <p>Maxing all three modules takes 67d 13h of builder time.</p>
          <h2 id="upgrades">How Module Upgrades Work</h2>
          <ul>
            <li>
              <strong>Upgrades need a free builder</strong>
              , like any building.
            </li>
            <li>
              <strong>One module at a time</strong>
              {' '}on each Crafted Defense.
            </li>
            <li>
              <strong>It keeps defending while it upgrades.</strong>
            </li>
            <li>
              <strong>Boosts work.</strong>
              {' '}The Gold Pass builder boost, Gems and magic items such as Books and Hammers all apply to module upgrades.
            </li>
            <li>
              <strong>Each module level gives 8 Sparky Stones</strong>
              {' '}for the Fancy Shop. A fully upgraded Crafted Defense earns 216.
            </li>
          </ul>
          <p>
            <strong>Your Town Hall caps your module levels.</strong>
            {' '}This is the part most guides skip. At Town Hall 11 every module is stuck at level 1, so a TH11 player gets a level 3 Crafted Defense that cannot be upgraded at all.
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Town Hall</th>
                  <th>Highest module level</th>
                  <th>Highest defense level</th>
                  <th>Highest hitpoints</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>TH11</td>
                  <td>1</td>
                  <td>3</td>
                  <td>1,600</td>
                </tr>
                <tr>
                  <td>TH12</td>
                  <td>2</td>
                  <td>6</td>
                  <td>1,800</td>
                </tr>
                <tr>
                  <td>TH13</td>
                  <td>3</td>
                  <td>9</td>
                  <td>2,150</td>
                </tr>
                <tr>
                  <td>TH14</td>
                  <td>4</td>
                  <td>12</td>
                  <td>2,500</td>
                </tr>
                <tr>
                  <td>TH15</td>
                  <td>5</td>
                  <td>15</td>
                  <td>2,700</td>
                </tr>
                <tr>
                  <td>TH16</td>
                  <td>6</td>
                  <td>18</td>
                  <td>3,150</td>
                </tr>
                <tr>
                  <td>TH17</td>
                  <td>7</td>
                  <td>21</td>
                  <td>3,800–3,900</td>
                </tr>
                <tr>
                  <td>TH18</td>
                  <td>10</td>
                  <td>30</td>
                  <td>5,800–6,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Up to Town Hall 16, all three defenses have the same hitpoints at each module level. From TH17 they split slightly.</p>
          <h2 id="season-end">What Happens When the Season Ends?</h2>
          <p>All three defenses are removed, along with every module level you put into them. The next season starts with a new set at level 3.</p>
          <ul>
            <li>
              <strong>The Sparky Stones you earned stay.</strong>
            </li>
            <li>
              <strong>Late in the season, think twice before a long module upgrade.</strong>
              {' '}A ten-day upgrade started in late December is gone a few days after it finishes.
            </li>
            <li>
              <strong>Keep Hammers and Books for permanent buildings</strong>
              {' '}unless an upgrade decides your wars this season.
            </li>
          </ul>
          <h2 id="counters">How to Beat Each One</h2>
          <ul>
            <li>
              <strong>Cake-A-Pult:</strong>
              {' '}keep moving. Fast troops leave the bomb's radius before it explodes, and anything inside 3 tiles is safe. Freeze it before slow, clumped troops walk into range.
            </li>
            <li>
              <strong>Hot Candle:</strong>
              {' '}wait it out or spread out. It gets weaker every second, so send the main push after it melts, and never send a lone hero at a full candle. Freeze, Overgrowth and Invisibility Spells all shut it down.
            </li>
            <li>
              <strong>Hero Hunter:</strong>
              {' '}give it a target before your heroes arrive. It finishes the troop it is shooting before it switches, so a tank in front buys your heroes time. Then leave it alone: anything that makes it pick a new target sends it straight to your heroes (see the mistakes below).
            </li>
          </ul>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/freeze-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Freeze
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/overgrowth-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Overgrowth
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/invisibility-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Invisibility
            </span>
          </div>
          <h2 id="mistakes">Common Mistakes to Avoid</h2>
          <ul>
            <li>
              <strong>Upgrading damage before hitpoints.</strong>
              {' '}Below 2,400 hitpoints, a high-level Giant Arrow takes it out in one shot.
            </li>
            <li>
              <strong>Resetting the Hero Hunter onto your heroes.</strong>
              {' '}While it is locked on a troop, your heroes are safe. A Totem Spell, a Freeze Spell on the Hero Hunter, or an Invisibility Spell on the troop it is shooting all force it to pick a new target, and if a hero is in range, it locks onto the hero.
            </li>
            <li>
              <strong>Picking the Hero Hunter for its name.</strong>
              {' '}Hero-heavy armies are common, but the Cake-A-Pult and the Hot Candle do more against most armies.
            </li>
            <li>
              <strong>Starting a long module upgrade at the end of the season.</strong>
              {' '}The defense leaves the game shortly after it finishes.
            </li>
            <li>
              <strong>Forgetting the Town Hall cap.</strong>
              {' '}At TH11, the Crafting Station cannot be upgraded at all. Plan your builders around that.
            </li>
          </ul>
          <p>Cake-A-Pult or Hot Candle. Hitpoints first. Enjoy it until December.</p>
          <h2 id="faq">FAQ</h2>
          <h3>What is the best crafted defense in Clash of Clans Season 4?</h3>
          <p>The Cake-A-Pult and the Hot Candle, tied. Both are strong from Town Hall 11 to 18: the Cake-A-Pult against slow, clumped armies, the Hot Candle against heroes. The Hero Hunter is below both.</p>
          <h3>When do the Season 4 crafted defenses end in Clash of Clans?</h3>
          <p>Season 4 is expected to end on December 31, 2026. All three defenses are removed when it does.</p>
          <h3>What Town Hall do you need for crafted defenses in Clash of Clans?</h3>
          <p>Town Hall 11 this season. Module upgrades start at Town Hall 12, and the highest levels need Town Hall 18.</p>
          {/* Summary card: every takeaway in one place, at the end (Adrian's pick). */}
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>Season 4 runs from August 1 to December 31, 2026 (expected), open from Town Hall 11.</li>
              <li>Three choices: Cake-A-Pult, Hot Candle and Hero Hunter. You can switch between them for free.</li>
              <li>
                <strong>The real secret:</strong>
                {' '}upgrade Hitpoints first. Above 2,400 hitpoints, the Giant Arrow can no longer snipe it (Hitpoints module level 4, TH14 and up; lower Town Halls go as far as their cap allows).
              </li>
              <li>Best pick: the Cake-A-Pult and the Hot Candle, tied at every Town Hall. The Hero Hunter ranks below both.</li>
              <li>Your Town Hall caps the module levels. TH11 cannot upgrade at all.</li>
              <li>Each module level gives 8 Sparky Stones, and those stay after the season ends.</li>
              <li>Everything else is removed when the season ends, so avoid long upgrades late in December.</li>
            </ul>
          </div>
        </div>
      </article>
    </>
  );
}
