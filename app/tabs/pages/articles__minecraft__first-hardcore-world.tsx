// /articles/minecraft/first-hardcore-world: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap ap-pixel">
        <div className="ap-banner">
          <img src="/minecrafticons/articles/first-hardcore-world/banner.webp" width="1920" height="1080" alt="Block what kills first: a Minecraft shield glowing beside the headline" decoding="async" fetchPriority="high" />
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
            <h1>Minecraft Hardcore: Surviving the Early Game in Your First World</h1>
            <p className="ap-read">8 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#hardcore">What Changes in Hardcore?</a>
            </li>
            <li>
              <a href="#before">Before You Press Create</a>
            </li>
            <li>
              <a href="#first-night">Milestone 1: Survive the First Night</a>
            </li>
            <li>
              <a href="#food">Milestone 2: Food That Won't Run Out</a>
            </li>
            <li>
              <a href="#iron">Milestone 3: Stone, Then Iron</a>
            </li>
            <li>
              <a href="#shield">Milestone 4: Shield Before Armor</a>
            </li>
            <li>
              <a href="#base">Milestone 5: A Base Mobs Can't Reach</a>
            </li>
            <li>
              <a href="#full-iron">Milestone 6: Full Iron</a>
            </li>
            <li>
              <a href="#mistakes">Stop Dying Like This</a>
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
          <h2 id="hardcore">What Changes in Hardcore?</h2>
          <p>Hardcore worlds rarely end at the Ender Dragon. They end on day two, in a dark cave, at half a heart, because of one fight that never needed to happen.</p>
          <p>Hardcore is survival with one life. The difficulty is locked to Hard and can't be changed. When you die, the world is over for you. This guide covers the part that kills the most worlds: the start, from the first tree to a full set of iron. It works on Java and Bedrock, and every place where the two play differently is pointed out.</p>
          <p>Hard difficulty changes three things that matter right away:</p>
          <ul>
            <li>
              <strong>Mobs hit harder.</strong>
              {' '}A creeper blast at close range can take most of your health, even in armor.
            </li>
            <li>
              <strong>Hunger can kill you.</strong>
              {' '}On Hard, an empty hunger bar keeps hurting you until you die.
            </li>
            <li>
              <strong>Zombies break wooden doors.</strong>
              {' '}A wooden door is not a safe door on Hard.
            </li>
          </ul>
          <h2 id="before">Before You Press Create</h2>
          <p>
            Your seed decides how hard the first hour is. Pick one that starts you near a village and open, flat land. A village gives you beds, food, a few chests and shelter on the first night. The{' '}
            <a className="ap-tool" href="/minecraft/java/seeds">
              <img src="/minecrafticons/articles/first-hardcore-world/wheat_seeds.png" alt="" loading="lazy" />
              seeds page
            </a>
            {' '}lists starting points worth using.
          </p>
          <p>
            Turn on coordinates before you start. On Bedrock, switch on{' '}
            <strong>Show Coordinates</strong>
            {' '}in the world settings. On Java, they are on the F3 screen. Write down your spawn point and your base as soon as you have one. Getting lost at night is how many hardcore worlds end.
          </p>
          <div className="art-next" data-article="best-seeds-26" data-label="Read next" />
          <h2 id="first-night">Milestone 1: Survive the First Night</h2>
          <p>The first night has one goal: be safe before dark. A day lasts about 10 minutes, so use them in this order:</p>
          <ol>
            <li>
              <strong>Wood.</strong>
              {' '}Collect at least 20 logs. Make a crafting table and a wooden pickaxe.
            </li>
            <li>
              <strong>Stone tools.</strong>
              {' '}Mine a few stone blocks right away and make a stone pickaxe, sword and axe. Wooden tools are only there to get you stone.
            </li>
            <li>
              <strong>Three wool for a bed.</strong>
              {' '}Three sheep give you a bed. A bed lets you skip the night, and sleeping is the safest thing you can do in hardcore.
            </li>
            <li>
              <strong>Food on the way.</strong>
              {' '}Kill any cows, pigs or sheep you pass. You will cook them later.
            </li>
          </ol>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/stone_pickaxe.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Stone Pickaxe
            </span>
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/stone_sword.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Stone Sword
            </span>
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/white_wool.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              3 Wool
            </span>
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/cooked_beef.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Meat
            </span>
          </div>
          <p>No sheep by sunset? Dig three blocks into a hillside and close the hole behind you. Spend the night mining stone inside. Don't stand in the open, and don't explore in the dark. Nothing you find at night is worth the risk.</p>
          {/* SHOT: a small shelter dug into a hillside at night: a bed, a crafting table, a torch on the wall, the entrance sealed with a block. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="A small shelter dug into a hillside with a bed, a crafting table and a torch" loading="lazy" decoding="async" />
            <figcaption>Three blocks into a hill, a bed and a torch. That is a safe first night.</figcaption>
          </figure>
          <p>Sleep every night after that too. Sleeping skips the dark, and skipping it for three nights in a row brings Phantoms, which attack from the sky.</p>
          <h2 id="food">Milestone 2: Food That Won't Run Out</h2>
          <p>Health only comes back while your hunger bar is nearly full. Keep it full, and you heal between fights by yourself. Let it drop, and every hit stays with you.</p>
          <ul>
            <li>
              <strong>Cook everything.</strong>
              {' '}Cooked meat fills you up far more than raw meat. Build a furnace on day one and burn coal or charcoal.
            </li>
            <li>
              <strong>Start a wheat farm.</strong>
              {' '}Break grass for seeds, till the dirt next to water and plant them. Three wheat make one bread.
            </li>
            <li>
              <strong>Pen two cows.</strong>
              {' '}Feed them wheat to breed more. A small herd is steak and leather you never have to hunt for again.
            </li>
            <li>
              <strong>Carry at least 16 cooked food</strong>
              {' '}every time you leave your base.
            </li>
          </ul>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/cooked_beef.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Steak
            </span>
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/bread.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Bread
            </span>
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/wheat.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Wheat
            </span>
          </div>
          {/* SHOT: a small wheat farm beside a fenced pen with a few cows, daytime, base in the background. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="A small wheat farm next to a fenced cow pen" loading="lazy" decoding="async" />
            <figcaption>Wheat feeds the cows, and the cows feed you.</figcaption>
          </figure>
          <p>Skip rotten flesh, raw chicken and spider eyes. They can poison you or make you hungry faster, and you can't afford either in hardcore.</p>
          <h2 id="iron">Milestone 3: Stone, Then Iron</h2>
          <p>Iron is the turning point of the early game. Everything that keeps you alive from here on costs iron.</p>
          <ul>
            <li>
              <strong>Look before you dig.</strong>
              {' '}Iron often shows in cliff faces and at the mouths of caves. Mine what you can reach from the edge, in daylight.
            </li>
            <li>
              <strong>Then branch mine.</strong>
              {' '}Dig a staircase down to around Y 16, where iron is common. Dig one long tunnel two blocks high, then side tunnels every three blocks.
            </li>
            <li>
              <strong>Torches always on your right</strong>
              {' '}on the way in. On the way out, keep them on your left and you can't get lost.
            </li>
            <li>
              <strong>Mine coal as you go.</strong>
              {' '}You need it for torches and to smelt your iron.
            </li>
          </ul>
          {/* SHOT: a branch mine tunnel, two blocks high, torches on the right wall, an iron ore vein visible in a side tunnel. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="A lit branch mine tunnel with iron ore in a side tunnel" loading="lazy" decoding="async" />
            <figcaption>A branch mine: two blocks high, torches on the right, side tunnels every three blocks.</figcaption>
          </figure>
          <p>A branch mine is slower than caving, but you choose every block you break. In a cave, the cave chooses for you: skeletons in the dark, drops you can't see, creepers behind every corner. Caves come after the early game, with full iron and a shield.</p>
          <h2 id="shield">Milestone 4: Shield Before Armor</h2>
          <p>This is the real secret of the early game. Your first iron ingot is not for armor. It is for a shield.</p>
          <p>Early on, the hits that end hardcore worlds come from creepers and skeletons. A raised shield blocks all damage from a creeper blast, an arrow or a melee hit coming from the front. Armor only reduces that damage. A shield costs one iron ingot and six planks. A full set of iron armor costs 24 ingots.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/shield.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Shield
            </span>
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/iron_ingot.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              1 Iron Ingot
            </span>
          </div>
          <ul>
            <li>
              <strong>Hold it in your off-hand.</strong>
              {' '}On Java, press F to swap it there and hold right-click to raise it. On Bedrock, put it in the off-hand slot and crouch to raise it.
            </li>
            <li>
              <strong>Creeper hissing? Shield up and face it.</strong>
              {' '}The blast hits the shield instead of you.
            </li>
            <li>
              <strong>Skeletons:</strong>
              {' '}raise the shield and walk straight at them. Lower it only to hit.
            </li>
          </ul>
          {/* SHOT: first person, shield raised, a creeper exploding right in front of the player with full health showing in the hotbar. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="A creeper exploding against a raised shield, the player's health still full" loading="lazy" decoding="async" />
            <figcaption>A creeper blast against a raised shield. Full health afterwards.</figcaption>
          </figure>
          <div className="ap-note">
            <b>Know its limits</b>
            {' '}
            <p>A shield only covers the front. An axe hit knocks it down for a few seconds, and Vindicators carry axes, so walk away from them. It does nothing against falls, lava or hunger.</p>
          </div>
          <h2 id="base">Milestone 5: A Base Mobs Can't Reach</h2>
          <p>A base in hardcore has one job: nothing gets in while you sleep. It doesn't need to look good yet.</p>
          <ul>
            <li>
              <strong>No wooden doors.</strong>
              {' '}Zombies break them on Hard. Use a fence gate, or an iron door with a button.
            </li>
            <li>
              <strong>Light everything.</strong>
              {' '}Mobs spawn in the dark, so light the inside and the ground around your base.
            </li>
            <li>
              <strong>Put a lip on the walls.</strong>
              {' '}Spiders climb straight up. One row of blocks sticking out at the top stops them.
            </li>
            <li>
              <strong>Keep the bed inside.</strong>
              {' '}You can't sleep with monsters nearby, and you don't want to step outside to try.
            </li>
          </ul>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/iron_door.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Iron Door
            </span>
            <span className="ap-chip">
              <img src="/minecrafticons/articles/first-hardcore-world/torch.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Torches
            </span>
          </div>
          {/* SHOT: the base entrance at dusk: a fence gate or iron door, torches around the outside, the wall lip visible at the top. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="A base entrance with a fence gate, torches outside and a wall lip at the top" loading="lazy" decoding="async" />
            <figcaption>A fence gate, torches all around and a lip on the wall.</figcaption>
          </figure>
          <h2 id="full-iron">Milestone 6: Full Iron</h2>
          <p>Full iron is where the early game ends. Spend your iron in this order: the cheapest thing that saves your life first, the most expensive armor piece last.</p>
          <div className="ap-viz" role="img" aria-label="Spend your first 33 iron ingots in this order: shield, 1 ingot; bucket, 3; iron pickaxe, 3; chestplate, 8; leggings, 7; boots, 4; helmet, 5; sword, 2.">
            <div className="ap-viz-title">
              Your first{' '}
              <em>33 iron ingots</em>
            </div>
            <p className="ap-viz-sub">Spend them in this order</p>
            <ol className="ap-steps">
              <li>
                <div className="ap-steps-pics">
                  <img src="/minecrafticons/articles/first-hardcore-world/shield.png" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Shield</b>
                <span>1 ingot · blocks blasts and arrows</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/minecrafticons/articles/first-hardcore-world/water_bucket.png" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Bucket</b>
                <span>3 ingots · water for lava and fire</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/minecrafticons/articles/first-hardcore-world/iron_pickaxe.png" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Pickaxe</b>
                <span>3 ingots · mines gold and diamonds</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/minecrafticons/articles/first-hardcore-world/iron_chestplate.png" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Chestplate</b>
                <span>8 ingots · the most protection</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/minecrafticons/articles/first-hardcore-world/iron_leggings.png" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Leggings</b>
                <span>7 ingots</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/minecrafticons/articles/first-hardcore-world/iron_boots.png" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Boots</b>
                <span>4 ingots</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/minecrafticons/articles/first-hardcore-world/iron_helmet.png" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Helmet</b>
                <span>5 ingots</span>
              </li>
              <li>
                <div className="ap-steps-pics">
                  <img src="/minecrafticons/articles/first-hardcore-world/iron_sword.png" alt="" loading="lazy" decoding="async" />
                </div>
                <b>Sword</b>
                <span>2 ingots · stone is one point weaker</span>
              </li>
            </ol>
          </div>
          <p>The bucket comes second because a water bucket turns lava into stone and puts out fire. The armor order follows protection per ingot: the chestplate gives the most for its cost, and the helmet gives the least. The iron sword comes last because a stone sword is only one damage point weaker.</p>
          <div className="ap-note">
            <b>Cheat sheet: you are out of the early game when you have</b>
            {' '}
            <p>Full iron armor · a shield · an iron pickaxe · a water bucket · 16 or more cooked food · a bed · a lit base with a fence gate or iron door · your coordinates written down.</p>
          </div>
          {/* SHOT: the inventory screen with the full early-game kit: iron armor on, shield in the off-hand, iron pickaxe, water bucket, a stack of cooked food, torches. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="Inventory with full iron armor, a shield in the off-hand, an iron pickaxe, a water bucket and cooked food" loading="lazy" decoding="async" />
            <figcaption>The full early-game kit. Everything after this is a new phase.</figcaption>
          </figure>
          <p>
            Next come caving, an enchanting table and the Nether. When you build your first portal, the{' '}
            <a className="ap-tool" href="/minecraft/tools/coordinates">
              <img src="/minecrafticons/articles/first-hardcore-world/compass.png" alt="" loading="lazy" />
              Nether coordinate calculator
            </a>
            {' '}tells you where it comes out.
          </p>
          <h2 id="mistakes">Stop Dying Like This</h2>
          <ul>
            <li>
              <strong>Digging straight down.</strong>
              {' '}You can drop into a cave, a mob or a lava lake. Dig down in a staircase so you can always see the block you step onto.
            </li>
            <li>
              <strong>Mining the block above your head.</strong>
              {' '}Gravel and sand fall, and they can suffocate you. Look at the ceiling before you break into it.
            </li>
            <li>
              <strong>Breaking into lava.</strong>
              {' '}If you hear popping or see an orange glow, stop. Carry a water bucket from the moment you have three spare iron.
            </li>
            <li>
              <strong>Fighting at night.</strong>
              {' '}Nothing you get at night is worth your one life. Sleep, or wait it out inside.
            </li>
            <li>
              <strong>Looking at Endermen.</strong>
              {' '}Eye contact makes them attack, and they hit hard. If one is angry, stand under a roof two blocks high. It can't fit under it.
            </li>
            <li>
              <strong>Sprinting near ledges.</strong>
              {' '}Fall damage is the quietest way to lose a hardcore world. Walk near cliffs and ravines, and never jump down more than a few blocks.
            </li>
            <li>
              <strong>Walking in with low food.</strong>
              {' '}An empty hunger bar stops your healing. Eat before every trip, not during the fight.
            </li>
          </ul>
          <h2 id="faq">FAQ</h2>
          <h3>What should you do first in Minecraft hardcore?</h3>
          <p>Get wood, make stone tools and find three sheep for a bed before the first night. After that, cook your food, mine iron and craft a shield with your first iron ingot.</p>
          <h3>How do you survive the first night in Minecraft hardcore?</h3>
          <p>Sleep through it in a bed. If you have no bed, dig into a hillside, seal the entrance and mine stone inside until morning.</p>
          <h3>What happens when you die in Minecraft hardcore?</h3>
          <p>The world is over for you. You can look around it in spectator mode, but you can't play in it again.</p>
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>Hardcore locks the world to Hard: mobs hit harder, hunger can kill you and zombies break wooden doors.</li>
              <li>Pick a seed near a village and turn on coordinates before you start.</li>
              <li>First night: wood, stone tools and three wool for a bed. Sleep every night after that.</li>
              <li>Keep your hunger bar full, cook everything and carry at least 16 cooked food.</li>
              <li>Branch mine for iron around Y 16. Caves come after full iron.</li>
              <li>
                <strong>The secret:</strong>
                {' '}your first iron ingot goes into a shield. It blocks creeper blasts and arrows from the front, which armor only reduces.
              </li>
              <li>Iron order: shield → bucket → pickaxe → chestplate → leggings → boots → helmet → sword. 33 ingots in all.</li>
              <li>Base: a fence gate or iron door, light everywhere, a lip on the walls.</li>
            </ul>
          </div>
          <p>One life, one iron ingot. Spend the ingot on a shield.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Minecraft</h2>
          <div className="ap-more-list">
            <a href="/minecraft/java/hcpc">
              <img src="/minecrafticons/articles/first-hardcore-world/hardcore-heart.png" alt="" loading="lazy" />
              A 3,000-day hardcore world
              <span>Walk through a world that never died.</span>
            </a>
            {' '}
            <a href="/minecraft/java/seeds">
              <img src="/minecrafticons/articles/first-hardcore-world/wheat_seeds.png" alt="" loading="lazy" />
              Seeds
              <span>Start your next world somewhere worth it.</span>
            </a>
            {' '}
            <a href="/minecraft/tools/coordinates">
              <img src="/minecrafticons/articles/first-hardcore-world/compass.png" alt="" loading="lazy" />
              Nether coordinate calculator
              <span>Line up your portals between worlds.</span>
            </a>
          </div>
        </aside>
      </article>
    </>
  );
}
