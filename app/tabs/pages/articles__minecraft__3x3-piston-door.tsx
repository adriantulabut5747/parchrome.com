// /articles/minecraft/3x3-piston-door: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap ap-pixel">
        <div className="ap-banner">
          <img src="/minecrafticons/articles/3x3-piston-door/banner.webp" width="1920" height="1080" alt="A 3x3 piston door built from sticky pistons, observers and iron blocks, inside a single wall" decoding="async" fetchPriority="high" />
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
            <h1>Minecraft 3x3 Piston Door, Block by Block</h1>
            <p className="ap-read">4 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#door">What Makes This Door Different?</a>
            </li>
            <li>
              <a href="#model">The Door in 3D</a>
            </li>
            <li>
              <a href="#materials">What You Need</a>
            </li>
            <li>
              <a href="#build">How to Build It</a>
            </li>
            <li>
              <a href="#load">Skip the Build: Load the Structure</a>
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
          <h2 id="door">What Makes This Door Different?</h2>
          <p>Most 3x3 piston doors hide a wall of redstone behind them. This one doesn't. Every piston, observer and redstone line sits in the same one-block-thick wall as the door itself.</p>
          <p>
            That means it fits into a base wall without digging out the space behind it. This build is for{' '}
            <strong>Java Edition</strong>
            . Bedrock redstone behaves differently, so the same layout won't work there.
          </p>
          <h2 id="model">The Door in 3D</h2>
          <p>Turn the door around and look at it from every side. Hover over any block to see what it is and which way it faces. On a phone, tap the model to unlock it, then tap a block.</p>
          <div className="mcb" data-build="/mc-build-3x3-piston-door.json?v=20261015b" data-materials="mcbMats" />
          <ul>
            <li>
              <strong>Facing arrows</strong>
              {' '}shows which way every piston, observer, dropper and repeater points.
            </li>
            <li>
              <strong>Hide frame blocks</strong>
              {' '}leaves only the redstone parts, with the door and frame blocks as faint outlines.
            </li>
            <li>
              <strong>Layers</strong>
              {' '}builds the door up from the bottom, one row at a time.
            </li>
          </ul>
          <p>Left and right in the labels are as seen from the front: the side the two droppers face.</p>
          <h2 id="materials">What You Need</h2>
          <p>Counted straight from the model above. The model shows the door and frame as iron blocks; use any solid block you like for those 19 blocks.</p>
          <div className="ap-chips" id="mcbMats" />
          <p>Nine of your chosen blocks form the door that slides open; the rest make up the frame.</p>
          <h2 id="build">How to Build It</h2>
          <ol>
            <li>
              <strong>Start at the bottom.</strong>
              {' '}Drag the Layers slider to 1 and build that row. Then move the slider up one layer at a time and copy each new row.
            </li>
            <li>
              <strong>Check every facing as you place it.</strong>
              {' '}Turn on Facing arrows. A piston or observer placed the wrong way is the most common reason a copied door doesn't open.
            </li>
            <li>
              <strong>Set the two repeaters.</strong>
              {' '}Both sit in the top row on the right, seen from the front. The outer one is 2 ticks, and the one next to it is 3 ticks. A new repeater starts at 1 tick: right-click it once for 2, twice for 3.
            </li>
            <li>
              <strong>Place the lever last,</strong>
              {' '}then flip it to test the door.
            </li>
          </ol>
          <h2 id="load">Skip the Build: Load the Structure</h2>
          <p>Want the door in your world without building it? Download the structure file and load it with a Structure Block.</p>
          <div className="mcb-dl">
            <a className="ap-tool" href="/minecrafticons/builds/3x3-piston-door/3x3-piston-door-closed.nbt" download>
              <img src="/minecrafticons/builds/textures/piston_top_sticky.png" alt="" loading="lazy" />
              Download the door (.nbt)
            </a>
          </div>
          <ol>
            <li>
              Put the file in your world folder, under{' '}
              <strong>generated/minecraft/structures</strong>
              . Create the folders if they don't exist.
            </li>
            <li>
              In game, with cheats on, run{' '}
              <strong>/give @s structure_block</strong>
              {' '}and place it.
            </li>
            <li>
              Switch it to{' '}
              <strong>Load</strong>
              {' '}mode and type the name:{' '}
              <strong>3x3-piston-door-closed</strong>
              .
            </li>
            <li>
              Press{' '}
              <strong>LOAD</strong>
              {' '}once to see the outline, move it if needed, then press{' '}
              <strong>LOAD</strong>
              {' '}again to place the door.
            </li>
          </ol>
          <div className="art-next" data-article="first-hardcore-world" data-label="Read next" />
          <h2 id="faq">FAQ</h2>
          <h3>How do you make a 3x3 piston door in Minecraft?</h3>
          <p>Build it layer by layer from the bottom, matching every piston and observer's facing, and set the two repeaters to 2 and 3 ticks. Or load the finished door from a structure file with a Structure Block.</p>
          <h3>What do you need for a 3x3 piston door?</h3>
          <p>This one uses 11 sticky pistons, 10 observers, 6 redstone dust, 2 droppers, 2 repeaters, a lever and 19 blocks of your choice for the door and frame. The 3D model uses iron blocks as placeholders.</p>
          <h3>Does a 3x3 piston door work on Bedrock?</h3>
          <p>Not this one. It is a Java Edition build, and Bedrock redstone behaves differently.</p>
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>The whole door, redstone included, fits inside a one-block-thick wall.</li>
              <li>Java Edition only.</li>
              <li>Turn the 3D model, hover a block to see what it is and which way it faces.</li>
              <li>Build from the bottom up with the Layers slider, and check every facing with the arrows.</li>
              <li>Repeaters: the outer one on 2 ticks, the inner one on 3.</li>
              <li>Or download the structure file and load it with a Structure Block.</li>
            </ul>
          </div>
          <p>One wall thick. Nine blocks wide open.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Minecraft</h2>
          <div className="ap-more-list">
            <a href="/minecraft/java/commands">
              <img src="/minecrafticons/articles/3x3-piston-door/command_block_front.png" alt="" loading="lazy" />
              Commands
              <span>Every command worth knowing, ready to copy.</span>
            </a>
            {' '}
            <a href="/minecraft/java/worlds">
              <img src="/minecrafticons/articles/3x3-piston-door/grass_block_side.png" alt="" loading="lazy" />
              Worlds
              <span>Download a world and jump straight in.</span>
            </a>
            {' '}
            <a href="/minecraft/java/seeds">
              <img src="/minecrafticons/articles/3x3-piston-door/wheat_seeds.png" alt="" loading="lazy" />
              Seeds
              <span>Start your next world somewhere worth it.</span>
            </a>
          </div>
        </aside>
        <p className="ap-credit">Door design by Zraft.</p>
      </article>
    </>
  );
}
