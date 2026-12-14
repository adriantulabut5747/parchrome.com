// /articles/coc/hammer-jam: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        {/* Banner with the category tag on its bottom edge, then the author
           block + title (Minecraft.net article header, Adrian's pick). */}
        <div className="ap-banner">
          <img src="/clashofclans/articles/hammer-jam/banner.webp" width="1366" height="768" alt="Hammer Jam, half off: the Builder raises a glowing hammer at sunset as meteors fall" decoding="async" fetchPriority="high" />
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
            <h1>The Hammer Jam Trick Most Players Miss...</h1>
            <p className="ap-read">6 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#what-is-hammer-jam">What Is Hammer Jam?</a>
            </li>
            <li>
              <a href="#whats-discounted">What Gets the Discount</a>
            </li>
            <li>
              <a href="#when">When to Expect Hammer Jam</a>
            </li>
            <li>
              <a href="#before">Get Ready Before It Starts</a>
            </li>
            <li>
              <a href="#what-to-upgrade">What to Upgrade First</a>
            </li>
            <li>
              <a href="#builder-potions">The Real Secret: Builder Potions</a>
            </li>
            <li>
              <a href="#research-potions">Research Potions for the Laboratory</a>
            </li>
            <li>
              <a href="#walls">Free a Builder When You Grind Walls</a>
            </li>
            <li>
              <a href="#sixth-builder">Push for Your 6th Builder</a>
            </li>
            <li>
              <a href="#gold-pass">Hammer Jam and the Gold Pass</a>
            </li>
            <li>
              <a href="#mistakes">Mistakes That Waste the Event</a>
            </li>
            <li>
              <a href="#summary">Summary</a>
            </li>
          </ol>
        </details>
        <div className="ap-body">
          <h2 id="what-is-hammer-jam">What Is Hammer Jam?</h2>
          <p>Hammer Jam is a limited-time Clash of Clans event that cuts Home Village upgrade costs and upgrade times by 50%. Recent runs have lasted about two and a half weeks.</p>
          <p>Hammer Jam’s bonuses have changed over time. Early runs reduced upgrade costs only; later runs also cut upgrade times by 50%. Collector boosts vary by event too: collectors may produce and hold 2×, 3×, or 4× their normal amount. Check the event announcement for the current bonuses.</p>
          <p>The capacity boost works for attackers too. Every player's collectors hold far more than usual, so full collectors on other bases are worth hitting. Raiding them is one of the fastest ways to fund your upgrades during the event.</p>
          <h2 id="whats-discounted">What Gets the Discount</h2>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Upgrade</th>
                  <th>Discounted</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Buildings (defenses, army, resource)</td>
                  <td className="ap-yes">50% off</td>
                  <td>Cost and time.</td>
                </tr>
                <tr>
                  <td>Laboratory research</td>
                  <td className="ap-yes">50% off</td>
                  <td>Cost and time.</td>
                </tr>
                <tr>
                  <td>Heroes</td>
                  <td className="ap-yes">50% off</td>
                  <td>Includes the Dark Elixir cost.</td>
                </tr>
                <tr>
                  <td>Walls</td>
                  <td className="ap-yes">50% off</td>
                  <td>Gold and Elixir.</td>
                </tr>
                <tr>
                  <td>Pets</td>
                  <td className="ap-yes">50% off</td>
                  <td>Cost and time.</td>
                </tr>
                <tr>
                  <td>Hero Equipment</td>
                  <td className="ap-no">No</td>
                  <td>Ore costs stay the same.</td>
                </tr>
                <tr>
                  <td>Supercharges</td>
                  <td className="ap-no">No</td>
                  <td>Full price during the event.</td>
                </tr>
                <tr>
                  <td>Crafted defenses</td>
                  <td className="ap-no">No</td>
                  <td>Full price during the event.</td>
                </tr>
                <tr>
                  <td>Builder Base</td>
                  <td className="ap-no">No</td>
                  <td>Builder Base discounts run during separate Builder Base Bonanza events.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 id="when">When to Expect Hammer Jam</h2>
          <p>
            Hammer Jam often arrives ahead of a new Town Hall, usually around November. The May 2026 event was{' '}
            <a href="https://supercell.com/en/games/clashofclans/blog/news/the-skeleton-kingdom-has-risen/" target="_blank" rel="noopener">Builder Base Bonanza</a>
            , not Hammer Jam. Supercell also ran a separate{' '}
            <a href="https://supercell.com/en/games/clashofclans/blog/news/barbarians-odyssey/" target="_blank" rel="noopener">Summer Jam in July 2026</a>
            : its final phase discounted all Home Village upgrades. Check each event announcement for its dates and eligible upgrades; their bonuses are different.
          </p>
          <p>Expected: early November 2026. Supercell has not announced the date yet, so get ready before then.</p>
          <h2 id="before">Get Ready Before It Starts</h2>
          <ul>
            <li>
              <strong>Fill every storage.</strong>
              {' '}Every resource you hold when the event starts buys twice as much as it does today.
            </li>
            <li>
              <strong>Stop starting long upgrades about a week before.</strong>
              {' '}The discount only counts for upgrades you start during the event. An upgrade already running when Hammer Jam begins keeps its full price and full timer, and its builder stays tied up while everyone else is upgrading at half price.
            </li>
            <li>
              <strong>Time your Town Hall upgrade.</strong>
              {' '}If you want its temporary boosts during Hammer Jam, plan for the upgrade to finish as the event begins. Start it as many days ahead as its timer shows; for a 14-day Town Hall upgrade, start 14 days before. Starting it during Hammer Jam discounts the timer, but delays the new Town Hall and its boosts until the upgrade finishes. For example, reaching TH15 currently gives 5 days of Power, Resource, Hero, and Star Bonus boosts—not 7.
            </li>
            <li>
              <strong>Stock up on Builder Potions.</strong>
              {' '}Spend your Clan War League medals in the League Shop on as many Builder Potions as you can. See{' '}
              <a href="#builder-potions">the real secret</a>
              {' '}below.
            </li>
            <li>
              <strong>Stock up on Research Potions.</strong>
              {' '}Spend your Raid Medals at the Trader on Research Potions. See{' '}
              <a href="#research-potions">Research Potions</a>
              {' '}below.
            </li>
            <li>
              <strong>Compare Books and Hammers before using them.</strong>
              {' '}Hammer Jam shortens upgrade timers, so an item finishes less remaining time than it would after the event. It can still be the right choice for a very long upgrade or an urgent finish.
            </li>
            <li>
              <strong>Plan your builder queue now.</strong>
              {' '}Write down your five longest upgrades so every builder starts one in the first hour of the event.
            </li>
          </ul>
          <h2 id="what-to-upgrade">What to Upgrade First</h2>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/hammer-jam/heroes.webp" width="1029" height="631" alt="Hero upgrade screen: Minion Prince and Royal Champion maxed, Grand Warden with a multi-million upgrade waiting" loading="lazy" decoding="async" />
            <figcaption>Hero upgrades are the priciest in the game. Start them the moment Hammer Jam goes live.</figcaption>
          </figure>
          <p>Hammer Jam removes half of an upgrade’s timer: a two-hour upgrade takes one hour, while a ten-day upgrade takes five days. Longer upgrades save you more time. Start your longest upgrades first, then use shorter upgrades when a builder becomes free. When you are grinding walls, free up one builder for them.</p>
          <ol>
            <li>
              <strong>Heroes.</strong>
              {' '}They are the longest upgrades in the game and they cost Dark Elixir, the resource you farm slowest. Half the time also means your heroes are back for war sooner.
            </li>
            <li>
              <strong>Laboratory, then your longest research.</strong>
              {' '}If a Laboratory upgrade is due, do it first. The higher level unlocks research that also gets the discount.
            </li>
            <li>
              <strong>The newest defenses at your Town Hall level.</strong>
              {' '}They cost the most and take the longest of all your buildings.
            </li>
            <li>
              <strong>Clan Castle and army buildings</strong>
              {' '}that are holding back your attacks.
            </li>
            <li>
              <strong>Walls, whenever your storages fill up.</strong>
              {' '}See{' '}
              <a href="#walls">Free a Builder When You Grind Walls</a>
              .
            </li>
          </ol>
          <h2 id="builder-potions">The Real Secret: Builder Potions</h2>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/hammer-jam/league-shop.webp" width="850" height="384" alt="League Shop showing a Builder Potion for 30 medals beside a hammer for 120 medals" loading="lazy" decoding="async" />
            <figcaption>Four Builder Potions cost the same 120 League Medals as one Hammer of Building.</figcaption>
          </figure>
          <p>
            This is the move most players miss. A{' '}
            <a href="https://support.supercell.com/clash-of-clans/en/articles/magic-items-and-the-trader.html" target="_blank" rel="noopener">Builder Potion</a>
            {' '}speeds up every active Home Village builder by 10× for one hour. Each builder gets 10 hours of progress while one hour passes, so the potion removes{' '}
            <strong>9 hours from each active builder's upgrade timer</strong>
            .
          </p>
          <p>
            <strong>120-medal comparison:</strong>
            {' '}Four Builder Potions versus one Hammer of Building, using a 14-day upgrade (7 days during Hammer Jam). Each potion contributes 9 hours saved per active builder. The potion rows add those savings across all builders over all four potion hours; they are combined builder-hours, not elapsed clock time. The Hammer removes time from one upgrade.
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Option</th>
                  <th>Calculation</th>
                  <th>Time saved</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>4 potions · 5 builders</td>
                  <td>4 × 9h × 5</td>
                  <td>
                    <strong>180 builder-hours</strong>
                  </td>
                </tr>
                <tr>
                  <td>4 potions · 6 builders</td>
                  <td>4 × 9h × 6</td>
                  <td>
                    <strong>216 builder-hours</strong>
                  </td>
                </tr>
                <tr>
                  <td>4 potions · 6 builders + Goblin</td>
                  <td>4 × 9h × 7</td>
                  <td>
                    <strong>252 builder-hours</strong>
                  </td>
                </tr>
                <tr aria-hidden="true">
                  <td colSpan={3} style={{ padding: "0" }}>
                    <hr style={{ margin: "0", border: "0", borderTop: "1px solid currentColor", opacity: ".35" }} />
                  </td>
                </tr>
                <tr>
                  <td>1 Hammer of Building</td>
                  <td>14 days → 7 days</td>
                  <td>
                    <strong>168 hours on one upgrade</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Conclusion:</strong>
            {' '}each potion saves 9 hours per active builder. Across four potions, that is 180, 216, or 252 builder-hours with 5, 6, or 7 active builders. A Hammer can still be better for a single longer upgrade or an urgent finish.
          </p>
          <div className="ap-note">
            <b>Stock up now</b>
            {' '}
            <p>Before Hammer Jam starts, spend your Clan War League medals in the League Shop on Builder Potions, as many as you can buy. With five builders busy, I recommend potions over a Hammer of Building: four potions match its 120-medal price and spread the boost across your whole upgrade queue. Save a Hammer for a building whose discounted timer is longer than 7 days 12 hours, or when you need one upgrade finished immediately.</p>
          </div>
          <p>Use a potion when every builder is busy on a long upgrade. A potion does nothing for an idle builder, so don't use one while you're still placing upgrades.</p>
          <h2 id="research-potions">Research Potions for the Laboratory</h2>
          <p>
            Builder Potions don't touch the Laboratory. Its potion is the{' '}
            <strong>Research Potion</strong>
            : it speeds up research 24× for one hour, so the Laboratory gets 24 hours of progress while one hour passes.
          </p>
          <p>During Hammer Jam that hour is worth twice as much. Research timers are already cut in half, so the 23 hours a potion removes cover twice as much research as they would after the event.</p>
          <div className="ap-note">
            <b>Spend your Raid Medals</b>
            {' '}
            <p>Before the event, spend your Raid Medals at the Trader on Research Potions. Laboratory research and pet upgrades both get 50% off in cost and time, so keep the Laboratory and the Pet House busy all event.</p>
          </div>
          <h2 id="walls">Free a Builder When You Grind Walls</h2>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/hammer-jam/wall-upgrade.webp" width="1600" height="1000" alt="Wall upgrade to level 19 showing no upgrade time and the Gold Pass saving" loading="lazy" decoding="async" />
            <figcaption>Walls have no upgrade time. All they need is a free builder.</figcaption>
          </figure>
          <p>Walls upgrade instantly, but only while a builder is free. If every builder is busy, the loot you farm has nowhere to go, and once your storages are full the loot from every extra attack is lost.</p>
          <p>Not for the whole event. A free builder is a builder not working on a discounted timed upgrade. Free one up only while you are grinding walls: when your heroes are busy on Dark Elixir and Gold and Elixir keep piling up. Spend it on walls before your storages fill, then put that builder back on a long upgrade.</p>
          <div className="ap-note">
            <b>Rule of thumb</b>
            {' '}
            <p>
              Never let a storage sit full. The{' '}
              <a className="ap-tool" href="/coc/tools/walls">
                <img src="/clashofclans/coctools/th17-wall.webp" alt="" loading="lazy" />
                wall calculator
              </a>
              {' '}shows how many walls your storages can pay for right now.
            </p>
          </div>
          <h2 id="sixth-builder">Push for Your 6th Builder</h2>
          <p>The 6th builder is unlocked through Builder Base progress, but Hammer Jam discounts Home Village upgrades only. Keep working toward B.O.B when you can; once unlocked, he adds another builder to your Home Village upgrade queue during the event.</p>
          {/* Related-article card: built from articles.json by article-cards.js.
             Greyed "Coming soon" until that article is live, then a link. */}
          <div className="art-next" data-article="sixth-builder" data-label="Read next" />
          <h2 id="gold-pass">Hammer Jam and the Gold Pass</h2>
          <figure className="ap-fig">
            <img src="/clashofclans/articles/hammer-jam/gold-pass.webp" width="1156" height="656" alt="Gold Pass perks: 20% Research Boost and 20% Builder Boost" loading="lazy" decoding="async" />
            <figcaption>The Gold Pass Research and Builder Boosts stack on top of Hammer Jam.</figcaption>
          </figure>
          <p>The Gold Pass builder and research boosts stack with Hammer Jam. They multiply rather than add. With a 20% Gold Pass boost, the event takes 50% off first and the Gold Pass takes 20% off what is left, so you pay 40% of the normal price. That is 60% off, not 70%.</p>
          <p>
            The{' '}
            <a className="ap-tool" href="/coc/tools/walls">
              <img src="/clashofclans/coctools/th17-wall.webp" alt="" loading="lazy" />
              wall calculator
            </a>
            {' '}does this math for you: turn on Hammer Jam and pick your Gold Pass level.
          </p>
          <h2 id="mistakes">Mistakes That Waste the Event</h2>
          <ul>
            <li>
              <strong>Leaving builders idle overnight.</strong>
              {' '}Start your longest upgrades before you go to sleep, on every builder. Only leave one free while you are grinding walls.
            </li>
            <li>
              <strong>Spending the event on cheap upgrades.</strong>
              {' '}The hour you save on a short upgrade is nothing next to the days you save on a long one.
            </li>
            <li>
              <strong>Buying a Hammer without comparing the timers.</strong>
              {' '}Four Builder Potions cost the same 120 League Medals. With all five builders working, they remove 180 hours of Hammer Jam timer time in total; compare that against the discounted timer on the building you'd hammer.
            </li>
            <li>
              <strong>Using Books and Hammers during the event.</strong>
              {' '}A Book of Building skips half as much time during Hammer Jam as it does afterwards.
            </li>
          </ul>
          {/* Summary card: every takeaway in one place, at the end (Adrian's pick). */}
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>Home Village buildings, Laboratory research, heroes, pets and walls get 50% off in cost and time. Builder Base upgrades and Hero Equipment don't.</li>
              <li>
                The discount counts for upgrades you{' '}
                <strong>start</strong>
                {' '}during the event, even if they finish after it.
              </li>
              <li>Start your longest upgrades first. Free a builder for walls only while you are grinding them.</li>
              <li>
                <strong>Builder Potions are strong value:</strong>
                {' '}four cost 120 League Medals and save 180 combined builder-hours with five active builders. A Hammer can be better for one longer upgrade or an urgent finish.
              </li>
              <li>Compare a Book or Hammer's time saved against the potion total before spending it.</li>
              <li>Spend your Raid Medals on Research Potions. Laboratory research and pet upgrades are 50% off in cost and time too.</li>
              <li>Collectors run at up to 4× and hold far more, so full collectors on other bases are worth raiding.</li>
              <li>Gold Pass stacks: 50% + 20% = 60% off, not 70%.</li>
              <li>Expected: early November 2026.</li>
            </ul>
          </div>
        </div>
        <aside className="ap-more">
          <h2>More for Clash of Clans</h2>
          <div className="ap-more-list">
            <a href="/coc/tools/walls">
              <img src="/clashofclans/coctools/th17-wall.webp" alt="" loading="lazy" />
              Wall calculator
              <span>Hammer Jam and Gold Pass costs for every wall level.</span>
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
