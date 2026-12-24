// The home page (Dec 22 2026): Jett, the Archer Queen or Arlecchino and the search, the games as a row of cards,
// Trending topics over the smoke, Your day (Day.tsx), things to play and use from the games (Play.tsx, play/) and the
// latest articles. Styles: home.css and play.css.
// The page's base rules (scrolling, resets) are app/legacy/fixes/index.css.

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import articles from '~/data/articles.json';
import sidebar from '~/data/sidebar.json';
import { withBase as u } from '~/shell/paths';
import { seeThrough } from '~/shell/seeThrough';
import { useShell } from '~/shell/ShellContext';
import { feed as giFeed } from '../gi/core';
import arlecchinoCut from './art/arlecchino.webp';
import arlecchinoMoving from './art/arlecchino.webm';
import city from './art/city.webp';
import jettCut from './art/jett.webp';
import jettMoving from './art/jett.webm';
import jettPhone from './art/jett-phone.mp4';
import jettPhoneStill from './art/jett-phone.webp';
import metaDecks from './art/meta-decks.webp';
import metaTierList from './art/meta-tier-list.webp';
import moon from './art/moon.webp';
import queenCut from './art/queen.webp';
import queenMoving from './art/queen.webm';
import tournament from './art/tournament.webp';
import wood from './art/wood.webp';
import { Arrow, Search } from './icons';
import { Play } from './Play';
import { Day, genshin } from './Day';
import { whoseTurn, type Star } from './turn';
import { startScene } from './scene';
import './home.css';

/** The PC banner's characters: the still, which is the video's first frame, and the video. */
const CAST: Record<Star, { cut: string; moving: string; width: number; height: number }> = {
  jett: { cut: jettCut, moving: jettMoving, width: 856, height: 972 },
  queen: { cut: queenCut, moving: queenMoving, width: 830, height: 1030 },
  arlecchino: { cut: arlecchinoCut, moving: arlecchinoMoving, width: 1648, height: 972 },
};

const CLEAR = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; // one empty pixel until the turn is known, or every PC loads Jett too

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Home() {
  return (
    <div className="hh">
      <Hero />
      <div className="hh-smoke hh-smoke--top">
        <Embers n={22} seed={7} />
        <Games />
        <Trending />
      </div>
      <Play id="meta" title="Mobile Legends meta" say="What the highest ranks pick, ban and win with, from the game's own numbers." link="/mobile-legends/tier-list" more="Tier list" load={() => import('./play/Meta')} />
      <div className="hh-smoke hh-smoke--low">
        <Embers n={20} seed={91} />
        <Day />
      </div>
      <Play id="now" title="Winning right now" say="Clash of Clans armies from Legend League, and the maps in Valorant's ranked queue." link="/coc/town-hall-19/army" more="TH19 armies" load={() => import('./play/Now')} />
      <Play id="hall" title="A base and an army" say="Pick your Town Hall. Both open straight in Clash of Clans." link="/coc/town-hall-18/layouts" more="All bases" load={() => import('./play/TownHall')} />
      <Play id="range" title="Try a crosshair" say="Fifteen targets in Valorant's Range. Find the crosshair you're fastest with." link="/valorant/crosshairs" more="Make your own" load={() => import('./play/Range')} />
      <Play id="seeds" title="Your next world" say="Minecraft seeds worth a new save. A different one opens every day." link="/minecraft/java/seeds" more="All seeds" load={() => import('./play/Seeds')} />
      <Play id="elixir" title="Count their elixir" say="The Clash Royale habit that wins matches. Every two right answers add a card." link="/clash-royale/cards" more="All cards" load={() => import('./play/Elixir')} />
      <Play id="tekken" title="Who keeps beating you?" say="Pick the Tekken 8 fighter you lose to." link="/tekken/" more="Tekken 8" load={() => import('./play/Fighter')} />
      <Play id="wish" title="Test your luck" say="Ten wishes on the live Genshin banner, with the game's odds and none of the cost." link="/genshin-impact/wish-simulator" more="Wish simulator" load={() => import('./play/Wish')} />
      <Play id="facts" title="Did you know?" say="Checked facts, three at a time." link="/coc/tools/slang" more="CoC glossary" load={() => import('./play/Facts')} />
      <Articles />
    </div>
  );
}

const SEEN = 'pc-home-in'; // her entrance has played in this visit
const firstTime = () => { try { return !sessionStorage.getItem(SEEN); } catch { return false; } };

