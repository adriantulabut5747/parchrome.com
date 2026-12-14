// /genshin-impact/banners (ported from genshin-banners.js): one card per live wish, all on the page: the 5-star's
// wish art on its element, who they are, how many banners they've had and how long since the last one, the
// featured 4-stars, the countdown on the picked server, Build guide + Wish simulator. The rates under them are
// static. #<wish> in the address (#skirk, #weapons) scrolls to that card; the Lobby's wish cards link that way.
// Data: the feed "banners" + /genshin-history.json. Counting = the Rerun tracker's rules: a 5-star's banners
// include Chronicled Wishes, a 4-star's are Event Wishes only.
import { Fragment, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { EL, NEUTRAL, charHas, charHref, elIcon, feed as getFeed, fresh, now, pad, parts, srvDate, srvEnd, useNow, type Feed } from './core';
import { BetweenWishes, More, Tile, useSrv, useWishPool } from './parts';
import { GiMain } from './skeleton';

/* eslint-disable @typescript-eslint/no-explicit-any */
type B = any;
interface H { start: number; end: number; kind: string; version?: string; five?: string[]; four?: string[] }
const DAY = 86400;
const slug = (s: string) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fiveOf = (b: B) => (b.characters || []).find((c: B) => c.rarity === 5);
const kind = (b: B) => (/weapon/i.test(b.name) ? 'Weapon Wish' : /chronicled/i.test(b.name) ? 'Chronicled Wish' : 'Event Wish');
const nth = (n: number) => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const plural = (n: number, w: string) => n.toLocaleString() + ' ' + w + (n === 1 ? '' : 's');
const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

/** A character's banners before this one (null = history didn't load: no rerun lines then, never a false "New"). */
function back(hist: H[] | null, name: string, b: B, five: boolean) {
  if (!hist) return null;
  const before = hist.filter(h => h.end < b.start && ((five ? h.five : h.kind === 'event' && h.four) || []).includes(name));
  const last = before[before.length - 1];
  return { n: before.length + 1, gap: last ? Math.round((b.start - last.end) / DAY) : 0 };
}
/** The phase of this version: Event Wishes of the same version, by start. */
function phase(hist: H[] | null, b: B) {
  if (!hist || !b.version || kind(b) === 'Chronicled Wish') return 0;
  const starts = [...new Set(hist.filter(h => h.kind === 'event' && h.version === b.version).map(h => h.start))].sort((x, y) => x - y);
  return starts.indexOf(+b.start) + 1;
}
const RunLine = ({ r }: { r: ReturnType<typeof back> }) => (!r ? null : r.n === 1 ? <><b className="gbw-new">New</b><span>Their first banner ever</span></> : <><b>{nth(r.n)} banner</b><span>Back after {plural(r.gap, 'day')}</span></>);

function Head({ b, hist, name, children }: { b: B; hist: H[] | null; name: string; children: ReactNode }) {
  const p = phase(hist, b);
  return (
    <>
      <p className="gbw-tag"><span className="gi-label">{kind(b)}{b.version ? ' · ' + b.version : ''}</span>{p ? <span className="gbw-phase">Phase {p}</span> : null}</p>
      <h3 className="gbw-name">{name}</h3>{children}
    </>
  );
}
/** d / h / m / s to the wish's end on the picked server. */
function Clock({ end }: { end: number }) {
  const t = useNow();
  const left = srvEnd(end) - t;
  const p = parts(left);
  return (
    <div className={'gi-clock-units' + (left > 0 && left < DAY ? ' is-ending' : '')} role="timer" aria-live="off" data-clock={+end}>
      {(['d', 'h', 'm', 's'] as const).map(k => <span key={k}><b data-u={k}>{pad(p[k])}</b><small>{k}</small></span>)}
    </div>
  );
}
const Foot = ({ b, keys }: { b: B; keys?: ReactNode }) => (
  <div className="gbw-foot">
    <div className="gbw-ends"><span className="gi-label">Ends in</span><Clock end={b.end} /><small>{srvDate(b.end)} server time</small></div>
    <div className="gbw-keys">{keys}<a className="gi-key" href="/genshin-impact/wish-simulator">Wish simulator{ARROW}</a></div>
  </div>
);
function Fours({ list, label, sub, link }: { list: B[]; label: string; sub: (x: B) => ReactNode; link?: boolean }) {
  if (!list.length) return null;
  return (
    <div className="gbw-four"><p className="gi-label">{label}</p><ul>{list.map((x, i) => (
      <li key={i}><Tile icon={x.icon} rarity={4} name="" /><span><b>{link ? <a href={charHref(x.name)}>{x.name}</a> : x.name}</b><small>{sub(x)}</small></span></li>
    ))}</ul></div>
  );
}
const join = (xs: ReactNode[]) => xs.flatMap((x, i) => (i ? [<i key={'d' + i} aria-hidden="true">·</i>, x] : [x]));

function CharCard({ b, five, hist }: { b: B; five: B; hist: H[] | null }) {
  const four = b.characters.filter((c: B) => c.rarity === 4);
  const el = five.element ? <><img src={elIcon(five.element.toLowerCase())} alt="" />{five.element}</> : '';
  const meta = join([el, five.weapon || '', five.affiliation || ''].filter(Boolean).map((x, i) => <Fragment key={i}>{x}</Fragment>));
  const sub4 = (c: B) => {
    const r = back(hist, c.name, b, false);
    return <>{c.element ? <img src={elIcon(c.element.toLowerCase())} alt={c.element} /> : null}{!r ? c.element || '' : r.n === 1 ? 'First banner' : 'Back after ' + plural(r.gap, 'day')}</>;
  };
  return (
    <article className="gi-box gbw" id={slug(five.name)} style={{ '--gi-el': EL[five.element] || NEUTRAL } as CSSProperties} aria-label={five.name + ' ' + kind(b)}>
      <div className="gbw-art" aria-hidden="true">{five.splash ? <img src={five.splash} alt="" /> : null}</div>
      <div className="gbw-info">
        <Head b={b} hist={hist} name={five.name}><p className="gbw-title">{five.title || ''} <span className="gi-rarity" aria-label="5 stars">★★★★★</span></p><p className="gbw-meta">{meta}</p></Head>
        {hist ? <p className="gbw-run"><RunLine r={back(hist, five.name, b, true)} /></p> : null}
        <Fours list={four} label="Featured 4★" sub={sub4} link />
        <Foot b={b} keys={<a className="gi-key" href={'/genshin-impact/characters/' + slug(five.name)} data-guide="" hidden={!charHas(five.name)}>Build guide{ARROW}</a>} />
      </div>
    </article>
  );
}
function WepCard({ b, hist }: { b: B; hist: H[] | null }) {
  const top = b.weapons.filter((w: B) => w.rarity === 5);
  const four = b.weapons.filter((w: B) => w.rarity === 4);
  const sub = (w: B) => (w.sub === 'Elemental Mastery' ? String(w.max[2]) : w.max[2].toFixed(1) + '%');
  const stats = (w: B) => [w.type || '', w.max ? `${w.max[1]} Base ATK` : '', w.max && w.sub ? `${w.sub} ${sub(w)}` : ''].filter(Boolean).join(' · ');
  return (
    <article className="gi-box gbw gbw--wep" id="weapons" style={{ '--gi-el': 'var(--gi-r5)' } as CSSProperties} aria-label="Weapon Wish">
      <div className="gbw-art" aria-hidden="true">{top.map((w: B, i: number) => (w.art ? <img key={i} src={w.art} alt="" decoding="async" /> : null))}</div>
      <div className="gbw-info">
        <Head b={b} hist={hist} name="Epitome Invocation"><p className="gbw-title">Two featured 5★ weapons. Chart a course to one.</p></Head>
        <ul className="gbw-weps">{top.map((w: B, i: number) => <li key={i}><Tile icon={w.icon} rarity={5} name="" /><span><b>{w.name}</b><small>{stats(w)}</small></span></li>)}</ul>
        <Fours list={four} label="Featured 4★ weapons" sub={w => w.type || ''} />
        <Foot b={b} />
      </div>
    </article>
  );
}

function Between({ feed, wp }: { feed: Feed; wp: Parameters<typeof BetweenWishes>[0]['wp'] }) {
  const has = !!(feed.next && feed.next.start > now() - 86400) || !!(wp && wp.pool && wp.pool['5c']);
  return has ? <div className="gi-row gwl"><BetweenWishes feed={feed} wp={wp} /></div> : <p className="gi-empty">No wish is live right now. New ones show up here within three hours of going live.</p>;
}

export function Banners() {
  const [got, setGot] = useState<{ feed: Feed; hist: H[] | null } | 'failed' | null>(null);
  const srv = useSrv();
  const wp = useWishPool();
  useEffect(() => {
    // History is extra (the rerun lines): the cards still draw without it.
    const past = fresh<{ banners?: H[] }>('/genshin-history.json').catch(() => null);
    Promise.all([getFeed(), past]).then(([feed, h]) => setGot({ feed, hist: h ? (h.banners || []).slice().sort((a, b) => a.start - b.start) : null }), err => {
      console.error('genshin-feed.json failed to load:', err);
      setGot('failed');
    });
  }, []);
  const ok = got && got !== 'failed' ? got : null;
  const t = now();
  const live: B[] = ok ? (ok.feed.banners || []).filter((b: B) => (fiveOf(b) || (b.weapons || []).some((w: B) => w.rarity === 5)) && srvEnd(b.end) > t) : [];
  // The cards arrive after load, so the browser's own #hash jump missed them.
  useEffect(() => {
    if (!live.length) return;
    const go = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (go) go.scrollIntoView({ block: 'start' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!live.length]);
  let klee = 'Klee is counting the wishes…';
  if (got === 'failed') klee = "Klee couldn't find the wishes. Try again in a bit!";
  else if (ok && !live.length) {
    const fives: B[] = ok.feed.next && ok.feed.next.start > t ? ok.feed.next.fives || [] : [];
    klee = fives.length
      ? `Save your Intertwined Fates: ${fives.map(c => c.name).join(' and ')} ${fives.length === 1 ? 'arrives' : 'arrive'} when the timer runs out. Klee is counting on her fingers!`
      : 'No event wish right now, but the Standard wish never closes. Klee is waiting for the next ones too!';
  } else if (ok) {
    // Klee's live line: how many wishes, when they leave, who's new.
    const ends = live.map(b => srvEnd(b.end));
    const left = Math.min(...ends) - t;
    const when = left < DAY ? 'in less than a day' : 'in ' + plural(Math.floor(left / DAY), 'day');
    const all = ends.every(e => e === ends[0]);
    const fresh5 = live.map(fiveOf).filter((c: B) => c && ok.hist && back(ok.hist, c.name, live.find(b => fiveOf(b) === c), true)!.n === 1);
    const n = live.length === 1 ? 'one wish' : live.length + ' wishes';
    klee = `Klee counted ${n}! ${live.length === 1 ? 'It leaves' : all ? 'They all leave' : 'The first one leaves'} ${when}.` +
      (fresh5.length ? ` ${fresh5.map((c: B) => c.name).join(' and ')} ${fresh5.length === 1 ? 'is' : 'are'} brand new!` : '');
  }
  const v = live.find(b => b.version);
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee">
        <div className="gi-frame">
          {/* HEADER (Oct 22 2026): /coc/'s .tb banner in Genshin type (genshin.css .gi-tb).
               One fixed picture (the Fatui Harbingers), the Intertwined Fate icon, title, one
               sentence, fact chips (#gbFacts, filled from the feed). */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/art/fatui-harbingers.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/banners.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Current{' '}
                  <em>banners</em>
                </h1>
                <p className="gi-tb-desc">Every wish live right now: who's featured, if they're new or back, the real rates, and when it ends on your server.</p>
                <ul className="gi-tb-facts" id="gbFacts">
                  {live.length ? <>{v ? <li><b>{v.version}</b>version</li> : null}<li><b>{live.length}</b>wish{live.length === 1 ? '' : 'es'} live</li><li>ends <b>{srvDate(Math.min(...live.map(b => b.end)))}</b></li></>
                    : got === null ? <><li data-gk="" inert><b>7.2</b>version</li><li data-gk="" inert><b>4</b>wishes live</li><li data-gk="" inert>ends <b>Dec 23, 17:59</b></li></> : null}
                </ul>
              </div>
            </div>
          </header>
          {/* ON THE WISHES NOW (v3, Oct 27 2026, Adrian: "a fresh restart", only what a player wants): one
               card per live wish, all on the page at once (no tabs): the 5-star's wish art on its element,
               name + title + element / weapon / nation, how many banners they've had and how long since the
               last one (genshin-history.json), the featured 4-stars, the countdown on the picked server, then
               Build guide (only when that page exists) + Wish simulator. Built by genshin-banners.js cards(). */}
          <section className="gi-sec gb-first" id="wishes" aria-labelledby="gbWishesT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="gbWishesT">
                  On the wishes{' '}
                  <em>now.</em>
                </h2>
              </div>
              <div className="gi-acts">
                <div className="gi-tray gi-tray--sm" id="gbServer" role="tablist" aria-label="Server">
                  <button {...srv('asia')} role="tab">Asia</button>
                  {' '}
                  <button {...srv('america')} role="tab">NA</button>
                  {' '}
                  <button {...srv('europe')} role="tab">EU</button>
                </div>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
              <p>
                <b>Klee</b>
                <span id="gbKlee">
                  {klee}
                </span>
              </p>
            </div>
            <div className="gb-list" id="gbList">
              {got === 'failed' ? <p className="gi-empty">Couldn't load the wishes right now. Try again in a bit.</p>
                : live.length ? live.map((b, i) => (fiveOf(b) ? <CharCard key={i} b={b} five={fiveOf(b)} hist={ok!.hist} /> : <WepCard key={i} b={b} hist={ok!.hist} />))
                  : ok && wp !== undefined ? <Between feed={ok.feed} wp={wp} /> : null}
            </div>
          </section>
          {/* HOW WISHES WORK: the official rates (handoff section 10, confirmed Oct 22 2026), each wish's
               path to the featured 5-star drawn as three diamonds, and the most it can cost. Static: these
               only change if HoYoverse changes the rules. Klee's card first (her happy wish art). */}
          <section className="gi-sec" id="rules" aria-labelledby="gbRulesT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="gbRulesT">
                  How wishes{' '}
                  <em>work.</em>
                </h2>
                <p className="mch-sec-sub">The official rates, and the most a featured 5★ can ever cost you.</p>
              </div>
            </header>
            <div className="gb-rules">
              <aside className="gb-guide">
                <div className="gb-guide-art" aria-hidden="true" />
                <div className="gb-guide-say">
                  <p className="gi-say-who">
                    Klee{' '}
                    <small>Klee's math</small>
                  </p>
                  <p>Every wish costs 160 Primogems, so the featured 5★ costs 28,800 at most. Start saving early!</p>
                </div>
              </aside>
              <article className="gi-box gb-rule">
                <header className="gb-rule-head">
                  <img src="/images/genshin/fate.webp" alt="" width="44" height="44" loading="lazy" />
                  <div>
                    <p className="gi-label">Character Event Wish</p>
                    <h3>The 50/50</h3>
                  </div>
                </header>
                <ul className="gb-nums">
                  <li>
                    <b>0.6%</b>
                    <span>base 5★ rate</span>
                  </li>
                  <li>
                    <b>90</b>
                    <span>wishes to a sure 5★</span>
                  </li>
                  <li>
                    <b>55%</b>
                    <span>it's the featured one</span>
                  </li>
                  <li>
                    <b>180</b>
                    <span>wishes to a sure featured 5★</span>
                  </li>
                </ul>
                <ol className="gb-path">
                  <li>
                    <span className="gb-pip" aria-hidden="true" />
                    <b>Pull a 5★</b>
                    <small>At most 90 wishes after your last one.</small>
                  </li>
                  <li>
                    <span className="gb-pip is-point" aria-hidden="true" />
                    <b>55%: it's the featured one</b>
                    <small>The 50/50, with Capturing Radiance counted in.</small>
                  </li>
                  <li>
                    <span className="gb-pip is-yours" aria-hidden="true" />
                    <b>Miss it: the next 5★ is</b>
                    <small>Both character wishes share this pity, and it carries over to the next ones.</small>
                  </li>
                </ol>
                <p className="gb-cost">
                  <img src="/images/genshin/primogem.webp" alt="" width="22" height="22" loading="lazy" />
                  <span>
                    <b>28,800</b>
                    {' '}Primogems at most
                  </span>
                  <small>180 × 160</small>
                </p>
              </article>
              <article className="gi-box gb-rule">
                <header className="gb-rule-head">
                  <img src="/images/genshin/fate.webp" alt="" width="44" height="44" loading="lazy" />
                  <div>
                    <p className="gi-label">Weapon Event Wish</p>
                    <h3>Epitomized Path</h3>
                  </div>
                </header>
                <ul className="gb-nums">
                  <li>
                    <b>0.7%</b>
                    <span>base 5★ rate</span>
                  </li>
                  <li>
                    <b>80</b>
                    <span>wishes to a sure 5★</span>
                  </li>
                  <li>
                    <b>75%</b>
                    <span>it's a featured one</span>
                  </li>
                  <li>
                    <b>160</b>
                    <span>wishes to a sure pick</span>
                  </li>
                </ul>
                <ol className="gb-path">
                  <li>
                    <span className="gb-pip" aria-hidden="true" />
                    <b>Chart a course</b>
                    <small>Pick one of the two featured 5★ weapons.</small>
                  </li>
                  <li>
                    <span className="gb-pip is-point" aria-hidden="true" />
                    <b>Miss it: 1 Fate Point</b>
                    <small>Any other 5★ weapon fills it.</small>
                  </li>
                  <li>
                    <span className="gb-pip is-yours" aria-hidden="true" />
                    <b>The next 5★ is yours</b>
                    <small>Fate Points reset when this wish ends. Your pity doesn't.</small>
                  </li>
                </ol>
                <p className="gb-cost">
                  <img src="/images/genshin/primogem.webp" alt="" width="22" height="22" loading="lazy" />
                  <span>
                    <b>25,600</b>
                    {' '}Primogems at most
                  </span>
                  <small>160 × 160</small>
                </p>
              </article>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the Lobby's FAQ (genshin.css "KLEE PIECES", <details name="qa">: one
               open at a time, no script) with banner questions, + the shared feedback box (11layout.js). */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="gbQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="gbQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Klee asked around for all of these! Tell Klee what else you want to know.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/pity.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Do the two character wishes share pity?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Yes. Both character wishes count toward the same pity and the same guarantee, and both carry over to the next character wishes. The weapon wish has its own pity, which carries over too.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/banners.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">What happens if I lose the 50/50?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    Your next 5★ on a character wish is the featured one, so 180 wishes is the most it can take. Since version 5.0,{' '}
                    <b>Capturing Radiance</b>
                    {' '}can also turn a lost 50/50 into the featured 5★, which lifts the odds to 55%.
                  </p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/weapons.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">How does Epitomized Path work?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Chart a course to one of the two featured 5★ weapons. Any other 5★ weapon gives you 1 Fate Point, and with 1 point the next 5★ is your pick. Fate Points reset when the wish ends, so only chart a course you'll finish.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/reruns.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">When is my favourite coming back?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>
                    HoYoverse only says who's next when the next version is announced. Until then, the{' '}
                    <a href="/genshin-impact/reruns">Rerun tracker</a>
                    {' '}shows how long every character has waited since their last banner.
                  </p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/banners">
            <a className="gi-box gi-card" href="/genshin-impact/reruns">
              <div>
                <b>Rerun tracker</b>
                <p>How long since every 5★ was last on a banner, and who's due.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/wish-simulator">
              <div>
                <b>Wish simulator</b>
                <p>Spend pretend Primogems on these banners, with the real rates and pity.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">Rates are from the in-game wish details. 55% is the 50/50 with Capturing Radiance counted in. HoYoverse doesn't publish soft pity, so it isn't shown here. A Chronicled Wish has its own rules, not covered here.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Live data: ennead.cc and Project Amber (yatta.moe), refreshed every three hours. Banner history: paimon.moe (MIT License, © 2021 Made Baruna).</p>
        </div>
      </GiMain>
    </div>
  );
}
