// /articles/coc/troop-tier-list: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        <div className="ap-banner">
          <img src="/clashofclans/articles/troop-tier-list/banner.webp" width="1920" height="1080" alt="Which troops carry: an S to F troop tier board beside the Barracks" decoding="async" fetchPriority="high" />
          <span className="ap-tag">Tier List</span>
        </div>
        <header className="ap-header">
          <div className="ap-author">
            <img className="ap-avatar" src="/icons/parcore-avatar.webp" alt="Parcore" width="96" height="96" decoding="async" />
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
            <h1>Clash of Clans Troop Tier List: Who Actually Carries</h1>
            <p className="ap-read">11 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#tier-board">The Troop Tier List</a>
            </li>
            <li>
              <a href="#s-tier">S Tier: The Best Troops</a>
            </li>
            <li>
              <a href="#a-tier">A Tier: Great Picks</a>
            </li>
            <li>
              <a href="#b-tier">B Tier: Good Picks</a>
            </li>
            <li>
              <a href="#c-tier">C Tier: Situational Picks</a>
            </li>
            <li>
              <a href="#d-tier">D Tier: Below Average</a>
            </li>
            <li>
              <a href="#e-tier">E Tier: Weak Picks</a>
            </li>
            <li>
              <a href="#f-tier">F Tier: The Weakest Troops</a>
            </li>
            <li>
              <a href="#real-secret">The Real Secret: Flexibility Beats Raw Power</a>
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
          <h2 id="tier-board">The Troop Tier List</h2>
          <p>Every troop costs housing space. Some earn it in any army, and some never do. Tap a troop to see why it sits where it does.</p>
          <div className="ap-tierboard">
            <div className="ap-tb-row">
              <span className="ap-tier ap-tier-s">S</span>
              <div className="ap-tb-icons">
                <a href="#t-balloon" title="Balloon">
                  <img src="/clashofclans/coctools/units/balloon.webp" alt="Balloon" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-healer" title="Healer">
                  <img src="/clashofclans/coctools/units/healer.webp" alt="Healer" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-dragon" title="Dragon">
                  <img src="/clashofclans/coctools/units/dragon.webp" alt="Dragon" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-thrower" title="Thrower">
                  <img src="/clashofclans/coctools/units/thrower.webp" alt="Thrower" width="44" height="44" loading="lazy" />
                </a>
              </div>
            </div>
            <div className="ap-tb-row">
              <span className="ap-tier ap-tier-a">A</span>
              <div className="ap-tb-icons">
                <a href="#t-super-wall-breaker" title="Super Wall Breaker">
                  <img src="/clashofclans/coctools/units/super-wall-breaker.webp" alt="Super Wall Breaker" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-headhunter" title="Headhunter">
                  <img src="/clashofclans/coctools/units/headhunter.webp" alt="Headhunter" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-rocket-balloon" title="Rocket Balloon">
                  <img src="/clashofclans/coctools/units/rocket-balloon.webp" alt="Rocket Balloon" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-dragon-rider" title="Dragon Rider">
                  <img src="/clashofclans/coctools/units/dragon-rider.webp" alt="Dragon Rider" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-bowler" title="Super Bowler">
                  <img src="/clashofclans/coctools/units/super-bowler.webp" alt="Super Bowler" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-yeti" title="Super Yeti">
                  <img src="/clashofclans/coctools/units/super-yeti.webp" alt="Super Yeti" width="44" height="44" loading="lazy" />
                </a>
              </div>
            </div>
            <div className="ap-tb-row">
              <span className="ap-tier ap-tier-b">B</span>
              <div className="ap-tb-icons">
                <a href="#t-ice-golem" title="Ice Golem">
                  <img src="/clashofclans/coctools/units/ice-golem.webp" alt="Ice Golem" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-minion" title="Super Minion">
                  <img src="/clashofclans/coctools/units/super-minion.webp" alt="Super Minion" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-root-rider" title="Root Rider">
                  <img src="/clashofclans/coctools/units/root-rider.webp" alt="Root Rider" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-inferno-dragon" title="Inferno Dragon">
                  <img src="/clashofclans/coctools/units/inferno-dragon.webp" alt="Inferno Dragon" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-furnace" title="Furnace">
                  <img src="/clashofclans/coctools/units/furnace.webp" alt="Furnace" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-witch" title="Super Witch">
                  <img src="/clashofclans/coctools/units/super-witch.webp" alt="Super Witch" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-dragon" title="Super Dragon">
                  <img src="/clashofclans/coctools/units/super-dragon.webp" alt="Super Dragon" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-electro-dragon" title="Electro Dragon">
                  <img src="/clashofclans/coctools/units/electro-dragon.webp" alt="Electro Dragon" width="44" height="44" loading="lazy" />
                </a>
              </div>
            </div>
            <div className="ap-tb-row">
              <span className="ap-tier ap-tier-c">C</span>
              <div className="ap-tb-icons">
                <a href="#t-baby-dragon" title="Baby Dragon">
                  <img src="/clashofclans/coctools/units/baby-dragon.webp" alt="Baby Dragon" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-yeti" title="Yeti">
                  <img src="/clashofclans/coctools/units/yeti.webp" alt="Yeti" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-witch" title="Witch">
                  <img src="/clashofclans/coctools/units/witch.webp" alt="Witch" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-meteor-golem" title="Meteor Golem">
                  <img src="/clashofclans/coctools/units/meteor-golem.webp" alt="Meteor Golem" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-hog-rider" title="Hog Rider">
                  <img src="/clashofclans/coctools/units/hog-rider.webp" alt="Hog Rider" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-miner" title="Miner">
                  <img src="/clashofclans/coctools/units/miner.webp" alt="Miner" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-barbarian" title="Super Barbarian">
                  <img src="/clashofclans/coctools/units/super-barbarian.webp" alt="Super Barbarian" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-electro-titan" title="Electro Titan">
                  <img src="/clashofclans/coctools/units/electro-titan.webp" alt="Electro Titan" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-lava-hound" title="Lava Hound">
                  <img src="/clashofclans/coctools/units/lava-hound.webp" alt="Lava Hound" width="44" height="44" loading="lazy" />
                </a>
              </div>
            </div>
            <div className="ap-tb-row">
              <span className="ap-tier ap-tier-d">D</span>
              <div className="ap-tb-icons">
                <a href="#t-archer" title="Archer">
                  <img src="/clashofclans/coctools/units/archer.webp" alt="Archer" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-minion" title="Minion">
                  <img src="/clashofclans/coctools/units/minion.webp" alt="Minion" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-apprentice-warden" title="Apprentice Warden">
                  <img src="/clashofclans/coctools/units/apprentice-warden.webp" alt="Apprentice Warden" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-druid" title="Druid">
                  <img src="/clashofclans/coctools/units/druid.webp" alt="Druid" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-archer" title="Super Archer">
                  <img src="/clashofclans/coctools/units/super-archer.webp" alt="Super Archer" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-wizard" title="Super Wizard">
                  <img src="/clashofclans/coctools/units/super-wizard.webp" alt="Super Wizard" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-valkyrie" title="Valkyrie">
                  <img src="/clashofclans/coctools/units/valkyrie.webp" alt="Valkyrie" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-sneaky-goblin" title="Sneaky Goblin">
                  <img src="/clashofclans/coctools/units/sneaky-goblin.webp" alt="Sneaky Goblin" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-golem" title="Golem">
                  <img src="/clashofclans/coctools/units/golem.webp" alt="Golem" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-valkyrie" title="Super Valkyrie">
                  <img src="/clashofclans/coctools/units/super-valkyrie.webp" alt="Super Valkyrie" width="44" height="44" loading="lazy" />
                </a>
              </div>
            </div>
            <div className="ap-tb-row">
              <span className="ap-tier ap-tier-e">E</span>
              <div className="ap-tb-icons">
                <a href="#t-barbarian" title="Barbarian">
                  <img src="/clashofclans/coctools/units/barbarian.webp" alt="Barbarian" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-wizard" title="Wizard">
                  <img src="/clashofclans/coctools/units/wizard.webp" alt="Wizard" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-ruin-witch" title="Ruin Witch">
                  <img src="/clashofclans/coctools/units/ruin-witch.webp" alt="Ruin Witch" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-hog-rider" title="Super Hog Rider">
                  <img src="/clashofclans/coctools/units/super-hog-rider.webp" alt="Super Hog Rider" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-ice-hound" title="Ice Hound">
                  <img src="/clashofclans/coctools/units/ice-hound.webp" alt="Ice Hound" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-p-e-k-k-a" title="P.E.K.K.A">
                  <img src="/clashofclans/coctools/units/p-e-k-k-a.webp" alt="P.E.K.K.A" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-wall-breaker" title="Wall Breaker">
                  <img src="/clashofclans/coctools/units/wall-breaker.webp" alt="Wall Breaker" width="44" height="44" loading="lazy" />
                </a>
              </div>
            </div>
            <div className="ap-tb-row">
              <span className="ap-tier ap-tier-f">F</span>
              <div className="ap-tb-icons">
                <a href="#t-goblin" title="Goblin">
                  <img src="/clashofclans/coctools/units/goblin.webp" alt="Goblin" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-giant" title="Giant">
                  <img src="/clashofclans/coctools/units/giant.webp" alt="Giant" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-giant" title="Super Giant">
                  <img src="/clashofclans/coctools/units/super-giant.webp" alt="Super Giant" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-super-miner" title="Super Miner">
                  <img src="/clashofclans/coctools/units/super-miner.webp" alt="Super Miner" width="44" height="44" loading="lazy" />
                </a>
                <a href="#t-bowler" title="Bowler">
                  <img src="/clashofclans/coctools/units/bowler.webp" alt="Bowler" width="44" height="44" loading="lazy" />
                </a>
              </div>
            </div>
          </div>
          <p className="ap-tb-link">
            <a href="/coc/tools/tier-list?r=S:5,7,8,132&r=A:28,82,57,65,80,147&r=B:58,84,110,63,150,66,81,59&r=C:23,53,15,177,11,24,26,95,17&r=D:1,10,97,123,27,83,12,55,13,64&r=E:0,6,109,98,76,9,4&r=F:2,3,29,56,22">Open this list in the tier list maker</a>
            {' '}and move the troops around yourself.
          </p>
          <h2 id="s-tier" className="ap-tier-h">
            <span className="ap-tier ap-tier-s">S</span>
            S Tier: The Best Troops
          </h2>
          <p>These four are here because they fit almost any attack, at almost any Town Hall.</p>
          <div className="ap-troop" id="t-balloon">
            <img src="/clashofclans/coctools/units/balloon.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Balloon</h3>
              <p>The most flexible troop in the game, and the one you’ll see in almost every attack. Bring Balloons anywhere: test loons, a full LavaLoon, or a few behind a ground push to take out the defenses your main army can’t reach.</p>
              <ul className="ap-pc">
                <li>Works in both air and ground attacks.</li>
                <li>Cheap and great at taking out defenses.</li>
                <li>Doubles as test loons to find traps and Air Sweeper angles.</li>
                <li>The core of every LavaLoon attack.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-healer">
            <img src="/clashofclans/coctools/units/healer.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Healer</h3>
              <p>Healers make almost every ground attack better. Put them behind a Queen, Throwers or Hog Riders and the push simply refuses to die.</p>
              <ul className="ap-pc">
                <li>Fits every ground army you can build.</li>
                <li>Heals in an area, so the whole group stays alive together.</li>
                <li>Strong at every Town Hall.</li>
                <li className="con">Air Defenses and Seeking Air Mines wipe them out if you drop them in the wrong spot.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-dragon">
            <img src="/clashofclans/coctools/units/dragon.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Dragon</h3>
              <p>Dragons are strong on their own. They don’t need a perfect army around them, and they stay consistent from the Town Hall you unlock them to the last.</p>
              <ul className="ap-pc">
                <li>Easy to use and reliable at every Town Hall.</li>
                <li>Strong on its own, without a special army around it.</li>
                <li>High health and splash damage clear whole clusters of buildings.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-thrower">
            <img src="/clashofclans/coctools/units/thrower.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Thrower</h3>
              <p>Pair Throwers with Healers and they’re close to unkillable. They hit from long range, over walls, while the Healers keep them topped up.</p>
              <ul className="ap-pc">
                <li>Long range lets them hit defenses from behind walls.</li>
                <li>Pairs with Healers better than any other troop.</li>
                <li>Doesn’t need much spell support.</li>
                <li className="con">Without Healers and the Grand Warden, they go down fast.</li>
              </ul>
            </div>
          </div>
          <h2 id="a-tier" className="ap-tier-h">
            <span className="ap-tier ap-tier-a">A</span>
            A Tier: Great Picks
          </h2>
          <p>Strong in most armies. Leave them out and you’ll feel it.</p>
          <div className="ap-troop" id="t-super-wall-breaker">
            <img src="/clashofclans/coctools/units/super-wall-breaker.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Wall Breaker</h3>
              <p>Most ground attacks can’t get in without them. They open the walls your army needs, and nothing does that job better.</p>
              <ul className="ap-pc">
                <li>One blast opens walls that would take several regular Wall Breakers.</li>
                <li>Lets your ground army go exactly where you want it.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-headhunter">
            <img src="/clashofclans/coctools/units/headhunter.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Headhunter</h3>
              <p>Attack without Headhunters and the enemy heroes become your biggest problem. They shut down the Queen, King and Warden fast.</p>
              <ul className="ap-pc">
                <li>Built to kill heroes, the defense that ruins most attacks.</li>
                <li>Keeps enemy heroes from wiping out your funnel.</li>
                <li className="con">Very little health, and traps take them out quickly.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-rocket-balloon">
            <img src="/clashofclans/coctools/units/rocket-balloon.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Rocket Balloon</h3>
              <p>Rocket Balloons hit hard and fast. They’re the best pick for taking out one key defense before the main attack lands.</p>
              <ul className="ap-pc">
                <li>Fast, with a huge first hit.</li>
                <li>Great for sniping defenses, especially during a Warden walk.</li>
                <li className="con">Air Defenses and Seeking Air Mines still take it down fast.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-dragon-rider">
            <img src="/clashofclans/coctools/units/dragon-rider.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Dragon Rider</h3>
              <p>Dragon Riders go straight for defenses and hit hard. A few of them can take out the core while the rest of the army cleans up.</p>
              <ul className="ap-pc">
                <li>Only targets defenses, so no damage is wasted.</li>
                <li>Hits hard enough that a few of them can take out the core.</li>
                <li className="con">Dies easily, and the group splits apart instead of moving together like Dragons.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-bowler">
            <img src="/clashofclans/coctools/units/super-bowler.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Bowler</h3>
              <p>Super Bowlers flatten a whole lane. Their boulders bounce through several buildings in a row.</p>
              <ul className="ap-pc">
                <li>Huge splash damage against tight bases.</li>
                <li>Flattens a whole lane in one push.</li>
                <li className="con">Needs Healers and the Grand Warden, and struggles when it gets stuck on walls.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-yeti">
            <img src="/clashofclans/coctools/units/super-yeti.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Yeti</h3>
              <p>Super Yetis tank like a Golem and still hit hard. You get a tank and a damage dealer in one troop.</p>
              <ul className="ap-pc">
                <li>Drops into the core from a Battle Blimp, and the mites it spawns tear the core apart.</li>
                <li>Big health and real damage together.</li>
                <li>Can be the main tank of a ground push.</li>
                <li className="con">Needs Healers and the Grand Warden behind it.</li>
              </ul>
            </div>
          </div>
          <h2 id="b-tier" className="ap-tier-h">
            <span className="ap-tier ap-tier-b">B</span>
            B Tier: Good Picks
          </h2>
          <p>Great when the army is built around them. Weak when it isn’t.</p>
          <div className="ap-troop" id="t-ice-golem">
            <img src="/clashofclans/coctools/units/ice-golem.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Ice Golem</h3>
              <p>The best small tank in the game. When it dies it freezes everything around it, which buys your army a few free seconds.</p>
              <ul className="ap-pc">
                <li>The death freeze stops a whole cluster of defenses.</li>
                <li>Also good in Clan Castles.</li>
                <li className="con">Can’t tank for long.</li>
                <li className="con">Spring Traps are its biggest weakness.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-minion">
            <img src="/clashofclans/coctools/units/super-minion.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Minion</h3>
              <p>Super Minions hit from long range, so they can pick off defenses from a safe spot.</p>
              <ul className="ap-pc">
                <li>Long range keeps them out of trouble.</li>
                <li>Also strong in Clan Castles.</li>
                <li className="con">Most of the time it attacks trash buildings instead of defenses.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-root-rider">
            <img src="/clashofclans/coctools/units/root-rider.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Root Rider</h3>
              <p>Root Riders are huge ground tanks that break walls as they walk. Strong, but the rest of the army has to keep up.</p>
              <ul className="ap-pc">
                <li>Tanks and opens walls at the same time.</li>
                <li className="con">Slow, and she can’t carry an attack alone.</li>
                <li className="con">Doesn’t deal enough damage.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-inferno-dragon">
            <img src="/clashofclans/coctools/units/inferno-dragon.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Inferno Dragon</h3>
              <p>Inferno Dragons melt anything with big health, like heroes and Town Halls. The beam gets stronger the longer it stays on one target.</p>
              <ul className="ap-pc">
                <li>Melts the tankiest buildings, like storages and, most importantly, Guardians.</li>
                <li className="con">Every target switch resets the beam, so swarms and small buildings waste it.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-furnace">
            <img src="/clashofclans/coctools/units/furnace.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Furnace</h3>
              <p>Furnaces keep Firemites coming, so defenses always have something to shoot at besides your main army.</p>
              <ul className="ap-pc">
                <li>A steady stream of distractions.</li>
                <li>Good for funneling.</li>
                <li className="con">Needs the push to stay together to be worth the space.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-witch">
            <img src="/clashofclans/coctools/units/super-witch.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Witch</h3>
              <p>Her Big Boy is a huge tank that soaks hits while she summons the next one.</p>
              <ul className="ap-pc">
                <li>Summons a tank on demand.</li>
                <li className="con">Slow, so running out of time is her biggest problem.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-dragon">
            <img src="/clashofclans/coctools/units/super-dragon.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Dragon</h3>
              <p>Super Dragons hit everything in a wide area. A few of them do a lot of damage.</p>
              <ul className="ap-pc">
                <li>Big splash and big health.</li>
                <li className="con">Huge housing cost and a Super Troop slot.</li>
                <li className="con">Very slow.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-electro-dragon">
            <img src="/clashofclans/coctools/units/electro-dragon.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Electro Dragon</h3>
              <p>Electro Dragons chain lightning through tight bases and hit everything nearby when they die.</p>
              <ul className="ap-pc">
                <li>Chain damage tears through compact bases.</li>
                <li>Easy to use.</li>
                <li className="con">Slow, and spread-out bases break the chain.</li>
                <li className="con">Weak against single-target Infernos and the Monolith.</li>
              </ul>
            </div>
          </div>
          <h2 id="c-tier" className="ap-tier-h">
            <span className="ap-tier ap-tier-c">C</span>
            C Tier: Situational Picks
          </h2>
          <p>They still work. Another troop just does the same job better.</p>
          <div className="ap-troop" id="t-baby-dragon">
            <img src="/clashofclans/coctools/units/baby-dragon.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Baby Dragon</h3>
              <p>Great for funneling. On its own it gets angry and hits harder, but in a crowd it’s just a small dragon.</p>
              <ul className="ap-pc">
                <li>Cheap and easy funneling.</li>
                <li>Clears big groups of Clan Castle troops, like a castle full of Witches.</li>
                <li className="con">Weak once it’s grouped with other troops.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-yeti">
            <img src="/clashofclans/coctools/units/yeti.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Yeti</h3>
              <p>A solid tank that spills Yetimites as it takes damage. Newer tanks do the job better.</p>
              <ul className="ap-pc">
                <li>Good for funneling.</li>
                <li>Can lead a Warden walk to where you want it to go.</li>
                <li className="con">Healers sometimes heal the Yeti instead of your hero charge.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-witch">
            <img src="/clashofclans/coctools/units/witch.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Witch</h3>
              <p>Witches keep summoning skeletons that swarm single-target defenses, but only when you bring a lot of them.</p>
              <ul className="ap-pc">
                <li>Her skeletons keep defenses busy.</li>
                <li className="con">Weak against Giant Bombs.</li>
                <li className="con">Weak once all her skeletons are dead.</li>
                <li className="con">Only strong in numbers: a few Witches on their own do little.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-meteor-golem">
            <img src="/clashofclans/coctools/units/meteor-golem.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Meteor Golem</h3>
              <p>Big health and splash pressure, but it eats a lot of space for what it does.</p>
              <ul className="ap-pc">
                <li>Very hard to kill.</li>
                <li className="con">Too much housing space for its damage.</li>
                <li className="con">Only unlocks at TH17, where better meta troops are available.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-hog-rider">
            <img src="/clashofclans/coctools/units/hog-rider.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Hog Rider</h3>
              <p>Hogs jump walls and go straight for defenses. They don’t need Healers, but every spell has to land at the right moment.</p>
              <ul className="ap-pc">
                <li>Fast and only targets defenses.</li>
                <li className="con">Needs perfect spell timing to survive.</li>
                <li className="con">Weak against the Town Hall’s destruction blast and Mega Mines.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-miner">
            <img src="/clashofclans/coctools/units/miner.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Miner</h3>
              <p>Miners travel underground past walls and traps, then pop up at defenses. Like Hogs, they live or die by your spell timing.</p>
              <ul className="ap-pc">
                <li>Walls don’t slow them down.</li>
                <li className="con">Needs perfect spell timing to survive.</li>
                <li className="con">Weak against the Town Hall’s destruction blast and Mega Mines.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-barbarian">
            <img src="/clashofclans/coctools/units/super-barbarian.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Barbarian</h3>
              <p>Fast and tough for a Barbarian, and good for quick funnels.</p>
              <ul className="ap-pc">
                <li>Great for fast funneling, so your main troops stay inside the base.</li>
                <li className="con">Only good for funneling, and it costs a Super Troop slot.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-electro-titan">
            <img src="/clashofclans/coctools/units/electro-titan.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Electro Titan</h3>
              <p>Tanky, with an aura that hits everything near her.</p>
              <ul className="ap-pc">
                <li>Strong against swarms and small troops.</li>
                <li className="con">Slow, and she takes a big chunk of your army.</li>
                <li className="con">Can get stuck on walls.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-lava-hound">
            <img src="/clashofclans/coctools/units/lava-hound.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Lava Hound</h3>
              <p>The air tank that holds the Air Defenses while your Balloons work.</p>
              <ul className="ap-pc">
                <li>Soaks Air Defense fire, then splits into Lava Pups.</li>
                <li className="con">Almost no damage, so it needs a strong follow-up.</li>
              </ul>
            </div>
          </div>
          <h2 id="d-tier" className="ap-tier-h">
            <span className="ap-tier ap-tier-d">D</span>
            D Tier: Below Average
          </h2>
          <p>You already have something better for each of these jobs.</p>
          <div className="ap-troop" id="t-archer">
            <img src="/clashofclans/coctools/units/archer.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Archer</h3>
              <p>Cheap and useful for funneling, but every army has something better for the job.</p>
              <ul className="ap-pc">
                <li>Cheap, with range.</li>
                <li>Good for clearing the edges to funnel.</li>
                <li className="con">Dies to any splash damage.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-minion">
            <img src="/clashofclans/coctools/units/minion.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Minion</h3>
              <p>Cheap air cleanup that rarely earns a slot.</p>
              <ul className="ap-pc">
                <li>Flies over walls and ground traps.</li>
                <li>Quick cleanup at the edges of a base.</li>
                <li className="con">Very little health.</li>
                <li className="con">Too weak to earn a real slot in the army.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-apprentice-warden">
            <img src="/clashofclans/coctools/units/apprentice-warden.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Apprentice Warden</h3>
              <p>He keeps troops alive, but he is support, not damage.</p>
              <ul className="ap-pc">
                <li>His aura helps nearby troops survive.</li>
                <li className="con">Barely deals damage.</li>
                <li className="con">Has to stay right next to the troops he protects.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-druid">
            <img src="/clashofclans/coctools/units/druid.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Druid</h3>
              <p>Two forms, and neither is strong enough to stand out.</p>
              <ul className="ap-pc">
                <li>Heals nearby troops.</li>
                <li>Turns into a bear and keeps fighting.</li>
                <li className="con">Neither form is strong enough to carry a push.</li>
                <li className="con">Healers do the healing job better.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-archer">
            <img src="/clashofclans/coctools/units/super-archer.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Archer</h3>
              <p>Great in one setup, weak in every other.</p>
              <ul className="ap-pc">
                <li>Very strong from a Battle Blimp.</li>
                <li>Long range, and her arrows pierce through buildings.</li>
                <li className="con">Weak outside a Blimp attack.</li>
                <li className="con">Takes a Super Troop slot.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-wizard">
            <img src="/clashofclans/coctools/units/super-wizard.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Wizard</h3>
              <p>Strong on paper, but he rarely lives long enough to prove it.</p>
              <ul className="ap-pc">
                <li>Chain damage hits several buildings at once.</li>
                <li className="con">Fragile, so he often dies before the chain pays off.</li>
                <li className="con">Takes a Super Troop slot.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-valkyrie">
            <img src="/clashofclans/coctools/units/valkyrie.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Valkyrie</h3>
              <p>Shreds packed bases, but only when the pathing is perfect.</p>
              <ul className="ap-pc">
                <li>Spins through packed buildings and troops.</li>
                <li className="con">Needs perfect pathing to be worth it.</li>
                <li className="con">Wastes time on walls when the path is bad.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-sneaky-goblin">
            <img src="/clashofclans/coctools/units/sneaky-goblin.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Sneaky Goblin</h3>
              <p>A farming troop, not a war troop.</p>
              <ul className="ap-pc">
                <li>Invisible at the start, so it reaches storages untouched.</li>
                <li>Fast loot for farming.</li>
                <li className="con">No use in war.</li>
                <li className="con">Takes a Super Troop slot.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-golem">
            <img src="/clashofclans/coctools/units/golem.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Golem</h3>
              <p>All health and almost no damage.</p>
              <ul className="ap-pc">
                <li>Huge health.</li>
                <li>Splits into Golemites when it dies.</li>
                <li className="con">Deals almost no damage.</li>
                <li className="con">Takes a lot of housing space.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-valkyrie">
            <img src="/clashofclans/coctools/units/super-valkyrie.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Valkyrie</h3>
              <p>Her Rage on death is strong, but only if she falls in the right spot.</p>
              <ul className="ap-pc">
                <li>Drops a Rage Spell when she dies.</li>
                <li>Strong splash damage.</li>
                <li className="con">Has to die in the right spot for the Rage to matter.</li>
                <li className="con">Takes a Super Troop slot.</li>
              </ul>
            </div>
          </div>
          <h2 id="e-tier" className="ap-tier-h">
            <span className="ap-tier ap-tier-e">E</span>
            E Tier: Weak Picks
          </h2>
          <p>Each one has a use. It’s just too small.</p>
          <div className="ap-troop" id="t-barbarian">
            <img src="/clashofclans/coctools/units/barbarian.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Barbarian</h3>
              <p>Cheap filler and nothing more.</p>
              <ul className="ap-pc">
                <li>Cheap filler.</li>
                <li className="con">No real job in a modern army.</li>
                <li className="con">Dies to any splash damage.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-wizard">
            <img src="/clashofclans/coctools/units/wizard.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Wizard</h3>
              <p>Big damage on a body that can’t survive splash.</p>
              <ul className="ap-pc">
                <li>High damage for its housing space.</li>
                <li className="con">Very fragile.</li>
                <li className="con">Any splash damage melts it.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-ruin-witch">
            <img src="/clashofclans/coctools/units/ruin-witch.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Ruin Witch</h3>
              <p>Too much housing space for what she brings.</p>
              <ul className="ap-pc">
                <li>Adds pressure to a ground push.</li>
                <li className="con">Takes a lot of housing space for what she adds.</li>
                <li className="con">Needs the push to stay together.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-hog-rider">
            <img src="/clashofclans/coctools/units/super-hog-rider.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Hog Rider</h3>
              <p>A bigger Hog that doesn’t pay for its extra space.</p>
              <ul className="ap-pc">
                <li>Tankier than a normal Hog Rider.</li>
                <li className="con">Costs more housing space than a normal Hog.</li>
                <li className="con">Less reliable, and it takes a Super Troop slot.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-ice-hound">
            <img src="/clashofclans/coctools/units/ice-hound.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Ice Hound</h3>
              <p>A tank with a freeze, but it costs too much space.</p>
              <ul className="ap-pc">
                <li>Tanks the Air Defenses.</li>
                <li>Freezes nearby defenses when it falls.</li>
                <li className="con">Costs a lot of housing space.</li>
                <li className="con">Deals almost no damage.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-p-e-k-k-a">
            <img src="/clashofclans/coctools/units/p-e-k-k-a.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>P.E.K.K.A</h3>
              <p>Hits like a truck, walks like a snail.</p>
              <ul className="ap-pc">
                <li>Huge single-target damage.</li>
                <li>Very tanky.</li>
                <li className="con">Very slow.</li>
                <li className="con">Gets pulled anywhere by buildings and troops.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-wall-breaker">
            <img src="/clashofclans/coctools/units/wall-breaker.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Wall Breaker</h3>
              <p>The Super version made it obsolete.</p>
              <ul className="ap-pc">
                <li>Cheap.</li>
                <li className="con">Splash kills them before they reach the wall.</li>
                <li className="con">Super Wall Breakers do the job far better.</li>
              </ul>
            </div>
          </div>
          <h2 id="f-tier" className="ap-tier-h">
            <span className="ap-tier ap-tier-f">F</span>
            F Tier: The Weakest Troops
          </h2>
          <p>Another troop does every one of these jobs better.</p>
          <div className="ap-troop" id="t-goblin">
            <img src="/clashofclans/coctools/units/goblin.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Goblin</h3>
              <p>A loot troop that Sneaky Goblins replaced.</p>
              <ul className="ap-pc">
                <li>Fast, and goes straight for resources.</li>
                <li className="con">Very fragile.</li>
                <li className="con">Sneaky Goblins do the same job better.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-giant">
            <img src="/clashofclans/coctools/units/giant.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Giant</h3>
              <p>The first tank you unlock, and the first one you replace.</p>
              <ul className="ap-pc">
                <li>A cheap tank at low Town Halls.</li>
                <li className="con">Barely deals damage.</li>
                <li className="con">Every tank you unlock after it does more.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-giant">
            <img src="/clashofclans/coctools/units/super-giant.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Giant</h3>
              <p>Not worth a Super Troop slot.</p>
              <ul className="ap-pc">
                <li>Tankier than a Giant.</li>
                <li className="con">Barely hits back.</li>
                <li className="con">Takes a Super Troop slot.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-super-miner">
            <img src="/clashofclans/coctools/units/super-miner.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Super Miner</h3>
              <p />
              Not worth a Super Troop slot.
              <p />
              <ul className="ap-pc">
                <li>Moves underground past walls.</li>
                <li className="con">Slow to get going.</li>
                <li className="con">Takes a Super Troop slot.</li>
              </ul>
            </div>
          </div>
          <div className="ap-troop" id="t-bowler">
            <img src="/clashofclans/coctools/units/bowler.webp" alt="" width="48" height="48" loading="lazy" />
            <div>
              <h3>Bowler</h3>
              <p>The Super version took its job.</p>
              <ul className="ap-pc">
                <li>Its boulders bounce through two targets.</li>
                <li className="con">Gets stuck on walls most of the time.</li>
                <li className="con">Fragile without support.</li>
              </ul>
            </div>
          </div>
          <h2 id="real-secret">The Real Secret: Flexibility Beats Raw Power</h2>
          <p>Look at the top of the list. Balloons, Healers, Dragons and Throwers aren’t there because they hit the hardest. They’re there because they work in almost any army, at almost any Town Hall, against almost any base.</p>
          <p>A troop that only shines in one perfect setup drops down the list, no matter how strong it is in that setup. When you build an army, pick troops that still work when the attack doesn’t go to plan.</p>
          <div className="art-next" data-article="equipment-tier-list" data-label="Read next" />
          <h2 id="faq">FAQ</h2>
          <h3>What is the best troop in Clash of Clans?</h3>
          <p>The Balloon. It’s the most flexible troop in the game and fits almost every attack, air or ground. Healers, Dragons and Throwers sit right beside it in S tier.</p>
          <h3>Why are Healers so good in Clash of Clans?</h3>
          <p>They fit every ground army. Behind a Queen or a group of Throwers, they keep the push alive long enough to finish the base. Air Defenses and Seeking Air Mines are the only real threat.</p>
          <h3>Are Super Troops worth it in Clash of Clans?</h3>
          <p>Some are. Super Wall Breakers, Rocket Balloons, Super Bowlers and Super Yetis are A tier. Super Giants and Super Miners are not worth the boost.</p>
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            <ul>
              <li>S tier is Balloon, Healer, Dragon and Thrower, because they work in almost any army.</li>
              <li>Throwers behind Healers are close to unkillable.</li>
              <li>Balloons are the most flexible troop: test loons, LavaLoon, or support for a ground push.</li>
              <li>Without Headhunters, enemy heroes wreck your attack. Without Super Wall Breakers, most ground armies can’t get in.</li>
              <li>B and C troops are strong only when the army is built around them.</li>
              <li>D to F troops are outclassed by something you already have.</li>
              <li>Flexibility beats raw power: pick troops that still work when the attack goes wrong.</li>
            </ul>
          </div>
          <p>The best troop is the one that still works when the attack goes wrong.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Clash of Clans</h2>
          <div className="ap-more-list">
            <a href="/coc/tools/tier-list">
              <img src="/clashofclans/coctools/units/healer.webp" alt="" loading="lazy" />
              Tier list maker
              <span>Rank the troops yourself and share it as a link.</span>
            </a>
            {' '}
            <a href="/coc/tools/army-maker">
              <img src="/clashofclans/coctools/army-camp.webp" alt="" loading="lazy" />
              Army maker
              <span>Build an army and share it as a link.</span>
            </a>
            {' '}
            <a href="/coc/town-hall-18/layouts">
              <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" />
              Town Hall layouts
              <span>Copy a tested base straight into the game.</span>
            </a>
          </div>
        </aside>
      </article>
    </>
  );
}
