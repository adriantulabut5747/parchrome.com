// /about/support: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <main className="ab">
        <header className="ab-hero">
          <p className="ab-kicker">Support us</p>
          <h1 className="pg-title">Keep Parchrome free</h1>
          <p className="ab-lead">No ads, no paywall, no account. If a layout won you a war or a tool saved you time, here is how to help keep it that way. Most of it costs nothing.</p>
          <div className="ab-meta">
            <span className="ab-pill">Free forever</span>
            <span className="ab-pill">No ads</span>
          </div>
        </header>
        <div className="ab-grid">
          <div className="ab-doc">
            <section className="ab-sec" id="kofi" aria-labelledby="kofi-h">
              <h2 id="kofi-h">
                <span className="ab-num" aria-hidden="true">01</span>
                Ko-fi
              </h2>
              <p>Our Ko-fi page isn't set up yet. The button below goes live as soon as it is.</p>
              <div className="ab-keys">
                <a className="ab-key ab-key--red" aria-disabled="true" tabIndex={-1}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 19.5s-7.5-4.4-7.5-9.8A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.5c0 5.4-7.5 9.8-7.5 9.8z" />
                  </svg>
                  <span>Support us on Ko-fi (soon)</span>
                </a>
              </div>
            </section>
            <section className="ab-sec" id="free" aria-labelledby="free-h">
              <h2 id="free-h">
                <span className="ab-num" aria-hidden="true">02</span>
                Free ways to help
              </h2>
              <div className="ab-tiles">
                <button type="button" className="ab-tile" data-share="">
                  <span className="ab-ico">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="18" cy="5.5" r="2.5" />
                      <circle cx="6" cy="12" r="2.5" />
                      <circle cx="18" cy="18.5" r="2.5" />
                      <path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1" />
                    </svg>
                  </span>
                  <b>Share Parchrome</b>
                  <span>Send it to your clan, squad or Discord. More players means more reasons to keep building.</span>
                  <em>Share the link</em>
                </button>
                {' '}
                <a className="ab-tile" href="https://discord.gg/rfntEJ5w" target="_blank" rel="noopener">
                  <span className="ab-ico">
                    <svg className="ab-fill" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                    </svg>
                  </span>
                  <b>Join the Discord</b>
                  <span>Hang out, ask questions and hear about new tools first.</span>
                  <em>Join the server</em>
                </a>
                {' '}
                <a className="ab-tile" href="/about/contact#feedback">
                  <span className="ab-ico">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="7.5" y="8" width="9" height="12" rx="4.5" />
                      <path d="M12 12v8M4 13h3.5M16.5 13H20M5 8l2.8 2M19 8l-2.8 2M5 19l2.8-2M19 19l-2.8-2M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8" />
                    </svg>
                  </span>
                  <b>Report a mistake</b>
                  <span>A wrong number or a broken button. Fixing those keeps the whole site trustworthy.</span>
                  <em>Send a report</em>
                </a>
                {' '}
                <a className="ab-tile" href="/articles/">
                  <span className="ab-ico">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4.5 19.5l1-4L16 5a2.1 2.1 0 0 1 3 3L8.5 18.5z" />
                      <path d="M14 7l3 3" />
                    </svg>
                  </span>
                  <b>Ask for a guide</b>
                  <span>Tell us what you are stuck on and it might be the next article.</span>
                  <em>Read the articles</em>
                </a>
              </div>
            </section>
            <section className="ab-sec" id="where" aria-labelledby="where-h">
              <h2 id="where-h">
                <span className="ab-num" aria-hidden="true">03</span>
                Where support goes
              </h2>
              <p>Keeping layouts, armies and stats current after every game update, the servers that answer player lookups, and building the tools people ask for.</p>
            </section>
          </div>
          <aside className="ab-side">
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
