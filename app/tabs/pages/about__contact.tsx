// /about/contact: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.

export function Body() {
  return (
    <>
      <main className="ab">
        <header className="ab-hero">
          <p className="ab-kicker">Contact</p>
          <h1 className="pg-title">Talk to us</h1>
          <p className="ab-lead">Questions, bug reports, business or a takedown request: here is the fastest way to reach us for each one.</p>
          <div className="ab-meta">
            <span className="ab-pill">
              Email:{' '}
              <b>wildparchrome@gmail.com</b>
            </span>
          </div>
        </header>
        <div className="ab-grid">
          <div className="ab-doc">
            <section className="ab-sec" id="ways" aria-labelledby="ways-h">
              <h2 id="ways-h">
                <span className="ab-num" aria-hidden="true">01</span>
                Pick the right door
              </h2>
              <div className="ab-tiles">
                <a className="ab-tile" href="mailto:wildparchrome@gmail.com">
                  <span className="ab-ico">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                      <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
                    </svg>
                  </span>
                  <b>Email</b>
                  <span>Business, partnerships, press and data requests. Anything that needs a proper reply.</span>
                  <em>wildparchrome@gmail.com</em>
                </a>
                {' '}
                <a className="ab-tile" href="https://discord.gg/rfntEJ5w" target="_blank" rel="noopener">
                  <span className="ab-ico">
                    <svg className="ab-fill" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                    </svg>
                  </span>
                  <b>Discord</b>
                  <span>Quick questions, ideas, and talking with other players.</span>
                  <em>Join the server</em>
                </a>
                {' '}
                <a className="ab-tile" href="#feedback">
                  <span className="ab-ico">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5h-2.5z" />
                      <path d="M8.5 9.5h7M8.5 12.5h4" />
                    </svg>
                  </span>
                  <b>Feedback form</b>
                  <span>Bug reports, wrong numbers and requests for new tools or guides.</span>
                  <em>Open the form</em>
                </a>
                {' '}
                <a className="ab-tile" href="/about/dmca">
                  <span className="ab-ico">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M14.6 9.7a3.3 3.3 0 1 0 0 4.6" />
                    </svg>
                  </span>
                  <b>Copyright</b>
                  <span>You own something on Parchrome and want it removed.</span>
                  <em>DMCA policy</em>
                </a>
              </div>
            </section>
            <section className="ab-sec" id="email" aria-labelledby="email-h">
              <h2 id="email-h">
                <span className="ab-num" aria-hidden="true">02</span>
                Email us
              </h2>
              <p>
                Write to us any time. Put what it is about in the subject line (for example{' '}
                <strong>Bug</strong>
                ,{' '}
                <strong>Business</strong>
                {' '}or{' '}
                <strong>Data request</strong>
                ) so it gets to the right pile quickly.
              </p>
              <div className="ab-copy">
                <span className="ab-copy-field">wildparchrome@gmail.com</span>
                {' '}
                <button type="button" className="ab-key" data-copy="wildparchrome@gmail.com">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
                    <path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
                  </svg>
                  <span>Copy</span>
                </button>
              </div>
              <div className="ab-keys">
                <a className="ab-key ab-key--red" href="mailto:wildparchrome@gmail.com">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                    <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
                  </svg>
                  <span>Write an email</span>
                </a>
              </div>
            </section>
            <section className="ab-sec" id="which" aria-labelledby="which-h">
              <h2 id="which-h">
                <span className="ab-num" aria-hidden="true">03</span>
                Which one should I use?
              </h2>
              <div className="ab-table-wrap">
                <table className="ab-table">
                  <thead>
                    <tr>
                      <th scope="col">If you want to</th>
                      <th scope="col">Best way</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Report something wrong or broken on a page</td>
                      <td data-th="Best way">Feedback form below. Paste the page link in your message so we know where to look.</td>
                    </tr>
                    <tr>
                      <td>Ask for a tool, layout or article</td>
                      <td data-th="Best way">Feedback form (pick Suggestion) or Discord</td>
                    </tr>
                    <tr>
                      <td>Talk business, a partnership or press</td>
                      <td data-th="Best way">Email</td>
                    </tr>
                    <tr>
                      <td>Get a copy of your data, or have it deleted</td>
                      <td data-th="Best way">Email, with the email address or in-game name you used</td>
                    </tr>
                    <tr>
                      <td>Have your copyrighted work removed</td>
                      <td data-th="Best way">
                        The{' '}
                        <a href="/about/dmca">DMCA page</a>
                        {' '}lists what to send, then email us
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <section className="ab-sec" id="feedback" aria-labelledby="feedback-h">
              <h2 id="feedback-h">
                <span className="ab-num" aria-hidden="true">04</span>
                Send feedback
              </h2>
              <p>
                Goes straight to us. Your email or in-game name is required so we can follow up; see the{' '}
                <a href="/about/privacy">Privacy Policy</a>
                {' '}for what is stored.
              </p>
              <div data-feedback="" />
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
