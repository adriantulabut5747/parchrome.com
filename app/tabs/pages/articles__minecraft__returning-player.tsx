// /articles/minecraft/returning-player: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap ap-pixel">
        <div className="ap-banner">
          <img src="/minecrafticons/articles/returning-player/banner.webp" width="1920" height="820" alt="A player sits by a campfire at an Abandoned Camp in the Dappled Forest" decoding="async" fetchPriority="high" />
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
            <h1>Minecraft: What Changed While You Were Away?</h1>
            <p className="ap-read">7 min read ? Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#drops">Minecraft Gets Smaller Updates More Often</a>
            </li>
            <li>
              <a href="#combat">Combat Changed: Spears and New Mounts</a>
            </li>
            <li>
              <a href="#building">Building and Storage Got More Options</a>
            </li>
            <li>
              <a href="#exploration">New Places and Better Maps</a>
            </li>
            <li>
              <a href="#mobs">New Mobs, Wolf Armor, and Name Tags</a>
            </li>
            <li>
              <a href="#multiplayer">What Changed About Playing With Friends?</a>
            </li>
            <li>
              <a href="#worlds">The Real Secret: Keep Your Old World</a>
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
          <h2 id="drops">Minecraft Gets Smaller Updates More Often</h2>
          <p>You can return to Minecraft and find a new weapon, a flying ghast, and an autumn forest waiting in the same game. That is a lot to take in when you last played before these changes.</p>
          <p>Minecraft now releases several free game drops through the year instead of saving most new features for one large yearly update. The current Java release is 26.3, called Wilderness Bound. The Wilderness Bound Bedrock release is 26.50, with hotfixes through 26.52. In the launcher or store, choose the latest release for normal play. Snapshots and previews are unfinished test versions.</p>
          <p>Here are the changes that affect what you can build, fight, find, or do with friends. They are available in both Java and Bedrock unless a difference is called out.</p>
          <h2 id="combat">Combat Changed: Spears and New Mounts</h2>
          <p>The spear gives you two attacks. Jab at close range, or hold the attack to prepare a charge. A charge hits harder when you and your target are moving quickly toward each other, so a spear works especially well on a moving mount. The Lunge enchantment adds a short burst of movement to a jab.</p>
          <p>Mounts of Mayhem also adds hostile riders and rideable creatures. You may meet zombie horsemen at night, camel husks in deserts, and drowned riding zombie nautiluses underwater. Nautiluses can help you move underwater while preserving your air supply when ridden.</p>
          <p>You do not need to replace your sword. Try a spear when you have room to build speed or want to keep an enemy at a little more distance. Keep your shield ready when a group of new riders closes in.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/minecrafticons/items/iron_spear.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Spear
            </span>
            <span className="ap-chip">
              <img src="/minecrafticons/items/enchanted_book.png" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Lunge
            </span>
          </div>
          {/* SHOT: show the spear's jab and charge use beside a mounted player; capture the in-game weapon and movement clearly. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="A player holding a spear while riding a horse across open ground" loading="lazy" decoding="async" />
            <figcaption>The spear gains power from speed, so open ground and a mount matter.</figcaption>
          </figure>
          <h2 id="building">Building and Storage Got More Options</h2>
          <p>Recent drops added several new block families. The Copper Age brought copper tools and armor, shelves, copper chests, and copper golems. Copper gear sits between stone and iron. A copper golem moves items from a copper chest into nearby chests, which can help sort a busy base.</p>
          <p>Wilderness Bound added poplar wood, colored leaves, cushions, and shelf mushrooms. It also added stairs and slabs made from wool and concrete. Wool stairs and slabs still dampen vibrations, which makes them useful around sculk sensors as well as for building.</p>
          <p>The sulfur cube from Chaos Cubed can absorb blocks and change how it moves. Treat it as a creature to experiment with, not another storage block: what it eats affects its behavior.</p>
          <p>On compatible Bedrock devices, Vibrant Visuals adds richer lighting and shadows. It changes how the world looks, not how your old world plays.</p>
          {/* SHOT: copper golem sorting items from a copper chest into nearby chests, with the shelves visible in the base. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="A copper golem sorting items from a copper chest into nearby storage" loading="lazy" decoding="async" />
            <figcaption>A copper golem can move items from a copper chest into nearby chests.</figcaption>
          </figure>
          <h2 id="exploration">New Places and Better Maps</h2>
          <p>The Dappled Forest is a new biome with poplar trees, colored leaves, fallen logs, shrubs, and shelf mushrooms. You can also find Abandoned Camps in a range of biomes. They contain supplies and Explorer Maps that point to other camps or structures, including Ancient Cities, Trial Chambers, mineshafts, and pyramids.</p>
          <p>Cartographers still sell some Explorer Maps. The new maps described here come from Abandoned Camps, so check their chests when you find one. Maps guide you toward a place; they do not move you there. If your map marker barely shifts, travel in the direction of the structure before checking again.</p>
          <p>Straw Beds found at camps let you skip one night without changing your respawn point. Each bed breaks after you use it. That makes one handy on a long trip when you want daylight but do not want to move your home spawn.</p>
          <p>
            For Nether trips, the{' '}
            <a className="ap-tool" href="/minecraft/tools/coordinates">
              <img src="/minecrafticons/items/compass_00.png" alt="" loading="lazy" />
              coordinates tool
            </a>
            {' '}helps convert positions between the Overworld and Nether.
          </p>
          {/* SHOT: an Abandoned Camp in the Dappled Forest, with its straw bed and Explorer Map chest visible. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="An Abandoned Camp among poplar trees, with a straw bed beside a chest" loading="lazy" decoding="async" />
            <figcaption>An Abandoned Camp can hold supplies and a map to another destination.</figcaption>
          </figure>
          <h2 id="mobs">New Mobs, Wolf Armor, and Name Tags</h2>
          <p>Older animals now have biome-matched looks. Pigs, cows, and chickens have warm and cold variants, and sheep spawn with wool colors tied to their biome. Wolves have eight coat variants, including rusty, snowy, and black wolves. These are visual differences; the variants do not give wolves different combat powers.</p>
          <p>Armadillos live in savannas and badlands. Brush one or collect the scutes it sheds, then craft wolf armor to protect a tamed wolf. The armor absorbs damage until it breaks, and you can repair it with armadillo scutes while the wolf is sitting. You can also dye the armor to match your base.</p>
          <p>Happy ghasts give you a way to travel through the sky. Find a dried ghast in the Nether, rehydrate it in water, and feed snowballs to its ghastling to help it grow. Put a harness on the adult to steer it. It can carry up to four players, and you can leash cargo underneath.</p>
          <p>Name tags are now craftable from paper and any metal nugget. Tiny Takeover also redesigned many baby mobs and added the golden dandelion, which keeps a baby mob from growing up.</p>
          {/* SHOT: a happy ghast with a harness carrying players above a recognizable Overworld landscape. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="Players riding a harnessed happy ghast above the Overworld" loading="lazy" decoding="async" />
            <figcaption>A harness lets you steer a happy ghast and carry up to four players.</figcaption>
          </figure>
          <p>
            Want to check a mob before you build a command around it? Use the{' '}
            <a className="ap-tool" href="/minecraft/tools/mob">
              <img src="/minecrafticons/articles/3x3-piston-door/command_block_front.png" alt="" loading="lazy" />
              mob command tool
            </a>
            {' '}to set up a summon command.
          </p>
          <h2 id="multiplayer">What Changed About Playing With Friends?</h2>
          <p>Java Edition now has a built-in Friends List. You can add players by profile name, accept requests, and see which friends are online. The peer-to-peer world-invite feature shown in testing was removed before release, so the Friends List alone does not let a friend join your single-player world.</p>
          <p>To play together, use a Java server, a Realm, or a local network world. Bedrock has its own multiplayer and friend features. Java and Bedrock players cannot join the same standard world together, so check that everyone is launching the same edition before troubleshooting a connection.</p>
          <h2 id="worlds">The Real Secret: Keep Your Old World</h2>
          <p>You do not have to start over to see the new content. Keep the world you built, make a copy before updating it, and explore beyond the areas you have already visited. New biomes and structures generally appear in chunks the world generates for the first time; your old explored land does not rebuild itself around new features.</p>
          <p>A backup is a separate copy you can restore if an update or an experiment causes trouble. On Java, use the launcher?s installations and version controls carefully, and never open your main save in a snapshot when you only mean to test. On Bedrock, make a world copy from the world?s edit menu before updating or experimenting.</p>
          <p>
            If you want to start fresh anyway, the{' '}
            <a className="ap-tool" href="/minecraft/java/seeds">
              <img src="/minecrafticons/items/wheat_seeds.png" alt="" loading="lazy" />
              Minecraft seeds page
            </a>
            {' '}is a good place to pick a starting area. For an existing save, write down your base coordinates first and keep a bed, food, a shield, and a map in your travel kit.
          </p>
          <div className="art-next" data-article="first-hardcore-world" data-label="Read next" />
          {/* SHOT: a map and base coordinates prepared beside a packed travel kit before setting off into unexplored terrain. */}
          <figure className="ap-fig">
            <img src="/minecrafticons/articles/first-hardcore-world/placeholder.webp" width="1600" height="900" alt="A map and travel supplies set beside a base before exploring new terrain" loading="lazy" decoding="async" />
            <figcaption>Keep your home marked, then travel prepared into terrain your save has not generated yet.</figcaption>
          </figure>
          <h2 id="faq">FAQ</h2>
          <h3>What is the newest Minecraft update in 2026?</h3>
          <p>Wilderness Bound is the Java 26.3 release and adds the Dappled Forest, Abandoned Camps, Explorer Maps, and Straw Beds. Bedrock uses a different version number; update from your platform's game launcher or store.</p>
          <h3>Can I use my old Minecraft world after an update?</h3>
          <p>Yes. Make a copy before opening it in a newer version. New terrain features usually appear in chunks you have not explored yet, so travel beyond your old routes to find them.</p>
          <h3>Can Java and Bedrock players play together?</h3>
          <p>No. Java and Bedrock use different multiplayer systems and cannot join the same standard world. Everyone needs to use the same edition.</p>
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>Minecraft now releases free game drops throughout the year; update your game to get them.</li>
              <li>The spear has a jab and a speed-based charge. Lunge adds movement to its jab.</li>
              <li>The Copper Age adds copper equipment, shelves, copper chests, and item-sorting golems.</li>
              <li>Find Dappled Forests, Abandoned Camps, and maps to camps and other structures.</li>
              <li>Straw Beds skip one night without changing your spawn point, then break.</li>
              <li>Happy ghasts carry players and cargo; wolf armor uses armadillo scutes and can be repaired.</li>
              <li>Java's Friends List manages friends, but does not currently invite them into a single-player world.</li>
              <li>
                <strong>The secret:</strong>
                {' '}keep your old world, make a backup, and explore unvisited terrain for new biomes and structures.
              </li>
            </ul>
          </div>
          <p>Your old world is still worth coming back to. Pack a map, save a backup, and see what grew beyond your border.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Minecraft</h2>
          <div className="ap-more-list">
            <a href="/minecraft/tools/coordinates">
              <img src="/minecrafticons/items/compass_00.png" alt="" loading="lazy" />
              Coordinates
              <span>Find your way between dimensions.</span>
            </a>
            {' '}
            <a href="/minecraft/java/seeds">
              <img src="/minecrafticons/items/wheat_seeds.png" alt="" loading="lazy" />
              Seeds
              <span>Choose a new starting area.</span>
            </a>
            {' '}
            <a href="/minecraft/tools/mob">
              <img src="/minecrafticons/articles/3x3-piston-door/command_block_front.png" alt="" loading="lazy" />
              Mob Command Tool
              <span>Build a summon command.</span>
            </a>
          </div>
        </aside>
      </article>
    </>
  );
}
