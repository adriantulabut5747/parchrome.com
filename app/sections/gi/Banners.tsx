// /genshin-impact/banners: the countdown they share, a card per character wish (their art, how many banners they've
// had, how long since the last one), then one sheet with the featured 4-stars, listed once, and the weapon wish. The
// rates under them are static. #<wish> in the address (#skirk, #weapons) scrolls to it; the Lobby links that way.
// Data: the feed "banners" + /genshin-history.json. Counting = the Rerun tracker's rules: a 5-star's banners
// include Chronicled Wishes, a 4-star's are Event Wishes only.
import { useEffect, useState, type CSSProperties } from 'react';
import { EL, NEUTRAL, charHas, charHref, elIcon, feed as getFeed, fresh, now, pad, parts, srvDate, srvEnd, useNow, type Feed } from './core';
import { Head, BetweenWishes, Cd, More, Tile, useSrv, useWishPool } from './parts';
import { GiMain } from './skeleton';
import './banners.css';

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
function CharCard({ b, five, hist, ends }: { b: B; five: B; hist: H[] | null; ends: boolean }) {
  const r = back(hist, five.name, b, true);
  const tag = kind(b) === 'Event Wish' ? null : <b>{kind(b)}</b>;
  return (
    <article className="bn-card" id={slug(five.name)} style={{ '--gi-el': EL[five.element] || NEUTRAL } as CSSProperties} aria-label={five.name + ' ' + kind(b)}>
      <div className="bn-art" aria-hidden="true">{five.splash ? <img src={five.splash} alt="" /> : null}</div>
      <div className="bn-info">
        {r || tag ? <p className="bn-run">{tag}{!r ? null : r.n === 1 ? <><b className="is-new">New</b>First banner ever</> : <><b>{nth(r.n)} banner</b>Back after {plural(r.gap, 'day')}</>}</p> : null}
        <h3>{five.name}</h3>
        {five.title ? <p className="bn-title">{five.title}</p> : null}
        <p className="bn-meta">
          {five.element ? <span><img src={elIcon(five.element.toLowerCase())} alt="" width="18" height="18" />{five.element}</span> : null}
          {five.weapon ? <span>{five.weapon}</span> : null}
          {five.affiliation ? <span>{five.affiliation}</span> : null}
        </p>
        {ends ? <p className="bn-end">Ends in <Cd as="b" end={b.end} srv /></p> : null}
        {charHas(five.name) ? <a className="gi-key" href={charHref(five.name)}>Build guide{ARROW}</a> : null}
      </div>
    </article>
  );
}
/** The rest of the wishes on one sheet: the featured 4-stars (once, when every wish has the same ones) and the weapons. */
function Rest({ live, hist, ends }: { live: B[]; hist: H[] | null; ends: boolean }) {
  const chars = live.filter(fiveOf);
  const wep = live.find(b => !fiveOf(b));
  const names = (b: B) => b.characters.filter((c: B) => c.rarity === 4).map((c: B) => c.name).join();
  const same = chars.every(b => names(b) === names(chars[0]));
  const lists = (same ? chars.slice(0, 1) : chars).filter(names);
  const stat = (w: B) => (w.max ? `${w.max[1]} base ATK` + (w.sub ? `, +${w.sub === 'Elemental Mastery' ? w.max[2] : w.max[2].toFixed(1) + '%'} ${w.sub}` : '') : '');
  return (
    <div className="gi-sheet bn-rest">
      {lists.map((b, i) => (
        <div key={i} className="bn-row">
          <h4>{same ? '4★ characters' : '4★ with ' + fiveOf(b).name}<small>{same && chars.length > 1 ? (chars.length === 2 ? 'The same on both wishes' : 'The same on every wish') : 'More likely to drop'}</small></h4>
          <ul>{b.characters.filter((c: B) => c.rarity === 4).map((c: B) => {
            const r = back(hist, c.name, b, false);
            return (
              <li key={c.name}><Tile icon={c.icon} rarity={4} name="" />
                <span><b>{charHas(c.name) ? <a href={charHref(c.name)}>{c.name}</a> : c.name}</b>
                  <small>{c.element ? <img src={elIcon(c.element.toLowerCase())} alt={c.element} width="15" height="15" /> : null}{!r ? c.element || '' : r.n === 1 ? 'First banner' : `Back after ${plural(r.gap, 'day')}`}</small></span></li>
            );
          })}</ul>
        </div>
      ))}
      {wep ? <>
        <div className="bn-row bn-row--five" id="weapons">
          <h4>Weapon wish<small>{ends ? <>Ends in <Cd end={wep.end} srv /></> : 'Pick which one you want'}</small></h4>
          <ul>{wep.weapons.filter((w: B) => w.rarity === 5).map((w: B) => (
            <li key={w.name}><Tile icon={w.icon} rarity={5} name="" /><span><b><a href={'/genshin-impact/weapons?w=' + slug(w.name)}>{w.name}</a></b><small>{w.type}{stat(w) ? ', ' + stat(w) : ''}</small></span></li>
          ))}</ul>
        </div>
        <div className="bn-row bn-row--w4">
          <h4>4★ weapons<small>More likely to drop</small></h4>
          <ul>{wep.weapons.filter((w: B) => w.rarity === 4).map((w: B) => (
            <li key={w.name}><Tile icon={w.icon} rarity={4} name="" /><span><b><a href={'/genshin-impact/weapons?w=' + slug(w.name)}>{w.name}</a></b><small>{w.type}</small></span></li>
          ))}</ul>
        </div>
      </> : null}
    </div>
  );
}
function Wishes({ live, hist }: { live: B[]; hist: H[] | null }) {
  const chars = live.filter(fiveOf);
  const first = live.reduce((a, b) => (b.end < a.end ? b : a));
  const ends = live.some(b => b.end !== first.end); // they don't all leave together: each says when
  const p = phase(hist, first);
  return (
    <>
      <div className="gi-sheet bn-time">
        <p className="bn-when"><b>{ends ? 'First one ends in' : live.length > 1 ? 'All end in' : 'Ends in'}</b><small>{srvDate(first.end)} server time</small></p>
        <Clock end={first.end} />
        <p className="bn-ver">{first.version ? <>Version {first.version}</> : null}{p ? <small>Phase {p}</small> : null}</p>
        <a className="gi-key" href="/genshin-impact/wish-simulator">Try your luck in the simulator{ARROW}</a>
      </div>
      {chars.length ? <div className="bn-cards">{chars.map((b, i) => <CharCard key={i} b={b} five={fiveOf(b)} hist={hist} ends={ends} />)}</div> : null}
      <Rest live={live} hist={hist} ends={ends} />
    </>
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
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee">
        <div className="gi-frame">
          <Head title="Current banners" art="/images/genshin/art/fatui-harbingers.webp">Who's on the wishes right now, when they leave, and what a 5★ really costs.</Head>
          <section className="gi-sec bn-first" id="wishes" aria-labelledby="gbWishesT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="gbWishesT">
                  Live{' '}
                  <em>wishes.</em>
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
            <div className="bn" id="gbList">
              {got === 'failed' ? <p className="gi-empty">Couldn't load the wishes right now. Try again in a bit.</p>
                : live.length ? <Wishes live={live} hist={ok!.hist} />
                  : ok && wp !== undefined ? <Between feed={ok.feed} wp={wp} /> : null}
            </div>
          </section>
          {/* HOW WISHES WORK: the official rates, both wishes side by side. Static: these only change if
               HoYoverse changes the rules. */}
          <section className="gi-sec" id="rules" aria-labelledby="gbRulesT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="gbRulesT">
                  How wishes{' '}
                  <em>work.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Every wish costs 160 Primogems, so the featured character costs 28,800 at most. Start saving early!</span>
              </p>
            </div>
            <div className="gi-sheet">
              <table className="bn-rules">
                <thead><tr><th scope="col"><span className="gi-vh">Rule</span></th><th scope="col">Character wish</th><th scope="col">Weapon wish</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Chance of a 5★ on each wish</th><td><b>0.6%</b></td><td><b>0.7%</b></td></tr>
                  <tr><th scope="row">A 5★ for sure by</th><td><b>90 wishes</b></td><td><b>80 wishes</b></td></tr>
                  <tr><th scope="row">Chance that 5★ is a featured one</th><td><b>55%</b><small>The 50/50, with Capturing Radiance counted in</small></td><td><b>75%</b><small>One of the two featured weapons</small></td></tr>
                  <tr><th scope="row">If it isn't</th><td>The next 5★ is the featured one.</td><td>You get 1 Fate Point, and the next 5★ is the weapon you picked.</td></tr>
                  <tr><th scope="row">The one you want for sure by</th><td><b>180 wishes</b></td><td><b>160 wishes</b></td></tr>
                  <tr className="is-sum"><th scope="row">The most it can cost</th><td><b><img src="/images/genshin/primogem.webp" alt="" width="20" height="20" loading="lazy" />28,800</b><small>Primogems</small></td><td><b><img src="/images/genshin/primogem.webp" alt="" width="20" height="20" loading="lazy" />25,600</b><small>Primogems</small></td></tr>
                  <tr><th scope="row">Carries over to the next wish</th><td>Yes: your count, and a sure featured 5★.</td><td>Your count, yes. Fate Points reset when the wish ends.</td></tr>
                </tbody>
              </table>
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
