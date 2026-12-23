// /genshin-impact/codes (ported from genshin-codes.js): every active code (feed `codes`), How to redeem (the
// cursor walks a drawn Paimon Menu), every expired code (feed `expired`) with a "check a code" box, and the FAQ.
import { useEffect, useRef, useState } from 'react';
import { feed as getFeed, u, type Code } from './core';
import { Head, CopyKey, More, Primo } from './parts';
import { GiMain } from './skeleton';
import './codes.css';

const SHOW = 24; // expired codes shown before "Show all"
// Reward icons the mail shows, by item name (yatta item ids).
const ITEM: Record<string, string | number> = { Primogem: '/images/genshin/primogem.webp', Mora: 202, "Hero's Wit": 104003, "Adventurer's Experience": 104002, 'Mystic Enhancement Ore': 104013, 'Fine Enhancement Ore': 104012 };
const ASSET_ITEM = (id: number) => 'https://gi.yatta.moe/assets/UI/UI_ItemIcon_' + id + '.png';
const SCENES = ['menu', 'set', 'dlg', 'mail'];
/** "Mora ×20000" -> its name and count. */
const reward = (r: string) => {
  const m = r.match(/^(.*?)\s*[×x]\s*([\d,]+)$/);
  return { name: m ? m[1] : r, n: m ? +m[2].replace(/,/g, '') : 0 };
};
const itemSrc = (name: string) => (typeof ITEM[name] === 'number' ? ASSET_ITEM(ITEM[name]) : u(ITEM[name]));
const DAY = (d: string) => Date.parse(d + 'T00:00:00Z');
const date = (d: string) => new Date(DAY(d)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC', ...(d.slice(0, 4) !== String(new Date().getFullYear()) && { year: 'numeric' }) });
const AGO = new Intl.RelativeTimeFormat('en', { numeric: 'auto' }); // today, yesterday, 5 days ago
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

/** One code: a tick for "claimed", what it gives in full, when it went out, Copy + Redeem (HoYoverse's gift page). */
function Row({ c, done, onDone }: { c: Code; done: boolean; onDone: (on: boolean) => void }) {
  const isNew = c.start && Date.now() - DAY(c.start) < 7 * 864e5;
  return (
    <li className={'cdb-row' + (done ? ' is-done' : '')}>
      <label className="cdb-tick"><input type="checkbox" checked={done} onChange={e => onDone(e.target.checked)} aria-label={`I claimed ${c.code}`} /></label>
      <div className="cdb-code">
        <b>{c.code}</b>
        {c.start ? <small>{isNew ? <em>New</em> : null}Out since {date(c.start)}{c.end ? `, ends ${date(c.end)}` : ''}</small> : null}
      </div>
      <ul className="cdb-rw">
        {(c.rewards || []).map(reward).map(r => (
          // The feed has Hero's Wit by the thousand on one code: a slip of its source, so that count is left out.
          <li key={r.name}>{ITEM[r.name] ? <img src={itemSrc(r.name)} alt="" width="24" height="24" loading="lazy" decoding="async" /> : null}<span>{r.name}{r.n && !(r.name === "Hero's Wit" && r.n > 999) ? <b> ×{r.n.toLocaleString('en-US')}</b> : null}</span></li>
        ))}
      </ul>
      <div className="cdb-acts">
        <CopyKey code={c.code}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1" /></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></CopyKey>
        <a className="gi-key" href={'https://genshin.hoyoverse.com/en/gift?code=' + encodeURIComponent(c.code)} target="_blank" rel="noopener" aria-label={'Redeem ' + c.code}>
          Redeem<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" /></svg>
        </a>
      </div>
    </li>
  );
}
const WAIT: Code = { code: 'XXXXXXXXXXXX', rewards: ['Primogem ×60', "Adventurer's Experience ×5"], primos: 60, start: '2026-12-04' };

export function Codes() {
  const [claimed, setClaimed] = useState<string[]>([]);
  const [data, setData] = useState<{ active: Code[]; expired: Code[] } | 'failed' | null>(null);
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try { setClaimed((JSON.parse(localStorage.getItem('gi-codes-claimed') || '[]') as unknown[]).filter((x): x is string => typeof x === 'string')); } catch { /* the page works without it */ }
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
  // Two groups, newest first; a code with no known date goes last.
  const byDate = [...active].sort((a, b) => (b.start || '').localeCompare(a.start || ''));
  const groups: [string, Code[]][] = ok ? [['With Primogems', byDate.filter(c => c.primos)], ['Mora and materials', byDate.filter(c => !c.primos)]] : [['With Primogems', Array(8).fill(WAIT)]];
  // The real release date from the feed, so this line grows old if the feed stops.
  const newest = byDate[0]?.start;
  const nDone = active.filter(c => claimed.includes(c.code)).length;
  const mark = (code: string, on: boolean) => {
    // Only codes that still work are kept, so the list never grows.
    const next = active.map(c => c.code).filter(x => (x === code ? on : claimed.includes(x)));
    setClaimed(next);
    try { localStorage.setItem('gi-codes-claimed', JSON.stringify(next)); } catch { /* private mode */ }
  };
  const sum = active.reduce((a, c) => a + (c.primos || 0), 0);
  const demo = useRedeemDemo(data === null ? undefined : active.find(c => c.primos) || active[0] || null, stage);
  const code = data === null ? null : active.find(c => c.primos) || active[0];
  const nq = norm(q);
  const hits = nq ? expired.filter(c => c.code.includes(nq)) : expired;
  const list = nq || all ? hits : hits.slice(0, SHOW);
  // Klee answers the box.
  let msg: React.ReactNode = 'Not sure a code still works? Type it in the box and Klee checks it for you!';
  if (data && !expired.length) msg = 'Klee can\'t find the list of expired codes right now. Try again in a bit!';
  else if (ok && nq) {
    if (active.some(c => c.code === nq)) msg = <><strong>{nq}</strong> still works! It's in Active codes, at the top of this page.</>;
    else if (expired.some(c => c.code === nq)) msg = <><strong>{nq}</strong> has expired.</>;
    else if (hits.length) msg = `${hits.length} expired ${hits.length === 1 ? 'code has' : 'codes have'} that in ${hits.length === 1 ? 'it' : 'them'}. Type the whole code and Klee will know for sure.`;
    else msg = <><strong>{nq}</strong> isn't on Klee's list. Check the spelling. It may also be brand new.</>;
  }
  const gifts = (code?.rewards || (data === null ? [] : ['Primogem ×50'])).map((r, i) => {
    const { name, n } = reward(r);
    return ITEM[name] ? <span key={i} className="gr-gift"><img src={itemSrc(name)} alt="" /><b>{n}</b></span> : null;
  });
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee">
        <div className="gi-frame">
          <Head title="Redeem codes" icon="/images/genshin/primogem.webp" art="/images/genshin/art/moonlit-shore.webp">Every code that works right now, and everything it gives you.</Head>
          {/* ACTIVE: every live code on one sheet, the ones with Primogems first. The ticks stay in this browser. */}
          <section className="gi-sec cdb-first" id="active" aria-labelledby="cdActiveT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="cdActiveT">
                  Active{' '}
                  <em>codes.</em>
                </h2>
                {newest || data === null ? <p className="cdb-fresh" data-gk={ok ? undefined : ''}><b>{ok ? active.length : 19} codes</b> work right now. The newest came out <b>{newest ? AGO.format(-Math.max(0, Math.floor((Date.now() - DAY(newest)) / 864e5)), 'day') : '5 days ago'}</b>.</p> : null}
                <p className="mch-sec-sub" id="cdActiveSub">Redeem opens the official gift page with the code filled in. Tick a code once you've claimed it.</p>
              </div>
              {' '}
              <p className="cdb-count" role="status" hidden={!active.length}><b>{nDone} of {active.length}</b> claimed</p>
            </header>
            {data === 'failed' ? <p className="gi-box gi-empty">Couldn't load the codes right now. Try again in a bit.</p>
              : ok && !active.length ? <p className="gi-box gi-empty">No active codes right now. New ones usually come with the next version's livestream.</p>
                : (
                  <div className="gi-sheet" id="cdList" data-gk={ok ? undefined : ''} inert={!ok}>
                    {groups.filter(g => g[1].length).map(([name, list]) => (
                      <section key={name} aria-label={name}>
                        <h3 className="cdb-group">{name}<span>{list.length} {list.length === 1 ? 'code' : 'codes'}{name.endsWith('Primogems') && sum ? <>, <Primo size={16} />{sum.toLocaleString('en-US')} in all</> : null}</span></h3>
                        <ul>{list.map((c, i) => <Row key={ok ? c.code : i} c={c} done={claimed.includes(c.code)} onDone={on => mark(c.code, on)} />)}</ul>
                      </section>
                    ))}
                  </div>
                )}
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
          {/* EXPIRED: every code that no longer works, with a check box ("is my code dead?"): Klee answers it. */}
          <section className="gi-sec" id="expired" aria-labelledby="cdOldT">
            <header className="gi-sec-head cdb-old-head">
              <div>
                <h2 className="gi-title" id="cdOldT">
                  Expired{' '}
                  <em>codes.</em>
                </h2>
              </div>
              {' '}
              <label className="lb-search cdb-find" htmlFor="cdQ">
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
                <span id="cdCheck" aria-live="polite">{msg}</span>
              </p>
            </div>
            {data === null || list.length ? (
              <div className="gi-sheet" id="cdOld">
                <ul className="cdb-old" data-gk={ok ? undefined : ''} inert={!ok}>
                  {(ok ? list : Array<Code>(SHOW).fill(WAIT)).map((c, i) => (
                    <li key={ok ? c.code : i} className={nq && c.code === nq ? 'is-hit' : undefined}>{c.code}</li>
                  ))}
                </ul>
                {ok && !nq && !all && expired.length > SHOW ? <button type="button" className="cdb-more" id="cdMore" onClick={() => setAll(true)}>Show all {expired.length}</button> : null}
              </div>
            ) : null}
          </section>
          <section className="gi-sec" id="faq" aria-labelledby="cdFaqT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="cdFaqT">Ask <em>Klee.</em></h2></div></header>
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
