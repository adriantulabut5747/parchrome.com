// /genshin-impact/codes (ported from genshin-codes.js): every active code (feed `codes`), How to redeem (the
// cursor walks a drawn Paimon Menu), every expired code (feed `expired`) with a "check a code" box, and the FAQ.
import { useEffect, useRef, useState } from 'react';
import { feed as getFeed, type Code } from './core';
import { CodeRow, More, Primo } from './parts';
import { GiMain } from './skeleton';

const SHOW = 24; // expired codes shown before "Show all"
// Reward icons the mail shows, by item name (yatta item ids).
const ITEM: Record<string, string | number> = { Primogem: '/images/genshin/primogem.webp', Mora: 202, "Hero's Wit": 104003, "Adventurer's Experience": 104002, 'Mystic Enhancement Ore': 104013, 'Fine Enhancement Ore': 104012 };
const ASSET_ITEM = (id: number) => 'https://gi.yatta.moe/assets/UI/UI_ItemIcon_' + id + '.png';
const SCENES = ['menu', 'set', 'dlg', 'mail'];
const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
const STEPS: [string, string][] = [
  ['Open the Paimon Menu', 'Press Esc on PC, or tap Paimon in the top-left corner on mobile. Codes unlock at Adventure Rank 10.'],
  ['Settings, then Account', 'Tap the gear, then the Account tab on the left.'],
  ['Redeem Now, then Exchange', 'Next to Redeem Code, tap Redeem Now. Paste the code (Copy above puts it on your clipboard) and tap Exchange.'],
  ['Claim it from Mail', 'The rewards arrive in your in-game Mail, the envelope in the Paimon Menu. Claim them before the letter expires.'],
];

/** HOW TO REDEEM: the cursor walks the drawn Paimon Menu, only while it's on screen. `code` undefined = not started yet. */
function useRedeemDemo(code: Code | null | undefined, stage: React.RefObject<HTMLDivElement | null>) {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState('');
  const play = useRef<(i: number, auto: boolean) => void>(() => {});
  useEffect(() => {
    const st = stage.current;
    if (code === undefined || !st) return;
    const $ = (id: string) => document.getElementById(id)!;
    const cur = $('grCursor'), ring = $('grRing');
    const text = (code && code.code) || 'GENSHINGIFT';
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timers: number[] = [];
    let now = 0;
    let visible = false;
    const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    const move = (el: Element) => {
      const s = st.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const x = r.left - s.left + r.width / 2;
      const y = r.top - s.top + r.height / 2;
      cur.style.transform = `translate(${x}px, ${y}px)`;
      ring.style.left = x + 'px';
      ring.style.top = y + 'px';
    };
    const click = () => {
      ring.classList.remove('is-on');
      void ring.offsetWidth;
      ring.classList.add('is-on');
    };
    const go = (i: number, auto: boolean) => {
      stop();
      now = i;
      setStep(i);
      let t = i === 2 && !reduce ? '' : i >= 2 ? text : '';
      setTyped(t);
      if (reduce) return;
      if (i === 0) {
        later(300, () => move($('grGear')));
        later(1200, click);
      } else if (i === 1) {
        later(300, () => move($('grAccount')));
        later(1100, click);
        later(1500, () => move($('grRedeemNow')));
        later(2300, click);
      } else if (i === 2) {
        [...text].forEach((ch, n) => later(400 + n * 90, () => setTyped((t += ch))));
        const done = 400 + text.length * 90;
        later(done + 200, () => move($('grExchange')));
        later(done + 1000, click);
      } else {
        later(400, () => move($('grClaim')));
        later(1200, click);
      }
      if (auto) later(i === 2 ? 600 + text.length * 90 + 2200 : 3400, () => visible && go((i + 1) % 4, true));
    };
    play.current = go;
    const io = new IntersectionObserver(es => {
      visible = es[0].isIntersecting;
      if (visible) go(now, true);
      else stop();
    }, { threshold: 0.35 });
    io.observe(st);
    go(0, false);
    return () => { stop(); io.disconnect(); };
  }, [code, stage]);
  return { step, typed, play: (i: number) => play.current(i, true) };
}

