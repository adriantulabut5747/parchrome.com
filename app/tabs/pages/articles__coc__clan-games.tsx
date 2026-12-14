// /articles/coc/clan-games: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        {/* Banner: the Strongman (Clan Games host) render from the Clash wiki on a plain
           background (Adrian's pick, Oct 2026). Same file cropped to 800px = thumb.webp. */}
        <div className="ap-banner">
          <img src="/clashofclans/articles/clan-games/banner.webp" width="1920" height="1080" alt="Clan Games, 4,000 points without the grind: the Strongman carrying a log" decoding="async" fetchPriority="high" />
          {' '}
          <span className="ap-tag">Event</span>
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
            <h1>Clash of Clans: Stop Grinding Clan Games, Take 4,000 Points Fast</h1>
            <p className="ap-read">6 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#how">How Clan Games Points Work</a>
            </li>
            <li>
              <a href="#secret">The Real Secret: Points Per Attack</a>
            </li>
            <li>
              <a href="#pick">Which Challenges Should You Pick?</a>
            </li>
            <li>
              <a href="#army">What Army Should You Use?</a>
            </li>
            <li>
              <a href="#attack">How Do You Finish Attacks in Seconds?</a>
            </li>
            <li>
              <a href="#prep">Do This Before Clan Games Start</a>
            </li>
            <li>
              <a href="#routine">Your Clan Games Routine</a>
            </li>
            <li>
              <a href="#rewards">Which Rewards Should You Pick?</a>
            </li>
            <li>
              <a href="#clan">How Do You Push Your Clan to the Next Tier?</a>
            </li>
            <li>
              <a href="#mistakes">Stop Wasting Clan Games Like This</a>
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
          <h2 id="how">How Clan Games Points Work</h2>
          <p>Most players lose hours on Clan Games. The challenges aren't hard. The picks are bad, and the attacks keep running long after the challenge is done.</p>
          <p>
            <strong>4,000 points is your target.</strong>
            {' '}Reach it and you earn one bonus reward, on top of your normal pick from every tier your clan unlocks. Your personal cap is 10,000, but points past 4,000 only help your clan.
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Clan Games</th>
                  <th>What to know</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Runs</td>
                  <td>The 22nd to the 28th of every month</td>
                </tr>
                <tr>
                  <td>Requirement</td>
                  <td>Town Hall 6 or higher</td>
                </tr>
                <tr>
                  <td>Your target</td>
                  <td>4,000 points</td>
                </tr>
                <tr>
                  <td>Your cap</td>
                  <td>10,000 points</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Supercell shows the rewards about a day before the games start.</p>
          <p>Know these rules before you start a challenge:</p>
          <ul>
            <li>
              <strong>You need to be in a clan.</strong>
              {' '}Pick your clan before you start. Once you start a challenge, you can't earn Clan Games points for any other clan that season.
            </li>
            <li>
              <strong>Every challenge has a time limit.</strong>
              {' '}Don't start one you can't finish in time.
            </li>
            <li>
              <strong>Only one person can hold a challenge.</strong>
              {' '}Once a clanmate starts it, it's theirs. Pick another.
            </li>
            <li>
              <strong>Expired challenges can be revived for gems.</strong>
              {' '}Worth it only for a big one, like a 1,500-point Super Troop challenge when one shows up.
            </li>
          </ul>
          <h2 id="secret">The Real Secret: Points Per Attack</h2>
          <p>
            Most players take the biggest number on the board. Don't.{' '}
            <strong>Count the attacks.</strong>
          </p>
          <p>A 400-point challenge that needs four attacks pays 100 per attack. A 300-point challenge you finish in one attack pays 300 per attack. Take the 300.</p>
          <div className="ap-note">
            <b>The 5-second check</b>
            {' '}
            <p>
              Divide the points by the number of attacks. As a rule of thumb, aim for{' '}
              <strong>at least 150 points per attack</strong>
              . At that rate, 4,000 points takes about 27 attacks. Far below it, the challenge costs more time than it pays.
            </p>
          </div>
          {/* Chart blocks (Adrian, Oct 2026): HTML versions of the figures next to them. */}
          <div className="ap-viz" role="img" aria-label="A 400-point challenge over four attacks pays 100 per attack; a 300-point challenge in one attack pays 300. The rule of thumb is 150.">
            <div className="ap-viz-title">Count the attacks, not the points</div>
            <p className="ap-viz-sub">Points ÷ attacks = what each attack pays you</p>
            <div className="ap-bars" style={{ "--mark": "50%" } as React.CSSProperties}>
              <div className="ap-bar-bad">
                <div className="ap-bar-head">
                  <b>
                    400 points
                    <img src="/clashofclans/articles/clan-games/points.webp" alt="" loading="lazy" decoding="async" />
                  </b>
                  <span className="ap-pips">
                    <img src="/clashofclans/coctools/units/valkyrie.webp" alt="" loading="lazy" decoding="async" />
                    <img src="/clashofclans/coctools/units/valkyrie.webp" alt="" loading="lazy" decoding="async" />
                    <img src="/clashofclans/coctools/units/valkyrie.webp" alt="" loading="lazy" decoding="async" />
                    <img src="/clashofclans/coctools/units/valkyrie.webp" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="ap-verdict">Skip</span>
                </div>
                <div className="ap-bar-track">
                  <div className="ap-bar-fill" style={{ width: "33.3%" }}>100</div>
                </div>
              </div>
              <div className="ap-bar-good">
                <div className="ap-bar-head">
                  <b>
                    300 points
                    <img src="/clashofclans/articles/clan-games/points.webp" alt="" loading="lazy" decoding="async" />
                  </b>
                  <span className="ap-pips">
                    <img src="/clashofclans/coctools/units/valkyrie.webp" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="ap-verdict">Take it</span>
                </div>
                <div className="ap-bar-track">
                  <div className="ap-bar-fill" style={{ width: "100%" }}>300 per attack</div>
                </div>
              </div>
              <div className="ap-bars-key">Dashed line: rule of thumb, 150 per attack</div>
            </div>
          </div>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/clan-games/points-per-attack.webp" width="1600" height="720" alt="Bar chart: a 400-point challenge over four attacks pays 100 per attack, a 300-point challenge in one attack pays 300, with the 150 rule-of-thumb line between them" loading="lazy" decoding="async" />
            <figcaption>The 400-point challenge pays 100 per attack. The 300-point one pays 300.</figcaption>
          </figure>
          <p>Your goal is not a clean attack. Your goal is a finished challenge.</p>
          <h2 id="pick">Which Challenges Should You Pick?</h2>
          <p>The fast ones. Stay on the Home Village and look for challenges that end after one or two quick attacks. Single-troop and single-spell challenges are the easiest wins:</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/dragon.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Dragon
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/baby-dragon.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Baby Dragon
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/hog-rider.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Hog Rider
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/jump-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Jump Spell
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/clone-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Clone Spell
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/lightning-spell.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Lightning Spell
            </span>
          </div>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Challenge</th>
                  <th>Verdict</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Use one troop (Dragon, Baby Dragon, Hog Rider)</td>
                  <td className="ap-yes">Pick</td>
                  <td>Drop it, get a star, leave.</td>
                </tr>
                <tr>
                  <td>Use one spell (Jump, Clone, Lightning)</td>
                  <td className="ap-yes">Pick</td>
                  <td>Cast it, get a star, leave.</td>
                </tr>
                <tr>
                  <td>Destroy outside buildings (Gold Mines, Army Camps, Builder's Huts)</td>
                  <td className="ap-yes">Pick</td>
                  <td>Valkyries clear the outside first. You need at least one star for the attack to count.</td>
                </tr>
                <tr>
                  <td>One-star challenges</td>
                  <td className="ap-yes">Pick</td>
                  <td>50% destruction or the Town Hall is enough.</td>
                </tr>
                <tr>
                  <td>Gold-marked challenges</td>
                  <td className="ap-yes">Pick</td>
                  <td>Boosted: more points for the same attack.</td>
                </tr>
                <tr>
                  <td>Super Troop challenges</td>
                  <td className="ap-yes">Pick if you can</td>
                  <td>Doesn't show up every Clan Games. When it does, it pays 1,500 points. Only take it if you've unlocked that Super Troop. Boost it first.</td>
                </tr>
                <tr>
                  <td>Destroy Inferno Towers or other core defenses</td>
                  <td className="ap-no">Skip</td>
                  <td>You have to reach the core, so the attack runs long.</td>
                </tr>
                <tr>
                  <td>Builder Base challenges</td>
                  <td className="ap-no">Skip</td>
                  <td>Slower than the Home Village.</td>
                </tr>
                <tr>
                  <td>Three-star and win-streak challenges</td>
                  <td className="ap-no">Skip</td>
                  <td>They take too many attacks for the points.</td>
                </tr>
                <tr>
                  <td>Anything that needs a plan</td>
                  <td className="ap-no">Skip</td>
                  <td>If you have to think about it, it's slow.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Choose before you tap Start. Trashing a started challenge puts you on a 10-minute wait.</p>
          <h2 id="army">What Army Should You Use?</h2>
          <p>Mass Valkyries. They tear through outside buildings, which gets you the 50% you need. Every challenge needs at least one star. Add your heroes to make it even faster.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/valkyrie.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Valkyrie
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/barbarian-king.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Barbarian King
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/archer-queen.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Archer Queen
            </span>
          </div>
          <p>Leave a few slots open for the unit a challenge asks for. Need one Dragon? Replace a few Valkyries. Need one Jump Spell? Swap one spell. Don't rebuild your army for every challenge.</p>
          <ul>
            <li>
              <strong>Heroes:</strong>
              {' '}equip for damage, not survival. Giant Arrow, Fireball and Rocket Backpack are good picks. Speed matters more than staying alive.
            </li>
            <li>
              <strong>Create and save your army</strong>
              {' '}in the{' '}
              <a className="ap-tool" href="/coc/tools/army-maker">
                <img src="/clashofclans/coctools/army-camp.webp" alt="" loading="lazy" />
                army maker
              </a>
              {' '}and edit only the open slots.
            </li>
          </ul>
          <div className="art-next" data-article="farming" data-label="Read next" />
          <h2 id="attack">How Do You Finish Attacks in Seconds?</h2>
          <p>Don't search. Don't plan. Drop and leave.</p>
          <ol>
            <li>
              <strong>Take the first base you see.</strong>
              {' '}Don't tap Next looking for a better one.
            </li>
            <li>
              <strong>Drop Valkyries on the outside edge,</strong>
              {' '}with a hero on each side.
            </li>
            <li>
              <strong>Add what the challenge asks for:</strong>
              {' '}the one troop or the one spell.
            </li>
            <li>
              <strong>Use hero abilities right away.</strong>
              {' '}Don't wait for the perfect moment.
            </li>
            <li>
              <strong>Leave as soon as the challenge completes and you have a star.</strong>
              {' '}50% destruction or a destroyed Town Hall gives you one.
            </li>
          </ol>
          <div className="ap-viz" role="img" aria-label="Destruction bar: at 50% you have one star and the challenge is done, so end the battle. Destroying the Town Hall also gives the star.">
            <div className="ap-viz-title">Leave at one star</div>
            <p className="ap-viz-sub">Once the challenge is done and you have a star, end the battle</p>
            <div className="ap-meter">
              <div className="ap-meter-flag">★ 50% = 1 star → End battle</div>
              <div className="ap-meter-track">
                <span className="ap-meter-done">Challenge done</span>
                <span className="ap-meter-rest">Nothing left to gain</span>
              </div>
              <div className="ap-meter-ticks">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>
            <div className="ap-meter-or">
              <img src="/clashofclans/buildings/town-hall/17.webp" alt="" loading="lazy" decoding="async" />
              <span>
                <strong>Or destroy the Town Hall.</strong>
                {' '}That also gives you the star.
              </span>
            </div>
          </div>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/clan-games/leave-at-one-star.webp" width="1600" height="730" alt="Destruction bar filled to 50% with a marker reading 50% equals 1 star, end battle; destroying the Town Hall also gives the star" loading="lazy" decoding="async" />
            <figcaption>Challenge done and one star in: end the battle. The rest of the base adds nothing.</figcaption>
          </figure>
          <p>Some attacks last only a minute or two. That is normal. The rewards are worth more.</p>
          <h2 id="prep">Do This Before Clan Games Start</h2>
          <ul>
            <li>
              <strong>Right before you start grinding, free one builder and empty your storages.</strong>
              {' '}Only one builder, and only for the grind, not for days. Loot challenges need room in your storages, so spend your gold and elixir on an upgrade or walls first. The{' '}
              <a className="ap-tool" href="/coc/tools/walls">
                <img src="/clashofclans/coctools/th17-wall.webp" alt="" loading="lazy" />
                wall calculator
              </a>
              {' '}shows how many walls your storages can pay for.
            </li>
            <li>
              <strong>Keep some Dark Elixir.</strong>
              {' '}A Super Troop challenge doesn't appear every Clan Games, but when it does, it pays 1,500 points. It needs the troop boosted, and boosting costs Dark Elixir.
            </li>
            <li>
              <strong>Start on day one.</strong>
              {' '}Reach 4,000 early, then keep going to help your clan.
            </li>
          </ul>
          <h2 id="routine">Your Clan Games Routine</h2>
          <ol>
            <li>Open the board. Divide points by attacks for every challenge. Gold-marked ones go first.</li>
            <li>Start the best one. Swap in only the troop or spell it needs.</li>
            <li>Attack: drop, finish, leave.</li>
            <li>Repeat until you reach 4,000.</li>
            <li>Check your clan's total. Keep going past 4,000 if you want to help your clan reach the next tier.</li>
            <li>When the games end, claim your rewards.</li>
          </ol>
          <h2 id="rewards">Which Rewards Should You Pick?</h2>
          <p>Time first. Resources last. Gold and Elixir come back from farming. Time doesn't.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/articles/clan-games/book-of-building.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Book of Building
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/articles/clan-games/hammer-of-building.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Hammer of Building
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/articles/clan-games/builder-potion.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Builder Potion
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/articles/clan-games/hero-potion.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Hero Potion
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/articles/clan-games/power-potion.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Power Potion
            </span>
          </div>
          <ul>
            <li>
              <strong>Books and Hammers:</strong>
              {' '}they finish an upgrade on the spot. Save them for the long upgrades at Town Hall 15 and above.
            </li>
            <li>
              <strong>Builder Potions:</strong>
              {' '}stock them for{' '}
              <a href="/articles/coc/hammer-jam">Hammer Jam</a>
              {' '}and drink them while every builder is busy.
            </li>
            <li>
              <strong>Hero Potion and Power Potion:</strong>
              {' '}worth it if you{' '}
              <a href="/articles/coc/rushing-meta">rush</a>
              . They cover your low levels in war.
            </li>
            <li>
              <strong>Gold, Elixir and Dark Elixir:</strong>
              {' '}take them only when your storages are empty and a big upgrade is waiting.
            </li>
          </ul>
          <p>
            <strong>Your 4,000-point bonus pick can come from any tier your clan unlocked.</strong>
            {' '}Take the best item on the board, even if it sits in a lower tier.
          </p>
          <p>Unclaimed rewards stay in the caravan for 7 days. After that, they are gone.</p>
          <div className="ap-viz">
            <div className="ap-viz-title">
              Time first.{' '}
              <em>Resources last.</em>
            </div>
            <p className="ap-viz-sub">Clan Games reward priority</p>
            <ol className="ap-steps">
              <li>
                <div className="ap-steps-pics">
                  <img src="/clashofclans/articles/clan-games/book-of-building.webp" alt="" loading="lazy" decoding="async" />
                  <img src="/clashofclans/articles/clan-games/hammer-of-building.webp" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Books and Hammers</b>
                <span>Finish long upgrades on the spot</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/clashofclans/articles/clan-games/builder-potion.webp" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Builder Potions</b>
                <span>Save them for Hammer Jam</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/clashofclans/articles/clan-games/hero-potion.webp" alt="" loading="lazy" decoding="async" />
                  <img src="/clashofclans/articles/clan-games/power-potion.webp" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Hero and Power Potions</b>
                <span>If you rush</span>
              </li>
              <li className="ap-steps-last">
                <div className="ap-steps-pics">
                  <img src="/clashofclans/articles/clan-games/gold.webp" alt="" loading="lazy" decoding="async" />
                  <img src="/clashofclans/articles/clan-games/elixir.webp" alt="" loading="lazy" decoding="async" />
                  <img src="/clashofclans/articles/clan-games/dark-elixir.webp" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Resources</b>
                <span>Only with empty storages</span>
              </li>
            </ol>
          </div>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/clan-games/reward-priority.webp" width="1600" height="730" alt="Reward priority in four steps: Books and Hammers, then Builder Potions, then Hero and Power Potions, then resources" loading="lazy" decoding="async" />
            <figcaption>Books and Hammers first. Resources only when your storages are empty.</figcaption>
          </figure>
          <h2 id="clan">How Do You Push Your Clan to the Next Tier?</h2>
          <p>Your 4,000 is your share. The clan's total decides what everyone gets.</p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Clan Points</th>
                  <th>Clan XP</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>I</td>
                  <td>3,000</td>
                  <td>20</td>
                </tr>
                <tr>
                  <td>II</td>
                  <td>7,500</td>
                  <td>40</td>
                </tr>
                <tr>
                  <td>III</td>
                  <td>12,000</td>
                  <td>60</td>
                </tr>
                <tr>
                  <td>IV</td>
                  <td>18,000</td>
                  <td>80</td>
                </tr>
                <tr>
                  <td>V</td>
                  <td>30,000</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td>VI</td>
                  <td>50,000</td>
                  <td>120</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li>
              <strong>Check the clan total on day five.</strong>
              {' '}If a tier is within reach, ask who still has points left. Missing a tier by a few hundred points costs everyone its rewards and its XP.
            </li>
            <li>
              <strong>Split the board.</strong>
              {' '}Every member sees the same challenges. Take the ones your army fits and leave the rest to clanmates.
            </li>
            <li>
              <strong>Go past 4,000 to help your clan.</strong>
              {' '}Points above 4,000 don't earn you more rewards, but they push the clan toward the next tier, and everyone in the clan benefits.
            </li>
            <li>
              <strong>Clan XP is paid to the clan when the games end.</strong>
              {' '}Every tier adds its XP, and a full Tier VI finish is worth over 400 in total.
            </li>
          </ul>
          <h2 id="mistakes">Stop Wasting Clan Games Like This</h2>
          <ul>
            <li>
              <strong>Chasing the biggest number.</strong>
              {' '}Points per attack beats points per challenge.
            </li>
            <li>
              <strong>Playing attacks to the end.</strong>
              {' '}Leave when the challenge is done.
            </li>
            <li>
              <strong>Trashing and re-picking.</strong>
              {' '}Every trashed challenge costs a 10-minute wait. Choose first.
            </li>
            <li>
              <strong>Starting with full storages.</strong>
              {' '}Loot challenges stall when the loot has nowhere to go.
            </li>
            <li>
              <strong>Waiting for the last day.</strong>
              {' '}A new challenge can't be started in the final minute.
            </li>
            <li>
              <strong>Forgetting to claim.</strong>
              {' '}Rewards expire after 7 days.
            </li>
          </ul>
          <h2 id="faq">FAQ</h2>
          <h3>How do you get 4,000 Clan Games points fast in Clash of Clans?</h3>
          <p>Pick Home Village challenges that pay at least 150 points per attack, a good rule of thumb. Build a Valkyrie army, swap in the one troop or spell each challenge needs, and end every attack the moment the challenge completes.</p>
          <h3>What are the best Clan Games challenges to pick?</h3>
          <p>Single-troop and single-spell challenges, easy outside buildings, one-star challenges and gold-marked challenges. Super Troop challenges don't appear every Clan Games, but when one shows up, take it: it pays 1,500 points. Skip Builder Base, core defenses and loot challenges while your storages are full.</p>
          <h3>How many Clan Games points do you need for the bonus reward?</h3>
          <p>4,000 points. It gives you one extra reward from any tier your clan has unlocked. Your personal cap is 10,000.</p>
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>4,000 points unlock your bonus reward. Past that, your points only help the clan.</li>
              <li>Clan Games run from the 22nd to the 28th of every month. Expected next: October 22, 2026.</li>
              <li>Count points per attack, not points per challenge. Rule of thumb: at least 150.</li>
              <li>Super Troop challenges don't show up every Clan Games. When one does, take it: it pays 1,500 points.</li>
              <li>Stay on the Home Village. Skip Builder Base, core defenses and loot challenges with full storages.</li>
              <li>Use Valkyries as your base army and swap in the one troop or spell each challenge needs.</li>
              <li>Take the first base, use your abilities early and end the attack when the challenge completes.</li>
              <li>Pick time over resources: Books, Hammers and Builder Potions first.</li>
              <li>
                <strong>The secret:</strong>
                {' '}a small challenge you finish in one attack beats a big one that takes four.
              </li>
            </ul>
          </div>
          <p>Clan Games pays for speed, not perfect attacks. Pick fast, leave early, claim everything.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Clash of Clans</h2>
          <div className="ap-more-list">
            <a href="/coc/tools/army-maker">
              <img src="/clashofclans/coctools/army-camp.webp" alt="" loading="lazy" />
              Army maker
              <span>Build an army and share it as a link.</span>
            </a>
            {' '}
            <a href="/coc/tools/walls">
              <img src="/clashofclans/coctools/th17-wall.webp" alt="" loading="lazy" />
              Wall calculator
              <span>See how many walls your storages can pay for.</span>
            </a>
            {' '}
            <a href="/coc/tools/">
              <img src="/icons/coc-nav/tools.webp" alt="" loading="lazy" />
              Clash tools
              <span>Calculators, trackers and planners in one place.</span>
            </a>
          </div>
        </aside>
      </article>
    </>
  );
}
