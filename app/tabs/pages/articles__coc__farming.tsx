// /articles/coc/farming: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        {/* BANNER: 1920x1080, saved as
           /clashofclans/articles/farming/banner.webp. Parchrome thumbnail style (Oct 15 2026); source: Downloads/parcore.com/_canva/farming/ + _canva/_thumb-builder/. */}
        <div className="ap-banner">
          <img src="/clashofclans/articles/farming/banner.webp" width="1920" height="1080" alt="Take half and run: a Valkyrie swings her axe along a destruction ring that stops at 50%" decoding="async" fetchPriority="high" />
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
            <h1>Why Are We Farming With Valkyries Instead of Sneaky Goblins?</h1>
            <p className="ap-read">8 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#goal">The Perfect Base Is a Trap</a>
            </li>
            <li>
              <a href="#ways">Big Raids or Fast Raids?</a>
            </li>
            <li>
              <a href="#secret">The Real Secret: Take Half and Run</a>
            </li>
            <li>
              <a href="#bonus">Every Win Pays Twice: The League Bonus</a>
            </li>
            <li>
              <a href="#army">One Troop. That's the Whole Army.</a>
            </li>
            <li>
              <a href="#attack">Drop, Boost, Quit: The Seven Steps</a>
            </li>
            <li>
              <a href="#heroes">No Heroes? No Problem.</a>
            </li>
            <li>
              <a href="#speed">Seconds Are Loot</a>
            </li>
            <li>
              <a href="#miss">Missed 50%? End It and Go Again</a>
            </li>
            <li>
              <a href="#sneaky">Low League? Send the Sneaky Goblins</a>
            </li>
            <li>
              <a href="#dark">Dark Elixir on Demand</a>
            </li>
            <li>
              <a href="#pick">Cheat Sheet: Your Army in One Glance</a>
            </li>
            <li>
              <a href="#hammer">Fill Up Before Hammer Jam</a>
            </li>
            <li>
              <a href="#routine">The Five-Step Daily Loop</a>
            </li>
            <li>
              <a href="#mistakes">Stop Wasting Attacks Like This</a>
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
          <h2 id="goal">The Perfect Base Is a Trap</h2>
          <p>Most players hunt for the perfect base. A minute of searching, two minutes of attacking, one raid done.</p>
          <p>Your storages don't care how good the loot looked. They care how fast it comes in. Not the biggest raid. The fastest hour.</p>
          <div className="ap-note">
            <b>Quick Start</b>
            {' '}
            <p>1. Fill your army camps with Valkyries.</p>
            <p>2. Attack any base in regular Battles.</p>
            <p>3. At 50%, end the battle and go again.</p>
          </div>
          <div className="ap-note">
            <b>Who This Is For</b>
            {' '}
            <p>Players in a high league. Witch League is already good enough, with up to 250,000 of each resource per win. Below that, use Sneaky Goblins.</p>
            <p>The numbers here are Town Hall 18 maximums. At lower Town Halls everything is smaller, but the method is the same.</p>
          </div>
          <h2 id="ways">Big Raids or Fast Raids?</h2>
          <p>Fast raids come from mass Valkyries: about 20 seconds each, with no searching. Big raids come from Sneaky Goblins: a minute or two each, plus the search. The cheat sheet picks yours.</p>
          <h2 id="secret">The Real Secret: Take Half and Run</h2>
          <p>Don't clear the base. Reach 50% and leave.</p>
          <p>
            50% destruction earns one star, and one star counts as a win. A 50% win already pays{' '}
            <strong>80% of the league bonus</strong>
            . The last 20% needs 70% destruction, and those extra seconds earn less than starting the next attack.
          </p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/valkyrie.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Valkyrie
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/log-launcher.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Log Launcher
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/earthquake-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Earthquake Spell
            </span>
          </div>
          <p>Not a full clear. A fast 50%. Once your drop is clean, aim for about three attacks a minute.</p>
          <p>Run it in regular Battles only. They are unlimited, and the league bonus applies there too. Ranked Battles cap your attacks each week.</p>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/farming/league-bonus-win.webp" width="1600" height="1000" alt="Victory screen after a 55% one-star win in Legend League: 108,043 Gold and 6,250 Elixir looted, plus an 85% league bonus of 348,500 Gold, 348,500 Elixir and 2,550 Dark Elixir" loading="lazy" decoding="async" />
            <figcaption>A 55% win in Legend League. The bonus pays 85% of the full amount: 348,500 Gold and Elixir, more than the loot itself.</figcaption>
          </figure>
          <h2 id="bonus">Every Win Pays Twice: The League Bonus</h2>
          <p>You steal loot from the base, and the game adds a league bonus on top. Your league comes from your trophies in Ranked Battles, and the bonus then applies in every battle.</p>
          <p>The full bonus in every league, paid at 70% destruction or more. A 50% win pays 80% of it:</p>
          <div className="ap-table ap-rows" id="leagueBonus">
            <table>
              <thead>
                <tr>
                  <th>League</th>
                  <th>Gold and Elixir (each)</th>
                  <th>Dark Elixir</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/skeleton.webp" alt="" loading="lazy" decoding="async" />
                    Skeleton 1
                  </td>
                  <td>1,000</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/skeleton.webp" alt="" loading="lazy" decoding="async" />
                    Skeleton 2
                  </td>
                  <td>2,000</td>
                  <td>150</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/skeleton.webp" alt="" loading="lazy" decoding="async" />
                    Skeleton 3
                  </td>
                  <td>3,000</td>
                  <td>200</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/barbarian.webp" alt="" loading="lazy" decoding="async" />
                    Barbarian 4
                  </td>
                  <td>13,000</td>
                  <td>300</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/barbarian.webp" alt="" loading="lazy" decoding="async" />
                    Barbarian 5
                  </td>
                  <td>14,000</td>
                  <td>350</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/barbarian.webp" alt="" loading="lazy" decoding="async" />
                    Barbarian 6
                  </td>
                  <td>15,000</td>
                  <td>400</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/archer.webp" alt="" loading="lazy" decoding="async" />
                    Archer 7
                  </td>
                  <td>25,000</td>
                  <td>600</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/archer.webp" alt="" loading="lazy" decoding="async" />
                    Archer 8
                  </td>
                  <td>35,000</td>
                  <td>650</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/archer.webp" alt="" loading="lazy" decoding="async" />
                    Archer 9
                  </td>
                  <td>45,000</td>
                  <td>700</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/wizard.webp" alt="" loading="lazy" decoding="async" />
                    Wizard 10
                  </td>
                  <td>80,000</td>
                  <td>900</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/wizard.webp" alt="" loading="lazy" decoding="async" />
                    Wizard 11
                  </td>
                  <td>90,000</td>
                  <td>950</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/wizard.webp" alt="" loading="lazy" decoding="async" />
                    Wizard 12
                  </td>
                  <td>100,000</td>
                  <td>1,000</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/valkyrie.webp" alt="" loading="lazy" decoding="async" />
                    Valkyrie 13
                  </td>
                  <td>180,000</td>
                  <td>1,200</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/valkyrie.webp" alt="" loading="lazy" decoding="async" />
                    Valkyrie 14
                  </td>
                  <td>190,000</td>
                  <td>1,300</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/valkyrie.webp" alt="" loading="lazy" decoding="async" />
                    Valkyrie 15
                  </td>
                  <td>200,000</td>
                  <td>1,400</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/witch.webp" alt="" loading="lazy" decoding="async" />
                    Witch 16
                  </td>
                  <td>250,000</td>
                  <td>1,600</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/witch.webp" alt="" loading="lazy" decoding="async" />
                    Witch 17
                  </td>
                  <td>260,000</td>
                  <td>1,700</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/witch.webp" alt="" loading="lazy" decoding="async" />
                    Witch 18
                  </td>
                  <td>270,000</td>
                  <td>1,800</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/golem.webp" alt="" loading="lazy" decoding="async" />
                    Golem 19
                  </td>
                  <td>290,000</td>
                  <td>2,000</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/golem.webp" alt="" loading="lazy" decoding="async" />
                    Golem 20
                  </td>
                  <td>300,000</td>
                  <td>2,050</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/golem.webp" alt="" loading="lazy" decoding="async" />
                    Golem 21
                  </td>
                  <td>310,000</td>
                  <td>2,100</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/pekka.webp" alt="" loading="lazy" decoding="async" />
                    P.E.K.K.A 22
                  </td>
                  <td>325,000</td>
                  <td>2,300</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/pekka.webp" alt="" loading="lazy" decoding="async" />
                    P.E.K.K.A 23
                  </td>
                  <td>330,000</td>
                  <td>2,350</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/pekka.webp" alt="" loading="lazy" decoding="async" />
                    P.E.K.K.A 24
                  </td>
                  <td>335,000</td>
                  <td>2,400</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/titan.webp" alt="" loading="lazy" decoding="async" />
                    Titan 25
                  </td>
                  <td>350,000</td>
                  <td>2,600</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/titan.webp" alt="" loading="lazy" decoding="async" />
                    Titan 26
                  </td>
                  <td>355,000</td>
                  <td>2,625</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/titan.webp" alt="" loading="lazy" decoding="async" />
                    Titan 27
                  </td>
                  <td>360,000</td>
                  <td>2,650</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/dragon.webp" alt="" loading="lazy" decoding="async" />
                    Dragon 28
                  </td>
                  <td>370,000</td>
                  <td>2,750</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/dragon.webp" alt="" loading="lazy" decoding="async" />
                    Dragon 29
                  </td>
                  <td>375,000</td>
                  <td>2,775</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/dragon.webp" alt="" loading="lazy" decoding="async" />
                    Dragon 30
                  </td>
                  <td>380,000</td>
                  <td>2,800</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/electro.webp" alt="" loading="lazy" decoding="async" />
                    Electro 31
                  </td>
                  <td>390,000</td>
                  <td>2,900</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/electro.webp" alt="" loading="lazy" decoding="async" />
                    Electro 32
                  </td>
                  <td>395,000</td>
                  <td>2,925</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/electro.webp" alt="" loading="lazy" decoding="async" />
                    Electro 33
                  </td>
                  <td>400,000</td>
                  <td>2,950</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/leagues/legend.webp" alt="" loading="lazy" decoding="async" />
                    Legend (III, II and I)
                  </td>
                  <td>410,000</td>
                  <td>3,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          {' '}
          <button type="button" className="ap-rows-more" aria-controls="leagueBonus" aria-expanded="false" data-more="View all 34 leagues">View all 34 leagues</button>
          {' '}
          {/* DATA: Clash wiki league bonus tables (Star Bonus / Ranked Battles / Treasury). Per the guide, no outside link or credit is shown. */}
          <p>The jump is steep: Wizard tops out at 100,000, and P.E.K.K.A pays more than three times that. The base itself still holds about 1 million Gold and 1 million Elixir in the top leagues. Upgrade to Town Hall 18 and the game moves you up to at least Titan 26.</p>
          <h2 id="army">One Troop. That's the Whole Army.</h2>
          <p>Fill every army camp with Valkyries, 44 at Town Hall 18. They hit every building around them in a circle, so a ring of them chews through a base from all sides.</p>
          <p>There are no training costs anymore, so every bit of loot is profit.</p>
          {/* Army cards: drawn from the Copy Army link by army-sheet.js (same as /coc/town-hall-18/army). */}
          <div className="ap-army army-card" data-army="https://link.clashofclans.com/en?action=CopyArmy&army=h0p9e14_8-1p7e17_39-2p17e22_24-7p4e53_59u44x12-1x87s8x10-3x11">
            <div className="army-head">
              <img className="army-rank" src="/icons/th18icon.png" alt="" title="Town Hall 18" width="28" height="28" />
              <span className="army-name">Mass Valkyries</span>
            </div>
            <div className="has-sheet ap-army-sheet" />
            <div className="ap-army-bar">
              <a className="ap-army-copy" href="https://link.clashofclans.com/en?action=CopyArmy&army=h0p9e14_8-1p7e17_39-2p17e22_24-7p4e53_59u44x12-1x87s8x10-3x11" target="_blank" rel="noopener noreferrer" title="Open this army in Clash of Clans">Copy Army</a>
              <a className="ap-army-more" href="/coc/town-hall-18/army">More TH18 Armies</a>
            </div>
          </div>
          <p>Everything else is temporary and optional. It only gets you to 50% faster:</p>
          <ul>
            <li>
              <strong>Log Launcher:</strong>
              {' '}a siege machine that rolls logs through the outer layer of the base.
            </li>
            <li>
              <strong>Earthquake Spells:</strong>
              {' '}8 of them. They crack walls open so the Valkyries reach buildings sooner.
            </li>
            <li>
              <strong>Haste Spells:</strong>
              {' '}the other 3 slots. They rush the Valkyries from one building to the next.
            </li>
            <li>
              <strong>Heroes:</strong>
              {' '}King, Queen, Warden and Dragon Duke, geared for damage.
            </li>
          </ul>
          <p>
            Build it once in the{' '}
            <a className="ap-tool" href="/coc/tools/army-maker">
              <img src="/clashofclans/coctools/army-camp.webp" alt="" loading="lazy" />
              army maker
            </a>
            {' '}and share the link with your clan.
          </p>
          <h2 id="attack">Drop, Boost, Quit: The Seven Steps</h2>
          <p>Steps 1, 2 and 7 are the method. Steps 3 to 6 are optional boosters that get you to 50% sooner.</p>
          <ol>
            <li>Skip the scouting. Attack the first base you get.</li>
            <li>Drop the Valkyries first. Use two fingers: start at the top and drag both down each side to ring the base.</li>
            <li>Optional: place the Log Launcher on one side with 3 Earthquake Spells in front of it.</li>
            <li>Optional: split the other 5 Earthquake Spells between where the King and the Queen will enter.</li>
            <li>Optional: drop the King and Queen at the openings, then use the Queen's ability to shoot through the base.</li>
            <li>Optional: drop the Grand Warden on one side and the Dragon Duke on the other.</li>
            <li>Use the King's ability if he is out, wait for 50% and end the battle.</li>
          </ol>
          {/* Looping clip, plays like a GIF (muted, autoplay). A real GIF of it was 10 MB+; this is 1 MB. */}
          <figure className="ap-fig">
            <video src="/clashofclans/articles/farming/valkyrie-ring.mp4" poster="/clashofclans/articles/farming/valkyrie-ring.webp" width="960" height="600" autoPlay muted loop playsInline preload="metadata" aria-label="Valkyries dropped in a ring around a base, Earthquake Spells opening the walls, one star at 53% in about 10 seconds" />
            <figcaption>Valkyries in a ring, Earthquakes at the wall openings: 53% in about 10 seconds.</figcaption>
          </figure>
          <h2 id="heroes">No Heroes? No Problem.</h2>
          <p>Heroes are temporary here. You drop them to reach 50% faster, then end the battle. If they are upgrading, attack without them. Valkyries alone still get there.</p>
          <p>
            If you use heroes, give them damage gear, not tanky gear. For this attack, upgrade the Grand Warden's{' '}
            <strong>Rage Gem</strong>
            {' '}first. It works for the whole battle without a tap: every Valkyrie near the Warden deals extra damage, so buildings fall faster.
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Hero</th>
                  <th>Equipment</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Barbarian King</td>
                  <td>Spiky Ball, Earthquake Boots</td>
                </tr>
                <tr>
                  <td>Archer Queen</td>
                  <td>Giant Arrow, Magic Mirror</td>
                </tr>
                <tr>
                  <td>Grand Warden</td>
                  <td>Fireball, Rage Gem</td>
                </tr>
                <tr>
                  <td>Dragon Duke</td>
                  <td>Rocket Backpack, Electro Fangs</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/spiky-ball.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Spiky Ball
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/giant-arrow.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Giant Arrow
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/fireball.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Fireball
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/rage-gem.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Rage Gem
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/electro-fangs.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Electro Fangs
            </span>
          </div>
          <h2 id="speed">Seconds Are Loot</h2>
          <p>A clean attack takes about 20 seconds from one base to the next, so you land about three a minute.</p>
          <ul>
            <li>
              <strong>Drop it the same way every time.</strong>
              {' '}Once your fingers know it, you can do it nearly blind.
            </li>
            <li>
              <strong>Closed outer walls cost time.</strong>
              {' '}Spend the Earthquakes, take what the Valkyries give you and move on.
            </li>
            <li>
              <strong>End the battle the second the bar hits 50%.</strong>
              {' '}Not one second later.
            </li>
          </ul>
          <p>Count attacks, not minutes. These are estimates: loot per attack changes with your league and the base. At an estimated 500,000 of each resource per run, filling 30 million takes about 60 attacks.</p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Estimated loot per attack (each)</th>
                  <th>Attacks to fill 30 million</th>
                  <th>At 3 attacks a minute</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>300,000</td>
                  <td>100</td>
                  <td>About 33 minutes</td>
                </tr>
                <tr>
                  <td>500,000</td>
                  <td>60</td>
                  <td>About 20 minutes</td>
                </tr>
                <tr>
                  <td>700,000</td>
                  <td>43</td>
                  <td>About 14 minutes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>The minutes are the best case: three clean attacks every minute with no pause. Matchmaking, loading screens, a slow drop and a poor base all add time, so a real session runs longer. The attack count holds either way.</p>
          <h2 id="miss">Missed 50%? End It and Go Again</h2>
          <p>Don't stay and fight. If the Valkyries die or the attack drags, end the battle and start the next one. A bad base costs more time than it pays.</p>
          <p>If it keeps happening, add the optional boosters: Earthquake Spells for the walls, then heroes with Rage Gem and Fireball.</p>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/farming/league-overview.webp" width="1600" height="1000" alt="League overview showing the league bonus from Wizard 11 to Valkyrie 14: 90,000 to 190,000 Gold and Elixir per win" loading="lazy" decoding="async" />
            <figcaption>Lower leagues pay a much smaller bonus: 90,000 to 190,000 per win from Wizard 11 to Valkyrie 14.</figcaption>
          </figure>
          <h2 id="sneaky">Low League? Send the Sneaky Goblins</h2>
          <p>When the league bonus is small, or when you want the biggest single raid.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/sneaky-goblin.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Sneaky Goblin
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/super-wall-breaker.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Super Wall Breaker
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/jump-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Jump Spell
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/invisibility-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Invisibility Spell
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/haste-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Haste Spell
            </span>
          </div>
          <p>Sneaky Goblins steal from everything that holds loot, from Gold Mines to the Town Hall. Super Wall Breakers open the compartments, Jump Spells lift them over walls, the Invisibility Spell hides them from defenses, and Haste Spells rush them between storages.</p>
          <div className="ap-army army-card" data-army="https://link.clashofclans.com/en?action=CopyArmy&army=h0p9e14_8-1p7e17_39-2p17e24_4-7p4e53_59u8x28-96x55-1x87s3x3-3x11-2x35">
            <div className="army-head">
              <img className="army-rank" src="/icons/th18icon.png" alt="" title="Town Hall 18" width="28" height="28" />
              <span className="army-name">Sneaky Goblins</span>
            </div>
            <div className="has-sheet ap-army-sheet" />
            <div className="ap-army-bar">
              <a className="ap-army-copy" href="https://link.clashofclans.com/en?action=CopyArmy&army=h0p9e14_8-1p7e17_39-2p17e24_4-7p4e53_59u8x28-96x55-1x87s3x3-3x11-2x35" target="_blank" rel="noopener noreferrer" title="Open this army in Clash of Clans">Copy Army</a>
              <a className="ap-army-more" href="/coc/town-hall-18/army">More TH18 Armies</a>
            </div>
          </div>
          <p>Search for a base with 1 million or more sitting out. A good raid pays 800,000 or more of both Gold and Elixir, about 1.6 million in total. Expect one to two minutes per attack. Heroes help but are not required, and the army works from Town Hall 11 to 18.</p>
          <h2 id="dark">Dark Elixir on Demand</h2>
          <p>Heroes eat Dark Elixir, and the Valkyrie method already brings it: a 50% win pays about 1,300 from the bonus in Witch League and 2,400 in Legend (80% of the full bonus). At three attacks a minute that is at most about 3,800 to 7,200 a minute from the bonus alone. Real sessions land below that.</p>
          <p>Want more? Aim the same attack at it. The Valkyries take the Dark Elixir Drills, the buildings that produce it, on the outside of the base. The storages usually sit in the core, where hero equipment comes in:</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/rocket-backpack.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Rocket Backpack
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/giant-arrow.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Giant Arrow
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/fireball.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Fireball
            </span>
          </div>
          <ul>
            <li>
              <strong>Rocket Backpack (Dragon Duke):</strong>
              {' '}he flies across the center of the base, straight to the storages.
            </li>
            <li>
              <strong>Giant Arrow (Archer Queen):</strong>
              {' '}shoots through the base and hits the core from outside.
            </li>
            <li>
              <strong>Fireball (Grand Warden):</strong>
              {' '}works too, sometimes, and makes the attack faster.
            </li>
          </ul>
          <p>Spells can't do this job. Storages take no damage from spells, so Lightning won't crack them open. You need a hero with one of these pieces. Not stars. Dark Elixir per minute.</p>
          <h2 id="pick">Cheat Sheet: Your Army in One Glance</h2>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Your Situation</th>
                  <th>Use</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Low league, small bonus</td>
                  <td>Sneaky Goblins</td>
                </tr>
                <tr>
                  <td>Biggest raid per attack, or only a few attacks to spare</td>
                  <td>Sneaky Goblins</td>
                </tr>
                <tr>
                  <td>High league</td>
                  <td>Mass Valkyries</td>
                </tr>
                <tr>
                  <td>Heroes upgrading, high league</td>
                  <td>Mass Valkyries</td>
                </tr>
                <tr>
                  <td>Storages full, fast, with no searching</td>
                  <td>Mass Valkyries</td>
                </tr>
                <tr>
                  <td>Extra Dark Elixir</td>
                  <td>Valkyries plus the Dragon Duke with Rocket Backpack, or the Queen with Giant Arrow</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 id="hammer">Fill Up Before Hammer Jam</h2>
          <p>Hammer Jam halves the cost of upgrades you start during the event, so your storages will drain fast. Farm before it starts. Expected: early November 2026.</p>
          <div className="art-next" data-article="hammer-jam" data-label="Read next" />
          <h2 id="routine">The Five-Step Daily Loop</h2>
          <ol>
            <li>Collect and queue every upgrade that is ready, heroes first.</li>
            <li>Run Valkyrie attacks until the storages you need are full.</li>
            <li>Spend the loot on walls and your longest upgrades.</li>
            <li>Run a few more attacks to refill what you spent.</li>
            <li>Before logging off, put the loot into upgrades so your storages have room for next time.</li>
          </ol>
          <h2 id="mistakes">Stop Wasting Attacks Like This</h2>
          <ul>
            <li>
              <strong>Searching for a better base.</strong>
              {' '}The search costs more than the extra loot pays.
            </li>
            <li>
              <strong>Clearing the whole base, or staying in a bad one.</strong>
              {' '}Take 50% or end it and start again.
            </li>
            <li>
              <strong>Using Valkyries in a low league.</strong>
              {' '}The bonus is too small. Use Sneaky Goblins.
            </li>
            <li>
              <strong>Farming into full storages.</strong>
              {' '}Loot over the cap is lost. Spend first, then farm.
            </li>
          </ul>
          <h2 id="faq">FAQ</h2>
          <h3>What is the fastest way to farm in Clash of Clans?</h3>
          <p>In a high league, drop mass Valkyries, take 50% and end the battle. Repeat on every base. In a low league, Sneaky Goblins farm better.</p>
          <h3>How do you farm gold and elixir with Valkyries in Clash of Clans?</h3>
          <p>Fill your camps with Valkyries, ring the base, and end the battle at 50%. A 50% win pays 80% of the league bonus on top of the loot you steal. Earthquake Spells and heroes help but are not required.</p>
          <h3>Are Sneaky Goblins still good for farming in Clash of Clans?</h3>
          <p>Yes. They steal from collectors, storages and the Town Hall, with or without heroes, and work from Town Hall 11 to 18. They pay more per attack than Valkyries but are slower per hour.</p>
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>
                <strong>The secret:</strong>
                {' '}don't clear the base. Take 50% and leave. One star is a win, and a 50% win pays 80% of the league bonus.
              </li>
              <li>The army: 44 Valkyries at Town Hall 18. Heroes, spells and the Log Launcher are optional. There are no training costs.</li>
              <li>Heroes are temporary, and no heroes is not a problem. Upgrade the Warden's Rage Gem first: it boosts every Valkyrie near him.</li>
              <li>Witch League is already good enough. The bonus grows to 410,000 of each plus 3,000 Dark Elixir at Legend.</li>
              <li>At an estimated 500,000 per attack, 30 million of each takes about 60 attacks: 20 minutes at best, longer in a real session. For extra Dark Elixir, add the Dragon Duke's Rocket Backpack or the Queen's Giant Arrow for the core storages.</li>
              <li>In a low league, use Sneaky Goblins. Farm before Hammer Jam. Expected: early November 2026.</li>
            </ul>
          </div>
          <p>Storages don't fill themselves. Fifty percent, quit, repeat.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Clash of Clans</h2>
          <div className="ap-more-list">
            <a href="/coc/tools/">
              <img src="/icons/coc-nav/tools.webp" alt="" loading="lazy" />
              Clash tools
              <span>Calculators, trackers and planners in one place.</span>
            </a>
            {' '}
            <a href="/coc/town-hall-18/layouts">
              <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" />
              TH18 base layouts
              <span>Copy a tested base straight into the game.</span>
            </a>
            {' '}
            <a href="/coc/tools/army-maker">
              <img src="/clashofclans/coctools/army-camp.webp" alt="" loading="lazy" />
              Army maker
              <span>Build an army and share it as a link.</span>
            </a>
          </div>
        </aside>
      </article>
    </>
  );
}