export function Codes() {
  const [data, setData] = useState<{ active: Code[]; expired: Code[] } | 'failed' | null>(null);
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The month in the title, so a search result never looks stale.
    document.title = document.title.replace(/\(.*?\)/, '(' + new Date().toLocaleString('en', { month: 'long', year: 'numeric' }) + ')');
    getFeed().then(f => setData({ active: f.codes || [], expired: f.expired || [] }), err => {
      console.error('Codes failed to load:', err);
      setData('failed');
    });
  }, []);
  const ok = data && data !== 'failed' ? data : null;
  const active = ok?.active || [];
  const expired = ok?.expired || [];
  const sum = active.reduce((a, c) => a + (c.primos || 0), 0);
  const demo = useRedeemDemo(data === null ? undefined : active.find(c => c.primos) || active[0] || null, stage);
  const code = data === null ? null : active.find(c => c.primos) || active[0];
  const nq = norm(q);
  const hits = nq ? expired.filter(c => c.code.includes(nq)) : expired;
  const list = nq || all ? hits : hits.slice(0, SHOW);
  let msg: React.ReactNode = null;
  if (ok && nq) {
    if (active.some(c => c.code === nq)) msg = <><b>{nq}</b> still works: it's in Active codes above.</>;
    else if (expired.some(c => c.code === nq)) msg = <><b>{nq}</b> has expired.</>;
    else if (!hits.length) msg = <><b>{nq}</b> isn't on our list. Check the spelling, or it may be too new or never existed.</>;
  }
  const gifts = (code?.rewards || (data === null ? [] : ['Primogem ×50'])).map((r, i) => {
    const m = r.match(/^(.*?)\s*[×x]\s*([\d,]+)$/);
    if (!m || !ITEM[m[1]]) return null;
    const src = typeof ITEM[m[1]] === 'string' ? (ITEM[m[1]] as string) : ASSET_ITEM(ITEM[m[1]] as number);
    return <span key={i} className="gr-gift"><img src={src} alt="" /><b>{m[2]}</b></span>;
  });
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee">
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb (genshin.css). Facts filled from the feed. */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/art/moonlit-shore.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/primogem.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Redeem{' '}
                  <em>codes</em>
                </h1>
                <p className="gi-tb-desc">Every code that works right now and what it gives. Copy it, or open the official gift page with the code filled in.</p>
                <ul className="gi-tb-facts" id="cdFacts">
                  {ok ? <>
                    <li><b>{active.length}</b>active code{active.length === 1 ? '' : 's'}</li>
                    {sum ? <li><b>{sum.toLocaleString()}</b>Primogems</li> : null}
                    {expired.length ? <li><b>{expired.length}</b>expired</li> : null}
                  </> : data === null ? <><li data-gk="" inert><b>13</b>active codes</li><li data-gk="" inert><b>540</b>Primogems</li><li data-gk="" inert><b>272</b>expired</li></> : null}
                </ul>
              </div>
            </div>
          </header>
          {/* ACTIVE: every live code (GI.codeRow, genshin-core.js). */}
          <section className="gi-sec cd-first" id="active" aria-labelledby="cdActiveT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="cdActiveT">
                  Active{' '}
                  <em>codes.</em>
                </h2>
                <p className="mch-sec-sub" id="cdActiveSub">
                  {sum ? `${active.length} codes worth ${sum.toLocaleString()} Primogems, checked every three hours. Redeem opens the official gift page with the code filled in.` : 'Checked every three hours. Redeem opens the official gift page with the code filled in.'}
                </p>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
              <p>
                <b>Klee</b>
                <span id="cdKlee">
                  {data === null ? 'Klee is hunting for codes…' : data === 'failed' ? 'Klee couldn\'t find the codes. Try again in a bit!' : active.length
                    ? `Klee found ${active.length} code${active.length === 1 ? '' : 's'}${sum ? ` worth ${sum.toLocaleString()} Primogems` : ''}! Redeem them before they run out.`
                    : 'No codes right now. Klee is watching for the next livestream!'}
                </span>
              </p>
            </div>
            <div className="gi-codes" id="cdList">
              {data === 'failed' ? <p className="gi-box gi-empty">Couldn't load the codes right now. Try again in a bit.</p>
                : ok ? (active.length ? active.map(c => <CodeRow key={c.code} c={c} />) : <p className="gi-box gi-empty">No active codes right now. New ones usually come with the next version's livestream.</p>)
                  : [0, 1, 2, 3, 4, 5].map(i => <div key={i} data-gk="" inert><CodeRow c={{ code: 'XXXXXXXXXXXX', rewards: ['Primogem ×60, Adventurer\'s Experience ×5'], primos: 60 }} /></div>)}
            </div>
          </section>
          <section className="gi-sec" id="redeem" aria-labelledby="cdHowT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="cdHowT">
                  How to{' '}
                  <em>redeem.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Klee redeems codes in four taps. Follow the cursor and do what Klee does!</span>
              </p>
            </div>
            {/* HOW TO REDEEM (Oct 22 2026, moved here from the Lobby Oct 23): a drawn Paimon Menu
               (aria-hidden; Klee's profile in it since Oct 27 2026, Adrian), the cursor walks the four steps; the list beside it is the real
               instructions. Driven by genshin-codes.js (redeemDemo): scenes = #grStage[data-scene],
               typed code = the first live code with Primogems. */}
            <div className="gr">
              <figure>
                <div className="gr-stage" id="grStage" data-scene={SCENES[demo.step]} aria-hidden="true" ref={stage}>
                  <div className="gr-scene gr-menu">
                    <div className="gr-prof">
                      <span className="gr-ava" />
                      <b>Klee</b>
                      <span>Adventure Rank 60</span>
                      <i>UID 800123456</i>
                    </div>
                    <div className="gr-grid">
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <path d="M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.8z" />
                          </svg>
                        </span>
                        Events
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <path d="M6 3h12v18l-6-4-6 4z" />
                          </svg>
                        </span>
                        Battle Pass
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5" />
                          </svg>
                        </span>
                        Handbook
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <path d="M7 4h10v5a5 5 0 0 1-10 0zM5 5H3v2a4 4 0 0 0 4 4M19 5h2v2a4 4 0 0 1-4 4M12 14v4M8 21h8" />
                          </svg>
                        </span>
                        Achievements
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5" />
                          </svg>
                        </span>
                        Character
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <path d="M3 7h18v13H3zM7 7V4h10v3M10 12h4" />
                          </svg>
                        </span>
                        Archive
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <circle cx="9" cy="8" r="3" />
                            <path d="M3 19c0-3 2.7-5.4 6-5.4s6 2.4 6 5.4M16 5.5a3 3 0 0 1 0 5M17.5 14c2 .6 3.5 2.5 3.5 5" />
                          </svg>
                        </span>
                        Friends
                      </div>
                      <div className="gr-app" id="grMailApp">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <path d="M3 6h18v12H3zM3 6l9 7 9-7" />
                          </svg>
                        </span>
                        Mail
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <circle cx="8" cy="9" r="3" />
                            <circle cx="16" cy="9" r="3" />
                            <path d="M2 19c0-2.8 2.7-5 6-5M22 19c0-2.8-2.7-5-6-5" />
                          </svg>
                        </span>
                        Co-Op
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
                          </svg>
                        </span>
                        Wish
                      </div>
                      <div className="gr-app">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <path d="M4 9h16l-1.5 11h-13zM8 9V6a4 4 0 0 1 8 0v3" />
                          </svg>
                        </span>
                        Shop
                      </div>
                      <div className="gr-app" id="grGear">
                        <span>
                          <svg viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
                          </svg>
                        </span>
                        Settings
                      </div>
                    </div>
                  </div>
                  <div className="gr-scene gr-set">
                    <div className="gr-set-top">
                      <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
                      </svg>
                      Settings
                    </div>
                    <div className="gr-tabs">
                      <span>Graphics</span>
                      <span>Audio</span>
                      <span>Controls</span>
                      <span>Language</span>
                      <span className="is-on" id="grAccount">Account</span>
                      <span>Other</span>
                    </div>
                    <div className="gr-rows">
                      <div className="gr-row">
                        User Center
                        <span className="gr-pill">Go</span>
                      </div>
                      <div className="gr-row" id="grRedeemRow">
                        Redeem Code
                        <span className="gr-pill" id="grRedeemNow">Redeem Now</span>
                      </div>
                      <div className="gr-row">
                        Customer Service
                        <span className="gr-pill">Go</span>
                      </div>
                      <div className="gr-row">
                        Privacy
                        <span className="gr-pill">View</span>
                      </div>
                    </div>
                  </div>
                  <div className="gr-scene gr-dlg">
                    <div className="gr-card">
                      <b>Redeem Code</b>
                      <small>Enter a redemption code</small>
                      <div className="gr-input">
                        <span id="grTyped">{demo.typed}</span>
                        <i />
                      </div>
                      <div className="gr-btns">
                        <span>Cancel</span>
                        <span className="is-main" id="grExchange">Exchange</span>
                      </div>
                    </div>
                  </div>
                  <div className="gr-scene gr-mail">
                    <div className="gr-mail-list">
                      <p>Mail</p>
                      <div className="gr-letter">Redemption Code Rewards</div>
                    </div>
                    <div className="gr-letter-body">
                      <b>Redemption Code Rewards</b>
                      <p>Here are the rewards for your code, Klee.</p>
                      <div className="gr-gifts" id="grGifts">
                        {gifts}
                      </div>
                      <span className="gr-claim" id="grClaim">Claim</span>
                    </div>
                  </div>
                  {' '}
                  <span className="gr-ring" id="grRing" />
                  {' '}
                  <svg className="gr-cursor" id="grCursor" viewBox="0 0 16 24">
                    <path d="M1.5 1.5v17.5l4.4-4.2 3 6.9 3-1.3-3-6.8h6z" fill="#fff" stroke="#000" strokeWidth="1.3" strokeLinejoin="round" />
                  </svg>
                </div>
                <figcaption className="gr-cap" id="grCap">
                  {data === null ? 'Drawn for this guide, not a screenshot.' : 'Drawn for this guide, not a screenshot. Typing: ' + ((code && code.code) || 'GENSHINGIFT') + ', one of the live codes above.'}
                </figcaption>
              </figure>
              <div>
                <ol className="gr-steps" id="grSteps">
                  {STEPS.map(([t, p], n) => (
                    <li key={n} className={'gr-step' + (n === demo.step ? ' is-on' : '')}>
                      <button type="button" data-step={n} aria-current={data === null ? undefined : n === demo.step ? 'step' : 'false'} onClick={() => demo.play(n)}>
                        <span className="gr-num">{n + 1}</span>
                        <b>{t}</b>
                      </button>
                      <p>{p}</p>
                    </li>
                  ))}
                </ol>
                <p className="gr-note">Faster: every Redeem button above opens HoYoverse's official gift page with the code already filled in. Log in, pick your server and character, and the rewards still land in your in-game Mail.</p>
              </div>
            </div>
          </section>
          {/* EXPIRED: every code that no longer works, with a check box ("is my code dead?"). */}
          <section className="gi-sec" id="expired" aria-labelledby="cdOldT">
            <header className="gi-sec-head cd-old-head">
              <div>
                <h2 className="gi-title" id="cdOldT">
                  Expired{' '}
                  <em>codes.</em>
                </h2>
                <p className="mch-sec-sub" id="cdOldSub">{ok && !expired.length ? "The expired list isn't available right now." : 'Codes that no longer work. Type one to check it.'}</p>
              </div>
              {' '}
              <label className="lb-search cd-find" htmlFor="cdQ">
                <span className="gi-vh">Check a code</span>
                {' '}
                <input id="cdQ" className="lb-search-input" type="search" placeholder="Check a code" autoComplete="off" autoCapitalize="characters" spellCheck="false" value={q} onChange={e => setQ(e.target.value)} />
                {' '}
                <span className="lb-search-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </label>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Not sure a code still works? Type it in the box and Klee checks it for you!</span>
              </p>
            </div>
            <p className="cd-check" id="cdCheck" aria-live="polite">{msg}</p>
            <div className="cd-old" id="cdOld">
              {ok ? list.map(c => (
                <span key={c.code} className={'cd-chip' + (nq && c.code === nq ? ' is-hit' : '')}><b>{c.code}</b>{c.primos ? <span className="gi-primo"><Primo />{c.primos}</span> : null}</span>
              )) : data === null ? Array.from({ length: 24 }, (_, i) => <span key={i} className="cd-chip" data-gk="" inert><b>XXXXXXXXXXXX</b></span>) : null}
            </div>
            {' '}
            <button type="button" className="gi-key cd-more" id="cdMore" hidden={!ok || !!nq || all || expired.length <= SHOW} onClick={() => setAll(true)}>
              {ok ? `Show all ${expired.length}` : 'Show all'}
            </button>
          </section>
          {/* ASK KLEE (Oct 27 2026; was "Code questions"): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES")
               + the shared feedback box (11layout.js). Same four answers as before. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="cdFaqT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="cdFaqT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee has redeemed every code there is! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/codes.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why does a code say it's invalid?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Codes only work from Adventure Rank 10, once per account, and only until they expire. Check the spelling (Copy above avoids typos). If it's listed under Expired codes, it's gone for good.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timeline.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Where are my rewards?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>In your in-game Mail, the envelope in the Paimon Menu, whether you redeemed in the game or on the gift page. Claim them before the letter expires.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/player.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Can I redeem without opening the game?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes. Redeem opens HoYoverse's official gift page with the code filled in. Log in, pick your server and character, and the rewards are mailed to you in the game.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When do new codes come out?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Most arrive during the Special Program livestream before each new version, three at a time, and those expire quickly. Others come with events and collaborations. This page checks for new codes every three hours.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/codes">
            <a className="gi-box gi-card" href="/genshin-impact/all-events">
              <div>
                <b>All events</b>
                <p>Every wish, event and endgame mode this version, and when each ends.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/banners">
              <div>
                <b>Current banners</b>
                <p>Who's on the wishes right now, the real rates, and when they end.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Codes: ennead.cc, refreshed every three hours.</p>
        </div>
      </GiMain>
    </div>
  );
}
