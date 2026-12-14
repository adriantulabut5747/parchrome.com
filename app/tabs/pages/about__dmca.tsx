// /about/dmca: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <main className="ab">
        <header className="ab-hero">
          <p className="ab-kicker">Legal</p>
          <h1 className="pg-title">DMCA and copyright</h1>
          <p className="ab-lead">You own something that appears on Parchrome without permission? Here is what to send and what happens next.</p>
          <div className="ab-meta">
            <span className="ab-pill">
              Last updated{' '}
              <b>November 2, 2026</b>
            </span>
            <span className="ab-pill">
              Notices:{' '}
              <b>wildparchrome@gmail.com</b>
            </span>
          </div>
        </header>
        <div className="ab-grid">
          <div className="ab-doc">
            <section className="ab-sec" id="what" aria-labelledby="what-h">
              <h2 id="what-h">
                <span className="ab-num" aria-hidden="true">01</span>
                What we can act on
              </h2>
              <p>Parchrome publishes its own guides, layouts and tools, and links to sites run by other people. We can remove or change anything on our own pages, including a link or listing. We can't remove material hosted on another site, so send that request to the site that hosts it as well.</p>
            </section>
            <section className="ab-sec" id="notice" aria-labelledby="notice-h">
              <h2 id="notice-h">
                <span className="ab-num" aria-hidden="true">02</span>
                How to send a notice
              </h2>
              <p>
                Email{' '}
                <a href="mailto:wildparchrome@gmail.com">wildparchrome@gmail.com</a>
                {' '}with{' '}
                <strong>DMCA notice</strong>
                {' '}in the subject line. A valid notice includes:
              </p>
              <ol>
                <li>Your physical or electronic signature (typing your full name counts);</li>
                <li>The copyrighted work you believe is being infringed;</li>
                <li>The exact Parchrome page address and, if it is a link, which link;</li>
                <li>Your name, postal address, phone number and email address;</li>
                <li>A statement that you believe in good faith the use is not authorized by the owner, its agent or the law;</li>
                <li>A statement that the information in the notice is accurate and, under penalty of perjury, that you are the owner or authorized to act for the owner.</li>
              </ol>
              <p className="ab-note">A notice missing these details may be delayed while we ask for them. Knowingly false claims can make the sender liable for damages.</p>
            </section>
            <section className="ab-sec" id="next" aria-labelledby="next-h">
              <h2 id="next-h">
                <span className="ab-num" aria-hidden="true">03</span>
                What happens next
              </h2>
              <p>We review each complete notice and remove or disable the reported material or link when the claim is valid. We may contact you if something is unclear.</p>
            </section>
            <section className="ab-sec" id="counter" aria-labelledby="counter-h">
              <h2 id="counter-h">
                <span className="ab-num" aria-hidden="true">04</span>
                Counter-notice
              </h2>
              <p>If something you sent us (for example a suggested website) was removed and you believe that was a mistake, email us with: your signature, the removed material and where it appeared, a statement under penalty of perjury that you believe it was removed by mistake, and your name, address and phone number with your consent to the jurisdiction of your local federal court (or, outside the US, any court where we may be found).</p>
            </section>
            <section className="ab-sec" id="repeat" aria-labelledby="repeat-h">
              <h2 id="repeat-h">
                <span className="ab-num" aria-hidden="true">05</span>
                Repeat infringement
              </h2>
              <p>When a listed site or resource is shown to be mainly used for infringement, we remove it from Parchrome entirely instead of dealing with it one link at a time.</p>
            </section>
            <section className="ab-sec" id="publishers" aria-labelledby="publishers-h">
              <h2 id="publishers-h">
                <span className="ab-num" aria-hidden="true">06</span>
                Game companies
              </h2>
              <p>
                If you represent a publisher whose game appears on Parchrome and want something changed or taken down, email{' '}
                <a href="mailto:wildparchrome@gmail.com">wildparchrome@gmail.com</a>
                . We are a fan site and will work with you.
              </p>
            </section>
          </div>
          <aside className="ab-side">
            <nav className="ab-card ab-toc" aria-labelledby="abTocHead">
              <h2 id="abTocHead">On this page</h2>
              <ol>
                <li>
                  <a href="#what">What we can act on</a>
                </li>
                <li>
                  <a href="#notice">How to send a notice</a>
                </li>
                <li>
                  <a href="#next">What happens next</a>
                </li>
                <li>
                  <a href="#counter">Counter-notice</a>
                </li>
                <li>
                  <a href="#repeat">Repeat infringement</a>
                </li>
                <li>
                  <a href="#publishers">Game companies</a>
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