/** Waits until the page draws smoothly (it stutters right after a cold load, and an entrance would be lost in that); 1 s at most, the banner has nobody in it until then. */
const calm = () => new Promise<void>(done => {
  let last = performance.now(), smooth = 0;
  const end = last + 1000;
  const look = (now: number) => {
    smooth = now - last < 40 ? smooth + 1 : 0;
    last = now;
    if (smooth >= 8 || now > end) done(); else requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
});

function Hero() {
  const hero = useRef<HTMLElement>(null);
  const jett = useRef<HTMLDivElement>(null);
  const [film, setFilm] = useState<'wide' | 'phone'>(); // which video, none when less motion is asked for
  const [star, setStar] = useState<Star>(); // whose turn it is, always Jett's on phones; undefined until it's known
  const cast = star && CAST[star];
  const [live, setLive] = useState(false); // the video plays and is see-through: it takes the still's place
  useEffect(() => {
    const all = [window.matchMedia('(min-width: 641px)'), window.matchMedia('(prefers-reduced-motion: reduce)')];
    const on = () => { setFilm(all[1].matches ? undefined : all[0].matches ? 'wide' : 'phone'); setLive(false); };
    on();
    all.forEach(q => q.addEventListener('change', on));
    return () => all.forEach(q => q.removeEventListener('change', on));
  }, []);
  useLayoutEffect(() => {
    const wide = window.matchMedia('(min-width: 971px)'), on = () => setStar(wide.matches ? whoseTurn() : 'jett');
    on();
    wide.addEventListener('change', on);
    return () => wide.removeEventListener('change', on);
  }, []);
  // PCs: the scene behind Jett, and once a visit the entrance: the V slides in, then Jett arrives on a gust; the
  // moon rises over the wood, then the Queen steps out of her cloak; the city fades in as Arlecchino reaches out of the dark, hand first.
  useLayoutEffect(() => {
    if (!star) return;
    const el = hero.current!, wide = window.matchMedia('(min-width: 971px)');
    let scene: ReturnType<typeof startScene> | undefined, gone = false;
    const on = () => { scene?.stop(); scene = wide.matches && star === 'jett' ? startScene(el, still()) : undefined; };
    on();
    wide.addEventListener('change', on);
    if (wide.matches && !still() && firstTime()) {
      el.classList.add('is-waiting');
      const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
      const ready = Promise.all([document.fonts.ready, ...[...el.querySelectorAll('img')].map(img => img.decode().catch(() => {}))]);
      // The loading screen covers her until the page opens (AppShell useOpen): wait for that, and for most of its fade.
      const open = document.documentElement.classList.contains('loaded') ? Promise.resolve() : new Promise(r => window.addEventListener('pc:open', () => setTimeout(r, 250), { once: true }));
      open.then(() => Promise.race([ready, wait(2000)])).then(calm).then(async () => {
        if (gone) return;
        try { sessionStorage.setItem(SEEN, '1'); } catch { /* private mode */ }
        el.classList.replace('is-waiting', 'is-arriving');
        const video = el.querySelector('video');
        if (star !== 'jett' && video) video.currentTime = 0; // it ran behind the loading screen: her special move comes after some calm, not at once
        await wait(260);
        scene?.blow();
        await wait(1400);
        el.classList.remove('is-arriving');
      });
    }
    return () => { gone = true; el.classList.remove('is-waiting', 'is-arriving'); wide.removeEventListener('change', on); scene?.stop(); };
  }, [star]);
  // Jett drifts at a quarter of the scroll. PCs scroll .coc-main, phones the window.
  useEffect(() => {
    const img = jett.current, main = img?.closest<HTMLElement>('.coc-main');
    if (!img || still()) return;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const y = main?.scrollTop || window.scrollY;
      if (y < 900) img.style.translate = `0 ${y * 0.25}px`;
      const video = img.querySelector('video'), away = y >= 900; // out of sight: no need to play
      if (video && video.paused !== away) away ? video.pause() : video.play().catch(() => {});
    };
    const on = () => { raf ||= requestAnimationFrame(draw); };
    main?.addEventListener('scroll', on, { passive: true });
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      main?.removeEventListener('scroll', on);
      window.removeEventListener('scroll', on);
    };
  }, []);
  return (
    <section ref={hero} className={`hh-hero${star ? ' is-' + star : ''}`} aria-label="Parchrome">
      {/* PCs: his GIF is 640px wide and blurred when stretched over a PC banner, so there it's the same Jett and the
          same moves rendered sharp (scripts/moving-jett) over a drawn V, beside a painted black panel. The next visits it's
          the Archer Queen (scripts/moving-queen) before a wood and its moon, then Arlecchino (scripts/moving-arlecchino) before her city.
          Phones get Jett, the V and the panel as one picture and one plain video (scripts/moving-jett/phone.sh): iPhones can't show a see-through one. */}
      <div className="hh-wall" aria-hidden="true" />
      <div className="hh-mark" aria-hidden="true">
        {star === 'arlecchino' ? <img className="hh-wood" src={city} alt="" width={3400} height={1000} /> : star === 'queen' ? (
          <><img className="hh-moon" src={moon} alt="" width={640} height={640} /><img className="hh-wood" src={wood} alt="" width={3400} height={1000} /></>
        ) : ['hh-v', 'hh-v hh-lit'].map((c, i) => (
          <svg key={c} className={c} viewBox="0 2.1 24 19.8">
            <linearGradient id={'hhMark' + i} x1="0" y1="0" x2="0" y2="1"><stop stopColor={i ? '#ef3348' : '#5c0d18'} /><stop offset="1" stopColor={i ? '#9c1a2c' : '#3d0710'} /></linearGradient>
            <path fill={`url(#hhMark${i})`} d="M.077 2.166c-.077.038-.074.132-.076.205.002 3.074.001 6.15.001 9.225a.679.679 0 0 0 .158.463l7.64 9.55c.12.152.308.25.505.247 2.455 0 4.91.003 7.365 0 .142.02.222-.174.116-.265C10.661 15.176 5.526 8.766.4 2.35c-.08-.094-.174-.272-.322-.184z" />
            <path fill={`url(#hhMark${i})`} d="M23.792 2.152a.252.252 0 0 0-.098.083c-3.384 4.23-6.769 8.46-10.15 12.69-.107.093-.025.288.119.265 2.439.003 4.877 0 7.316.001a.66.66 0 0 0 .552-.25l2.324-2.903a.72.72 0 0 0 .144-.49c-.002-3.077 0-6.153-.003-9.23.016-.11-.1-.206-.204-.167z" />
          </svg>
        ))}
      </div>
      {star && star !== 'jett' ? <div className="hh-mist" aria-hidden="true" /> : <canvas className="hh-fx" aria-hidden="true" />}
      <div ref={jett} className={`hh-jett${live ? ' is-live' : ''}`} aria-hidden="true">
        <picture>
          <source media="(max-width: 640px)" srcSet={jettPhoneStill} width={1080} height={1080} />
          <img src={cast?.cut ?? CLEAR} alt="" width={cast?.width} height={cast?.height} fetchPriority="high" />
        </picture>
        {film && cast && <video key={film} src={film === 'phone' ? jettPhone : cast.moving} muted autoPlay loop playsInline disablePictureInPicture tabIndex={-1} onPlaying={e => { if (!live) setLive(film === 'phone' || seeThrough(e.currentTarget)); }} />}
      </div>
      <div className="hh-col hh-hero-in">
        <div className="hh-title">
          <h1><span className="hh-beta">Beta</span> <span className="hh-word">Parchrome</span> <span className="hh-line">Your Unfair <br /><em>gaming</em> <br />advantage</span></h1>
          <p>All your gaming needs in one link. We skip the junk so you don't have to.</p>
          <SearchBar />
        </div>
      </div>
    </section>
  );
}

