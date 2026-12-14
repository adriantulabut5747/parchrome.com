// /articles/coc/best-layouts: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <article className="ap">
        <div className="ap-banner">
          <img src="/clashofclans/articles/best-layouts/banner.webp" width="1920" height="1080" alt="50 wars, not one lost: a war log of 50 wins behind a Town Hall 13 war base" decoding="async" fetchPriority="high" />
          <span className="ap-tag">Guide</span>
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
            <h1>The War Bases Behind a 50-Win Streak</h1>
            <p className="ap-read">4 min read · Updated for 2026</p>
          </div>
        </header>
        <details className="ap-toc" id="apToc">
          <summary>Table of contents</summary>
          <div className="ap-toc-label">Table of contents</div>
          <ol>
            <li>
              <a href="#th9">Town Hall 9 Layout</a>
            </li>
            <li>
              <a href="#th10">Town Hall 10 Layout</a>
            </li>
            <li>
              <a href="#th11">Town Hall 11 Layout</a>
            </li>
            <li>
              <a href="#th12">Town Hall 12 Layout</a>
            </li>
            <li>
              <a href="#th13">Town Hall 13 Layout</a>
            </li>
            <li>
              <a href="#th14">Town Hall 14 Layout</a>
            </li>
            <li>
              <a href="#th15">Town Hall 15 Layout</a>
            </li>
            <li>
              <a href="#th16">Town Hall 16 Layout</a>
            </li>
            <li>
              <a href="#th17">Town Hall 17 Layout</a>
            </li>
            <li>
              <a href="#th18">Town Hall 18 Layout</a>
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
          <p>These are the war bases behind a 50-win streak. Each one is built to stop the third star, the one that decides the war. Find your Town Hall, read why the base holds, then tap Copy Layout on its picture to open it in Clash of Clans.</p>
          <nav className="ap-thpick" aria-label="Jump to a Town Hall">
            <ul>
              <li>
                <a href="#th9">
                  <img src="/clashofclans/buildings/town-hall/9.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH9
                </a>
              </li>
              <li>
                <a href="#th10">
                  <img src="/clashofclans/buildings/town-hall/10.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH10
                </a>
              </li>
              <li>
                <a href="#th11">
                  <img src="/clashofclans/buildings/town-hall/11.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH11
                </a>
              </li>
              <li>
                <a href="#th12">
                  <img src="/clashofclans/buildings/town-hall/12.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH12
                </a>
              </li>
              <li>
                <a href="#th13">
                  <img src="/clashofclans/buildings/town-hall/13.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH13
                </a>
              </li>
              <li className="is-soon">
                <a href="#th14">
                  <img src="/clashofclans/buildings/town-hall/14.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH14
                </a>
              </li>
              <li className="is-soon">
                <a href="#th15">
                  <img src="/clashofclans/buildings/town-hall/15.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH15
                </a>
              </li>
              <li className="is-soon">
                <a href="#th16">
                  <img src="/clashofclans/buildings/town-hall/16.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH16
                </a>
              </li>
              <li className="is-soon">
                <a href="#th17">
                  <img src="/clashofclans/buildings/town-hall/17.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH17
                </a>
              </li>
              <li className="is-soon">
                <a href="#th18">
                  <img src="/clashofclans/buildings/town-hall/18.webp" alt="" width="56" height="56" loading="lazy" decoding="async" />
                  TH18
                </a>
              </li>
            </ul>
          </nav>
          {/* A BASE (copy for each Town Hall; NN = Town Hall, N = the base's "id" in thNN-layouts.json; image + link = that JSON entry's):
        <figure class="ap-fig ap-fig-base">
          <div class="ap-fig-frame"><img src="/clashofclans/home/thNN-N_watermarked.webp" width="1000" height="563" alt="What the base shows" loading="lazy" decoding="async"><a class="ap-fig-link" href="https://link.clashofclans.com/en/?action=OpenLayout&amp;id=…" target="_blank" rel="noopener">Copy Layout<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h9" /></svg></a></div>
          <figcaption>Clan Castle: 1 Electro Titan and 3 Archers.</figcaption>
        </figure>
        <ul><li><strong>Bold hook.</strong> One or two plain sentences.</li></ul>
        */}
          <h2 id="th9" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/9.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 9 Layout
          </h2>
          <figure className="ap-fig ap-fig-base">
            <div className="ap-fig-frame">
              <img src="/clashofclans/home/th9-4_watermarked.webp" width="1000" height="563" alt="Town Hall 9 war base with the Town Hall in a corner and Tesla Towers hidden in the core beside the Clan Castle" loading="lazy" decoding="async" />
              <a className="ap-fig-link" href="https://link.clashofclans.com/en/?action=OpenLayout&id=TH9%3AHV%3AAAAABwAAAALqY281BR_DCwXg-zp4mAr2" target="_blank" rel="noopener">
                Copy Layout
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a1 1 0 0 1 1-1h9" />
                </svg>
              </a>
            </div>
            <figcaption>Clan Castle: 1 Furnace and 12 Archers.</figcaption>
          </figure>
          <ul>
            <li>
              <strong>Hidden Teslas in the core.</strong>
              {' '}Tesla Towers wait in the middle, right beside the Clan Castle. The attack reaches the core, the Teslas appear, and a Furnace with 12 Archers floods out at the same moment.
            </li>
            <li>
              <strong>The Town Hall is bait.</strong>
              {' '}This is an anti-3-star war base, so the Town Hall sits in a corner as a trash building. Giving up its star costs nothing. Giving up the third star costs the war.
            </li>
            <li>
              <strong>No cheap air attack.</strong>
              {' '}Every Air Sweeper covers an air approach, and the four Air Defenses are spread far apart, so Lightning and Zap spells get almost no value on them.
            </li>
          </ul>
          <h2 id="th10" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/10.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 10 Layout
          </h2>
          <figure className="ap-fig ap-fig-base">
            <div className="ap-fig-frame">
              <img src="/clashofclans/home/th10-4_watermarked.webp" width="1000" height="563" alt="Town Hall 10 war base with two single-target Inferno Towers under Air Sweepers and the Town Hall on the corner edge" loading="lazy" decoding="async" />
              <a className="ap-fig-link" href="https://link.clashofclans.com/en/?action=OpenLayout&id=TH10%3AHV%3AAAAAWgAAAAHfwEzAxAAJtcFYimb5BnDm" target="_blank" rel="noopener">
                Copy Layout
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a1 1 0 0 1 1-1h9" />
                </svg>
              </a>
            </div>
            <figcaption>Clan Castle: 1 Electro Titan and 3 Archers.</figcaption>
          </figure>
          <ul>
            <li>
              <strong>Single-target Infernos, on purpose.</strong>
              {' '}Most TH10 war attacks are Dragons, and multi-target Infernos barely slow them down. Single-target Infernos burn through Dragons and, more importantly, heroes.
            </li>
            <li>
              <strong>A corner Town Hall that breaks siege machines.</strong>
              {' '}Log Launchers and Wall Wreckers drive straight for the Town Hall. With the Town Hall on the corner edge, they head away from the core and open very few walls.
            </li>
            <li>
              <strong>Both Infernos sit under Air Sweepers.</strong>
              {' '}Each Inferno Tower has an Air Sweeper covering it, so flying troops struggle to reach either one.
            </li>
            <li>
              <strong>The Clan Castle sits between the Infernos.</strong>
              {' '}Its troops pull the attack in and tank while both Infernos fire freely. The Archer Queen guards the bottom Inferno.
            </li>
            <li>
              <strong>No way in for a Queen Charge.</strong>
              {' '}The pathing gives a Queen Charge no clean route to either Inferno Tower. Both are very hard to reach.
            </li>
          </ul>
          <h2 id="th11" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/11.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 11 Layout
          </h2>
          <figure className="ap-fig ap-fig-base">
            <div className="ap-fig-frame">
              <img src="/clashofclans/home/th11-2_watermarked.webp" width="1000" height="563" alt="Town Hall 11 war base with multi-target Inferno Towers, spread-out core defenses and the Town Hall in a corner" loading="lazy" decoding="async" />
              <a className="ap-fig-link" href="https://link.clashofclans.com/en/?action=OpenLayout&id=TH11%3AHV%3AAAAACwAAAAK2m-wU83PZVf_TryzUC1CC" target="_blank" rel="noopener">
                Copy Layout
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a1 1 0 0 1 1-1h9" />
                </svg>
              </a>
            </div>
            <figcaption>Clan Castle: 1 Electro Titan and 3 Archers.</figcaption>
          </figure>
          <ul>
            <li>
              <strong>Multi-target Infernos this time.</strong>
              {' '}At TH11 the multi-target Infernos deal enough damage to earn their place, so this base switches them on.
            </li>
            <li>
              <strong>A corner Town Hall that breaks siege machines.</strong>
              {' '}A Log Launcher rolls toward the Town Hall. With the Town Hall in a corner, the Log misses the center and breaks very few walls. Angle it at the one weak spot and it runs into the defenses aimed right at it.
            </li>
            <li>
              <strong>Every key defense fights alone.</strong>
              {' '}Core defenses and heroes are spread out evenly, so each one holds its own fight instead of falling in a chain.
            </li>
            <li>
              <strong>Minion Prince on Inferno duty.</strong>
              {' '}He guards an Inferno Tower and adds both single-target and splash damage.
            </li>
            <li>
              <strong>An Electro Titan in the Clan Castle.</strong>
              {' '}She is extremely tanky, and her splash shreds low-hitpoint troops: Hogs, Miners, Balloons and, above all, Witches, the most popular attack at TH11.
            </li>
          </ul>
          <h2 id="th12" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/12.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 12 Layout
          </h2>
          <figure className="ap-fig ap-fig-base">
            <div className="ap-fig-frame">
              <img src="/clashofclans/home/th12-3_watermarked.webp" width="1000" height="563" alt="Town Hall 12 war base with no central core, each key defense in its own compartment" loading="lazy" decoding="async" />
              <a className="ap-fig-link" href="https://link.clashofclans.com/en/?action=OpenLayout&id=TH12%3AWB%3AAAAACwAAAALC0w1xbsVWARSieBQySgxL" target="_blank" rel="noopener">
                Copy Layout
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a1 1 0 0 1 1-1h9" />
                </svg>
              </a>
            </div>
            <figcaption>Clan Castle: 1 Super Dragon.</figcaption>
          </figure>
          <ul>
            <li>
              <strong>No core to aim at.</strong>
              {' '}There is no center to the base, so there is no straight path through it.
            </li>
            <li>
              <strong>Every key defense has its own compartment.</strong>
              {' '}Each one is guarded by heroes and traps, so the attack has to take them one compartment at a time.
            </li>
            <li>
              <strong>Dead zones break the funnel.</strong>
              {' '}Building a funnel here is very hard. Troops wander into the dead zones, and the attacker’s plan falls apart.
            </li>
          </ul>
          <h2 id="th13" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/13.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 13 Layout
          </h2>
          <figure className="ap-fig ap-fig-base">
            <div className="ap-fig-frame">
              <img src="/clashofclans/home/th13-3_watermarked.webp" width="1000" height="563" alt="Town Hall 13 war base with three Inferno Towers around the Clan Castle and a Tornado Trap between the Town Hall and the single-target Inferno" loading="lazy" decoding="async" />
              <a className="ap-fig-link" href="https://link.clashofclans.com/en/?action=OpenLayout&id=TH13%3AHV%3AAAAAQQAAAAI6J9-sBzuEoX_f66CTI7tJ" target="_blank" rel="noopener">
                Copy Layout
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a1 1 0 0 1 1-1h9" />
                </svg>
              </a>
            </div>
            <figcaption>Clan Castle: 3 Ice Golems.</figcaption>
          </figure>
          <ul>
            <li>
              <strong>Three Infernos around the Clan Castle.</strong>
              {' '}Both multi-target Infernos cover one side. The other side gets the Town Hall and a single-target Inferno, so every side has both splash and single-target damage.
            </li>
            <li>
              <strong>The Town Hall is the start of a trap.</strong>
              {' '}When the Town Hall falls, its blast damages and slows every troop around it. Their next target is the single-target Inferno.
            </li>
            <li>
              <strong>Then the trap closes.</strong>
              {' '}A Tornado Trap guards that Inferno, and the Ice Golems from the Clan Castle freeze whatever it pulls in. Slowed, pulled together and frozen, the troops melt.
            </li>
          </ul>
          <h2 id="th14" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/14.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 14 Layout
          </h2>
          <p>The Town Hall 14 base is coming soon.</p>
          <h2 id="th15" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/15.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 15 Layout
          </h2>
          <p>The Town Hall 15 base is coming soon.</p>
          <h2 id="th16" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/16.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 16 Layout
          </h2>
          <p>The Town Hall 16 base is coming soon.</p>
          <h2 id="th17" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/17.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 17 Layout
          </h2>
          <p>The Town Hall 17 base is coming soon.</p>
          <h2 id="th18" className="ap-th-h">
            <img src="/clashofclans/buildings/town-hall/18.webp" alt="" width="40" height="40" loading="lazy" />
            Town Hall 18 Layout
          </h2>
          <p>The Town Hall 18 base is coming soon.</p>
          <h2 id="faq">FAQ</h2>
          <h3>How do I copy a Clash of Clans base layout?</h3>
          <p>Tap Copy Layout on the base’s picture. Clash of Clans opens with the layout on screen; tap Copy and pick a layout slot. The link only works at the same Town Hall level as the base.</p>
          <h3>What Clan Castle troops should I use for a war base?</h3>
          <p>It depends on the base. A tanky troop with splash damage, like the Electro Titan, ruins most TH10 and TH11 attacks. Each base on this page names the Clan Castle that suits it under its picture.</p>
          <h3>Which Town Hall levels have a base here?</h3>
          <p>Town Hall 9 to Town Hall 13 right now. The Town Hall 14 to 18 bases are on the way.</p>
          <div className="ap-summary" id="summary">
            <b>Summary</b>
            <ul>
              <li>These are anti-3-star war bases: they protect the third star, not the Town Hall.</li>
              <li>A Town Hall in the corner sends Log Launchers and Wall Wreckers away from the core.</li>
              <li>TH10 runs single-target Infernos against Dragons and heroes; TH11 switches to multi-target.</li>
              <li>An Electro Titan in the Clan Castle shreds Hogs, Miners, Balloons and Witches.</li>
              <li>Spread-out Air Defenses give Lightning and Zap spells almost no value.</li>
              <li>The TH13 base turns the Town Hall’s own blast into the start of a freeze trap.</li>
              <li>A base’s copy link only works at the same Town Hall level as the base.</li>
            </ul>
          </div>
          <p>Copy the base, fill the Clan Castle, and let them waste their attack.</p>
        </div>
        <aside className="ap-more">
          <h2>More for Clash of Clans</h2>
          <div className="ap-more-list">
            <a href="/coc/town-hall-18/layouts">
              <img src="/icons/coc-nav/th18.webp" alt="" loading="lazy" />
              Town Hall layouts
              <span>More bases for every Town Hall, ready to copy.</span>
            </a>
            {' '}
            <a href="/articles/coc/base-building">
              <img src="/clashofclans/coctools/units/archer-queen.webp" alt="" loading="lazy" />
              Base Building 101
              <span>Build a base that holds in real attacks.</span>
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
