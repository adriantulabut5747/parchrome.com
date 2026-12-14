// /about/terms: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <main className="ab">
        <header className="ab-hero">
          <p className="ab-kicker">Legal</p>
          <h1 className="pg-title">Terms of Service</h1>
          <p className="ab-lead">The rules for using Parchrome, in plain words. The short version: it's a free fan site, use it fairly, and remember the games belong to their owners.</p>
          <div className="ab-meta">
            <span className="ab-pill">
              Last updated{' '}
              <b>November 2, 2026</b>
            </span>
            <span className="ab-pill">12 sections</span>
          </div>
        </header>
        <div className="ab-grid">
          <div className="ab-doc">
            <section className="ab-sec" id="scope" aria-labelledby="scope-h">
              <h2 id="scope-h">
                <span className="ab-num" aria-hidden="true">01</span>
                Who we are and what this covers
              </h2>
              <p>Parchrome ("we", "us") is a free, independent fan site about video games, at parchrome.netlify.app. These terms cover your use of the site: its pages, tools, player lookups and forms. By using Parchrome you agree to them. If you don't agree, please don't use the site.</p>
            </section>
            <section className="ab-sec" id="fan" aria-labelledby="fan-h">
              <h2 id="fan-h">
                <span className="ab-num" aria-hidden="true">02</span>
                An unofficial fan site
              </h2>
              <p>Parchrome is not affiliated with, endorsed by or sponsored by Supercell, Riot Games, HoYoverse, Activision, Mojang, Microsoft, Bandai Namco or any other company whose games appear here. Game names, logos, art and other trademarks belong to their owners and are used to identify the games and items we write about.</p>
              <ul>
                <li>
                  Clash of Clans and Clash Royale content is unofficial and not endorsed by Supercell. For more information see{' '}
                  <a href="https://www.supercell.com/fan-content-policy" target="_blank" rel="noopener">Supercell's Fan Content Policy</a>
                  .
                </li>
                <li>Parchrome isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.</li>
                <li>NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.</li>
              </ul>
            </section>
            <section className="ab-sec" id="use" aria-labelledby="use-h">
              <h2 id="use-h">
                <span className="ab-num" aria-hidden="true">03</span>
                Using Parchrome
              </h2>
              <p>The site is free and needs no account. You may use it for your own, non-commercial purposes: reading guides, copying base layouts into your game, using the tools and looking up players. You must be old enough to use the games' own services where you live.</p>
            </section>
            <section className="ab-sec" id="lookups" aria-labelledby="lookups-h">
              <h2 id="lookups-h">
                <span className="ab-num" aria-hidden="true">04</span>
                Player lookups and live data
              </h2>
              <p>
                Player, clan and match data comes from third-party services (listed on our{' '}
                <a href="/about/">About page</a>
                ). We show it as we receive it. It can be delayed, incomplete or unavailable, and we don't control it. Only look up public game identifiers (tags, Riot IDs, UIDs, usernames); don't use the lookups to harass anyone.
              </p>
            </section>
            <section className="ab-sec" id="content" aria-labelledby="content-h">
              <h2 id="content-h">
                <span className="ab-num" aria-hidden="true">05</span>
                Guides, tier lists and tools
              </h2>
              <p>Guides, tier lists, armies and layouts are our research and opinion at the time of writing. Games get patched, so some of it will go out of date. Calculators and simulators are estimates and not the game itself. Nothing here is guaranteed to be accurate, and you use it at your own risk.</p>
            </section>
            <section className="ab-sec" id="links" aria-labelledby="links-h">
              <h2 id="links-h">
                <span className="ab-num" aria-hidden="true">06</span>
                Links to other sites
              </h2>
              <p>Many pages link to sites and tools we don't own or control. We try to vet what we list but can't promise anything about their accuracy, safety or availability. Their own terms and privacy policies apply once you leave Parchrome.</p>
              <p>These terms cover Parchrome itself. They don't give any legal protection for using an outside site, including any that hosts or shares copyrighted material without permission. If you visit those sites, you do so under whatever rules already apply to them.</p>
            </section>
            <section className="ab-sec" id="submissions" aria-labelledby="submissions-h">
              <h2 id="submissions-h">
                <span className="ab-num" aria-hidden="true">07</span>
                Feedback and submissions
              </h2>
              <p>When you send feedback, a bug report, a suggestion or a website through our forms, you allow us to store, read and act on it, for example to fix a bug or publish a guide that answers your question. Only send things you have the right to share, and nothing illegal, abusive or spam.</p>
            </section>
            <section className="ab-sec" id="rules" aria-labelledby="rules-h">
              <h2 id="rules-h">
                <span className="ab-num" aria-hidden="true">08</span>
                What not to do
              </h2>
              <p>Please don't:</p>
              <ul>
                <li>Try to disrupt, overload or break into the site, its servers or its databases;</li>
                <li>Call our lookup servers from your own apps or scripts, or send them automated traffic;</li>
                <li>Copy or republish our pages, layouts or articles in bulk, or present them as your own;</li>
                <li>Send false, abusive or malicious content through any form;</li>
                <li>Use the site in any way that breaks the law.</li>
              </ul>
            </section>
            <section className="ab-sec" id="ours" aria-labelledby="ours-h">
              <h2 id="ours-h">
                <span className="ab-num" aria-hidden="true">09</span>
                Our content
              </h2>
              <p>The text, layouts, design and code of Parchrome are ours, except game assets and third-party data, which belong to their owners. Sharing links to our pages is always welcome. Quoting a small part with a link back is fine; copying whole pages is not.</p>
            </section>
            <section className="ab-sec" id="warranty" aria-labelledby="warranty-h">
              <h2 id="warranty-h">
                <span className="ab-num" aria-hidden="true">10</span>
                No warranty, limited liability
              </h2>
              <p>Parchrome is provided "as is" and "as available", without warranties of any kind. We don't promise the site will be error-free, always online or secure. To the fullest extent the law allows, we aren't liable for any loss or damage that comes from using the site or relying on what it says.</p>
            </section>
            <section className="ab-sec" id="changes" aria-labelledby="changes-h">
              <h2 id="changes-h">
                <span className="ab-num" aria-hidden="true">11</span>
                Changes to these terms
              </h2>
              <p>We may update these terms as the site changes. The date at the top of this page shows the latest version. Using Parchrome after an update means you accept the new terms.</p>
            </section>
            <section className="ab-sec" id="contact" aria-labelledby="contact-h">
              <h2 id="contact-h">
                <span className="ab-num" aria-hidden="true">12</span>
                Contact
              </h2>
              <p>
                Questions about these terms? Email{' '}
                <a href="mailto:wildparchrome@gmail.com">wildparchrome@gmail.com</a>
                {' '}or ask on our{' '}
                <a href="https://discord.gg/rfntEJ5w" target="_blank" rel="noopener">Discord</a>
                .
              </p>
            </section>
          </div>
          <aside className="ab-side">
            <nav className="ab-card ab-toc" aria-labelledby="abTocHead">
              <h2 id="abTocHead">On this page</h2>
              <ol>
                <li>
                  <a href="#scope">Who we are and what this covers</a>
                </li>
                <li>
                  <a href="#fan">An unofficial fan site</a>
                </li>
                <li>
                  <a href="#use">Using Parchrome</a>
                </li>
                <li>
                  <a href="#lookups">Player lookups and live data</a>
                </li>
                <li>
                  <a href="#content">Guides, tier lists and tools</a>
                </li>
                <li>
                  <a href="#links">Links to other sites</a>
                </li>
                <li>
                  <a href="#submissions">Feedback and submissions</a>
                </li>
                <li>
                  <a href="#rules">What not to do</a>
                </li>
                <li>
                  <a href="#ours">Our content</a>
                </li>
                <li>
                  <a href="#warranty">No warranty, limited liability</a>
                </li>
                <li>
                  <a href="#changes">Changes to these terms</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ol>
            </nav>
            <section className="ab-card" aria-labelledby="abHelpHead">
              <h2 id="abHelpHead">Need a hand?</h2>
              <p>Something wrong on a page, or a question about this one? Reach us here.</p>
              <div className="ab-keys">
                <a className="ab-key ab-key--red" href="mailto:wildparchrome@gmail.com">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                    <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
                  </svg>
                  <span>Email us</span>
                </a>
                {' '}
                <a className="ab-key" href="https://discord.gg/rfntEJ5w" target="_blank" rel="noopener">
                  <svg className="ab-fill" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                  </svg>
                  <span>Join the Discord</span>
                </a>
                {' '}
                <a className="ab-key" href="/about/contact#feedback">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5h-2.5z" />
                    <path d="M8.5 9.5h7M8.5 12.5h4" />
                  </svg>
                  <span>Send feedback</span>
                </a>
              </div>
            </section>
          </aside>
        </div>
      </main>
      {/* Built by 11layout.js "SITE FOOTER" from 11footer.json + sidebar.json. */}
    </>
  );
}