const EXAMPLES = ['Search games, guides, resources...', 'TH18 base layouts', 'Vanilla resource packs', 'Genshin Impact banners', 'CODM loadouts', 'TH18 armies', 'Valorant crosshairs'];
/** One big button that opens the site's search; it types example searches. */
function SearchBar() {
  const { setSearchOpen } = useShell();
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (still()) return;
    let which = 0, i = EXAMPLES[0].length, typing = false, t = 0;
    const step = () => {
      i += typing ? 1 : -1;
      const text = EXAMPLES[which];
      if (box.current) box.current.textContent = text.slice(0, i) || '\u00a0';
      if (typing && i === text.length) { typing = false; t = window.setTimeout(step, 4000); return; }
      if (!i) { typing = true; which = (which + 1) % EXAMPLES.length; }
      t = window.setTimeout(step, typing ? 40 : 20);
    };
    t = window.setTimeout(step, 4000);
    return () => clearTimeout(t);
  }, []);
  return (
    <button type="button" className="hh-search" aria-label="Search games, guides and resources" onClick={() => setSearchOpen(true)}>
      <span ref={box}>{EXAMPLES[0]}</span><i><Search /></i>
    </button>
  );
}

const GAMES = sidebar.games.filter(g => g.card);
function Games() {
  return (
    <section className="hh-dock" aria-labelledby="hhGames">
      <h2 className="hh-h" id="hhGames">Pick your game</h2>
      <ul className="hh-cards" style={{ '--n': GAMES.length } as CSSProperties}>
        {GAMES.map((g, i) => {
          const soon = g.card.sub === 'Page in progress', name = g.name === 'Tekken' ? g.card.name : g.name;
          return (
            <li key={g.link} className={'hh-game' + (soon ? ' is-soon' : '')} style={{ '--i': i } as CSSProperties}>
              <a href={u(g.link)} aria-label={'Open ' + name + (soon ? ', in progress' : '')}>
                <span className="hh-cover"><img src={u(g.card.cover)} alt="" width={340} height={510} />{soon && <em>In progress</em>}</span>
                <b><span>{name}</span>{g.short && <small>{g.short}</small>}<Arrow /></b>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const gameOf = (name: string) => sidebar.games.find(g => g.name === name)!;
const BANNERS = '/genshin-impact/banners';
const TOPICS = [
  { name: 'Tournament Layouts', game: 'Clash of Clans', link: '/coc/town-hall-18/layouts', art: tournament, isNew: true },
  { name: 'Meta Tier List', game: 'Mobile Legends', link: '/mobile-legends/tier-list', art: metaTierList },
  { name: 'Attachments', game: 'Call of Duty', link: '/call-of-duty-mobile/attachments', art: '/icons/home/codm-loadouts.webp' },
  { name: 'Java Worlds', game: 'Minecraft', link: '/minecraft/java/worlds', art: '/icons/home/mc-hcpc.webp' },
  { name: 'Current Banners', game: 'Genshin Impact', link: BANNERS, art: '/icons/home/genshin.webp' },
  { name: 'Player Tracker', game: 'Valorant', link: '/valorant/player/', art: '/icons/tiles/valorant.webp', at: 'right' },
  { name: 'Best Meta Decks', game: 'Clash Royale', link: '/clash-royale/decks', art: metaDecks },
];
function Trending() {
  // The banners card shows whoever is on the live wishes; its own art stays when the feed doesn't arrive.
  const [wish, setWish] = useState<string[]>();
  useEffect(() => {
    let on = true;
    giFeed().then(f => on && setWish(genshin(f, Date.now()).find(e => e.id === 'wish')?.pics), () => {});
    return () => { on = false; };
  }, []);
  return (
    <section className="hh-col hh-trend" aria-labelledby="hhTrend">
      <h2 className="hh-h" id="hhTrend">Trending topics</h2>
      <ul className="hh-topics">
        {TOPICS.map(t => (
          <li key={t.link}>
            <a href={u(t.link)}>
              <span className="hh-pic">
                {t.isNew && <em>New</em>}
                {t.link === BANNERS && wish?.length
                  ? <span className="hh-wish">{wish.map(p => <img key={p} src={p} alt="" width={320} height={512} />)}</span>
                  : <img src={t.art.startsWith('/icons/') ? u(t.art) : t.art} alt="" width={800} height={450} style={{ objectPosition: t.at }} />}
                <img className="hh-gi" src={u(gameOf(t.game).icon)} alt="" width={34} height={34} />
              </span>
              <span className="hh-tx"><b>{t.name}</b><small>{gameOf(t.game).card.name}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// The newest article of each game first, so one game's batch can't fill the row, then the newest of the rest.
const LIVE = articles.articles.filter(a => a.status === 'live').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
const FIRST = LIVE.filter((a, i) => LIVE.findIndex(b => b.game === a.game) === i);
const LATEST = [...FIRST, ...LIVE.filter(a => !FIRST.includes(a))].slice(0, 4);
const GAME_NAME: Record<string, string> = { coc: 'Clash of Clans', minecraft: 'Minecraft', valorant: 'Valorant', 'mobile-legends': 'Mobile Legends' };
function Articles() {
  return (
    <section className="hh-col hh-articles" aria-labelledby="hhArticles">
      <div className="hh-head"><h2 className="hh-h" id="hhArticles">Latest articles</h2><a className="hh-key" href={u('/articles/')}>All {LIVE.length} <Arrow /></a></div>
      <ul>
        {LATEST.map(a => (
          <li key={a.id}>
            <a href={u('/articles/' + a.game + '/' + a.id)}>
              <span className="hh-thumb"><img src={u(a.image)} alt="" width={800} height={450} loading="lazy" decoding="async" /></span>
              <b>{a.title}</b><small>{GAME_NAME[a.game] || a.game} · {a.read} min<span> read</span></small>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Glowing specks over the smoke. Seeded, so the built page and the browser draw the same ones. */
function Embers({ n, seed }: { n: number; seed: number }) {
  const rnd = (a: number, b: number) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  return (
    <div className="hh-embers" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const d = rnd(7, 13), size = rnd(1.5, 3.2).toFixed(1) + 'px';
        return <i key={i} style={{
          left: rnd(2, 98).toFixed(1) + '%', bottom: rnd(0, 45).toFixed(1) + '%', width: size, height: size,
          '--o': rnd(0.4, 0.85).toFixed(2), '--h': '-' + rnd(140, 300).toFixed(0) + 'px', '--x': rnd(-40, 40).toFixed(0) + 'px',
          animationDuration: d.toFixed(1) + 's', animationDelay: '-' + rnd(0, d).toFixed(1) + 's',
        } as CSSProperties} />;
      })}
    </div>
  );
}
