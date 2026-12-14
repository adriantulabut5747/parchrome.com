// /articles/coc/best-pets: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        {/* Banner with the category tag on its bottom edge, then the author
           block + title (Minecraft.net article header, Adrian's pick). */}
        <div className="ap-banner">
          <img src="/clashofclans/articles/best-pets/banner.webp" width="1920" height="1080" alt="Frosty stepping out of a dimmed lineup of Clash of Clans pets, next to the title The Pet Everyone Skips" decoding="async" fetchPriority="high" />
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
            <h1>Clash of Clans Pet Upgrade Guide: Which Pet to Upgrade First at Each Town Hall</h1>
            <p className="ap-read">8 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#start-here">Start Here: Every Pet Upgrade Has a Cost</a>
            </li>
            <li>
              <a href="#real-secret">The Real Secret: Frosty Is Underrated</a>
            </li>
            <li>
              <a href="#unlocks">When Does Each Pet Unlock?</a>
            </li>
            <li>
              <a href="#pet-tiers">Pet Tier List: S to C</a>
            </li>
            <li>
              <a href="#pet-pairings">Which Hero Should Each Pet Go With?</a>
            </li>
            <li>
              <a href="#th14">Town Hall 14: Max Unicorn, Skip the Rest</a>
            </li>
            <li>
              <a href="#th15">Town Hall 15: Phoenix, Then Frosty</a>
            </li>
            <li>
              <a href="#th16">Town Hall 16: Spirit Fox First</a>
            </li>
            <li>
              <a href="#th17">Town Hall 17: Sneezy, With One Catch</a>
            </li>
            <li>
              <a href="#th18">Town Hall 18: Greedy Raven for Charges</a>
            </li>
            <li>
              <a href="#mistakes">Pet Upgrade Mistakes to Avoid</a>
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
          <h2 id="start-here">Start Here: Every Pet Upgrade Has a Cost</h2>
          <p>The Pet House upgrades one pet at a time, and every upgrade costs Dark Elixir that your heroes also need. An upgrade spent on the wrong pet makes the pet your attacks need wait longer.</p>
          <p>Your goal is not a maxed Pet House. Your goal is stronger attacks.</p>
          <p>This guide shows which pets your Town Hall can use, ranks all 12 by long-term value, matches each pet with its best heroes, and gives an upgrade order for Town Hall 14 to 18. It also covers the three pets most players should not upgrade at all.</p>
          <h2 id="real-secret">The Real Secret: Frosty Is Underrated</h2>
          <p>Most players walk past Frosty in the Pet House. Top players don't. It is one of the strongest pets in the game, and it ranks S tier here, right behind Phoenix and Spirit Fox.</p>
          <p>Frosty works with any hero. In a funnel, it makes a single hero more independent, so the hero clears one side of the base and your main army enters cleanly.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/frosty.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Frosty
            </span>
          </div>
          <p>Frosty unlocks at Town Hall 15. Upgrade it right after Phoenix, and keep leveling it.</p>
          <p>
            Plan the attack it supports in the{' '}
            <a className="ap-tool" href="/coc/tools/army-maker">
              <img src="/clashofclans/coctools/army-camp.webp" alt="" loading="lazy" />
              Army Maker
            </a>
            .
          </p>
          <h2 id="unlocks">When Does Each Pet Unlock?</h2>
          <p>
            <strong>From Town Hall 14 to 18.</strong>
            {' '}Each Town Hall in that range unlocks new pets through the Pet House. You can only upgrade the pets you have, so start with the best pet at your level, not the best pet in the game.
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Town Hall</th>
                  <th>New pets</th>
                  <th>Upgrade first</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/buildings/town-hall/14.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    TH14
                  </td>
                  <td>Unicorn, Electro Owl, L.A.S.S.I, Mighty Yak</td>
                  <td>Unicorn only. Skip the other three</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/buildings/town-hall/15.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    TH15
                  </td>
                  <td>Phoenix, Frosty, Diggy, Poison Lizard</td>
                  <td>Phoenix → Frosty → Diggy → Poison Lizard</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/buildings/town-hall/16.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    TH16
                  </td>
                  <td>Spirit Fox, Angry Jelly</td>
                  <td>Spirit Fox → Angry Jelly</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/buildings/town-hall/17.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    TH17
                  </td>
                  <td>Sneezy</td>
                  <td>Sneezy, if it fits your army</td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/buildings/town-hall/18.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    TH18
                  </td>
                  <td>Greedy Raven</td>
                  <td>Greedy Raven, first pick for Warden and Queen charges</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>The Town Hall 15 pets replace the Town Hall 14 pets. Unicorn is the only one worth maxing; Dark Elixir spent on the other three is wasted once you move up.</p>
          {/* SHOT: the Pet House screen with every unlocked pet and its level visible, the upgrade button boxed in red */}
          <figure className="ap-fig">
            <img src="/clashofclans/articles/placeholder-aqueen.webp" width="1600" height="1000" alt="The Pet House screen showing each unlocked pet and its level" loading="lazy" decoding="async" />
            <figcaption>The Pet House upgrades one pet at a time, so the order you pick matters.</figcaption>
          </figure>
          <h2 id="pet-tiers">Pet Tier List: S to C</h2>
          <p>These tiers rank long-term value once every pet is unlocked. S is the strongest investment. C waits until the pets you rely on are upgraded. Within each tier, pets are listed strongest first.</p>
          <div className="ap-table ap-tiers">
            <table>
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Pet</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/phoenix.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Phoenix
                  </td>
                  <td>Keeps a hero in the fight after a hit that would have taken it out. Unlocks at TH15.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/spirit-fox.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Spirit Fox
                  </td>
                  <td>Turns a hero invisible through the most dangerous part of the attack. Unlocks at TH16.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-s">S</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/frosty.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Frosty
                  </td>
                  <td>The most underrated pet in the game. It works with any hero and lets a single hero clear one side of the base. Unlocks at TH15.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/greedy-raven.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Greedy Raven
                  </td>
                  <td>Clears trash buildings fast, high-hitpoint storages included, which speeds up Warden and Queen charges.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/angry-jelly.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Angry Jelly
                  </td>
                  <td>Makes its hero target only defenses for about 30 seconds, so the hero goes straight for what matters.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-a">A</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/sneezy.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Sneezy
                  </td>
                  <td>Strong in the right army. Only the second pick for Warden charges: its Boogers trigger the Clan Castle when they walk into its range.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/unicorn.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Unicorn
                  </td>
                  <td>The only Town Hall 14 pet worth maxing. It helps its hero stay alive at TH14 and TH15.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/diggy.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Diggy
                  </td>
                  <td>Situational support for a ground hero pushing through defenses.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-b">B</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/electro-owl.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Electro Owl
                  </td>
                  <td>Support for air attacks. A Town Hall 14 pet: only upgrade it for completion.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/mighty-yak.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Mighty Yak
                  </td>
                  <td>Breaks walls for its hero. Better than L.A.S.S.I, but still only worth upgrading for completion.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/lassi.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    L.A.S.S.I
                  </td>
                  <td>Low priority. A Town Hall 14 pet: only upgrade it for completion.</td>
                </tr>
                <tr>
                  <td>
                    <span className="ap-tier ap-tier-c">C</span>
                  </td>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/poison-lizard.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Poison Lizard
                  </td>
                  <td>The lowest priority of all 12. Spend your Dark Elixir elsewhere first.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Tier is not timing. Spirit Fox is S tier, but a Town Hall 15 player can't unlock it yet. Upgrade the best pet you have now, and use the Town Hall sections below for the order.</p>
          <h2 id="pet-pairings">Which Hero Should Each Pet Go With?</h2>
          <p>
            <strong>It depends on the pet.</strong>
            {' '}Each pet below lists its best heroes, strongest fit first. Pets follow the tier list order.
          </p>
          <div className="ap-table">
            <table>
              <thead>
                <tr>
                  <th>Pet</th>
                  <th>Best heroes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/phoenix.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Phoenix
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Barbarian King</li>
                      <li>Royal Champion</li>
                      <li>Minion Prince</li>
                      <li>Dragon Duke</li>
                      <li>Archer Queen</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/spirit-fox.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Spirit Fox
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Royal Champion</li>
                      <li>Dragon Duke</li>
                      <li>Barbarian King</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/frosty.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Frosty
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Archer Queen</li>
                      <li>Barbarian King</li>
                      <li>Grand Warden</li>
                      <li>Royal Champion</li>
                      <li>Minion Prince</li>
                      <li>Dragon Duke</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/greedy-raven.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Greedy Raven
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Grand Warden</li>
                      <li>Archer Queen</li>
                      <li>Minion Prince</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/angry-jelly.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Angry Jelly
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Barbarian King</li>
                      <li>Grand Warden</li>
                      <li>Dragon Duke</li>
                      <li>Archer Queen</li>
                      <li>Minion Prince</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/sneezy.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Sneezy
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Grand Warden</li>
                      <li>Archer Queen</li>
                      <li>Minion Prince</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/unicorn.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Unicorn
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Archer Queen</li>
                      <li>Grand Warden</li>
                      <li>Barbarian King</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/diggy.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Diggy
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Royal Champion</li>
                      <li>Archer Queen</li>
                      <li>Grand Warden</li>
                      <li>Barbarian King</li>
                      <li>Minion Prince</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/electro-owl.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Electro Owl
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Grand Warden</li>
                      <li>Minion Prince</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/mighty-yak.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Mighty Yak
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Barbarian King</li>
                      <li>Archer Queen</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/lassi.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    L.A.S.S.I
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Royal Champion</li>
                      <li>Barbarian King</li>
                    </ol>
                  </td>
                </tr>
                <tr>
                  <td className="ap-def">
                    <img src="/clashofclans/coctools/units/poison-lizard.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
                    Poison Lizard
                  </td>
                  <td>
                    <ol className="ap-pet-ranking">
                      <li>Grand Warden</li>
                      <li>Barbarian King</li>
                      <li>Archer Queen</li>
                      <li>Royal Champion</li>
                    </ol>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Frosty works with any hero, so its list covers all six. For a Warden charge, Greedy Raven comes first and Sneezy is the second option.</p>
          <h2 id="th14" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/14.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
            Town Hall 14: Max Unicorn, Skip the Rest
          </h2>
          <p>The Pet House opens at Town Hall 14 with four pets. Max Unicorn and leave the other three at the level they unlock at.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/unicorn.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Unicorn
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/electro-owl.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Electro Owl
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/lassi.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              L.A.S.S.I
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/mighty-yak.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Mighty Yak
            </span>
          </div>
          <p>Unicorn is the only one that earns its Dark Elixir: it helps a hero stay alive, and it stays useful at Town Hall 15. Electro Owl, L.A.S.S.I and Mighty Yak get replaced by the Town Hall 15 pets, so every level you buy them is Dark Elixir your heroes could have used.</p>
          <div className="ap-note">
            <b>Pro tip</b>
            {' '}
            <p>Max Unicorn, skip the other three, and move to Town Hall 15. The gap between Town Hall 14 and 15 is the biggest power spike in the game.</p>
          </div>
          <p>If you plan to stay at Town Hall 14 for a long time, you can upgrade a few of the others, but it is not recommended. Moving up to Town Hall 15 makes your attacks far stronger than any Town Hall 14 pet upgrade.</p>
          <p>Completion players who max everything before moving up can level the rest in this order: Electro Owl → Mighty Yak → L.A.S.S.I.</p>
          <h2 id="th15" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/15.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
            Town Hall 15: Phoenix, Then Frosty
          </h2>
          <p>Town Hall 15 adds four pets, and this is where your pet upgrades start. Upgrade Phoenix first. It keeps a hero in the fight after a hit that would have taken it out, which helps almost every army.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/phoenix.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Phoenix
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/frosty.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Frosty
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/diggy.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Diggy
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/poison-lizard.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Poison Lizard
            </span>
          </div>
          {/* SHOT: a hero surviving a lethal hit thanks to Phoenix, caught at the moment Phoenix saves it */}
          <figure className="ap-fig">
            <img src="/clashofclans/articles/placeholder-aqueen.webp" width="1600" height="1000" alt="Phoenix saving a hero from a lethal hit during an attack" loading="lazy" decoding="async" />
            <figcaption>Phoenix keeps a hero fighting after a hit that would have ended its run.</figcaption>
          </figure>
          <p>Frosty comes next, and it is the upgrade most players miss. It works with any hero, and in a funnel it lets that hero clear one side of the base before your main army goes in.</p>
          {/* SHOT: a funneling attack where Frosty supports a hero clearing one side of the base */}
          <figure className="ap-fig">
            <img src="/clashofclans/articles/placeholder-aqueen.webp" width="1600" height="1000" alt="A hero with Frosty clearing one side of the base as a funnel" loading="lazy" decoding="async" />
            <figcaption>With Frosty, a hero can clear a side of the base with less support from the main army.</figcaption>
          </figure>
          <p>Diggy comes after Frosty, as situational support for a ground hero. Leave Poison Lizard for last.</p>
          <h2 id="th16" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/16.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
            Town Hall 16: Spirit Fox First
          </h2>
          <p>Spirit Fox unlocks here and goes straight to the top of your list. Its invisibility protects a hero through the most dangerous part of the base. With Phoenix from Town Hall 15, you now have both S-tier pets.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/spirit-fox.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Spirit Fox
            </span>
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/angry-jelly.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Angry Jelly
            </span>
          </div>
          <p>Upgrade Angry Jelly next. For about 30 seconds, it makes its hero target only defenses and ignore everything else.</p>
          {/* SHOT: a hero turning invisible with Spirit Fox while passing a high-damage defense (Inferno Tower or Scattershot) */}
          <figure className="ap-fig">
            <img src="/clashofclans/articles/placeholder-aqueen.webp" width="1600" height="1000" alt="A hero turning invisible with Spirit Fox next to a high-damage defense" loading="lazy" decoding="async" />
            <figcaption>Spirit Fox's invisibility gets a hero past the defenses most likely to take it down.</figcaption>
          </figure>
          <h2 id="th17" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/17.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
            Town Hall 17: Sneezy, With One Catch
          </h2>
          <p>Sneezy is still a good pet, but it has one big downside. When its Boogers walk into the Clan Castle's range, they trigger it, and the Clan Castle troops come out early, often straight into your hero.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/sneezy.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Sneezy
            </span>
          </div>
          <p>Sneezy's Boogers also no longer trigger traps, which removes one reason to pair her with a Warden charge. Sneezy still works on a Warden charge at Town Hall 17, but once Greedy Raven unlocks at Town Hall 18, the Raven takes over as the first pick.</p>
          {/* SHOT: Sneezy's Boogers drawing Clan Castle troops out toward a hero, with the Clan Castle troops circled in red */}
          <figure className="ap-fig">
            <img src="/clashofclans/articles/placeholder-aqueen.webp" width="1600" height="1000" alt="Sneezy's Boogers triggering the Clan Castle and pulling its troops toward a hero" loading="lazy" decoding="async" />
            <figcaption>When Sneezy's Boogers enter the Clan Castle's range, its troops come out early.</figcaption>
          </figure>
          <h2 id="th18" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/18.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
            Town Hall 18: Greedy Raven for Charges
          </h2>
          <p>Greedy Raven is the pet for Warden and Queen charges. It clears trash buildings fast, high-hitpoint storages included, so the charge moves through the edge of the base noticeably faster.</p>
          <div className="ap-chips">
            <span className="ap-chip">
              <img src="/clashofclans/coctools/units/greedy-raven.webp" alt="" width="36" height="36" loading="lazy" decoding="async" />
              Greedy Raven
            </span>
          </div>
          <p>On a Warden charge, pick Greedy Raven first and keep Sneezy as the second option. The Raven clears the route without triggering the Clan Castle early.</p>
          {/* SHOT: a Warden charge using Greedy Raven while it clears a high-hitpoint storage */}
          <figure className="ap-fig">
            <img src="/clashofclans/articles/placeholder-aqueen.webp" width="1600" height="1000" alt="Greedy Raven clearing a storage during a Warden charge" loading="lazy" decoding="async" />
            <figcaption>Greedy Raven speeds up Warden and Queen charges by clearing edge buildings quickly.</figcaption>
          </figure>
          <h2 id="mistakes">Pet Upgrade Mistakes to Avoid</h2>
          <ul>
            <li>
              <strong>Upgrading every Town Hall 14 pet.</strong>
              {' '}Max Unicorn only. The Town Hall 15 pets replace the other three, so that Dark Elixir belongs to your heroes.
            </li>
            <li>
              <strong>Staying at Town Hall 14 too long.</strong>
              {' '}The jump to Town Hall 15 is the biggest power spike in the game. Move up instead of leveling Town Hall 14 pets.
            </li>
            <li>
              <strong>Treating the tier list as your upgrade order.</strong>
              {' '}The tiers assume every pet is unlocked. Start with the best pet your Town Hall has.
            </li>
            <li>
              <strong>Maxing every pet by default.</strong>
              {' '}The attacks you actually run decide where Dark Elixir goes.
            </li>
            <li>
              <strong>Ignoring Frosty.</strong>
              {' '}It is S tier, it works with any hero, and most players never upgrade it.
            </li>
            <li>
              <strong>Picking Sneezy over Greedy Raven for a Warden charge.</strong>
              {' '}Sneezy's Boogers trigger the Clan Castle when they enter its range. The Raven doesn't.
            </li>
            <li>
              <strong>Leaving Greedy Raven out of charge armies.</strong>
              {' '}It clears trash buildings and storages quickly for Warden and Queen charges.
            </li>
            <li>
              <strong>Upgrading Poison Lizard ahead of useful pets.</strong>
              {' '}It is the lowest priority of all 12.
            </li>
          </ul>
          <h2 id="faq">FAQ</h2>
          <h3>Which pet should I upgrade first in Clash of Clans?</h3>
          <p>It depends on your Town Hall. At TH14, max Unicorn and skip the other three, because the TH15 pets replace them. At TH15, upgrade Phoenix and then Frosty. At TH16, add Spirit Fox.</p>
          <h3>Is Frosty worth upgrading in Clash of Clans?</h3>
          <p>Yes. Frosty is S tier and one of the most underrated pets in the game. It works with any hero, and in a funnel or distraction it makes a single hero more independent. Upgrade it right after Phoenix.</p>
          <h3>Should I use Sneezy or Greedy Raven for a Warden charge?</h3>
          <p>Greedy Raven first, Sneezy second. Sneezy's Boogers trigger the Clan Castle when they walk into its range, pulling its troops toward the Warden. They also no longer trigger traps, which removes one reason to pair her with a Warden charge.</p>
          <div className="art-next" data-article="upgrade-order" data-label="Read next" />
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            {' '}
            <ul>
              <li>
                <strong>The real secret:</strong>
                {' '}Frosty is underrated. It is S tier, works with any hero, and deserves an upgrade right after Phoenix.
              </li>
              <li>At Town Hall 14, max Unicorn only. The Town Hall 15 pets replace the other three, so move up instead: TH14 to TH15 is the biggest power spike in the game.</li>
              <li>Pet upgrades start at TH15: Phoenix → Frosty → Diggy → Poison Lizard. Add Spirit Fox at TH16.</li>
              <li>S tier: Phoenix, Spirit Fox and Frosty.</li>
              <li>Greedy Raven is the first pick for Warden and Queen charges at TH18.</li>
              <li>Sneezy is only the second pick for Warden charges: its Boogers trigger the Clan Castle when they enter its range.</li>
              <li>Poison Lizard is the lowest priority of all 12.</li>
            </ul>
          </div>
          <p>A maxed Pet House looks good on your profile. A well-chosen pet wins the attack.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Clash of Clans</h2>
          <div className="ap-more-list">
            <a href="/coc/tools/army-maker">
              <img src="/clashofclans/coctools/army-camp.webp" alt="" loading="lazy" />
              Army Maker
              <span>Build an army and share it as a link.</span>
            </a>
            {' '}
            <a href="/coc/town-hall-18/army">
              <img src="/icons/coc-nav/barracks-th18.webp" alt="" loading="lazy" />
              TH18 army compositions
              <span>Browse armies for Town Hall 18.</span>
            </a>
            {' '}
            <a href="/coc/town-hall-18/layouts">
              <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" />
              TH18 base layouts
              <span>Copy a tested base straight into the game.</span>
            </a>
          </div>
        </aside>
      </article>
    </>
  );
}
