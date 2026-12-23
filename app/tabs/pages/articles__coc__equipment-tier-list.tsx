// /articles/coc/equipment-tier-list: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        {/* Banner with the category tag on its bottom edge, then the author
           block + title (Minecraft.net article header, Adrian's pick). */}
        <div className="ap-banner">
          <img src="/clashofclans/articles/equipment-tier-list/banner.webp" width="1920" height="1080" alt="Spend ore smarter: an S to D equipment tier board beside the Blacksmith" decoding="async" fetchPriority="high" />
          {' '}
          <span className="ap-tag">Tier List</span>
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
            <h1>Upgrade the Right Equipment: The Full Tier List</h1>
            <p className="ap-read">10 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#ore-runs-out">Why Your Ore Always Runs Out</a>
            </li>
            <li>
              <a href="#real-secret">The Real Secret: Max Pairs, Not Everything</a>
            </li>
            <li>
              <a href="#tiers">How to Read These Tiers</a>
            </li>
            <li>
              <a href="#barbarian-king">Barbarian King Equipment Tier List</a>
            </li>
            <li>
              <a href="#archer-queen">Archer Queen Equipment Tier List</a>
            </li>
            <li>
              <a href="#grand-warden">Grand Warden Equipment Tier List</a>
            </li>
            <li>
              <a href="#royal-champion">Royal Champion Equipment Tier List</a>
            </li>
            <li>
              <a href="#minion-prince">Minion Prince Equipment Tier List</a>
            </li>
            <li>
              <a href="#dragon-duke">Dragon Duke Equipment Tier List</a>
            </li>
            <li>
              <a href="#ore-priority">Where Your Ore Goes First</a>
            </li>
            <li>
              <a href="#mistakes">Stop Wasting Ore Like This</a>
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
          <h2 id="ore-runs-out">Why Your Ore Always Runs Out</h2>
          <p>You will run out of ore long before you run out of pieces to spend it on.</p>
          <p>Maxing all 44 pieces of hero equipment takes more than 1.6 million Shiny Ore, with Glowy and Starry Ore on top. Nobody gets there, and nobody needs to.</p>
          <p>Each hero takes two pieces into an attack. Max the right two, and the rest can sit.</p>
          <h2 id="real-secret">The Real Secret: Max Pairs, Not Everything</h2>
          <p>Don’t try to max every piece. Pick the pair you actually attack with for each hero, max those two, and stop.</p>
          <p>Your goal is not a full Blacksmith. Your goal is a maxed pair on every hero you bring to war.</p>
          <p>
            Then learn the meta. Check{' '}
            <a className="ap-tool" href="/coc/tools/leaderboards#equipment">
              <img src="/icons/leaderboards.webp" alt="" loading="lazy" />
              what the top 200 equip
            </a>
            {' '}before you spend. It shows what they have equipped on their profile right now, not every attack they make, so treat it as one signal. A piece none of them equip is a warning sign, not proof it is useless.
          </p>
          {/* SHOT: a hero's equipment screen with a maxed pair equipped, the two slots boxed in red */}
          <div className="ap-note">
            <b>Pairs, not pieces</b>
            {' '}
            <p>A maxed piece next to a low one leaves the pair weaker than it should be. Level the two together, so the pair gets stronger as a whole.</p>
          </div>
          <h2 id="tiers">How to Read These Tiers</h2>
          <p>Ranked for war attacks with high-level heroes. It is not a fixed order: your army, your equipment levels and the defenses you face can move a piece up or down.</p>
          <div className="ap-table ap-tiers ap-tier-key">
            <table>
              <tbody>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td>The best this hero has. Max it first.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td>Strong picks. Max them if your army uses them.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td>Good in the right army, weaker outside it.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td>Niche. Only worth leveling for a strategy that needs it.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-d">D</span>
                  </td>
                  <td>The weakest. Skip it.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>A low tier doesn’t rule a piece out. Two of the pairs below use a C tier piece because it fits one strategy perfectly.</p>
          <h2 id="barbarian-king" className="ap-th-h">
            <img src="/clashofclans/coctools/units/barbarian-king.webp" alt="" width="40" height="40" loading="lazy" />
            Barbarian King Equipment Tier List
          </h2>
          <p>The Blizzard Axe, his first Legendary, is the new favourite. Spiky Ball is still the reason he smashes through a side of the base.</p>
          <div className="ap-table ap-tiers">
            <table>
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Equipment</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-legendary" src="/clashofclans/coctools/units/blizzard-axe.webp" alt="" loading="lazy" />
                    Blizzard Axe
                  </td>
                  <td>His first Legendary. A blizzard swirls around him, hurting and slowing everything it catches, and it is the King piece the top 200 equip most this December.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/spiky-ball.webp" alt="" loading="lazy" />
                    Spiky Ball
                  </td>
                  <td>Bounces between buildings for heavy damage on every hit. His best Epic, and it sits in three of his four pairs.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/snake-bracelet.webp" alt="" loading="lazy" />
                    Snake Bracelet
                  </td>
                  <td>Snakes spawn as he takes damage. Strong next to the Spiky Ball, but it needs high levels to carry its weight.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/stick-horse.webp" alt="" loading="lazy" />
                    Stick Horse
                  </td>
                  <td>He gallops over walls right after deployment, faster and with quicker hits. It is about getting him where he needs to be: pick it when the King has to cover ground, like running a side next to Super Minions.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/earthquake-boots.webp" alt="" loading="lazy" />
                    Earthquake Boots
                  </td>
                  <td>One stomp opens a wide area of walls. Useful for pathing, light on damage.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/giant-gauntlet.webp" alt="" loading="lazy" />
                    Giant Gauntlet
                  </td>
                  <td>Turns his hits into splash damage and cuts the damage he takes for a long stretch. Built for groups of defenses.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/rage-vial.webp" alt="" loading="lazy" />
                    Rage Vial
                  </td>
                  <td>A short boost to damage and speed when you use his ability. It is about a burst at the right moment, not getting there: it fits the Giant Gauntlet, when the King is already inside and needs to break the core.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-d">D</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/vampstache.webp" alt="" loading="lazy" />
                    Vampstache
                  </td>
                  <td>Heals him on every hit, far too slowly to matter against high-level defenses.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-d">D</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/barbarian-puppet.webp" alt="" loading="lazy" />
                    Barbarian Puppet
                  </td>
                  <td>Raged Barbarians that don’t pull defenses off him. The weakest thing he can carry.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Pairs Worth Maxing</h3>
          <div className="ap-pairs">
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-legendary" src="/clashofclans/coctools/units/blizzard-axe.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Blizzard Axe
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/spiky-ball.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Spiky Ball
                </span>
              </div>
              <p>The King’s two most-picked pieces in Legend League this December. Level them together.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/spiky-ball.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Spiky Ball
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/stick-horse.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Stick Horse
                </span>
              </div>
              <p>For Super Minion attacks with the Warden’s Fireball. Strong with the Angry Jelly too.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/spiky-ball.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Spiky Ball
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/snake-bracelet.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Snake Bracelet
                </span>
              </div>
              <p>For funneling with the King: Bowler and Electro Titan attacks, and Queen Charges.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/giant-gauntlet.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Giant Gauntlet
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/rage-vial.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Rage Vial
                </span>
              </div>
              <p>Can carry the King into the core. Good with the Angry Jelly, and in Rocket Balloon attacks with the Fireball.</p>
            </div>
          </div>
          <h2 id="archer-queen" className="ap-th-h">
            <img src="/clashofclans/coctools/units/archer-queen.webp" alt="" width="40" height="40" loading="lazy" />
            Archer Queen Equipment Tier List
          </h2>
          <p>Two S tiers, and one of them, the Giant Arrow, is a Common: it maxes without any Starry Ore.</p>
          <div className="ap-table ap-tiers">
            <table>
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Equipment</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/giant-arrow.webp" alt="" loading="lazy" />
                    Giant Arrow
                  </td>
                  <td>Snipes a building from across the base, and at high levels it one-shots light defenses. A Common, so it is cheap to max.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/action-figure.webp" alt="" loading="lazy" />
                    Action Figure
                  </td>
                  <td>Summons the Giant Giant, a huge tank that funnels and soaks damage for her and the army.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/monolith-arrow.webp" alt="" loading="lazy" />
                    Monolith Arrow
                  </td>
                  <td>Each arrow adds damage based on the target’s max hitpoints: 14% while up to 180 housing space is deployed, falling to 5% above 250. Use it before most of the army is deployed. Made for Queen Charges.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/magic-mirror.webp" alt="" loading="lazy" />
                    Magic Mirror
                  </td>
                  <td>Clones take the Inferno and Clan Castle hits while she keeps shooting. A Queen Charge favorite.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/healer-puppet.webp" alt="" loading="lazy" />
                    Healer Puppet
                  </td>
                  <td>Extra Healers on demand for Queen Walks and Queen Charges.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/frozen-arrow.webp" alt="" loading="lazy" />
                    Frozen Arrow
                  </td>
                  <td>Slows whatever she hits. Weak at low levels, so it only pays off once it is upgraded far.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/invisibility-vial.webp" alt="" loading="lazy" />
                    Invisibility Vial
                  </td>
                  <td>A safe snipe on one key target. The Giant Arrow does that job from much further away.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-d">D</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/archer-puppet.webp" alt="" loading="lazy" />
                    Archer Puppet
                  </td>
                  <td>Invisible Archers that don’t protect her. Easy to skip.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Pairs Worth Maxing</h3>
          <div className="ap-pairs">
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/action-figure.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Action Figure
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/giant-arrow.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Giant Arrow
                </span>
              </div>
              <p>Can pick off Air Defenses and Air Sweepers. Add the Dragon Duke’s Rocket Backpack to go after high-hitpoint defenses too.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/action-figure.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Action Figure
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/magic-mirror.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Magic Mirror
                </span>
              </div>
              <p>Can carry the Queen into the core. Walk her in, rage her up, then use the ability.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/action-figure.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Action Figure
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/monolith-arrow.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Monolith Arrow
                </span>
              </div>
              <p>Built for Queen Charges.</p>
            </div>
          </div>
          <h2 id="grand-warden" className="ap-th-h">
            <img src="/clashofclans/coctools/units/grand-warden.webp" alt="" width="40" height="40" loading="lazy" />
            Grand Warden Equipment Tier List
          </h2>
          <p>The Warden’s two S tiers are both Commons, and they do opposite jobs: one boosts your army’s damage, the other keeps it alive.</p>
          <div className="ap-table ap-tiers">
            <table>
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Equipment</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/eternal-tome.webp" alt="" loading="lazy" />
                    Eternal Tome
                  </td>
                  <td>Makes the Warden and every nearby troop immune to damage. The answer to the core and the Town Hall’s blast. A Common, so it is cheap to max.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/rage-gem.webp" alt="" loading="lazy" />
                    Rage Gem
                  </td>
                  <td>A passive damage boost for every troop near him, all attack long, and it boosts Healers too. Fireball’s usual partner.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/fireball.webp" alt="" loading="lazy" />
                    Fireball
                  </td>
                  <td>Splash damage on the closest defense, deadly when defenses sit together. His biggest damage piece.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/healing-tome.webp" alt="" loading="lazy" />
                    Healing Tome
                  </td>
                  <td>Heals the Warden and nearby troops back up. Best with Dragons and Dragon Riders.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/heroic-torch.webp" alt="" loading="lazy" />
                    Heroic Torch
                  </td>
                  <td>Nearby troops walk over walls, move faster and take less damage. Built for Bowlers, Throwers and Electro Titans.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/life-gem.webp" alt="" loading="lazy" />
                    Life Gem
                  </td>
                  <td>Extra hitpoints for nearby troops. Its one home is Thrower attacks, next to the Rage Gem.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/lavaloon-puppet.webp" alt="" loading="lazy" />
                    Lavaloon Puppet
                  </td>
                  <td>Lavaloons that soak air traps for Dragon armies. Air only, and outclassed there too.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Pairs Worth Maxing</h3>
          <div className="ap-pairs">
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/fireball.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Fireball
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/rage-gem.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Rage Gem
                </span>
              </div>
              <p>Clears the key defenses before the main army arrives: Clan Castle troops, the Monolith, the Revenge Tower. Done well, fewer defenses are left when your troops reach the core.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/eternal-tome.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Eternal Tome
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/heroic-torch.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Heroic Torch
                </span>
              </div>
              <p>Gets ground troops into the base: Bowlers, Throwers or Electro Titans. Use the Torch when they are about to get stuck on a wall, and they jump it and head for the core.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/eternal-tome.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Eternal Tome
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/healing-tome.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Healing Tome
                </span>
              </div>
              <p>For Dragons and Dragon Riders. The Healing Tome tops them back up, so they keep going.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/rage-gem.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Rage Gem
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/life-gem.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Life Gem
                </span>
              </div>
              <p>Thrower attacks only. The Rage Gem boosts the Healers, the Life Gem gives the Throwers extra hitpoints, and they become almost impossible to kill. The only real threat left is the timer.</p>
            </div>
          </div>
          <h2 id="royal-champion" className="ap-th-h">
            <img src="/clashofclans/coctools/units/royal-champion.webp" alt="" width="40" height="40" loading="lazy" />
            Royal Champion Equipment Tier List
          </h2>
          <p>The Rocket Spear makes her a sniper. Everything else decides what she does after that.</p>
          <div className="ap-table ap-tiers">
            <table>
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Equipment</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/rocket-spear.webp" alt="" loading="lazy" />
                    Rocket Spear
                  </td>
                  <td>Her next throws hit harder from longer range, so she snipes defenses safely right after deployment.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/seeking-shield.webp" alt="" loading="lazy" />
                    Seeking Shield
                  </td>
                  <td>A shield that bounces between defenses. At higher levels it one-shots weak ones. Rocket Spear’s partner.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/electro-boots.webp" alt="" loading="lazy" />
                    Electro Boots
                  </td>
                  <td>An aura that hits ground and air around her. Clears Clan Castle swarms and Skeleton Traps.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/frost-flake.webp" alt="" loading="lazy" />
                    Frost Flake
                  </td>
                  <td>Freezes the closest defenses. Turns her into support for the whole army.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/haste-vial.webp" alt="" loading="lazy" />
                    Haste Vial
                  </td>
                  <td>A short burst of speed and damage. Only worth it in a Royal Charge.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-d">D</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/royal-gem.webp" alt="" loading="lazy" />
                    Royal Gem
                  </td>
                  <td>One big heal and little else.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-d">D</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/hog-rider-doll.webp" alt="" loading="lazy" />
                    Hog Rider Puppet
                  </td>
                  <td>Summons a pack of Hog Riders that run at defenses. Splash defenses and traps kill them quickly, so they rarely get far.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Pairs Worth Maxing</h3>
          <div className="ap-pairs">
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/rocket-spear.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Rocket Spear
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/seeking-shield.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Seeking Shield
                </span>
              </div>
              <p>Can snipe the defenses at the back of the base, the backend. Also the perfect start for a Dragon Rider attack, to set up a clean funnel.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/electro-boots.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Electro Boots
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/frost-flake.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Frost Flake
                </span>
              </div>
              <p>Works next to a Barbarian King on Stick Horse and Giant Gauntlet with the Angry Jelly. The King tanks, and when he gets in trouble, the Frost Flake freezes the defenses on him. Also good for Royal Charges.</p>
            </div>
          </div>
          <h2 id="minion-prince" className="ap-th-h">
            <img src="/clashofclans/coctools/units/minion-prince.webp" alt="" width="40" height="40" loading="lazy" />
            Minion Prince Equipment Tier List
          </h2>
          <p>The Dark Orb sits in two of his three pairs. Max it first.</p>
          <div className="ap-table ap-tiers">
            <table>
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Equipment</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/dark-orb.webp" alt="" loading="lazy" />
                    Dark Orb
                  </td>
                  <td>Damages and slows a whole compartment of defenses. The best thing he carries.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/portal-pendant.webp" alt="" loading="lazy" />
                    Portal Pendant
                  </td>
                  <td>Pulls him and nearby troops back to the bar, to drop again somewhere safer with extra health and Haste. Pairs well with the Meteor Staff.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/dark-crown.webp" alt="" loading="lazy" />
                    Dark Crown
                  </td>
                  <td>Grows stronger up to three times as your troops fall. A late-attack piece.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/meteor-staff.webp" alt="" loading="lazy" />
                    Meteor Staff
                  </td>
                  <td>Meteors hit the nearest defense from any distance, all attack long.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/henchmen-puppet.webp" alt="" loading="lazy" />
                    Henchmen Puppet
                  </td>
                  <td>Flying bodyguards that tank air mines and Infernos, and he turns invisible when they arrive.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/metal-pants.webp" alt="" loading="lazy" />
                    Metal Pants
                  </td>
                  <td>Blocks almost all damage for a few seconds, but not a locked-on Inferno or Monolith.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-d">D</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/noble-iron.webp" alt="" loading="lazy" />
                    Noble Iron
                  </td>
                  <td>Only boosts his first few attacks. The weakest piece he has.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Pairs Worth Maxing</h3>
          <div className="ap-pairs">
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/dark-orb.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Dark Orb
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/meteor-staff.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Meteor Staff
                </span>
              </div>
              <p>With Dragon Riders or Hydras. The Meteor Staff snipes the defenses coming up next or close by.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/dark-orb.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Dark Orb
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/dark-crown.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Dark Crown
                </span>
              </div>
              <p>For LaLo or regular Dragons. Low-hitpoint troops fall fast, so the Crown reaches its power spike sooner.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/henchmen-puppet.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Henchmen Puppet
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/dark-crown.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Dark Crown
                </span>
              </div>
              <p>With Dragons. When a Monolith or a single Inferno locks on, the Henchmen give him a second life and pull the defense off him.</p>
            </div>
          </div>
          <h2 id="dragon-duke" className="ap-th-h">
            <img src="/clashofclans/coctools/units/dragon-duke.webp" alt="" width="40" height="40" loading="lazy" />
            Dragon Duke Equipment Tier List
          </h2>
          <p>Fire Heart is in every pair worth running. Only its partner changes.</p>
          <div className="ap-table ap-tiers">
            <table>
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Equipment</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/fire-heart.webp" alt="" loading="lazy" />
                    Fire Heart
                  </td>
                  <td>Heals him the whole attack, then bursts into flames when he falls. Value from the first second to the last.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/revenge-deck.webp" alt="" loading="lazy" />
                    Revenge Deck
                  </td>
                  <td>Defenses that hit him take damage back, and he heals with each counter. Only pays off while he tanks.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-epic" src="/clashofclans/coctools/units/rocket-backpack.webp" alt="" loading="lazy" />
                    Rocket Backpack
                  </td>
                  <td>Dashes across the center breathing fire while dodging attacks.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/electro-fangs.webp" alt="" loading="lazy" />
                    Electro Fangs
                  </td>
                  <td>Chain lightning that hits several targets at once, so swarms stop slowing him down.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/stun-blaster.webp" alt="" loading="lazy" />
                    Stun Blaster
                  </td>
                  <td>A shockwave that stuns everything around him for a moment. Too short to change an attack.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-d">D</span>
                  </td>
                  <td className="ap-def">
                    <img className="ap-eq-common" src="/clashofclans/coctools/units/flame-blower.webp" alt="" loading="lazy" />
                    Flame Blower
                  </td>
                  <td>A cone of fire in front of him. The least impact of anything he carries.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Pairs Worth Maxing</h3>
          <div className="ap-pairs">
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/fire-heart.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Fire Heart
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/electro-fangs.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Electro Fangs
                </span>
              </div>
              <p>For Duke Charges, or any time he funnels.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/fire-heart.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Fire Heart
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/revenge-deck.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Revenge Deck
                </span>
              </div>
              <p>For Revenge Duke armies. Lock the Duke in an Ice Block, let the defenses hit him, and the Revenge Deck takes them down before he goes.</p>
            </div>
            <div className="ap-pair">
              <div className="ap-pair-chips">
                <span className="ap-chip">
                  <img className="ap-eq-common" src="/clashofclans/coctools/units/fire-heart.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Fire Heart
                </span>
                <span className="ap-plus" aria-hidden="true">+</span>
                <span className="ap-chip">
                  <img className="ap-eq-epic" src="/clashofclans/coctools/units/rocket-backpack.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
                  Rocket Backpack
                </span>
              </div>
              <p>Pairs with the Queen’s Giant Arrow. Together they can reach the high-hitpoint buildings in the middle of the base.</p>
            </div>
          </div>
          <h2 id="ore-priority">Where Your Ore Goes First</h2>
          <p>Commons, Epics and Legendaries cost very different amounts, and that decides the order.</p>
          <ul>
            <li>
              <strong>Commons</strong>
              {' '}max out at level 18 and never cost Starry Ore.
            </li>
            <li>
              <strong>Epics</strong>
              {' '}go to level 27, cost about twice as much Shiny and Glowy Ore, and use Starry Ore.
            </li>
            <li>
              <strong>Legendaries</strong>
              {' '}go to level 33 and cost the most. Maxing the Blizzard Axe takes 79,760 Shiny, 5,100 Glowy and 705 Starry Ore.
            </li>
          </ul>
          {/* SHOT: the Blacksmith upgrade screen of an Epic past level 18, the Starry Ore cost boxed in red */}
          <p>So spend in this order:</p>
          <ol>
            <li>
              <strong>S tier Commons first.</strong>
              {' '}Cheap to max and used in almost every attack.
            </li>
            <li>
              <strong>S tier Epics and Legendaries next.</strong>
              {' '}This is where your Starry Ore goes.
            </li>
            <li>
              <strong>The second piece of each pair</strong>
              {' '}you actually run.
            </li>
            <li>
              <strong>Everything else</strong>
              {' '}only when a new strategy needs it.
            </li>
          </ol>
          <div className="ap-chips">
            <span className="ap-chip">
              <img className="ap-eq-common" src="/clashofclans/coctools/units/giant-arrow.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Giant Arrow
            </span>
            <span className="ap-chip">
              <img className="ap-eq-common" src="/clashofclans/coctools/units/eternal-tome.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Eternal Tome
            </span>
            <span className="ap-chip">
              <img className="ap-eq-common" src="/clashofclans/coctools/units/rage-gem.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Rage Gem
            </span>
            <span className="ap-chip">
              <img className="ap-eq-common" src="/clashofclans/coctools/units/dark-orb.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Dark Orb
            </span>
            <span className="ap-chip">
              <img className="ap-eq-common" src="/clashofclans/coctools/units/fire-heart.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Fire Heart
            </span>
          </div>
          <p>The five S tier Commons: Giant Arrow, Eternal Tome, Rage Gem, Dark Orb and Fire Heart.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img className="ap-eq-legendary" src="/clashofclans/coctools/units/blizzard-axe.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Blizzard Axe
            </span>
            <span className="ap-chip">
              <img className="ap-eq-epic" src="/clashofclans/coctools/units/spiky-ball.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Spiky Ball
            </span>
            <span className="ap-chip">
              <img className="ap-eq-epic" src="/clashofclans/coctools/units/action-figure.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Action Figure
            </span>
            <span className="ap-chip">
              <img className="ap-eq-epic" src="/clashofclans/coctools/units/rocket-spear.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Rocket Spear
            </span>
          </div>
          <p>The S tier Legendary and Epics: Blizzard Axe, Spiky Ball, Action Figure and Rocket Spear.</p>
          <h2 id="mistakes">Stop Wasting Ore Like This</h2>
          <ul>
            <li>
              <strong>Leveling every piece a little.</strong>
              {' '}You end up with six half-built pieces and no finished pair.
            </li>
            <li>
              <strong>Pouring ore into a new Epic on day one.</strong>
              {' '}Wait until it shows up in the meta.
            </li>
            <li>
              <strong>Spending Starry Ore on a B or C tier Epic</strong>
              {' '}you only try now and then: Giant Gauntlet, Frozen Arrow, Frost Flake or the Lavaloon Puppet.
            </li>
            <li>
              <strong>Skipping the Commons.</strong>
              {' '}Five of the nine S tiers are Commons, and none of them cost Starry Ore.
            </li>
            <li>
              <strong>Copying a pair without its army.</strong>
              {' '}The Heroic Torch shines next to Bowlers, Throwers and Electro Titans, and does nothing for an air army.
            </li>
          </ul>
          <h2 id="faq">FAQ</h2>
          <h3>What is the best hero equipment in Clash of Clans?</h3>
          <p>Each hero has its own: Blizzard Axe and Spiky Ball for the King, Giant Arrow and Action Figure for the Queen, Eternal Tome and Rage Gem for the Warden, Rocket Spear for the Royal Champion, Dark Orb for the Minion Prince and Fire Heart for the Dragon Duke.</p>
          <h3>Should you max all hero equipment in Clash of Clans?</h3>
          <p>No. Max the pair you attack with on each hero. Maxing all 44 pieces takes more than 1.6 million Shiny Ore.</p>
          <h3>What should you spend Starry Ore on in Clash of Clans?</h3>
          <p>Only on Epics and Legendaries you will use for months, starting with the S tier ones: Blizzard Axe, Spiky Ball, Action Figure and Rocket Spear. Commons never cost Starry Ore.</p>
          {/* Summary card: every takeaway in one place, at the end (Adrian's pick). */}
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>
                <strong>The real secret:</strong>
                {' '}don’t max everything. Max the pair you attack with on each hero, and learn the meta.
              </li>
              <li>Maxing all 44 pieces takes more than 1.6 million Shiny Ore. Nobody needs it.</li>
              <li>S tier: Blizzard Axe, Spiky Ball, Giant Arrow, Action Figure, Eternal Tome, Rage Gem, Rocket Spear, Dark Orb and Fire Heart.</li>
              <li>Commons max at level 18 and never cost Starry Ore. Epics go to 27, and the Legendary Blizzard Axe to 33.</li>
              <li>Spend in order: S tier Commons, S tier Epics, then the second piece of each pair you run.</li>
              <li>A low tier isn’t a ban. Two pairs use a C tier piece because it fits one strategy.</li>
              <li>Before spending Starry Ore, check what the top 200 equip. Treat it as one signal, not proof.</li>
            </ul>
          </div>
          <p>Forty-four pieces. Two per hero. Spend like it.</p>
        </div>
      </article>
    </>
  );
}
