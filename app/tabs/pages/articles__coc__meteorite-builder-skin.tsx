// /articles/coc/meteorite-builder-skin: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        {/* Banner with the category tag on its bottom edge, then the author
           block + title (Minecraft.net article header, Adrian's pick). */}
        <div className="ap-banner">
          <img src="/clashofclans/articles/meteorite-builder-skin/banner.webp" width="1920" height="1080" alt="The Meteorite Builder leaping out of a glowing meteorite, next to the title How to Get the First Builder Skin" decoding="async" fetchPriority="high" />
          {' '}
          <span className="ap-tag">Skins</span>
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
                <time dateTime="2026-10-12">Oct 2026</time>
              </dd>
            </dl>
          </div>
          <div className="ap-heading">
            <h1>Clash of Clans Meteorite Builder Skin: How to Get It</h1>
            <p className="ap-read">5 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#what">What Is the Meteorite Builder Skin?</a>
            </li>
            <li>
              <a href="#stones">How Do You Earn Sparky Stones?</a>
            </li>
            <li>
              <a href="#math">How Many Upgrades Is 3,200 Stones?</a>
            </li>
            <li>
              <a href="#secret">The Real Secret: Temporary Upgrades, Permanent Stones</a>
            </li>
            <li>
              <a href="#shop">What Else Is in the Fancy Shop?</a>
            </li>
            <li>
              <a href="#faster">How to Earn Stones Faster</a>
            </li>
            <li>
              <a href="#mistakes">Mistakes That Cost You Stones</a>
            </li>
            <li>
              <a href="#timeline">How Long Does It Take?</a>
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
          <h2 id="what">What Is the Meteorite Builder Skin?</h2>
          <p>
            The Meteorite Builder Skin is the first skin for your Builders, and you can't buy it with gems or money. It costs{' '}
            <strong>3,200 Sparky Stones</strong>
            {' '}in the Fancy Shop, and the only way to get Sparky Stones is to finish upgrades.
          </p>
          <p>You buy it once and it covers every Builder in your village. To switch it on, tap any Builder's Hut and pick the Meteorite look. You can switch back to the classic Builder at any time.</p>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/meteorite-builder-skin/skin-preview.webp" width="1600" height="1000" alt="The Meteorite Builder Skin preview with its Buy button for 3,200 Sparky Stones" loading="lazy" decoding="async" />
            <figcaption>The Meteorite Builder Skin in the Fancy Shop, priced at 3,200 Sparky Stones.</figcaption>
          </figure>
          <h2 id="stones">How Do You Earn Sparky Stones?</h2>
          <p>
            <strong>By finishing two kinds of upgrades.</strong>
            {' '}Every completed Supercharge level pays 10 stones. Every completed Crafted Defense module level pays 8 stones. Nothing else in the game gives them.
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Upgrade</th>
                  <th>Stones</th>
                  <th>What it is</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Supercharge</td>
                  <td>
                    <strong>10</strong>
                    {' '}per level
                  </td>
                  <td>Extra levels for a building that is already maxed for your Town Hall. Most buildings have 2 or 3.</td>
                </tr>
                <tr>
                  <td>Crafted Defense module</td>
                  <td>
                    <strong>8</strong>
                    {' '}per level
                  </td>
                  <td>The modules of the seasonal defenses from the Crafting Station. Each defense has 3 modules.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The stones arrive when the upgrade{' '}
            <strong>finishes</strong>
            , not when you start it. An upgrade that is still running pays nothing yet.
          </p>
          <p>
            The Fancy Shop is in the Shop from Town Hall 12 to 18. Below Town Hall 12 you can't see it or earn stones. Your balance can hold up to{' '}
            <strong>5,000 stones</strong>
            .
          </p>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/meteorite-builder-skin/supercharge.webp" width="1600" height="1000" alt="Supercharging a Gold Mine to Charge 2 for 1,200,000 Elixir" loading="lazy" decoding="async" />
            <figcaption>A finished Supercharge level adds 10 Sparky Stones.</figcaption>
          </figure>
          <h2 id="math">How Many Upgrades Is 3,200 Stones?</h2>
          <p>
            <strong>A lot more than most players expect.</strong>
            {' '}Here is what 3,200 stones means in finished upgrades:
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>If you only use</th>
                  <th>You need</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Supercharges</td>
                  <td>
                    <strong>320</strong>
                    {' '}Supercharge levels
                  </td>
                </tr>
                <tr>
                  <td>Crafted Defense modules</td>
                  <td>
                    <strong>400</strong>
                    {' '}module levels
                  </td>
                </tr>
                <tr>
                  <td>Fully upgraded Crafted Defenses (216 stones each)</td>
                  <td>
                    About{' '}
                    <strong>15</strong>
                    {' '}of them
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>A fully upgraded Crafted Defense is 27 module upgrades (3 modules, levels 2 to 10), which pays 216 stones. That is under 7% of the skin. In practice you need both sources, every season.</p>
          <h2 id="secret">The Real Secret: Temporary Upgrades, Permanent Stones</h2>
          <p>Supercharges and Crafted Defenses don't last. A building's Supercharge is cleared when an update gives that building a new regular level. Crafted Defenses leave the game when their season ends.</p>
          <p>
            <strong>The stones stay.</strong>
            {' '}Every level you finish turns into stones that never expire, so temporary upgrades now leave you something permanent. Your goal is not a fully Supercharged base. Your goal is as many finished levels as possible before they disappear.
          </p>
          <p>When the Fancy Shop launched, Supercell also paid out for the Supercharges and Crafted Defense upgrades that had already been removed from the game. That was a one-time payout. If you played before then, open the Fancy Shop and check your balance before you plan anything: you may be closer to the skin than you think.</p>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/meteorite-builder-skin/fancy-shop.webp" width="1600" height="1000" alt="The Fancy Shop with the Sparky Stone balance bar at the bottom" loading="lazy" decoding="async" />
            <figcaption>Your Sparky Stone balance sits at the bottom of the Fancy Shop. Check it before you plan the grind.</figcaption>
          </figure>
          <h2 id="shop">What Else Is in the Fancy Shop?</h2>
          <p>Everything in the Fancy Shop is cosmetic, and every item takes stones away from the skin.</p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Price</th>
                  <th>How often</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Meteorite Builder Skin</td>
                  <td>
                    <strong>3,200</strong>
                  </td>
                  <td>Once</td>
                </tr>
                <tr>
                  <td>Crafted Statue (decoration)</td>
                  <td>
                    <strong>500</strong>
                  </td>
                  <td>Once</td>
                </tr>
                <tr>
                  <td>Builder Bust (decoration)</td>
                  <td>
                    <strong>500</strong>
                  </td>
                  <td>Once</td>
                </tr>
                <tr>
                  <td>Charge Effect (Supercharge sparkle on a decoration)</td>
                  <td>
                    <strong>100</strong>
                  </td>
                  <td>As many as you like</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            A Charge Effect can't be removed once you put it on a decoration. The Crafted Statue and the Builder Bust each cost 500 stones, which is 50 Supercharge levels of progress toward the skin.{' '}
            <strong>If you want the skin, buy the skin first.</strong>
            {' '}The decorations and the sparkles can wait.
          </p>
          <h2 id="faster">How to Earn Stones Faster</h2>
          <ol>
            <li>
              <strong>Upgrade Crafted Defense modules every season.</strong>
              {' '}They disappear when the season ends, so every module level you don't finish in time is 8 stones lost for good.
            </li>
            <li>
              <strong>Start with the quickest Supercharges.</strong>
              {' '}Every Supercharge level pays the same 10 stones, so short ones earn more stones for each day a Builder spends on them.
            </li>
            <li>
              <strong>Use free Builders on Supercharges.</strong>
              {' '}When a Builder has nothing permanent left to do, put it on a Supercharge instead of leaving it idle.
            </li>
            <li>
              <strong>Keep permanent upgrades first.</strong>
              {' '}Heroes, the Laboratory and new building levels make your base stronger for good. Never delay them for 10 stones.
            </li>
          </ol>
          <div className="ap-note">
            <b>Pro tip</b>
            {' '}
            <p>Don't start a long Crafted Defense upgrade in the last days of a season. If it hasn't finished when the defenses leave, it pays no stones and the resources are gone.</p>
          </div>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/meteorite-builder-skin/crafted-defense.webp" width="1600" height="1000" alt="The Cake-A-Pult Crafted Defense at level 30 with every module maxed" loading="lazy" decoding="async" />
            <figcaption>Each Crafted Defense module level pays 8 Sparky Stones when it finishes.</figcaption>
          </figure>
          <div className="art-next" data-article="crafted-defenses-season-4" data-label="Read next" />
          <h2 id="mistakes">Mistakes That Cost You Stones</h2>
          <ul>
            <li>
              <strong>Spending stones on Charge Effects first.</strong>
              {' '}Ten Charge Effects cost 1,000 stones, almost a third of the skin.
            </li>
            <li>
              <strong>Skipping Crafted Defenses because they are temporary.</strong>
              {' '}The defense leaves, but the stones you earned from it stay.
            </li>
            <li>
              <strong>Letting a season end mid-upgrade.</strong>
              {' '}Only finished levels pay. Time your last upgrades so they complete before the season ends.
            </li>
            <li>
              <strong>Rushing Supercharges over hero or Laboratory upgrades.</strong>
              {' '}The skin is cosmetic. Your attack strength is not.
            </li>
          </ul>
          <h2 id="timeline">How Long Does It Take?</h2>
          <p>
            <strong>It depends on your starting balance.</strong>
            {' '}Players who had Supercharges and Crafted Defense upgrades before the Fancy Shop launched start well ahead. Players starting from zero face a grind measured in seasons, not weeks.
          </p>
          <p>The pace also depends on Supercell. New Supercharges and new Crafted Defenses add more stones to earn, so no fixed timeline holds for long. Check your balance at the start of every new Crafting season and plan from there.</p>
          <h2 id="faq">FAQ</h2>
          <h3>How do you get the Meteorite Builder Skin in Clash of Clans?</h3>
          <p>Earn 3,200 Sparky Stones by finishing Supercharges and Crafted Defense upgrades, then buy the skin in the Fancy Shop. It covers every Builder, and you switch it on from any Builder's Hut.</p>
          <h3>How do you get Sparky Stones in Clash of Clans?</h3>
          <p>Finish a Supercharge level for 10 stones or a Crafted Defense module level for 8 stones. They can't be bought with gems or money.</p>
          <h3>Do old Supercharges count toward the Meteorite Builder Skin?</h3>
          <p>Yes. When the Fancy Shop launched, Supercharges and Crafted Defense upgrades already removed from the game were converted into Sparky Stones. Check your balance in the Fancy Shop.</p>
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>The Meteorite Builder Skin costs 3,200 Sparky Stones. You buy it once and it covers every Builder.</li>
              <li>Switch it on from any Builder's Hut. You can switch back at any time.</li>
              <li>Finished Supercharge levels pay 10 stones. Finished Crafted Defense module levels pay 8. Nothing pays until it finishes.</li>
              <li>
                <strong>The real secret:</strong>
                {' '}Supercharges and Crafted Defenses are temporary, but the stones they pay are permanent.
              </li>
              <li>Upgrades removed before the Fancy Shop launched were paid out once. Check your balance first.</li>
              <li>The Fancy Shop is open from Town Hall 12 to 18, and your balance holds up to 5,000 stones.</li>
              <li>Buy the skin before the Crafted Statue, the Builder Bust or Charge Effects. Charge Effects can't be removed.</li>
              <li>Permanent upgrades still come first. Use free Builders on Supercharges.</li>
            </ul>
          </div>
          <p>The defenses leave every season. The stones don't.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Clash of Clans</h2>
          <div className="ap-more-list">
            <a href="/articles/coc/crafted-defenses-season-4">
              <img src="/clashofclans/articles/crafted-defenses-season-4/thumb.webp" alt="" loading="lazy" />
              Crafted Defense guide
              <span>Pick and upgrade this season's Crafted Defense.</span>
            </a>
            {' '}
            <a href="/articles/coc/upgrade-order">
              <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" />
              Upgrade order
              <span>Plan the permanent upgrades that come before Supercharges.</span>
            </a>
            {' '}
            <a href="/coc/town-hall-18/layouts">
              <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" />
              TH18 base layouts
              <span>Browse layouts for your Home Village.</span>
            </a>
          </div>
        </aside>
      </article>
    </>
  );
}
