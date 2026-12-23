// /minecraft: the lobby. Dec 21 2026 rebuild (Adrian: "header too big, contents too detailed", CoC and Genshin as
// the bar). The banner is the C1 design Adrian picked on the canvas, swapped: the title on the left, a window onto
// four worlds on the right, and the strip of live numbers and Mojang's news at its foot. Then the popular tools (as
// /coc/'s), the packs as three rows, popular commands, the top 10 worlds as a list with a big preview, and the
// articles last, over the footer. Dec 22 2026, Adrian: the Piglin's barter came out ("i dont want it anymore"), then
// the questions.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { TermRow, useCmdModal, useJson, useReveals, type Cmd } from '../hub/parts';
import { List, NewsModal, useNews } from '../hub/News';
import { useVersions, shortAgo, type Ver, type Vers } from '../hub/versions';
import { TOOLS } from '../hub/Hubs';
import { startHeroFx } from './heroFx';
import { MODPACKS, PACKS, PICKS, SHADERS, SLIDES, TOP_TOOLS, WORLDS, type Mod, type World } from './data';
import './lobby.css';

const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
// the tools hub also lists Commands (a Java page); the count is the /minecraft/tools/ pages, as the nav has them
const LIVE_TOOLS = TOOLS.filter(t => t.href?.startsWith('/minecraft/tools/') && !t.soon);

function Sub({ children }: { children: ReactNode }) {
  return <p className="mch-sec-sub">{children}</p>;
}

function AllLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="art-all" href={href}>{children}{ARROW}</a>;
}

// ═════════════════════════ banner ═════════════════════════

// the big picture takes SLIDES in turn: the lit bar's fill (CSS, 6s) ends the slide, so pausing it (pointer or focus
// in the window) pauses the show; with reduced motion the bar has no animation and the slides wait for a click
function WorldPick() {
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  const w = SLIDES[on];
  return (
    <section
      className={'mlx' + (hold ? ' is-hold' : '')} aria-labelledby="mlxT" aria-roledescription="carousel"
      onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false); }}
    >
      <header className="mlx-head">
        <h2 id="mlxT">World pick</h2>
        <span className="mlx-dots">
          {SLIDES.map((x, i) => (
            <button key={x.img} type="button" className={i === on ? 'is-on' : ''} aria-label={'Show ' + x.name} aria-current={i === on} onClick={() => setOn(i)}>
              <i onAnimationEnd={e => { if (e.target === e.currentTarget) setOn((i + 1) % SLIDES.length); }} />
            </button>
          ))}
        </span>
      </header>
      <a className="mlx-shot" href={w.href} target="_blank" rel="noopener">
        <span className="mlx-pic">
          {SLIDES.map((x, i) => <img key={x.img} src={x.img} alt="" decoding="async" className={i === on ? 'is-on' : ''} />)}
        </span>
        <span className="mlx-cap">
          <span className="mlx-txt" key={on}><b>{w.name}</b><small>{w.by} · {w.line}</small></span>
          <span className="ml-btn mlx-get">Get world{ARROW}</span>
        </span>
      </a>
      <div className="mlx-more">
        {PICKS.map(x => (
          <a key={x.img} href={x.href} target="_blank" rel="noopener" aria-label={x.name + ', by ' + x.by}>
            <img src={x.img} alt="" decoding="async" />
            <b>{x.name}</b>
          </a>
        ))}
      </div>
    </section>
  );
}

// the strip comes in as children: it is the banner's last row, at the foot of the screen (as /valorant's live strip)
function Hero({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const fx = startHeroFx(hero.current) as { stop: () => void } | null;
    return () => fx?.stop();
  }, []);
  return (
    <header className="ml-hero mlh" id="mlHero" ref={hero}>
      <div className="ml-art" aria-hidden="true">
        <picture>
          <source media="(max-width: 970px)" srcSet="/images/minecraft/lobby/nether-phone.webp" />
          {' '}
          <img className="ml-art-img" src="/images/minecraft/lobby/nether.webp" alt="" width="1920" height="1080" fetchPriority="high" decoding="async" />
        </picture>
        <canvas className="ml-fx" id="mlFx" />
      </div>
      <div className="mch-frame ml-hero-grid">
        <div className="ml-copy">
          <p className="ml-kicker"><span>Free tools</span><span>Worlds</span><span>Packs</span></p>
          <h1 className="ml-title">
            <span className="ml-title-line">Minecraft</span>
            <br />
            <em>Java Edition</em>
          </h1>
          <p className="ml-desc">Free tools for commands, items and seeds, plus hand-picked worlds, packs and shaders.</p>
          <div className="ml-cta">
            <a className="ml-btn" href="/minecraft/java/worlds">All worlds</a>
            <a className="ml-btn ml-btn--red" href="/minecraft/tools/">Browse tools{ARROW}</a>
          </div>
        </div>
        <WorldPick />
      </div>
      {children}
    </header>
  );
}

// ═════════════════════════ live strip ═════════════════════════

const NOTES = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></svg>;

type News = ReturnType<typeof useNews>;

// the line of live numbers, then Mojang's three newest Java posts (the hub's own feed and rows); the key opens them all
function Strip({ v, news, onNotes }: { v: Vers; news: News; onNotes: () => void }) {
  const rel = v && v.release, snap = v && v.snapshot;
  const when = (x: Ver) => x.days !== null && <i>{x.date} · {x.days <= 0 ? 'today' : shortAgo(x.days) + ' ago'}</i>;
  return (
    <div className="mch-frame">
      <div className="mls">
        <div className="mls-top">
          <p className="mls-line">
            <span className="mls-live">Live</span>
            <span id="mlRel">Java <b>{rel ? rel.id : v === false ? 'N/A' : '…'}</b>{rel && when(rel)}</span>
            {snap && <span id="mlSnap">Snapshot <b>{snap.id}</b>{when(snap)}</span>}
          </p>
          <button type="button" className="mls-notes" onClick={onNotes} aria-label="All patch notes">{NOTES}<span>All patch notes</span></button>
        </div>
        <div className="mch-wire-list mls-news" role="region" aria-label="Patch notes from Mojang"><List list={news} count={3} short /></div>
      </div>
    </div>
  );
}

// ═════════════════════════ popular tools ═════════════════════════

// /coc/'s tools section (Adrian, Dec 22 2026: "the same as clash of clans tools, simple but elegant"): the names set
// big, two to a row, a hairline between rows; the hub gives each its name and item, TOP_TOOLS the line
const TOP = TOP_TOOLS.map(([href, line, icon]) => {
  const t = LIVE_TOOLS.find(x => x.href === href)!;
  return t && { ...t, line, icon: icon || t.icon };
}).filter(Boolean);

function ToolsBand() {
  return (
    <div className="mch-ch ml-band" id="ch-tools">
      <div className="mch-frame">
        <section className="mch-sec" id="tools" aria-labelledby="toolsT">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h2 className="mch-sec-title" id="toolsT">Popular{' '}<em>tools.</em></h2>
              <Sub>Ten of the {LIVE_TOOLS.length}. Free, with nothing to install.</Sub>
            </div>
            <div className="mch-sec-act"><AllLink href="/minecraft/tools/">All tools</AllLink></div>
          </header>
          <ol className="mlt">
            {TOP.map(t => (
              <li key={t.href}>
                <a className="mlt-row" href={t.href}>
                  <img src={t.icon} alt="" width="40" height="40" loading="lazy" decoding="async" />
                  <b>{t.name}</b>
                  <span>{t.line}</span>
                  {ARROW}
                </a>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ top 10 worlds ═════════════════════════

const ext = (w: World) => (w.ext ? { target: '_blank', rel: 'noopener' } : {});
const plain = (w: World) => w.name.replace(/^\d+\.\s*/, '');

function WorldsBand() {
  const [on, setOn] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const w = WORLDS[on];
  const pick = (i: number, focus = false) => {
    const n = Math.max(0, Math.min(WORLDS.length - 1, i));
    setOn(n);
    if (focus) rows.current[n]?.focus();
  };
  const open = (x: World) => { if (x.ext) window.open(x.href, '_blank', 'noopener'); else location.href = x.href; };
  const facts = [w.tag, w.ver && 'Java ' + w.ver, w.players && w.players + ' players', w.by && 'by ' + w.by].filter(Boolean);
  return (
    <div className="mch-ch ml-band" id="ch-worlds">
      <div className="mch-frame">
        <section className="mch-sec" id="worlds" aria-labelledby="worldsT">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h2 className="mch-sec-title" id="worldsT">Top 10{' '}<em>worlds.</em></h2>
              <Sub>Parkour maps, whole cities and one-block starts.</Sub>
            </div>
            <div className="mch-sec-act"><AllLink href="/minecraft/java/worlds">All worlds</AllLink></div>
          </header>
          <div className="mlw">
            <a className="mlw-view" href={w.href} {...ext(w)} aria-live="polite">
              <span className="mlw-shot">
                <span className="mlw-pic">
                  {WORLDS.map((x, i) => <img key={x.img} src={x.img} alt="" loading={i ? 'lazy' : undefined} decoding="async" className={i === on ? 'is-on' : ''} />)}
                </span>
                <span className="mlw-rank">#{on + 1}</span>
              </span>
              <span className="mlw-cap">
                <b>{plain(w)}</b>
                <span className="mlw-desc">{w.desc}</span>
                <span className="mlw-facts">{facts.map(f => <i key={f as string}>{f}</i>)}</span>
                <span className="ml-btn ml-btn--red mlw-play">{w.ext ? 'Get world' : 'Open'}{ARROW}</span>
              </span>
            </a>
            <ul className="mlw-list" role="listbox" aria-label="Top 10 worlds">
              {WORLDS.map((x, i) => (
                <li
                  key={x.href + i}
                  ref={el => { rows.current[i] = el; }}
                  className={'mlw-row' + (i === on ? ' is-on' : '')}
                  role="option" aria-selected={i === on} tabIndex={i === on ? 0 : -1}
                  onClick={() => (i === on ? open(x) : pick(i))}
                  onPointerEnter={e => { if (e.pointerType === 'mouse') pick(i); }}
                  onKeyDown={e => {
                    if (e.key === 'Enter') { e.preventDefault(); open(x); }
                    const step = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
                    if (step) { e.preventDefault(); pick(i + step, true); }
                  }}
                >
                  <span className="mlw-n">{String(i + 1).padStart(2, '0')}</span>
                  <img src={x.img} alt="" loading="lazy" decoding="async" />
                  <span className="mlw-t"><b>{plain(x)}</b><small>{x.by ? 'by ' + x.by : x.desc}</small></span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ articles ═════════════════════════

interface Article { id: string; game: string; category: string; title: string; image: string; date?: string; status: string; link?: string }
interface Articles { games?: Record<string, { name?: string }>; articles?: Article[] }

const fmtDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

function Slide({ a, game }: { a: Article; game?: string }) {
  const soon = a.status !== 'live';
  const date = !soon && a.date ? <time dateTime={a.date}>{fmtDate(a.date)}</time> : null;
  const inner = <>
    <div className="art-row-media">
      <img src={a.image} alt="" loading="lazy" decoding="async" />
      <span className="asp-wm"><img src="/icons/parchrome-logo.svg" alt="" /><span>Parcore</span></span>
      <div className="art-chips"><span className="art-cat">{a.category}</span>{soon && <span className="art-soon">Coming soon</span>}</div>
    </div>
    <h3 className="art-title">{a.title}</h3>
    <p className="art-slide-foot">{date}{date && game && <span aria-hidden="true">·</span>}{game}</p>
  </>;
  return soon ? <div className="art-slide is-soon">{inner}</div> : <a className="art-slide" href={a.link}>{inner}</a>;
}

/** The arrows (and the progress bar, where there is one) of every row in the box that scrolls sideways. */
function useRowArrows(root: React.RefObject<HTMLElement | null>, ready: boolean) {
  useEffect(() => {
    if (!ready || !root.current) return;
    const offs: (() => void)[] = [];
    root.current.querySelectorAll<HTMLElement>('.art-nav[data-for]').forEach(nav => {
      const track = document.getElementById(nav.dataset.for!);
      const [prev, next] = nav.querySelectorAll('button');
      if (!track || !prev || !next) return;
      const step = () => {
        const [a, b] = track.children as unknown as HTMLElement[];
        return a ? (b ? b.offsetLeft - a.offsetLeft : a.offsetWidth) : 0;
      };
      const bar = root.current!.querySelector<HTMLElement>(`.art-progress[data-for="${nav.dataset.for}"] span`);
      const sync = () => {
        const max = track.scrollWidth - track.clientWidth;
        prev.disabled = track.scrollLeft < 4;
        next.disabled = track.scrollLeft > max - 4;
        if (!bar || !track.scrollWidth) return;
        const i = step() ? track.scrollLeft / step() : 0; // cards scrolled past
        const n = step() ? max / step() : 0; // cards it takes to reach the end
        const first = track.clientWidth / track.scrollWidth;
        let fill = n <= 0 ? 1 : i < 1 ? i * first : n <= 1 ? 1 : first + ((1 - first) * (i - 1)) / (n - 1);
        if (track.scrollLeft > max - 4 || i > n - 0.02) fill = 1;
        bar.style.transform = `scaleX(${Math.max(0, Math.min(1, fill))})`;
      };
      const back = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
      const on = () => track.scrollBy({ left: step(), behavior: 'smooth' });
      prev.addEventListener('click', back);
      next.addEventListener('click', on);
      track.addEventListener('scroll', sync, { passive: true });
      addEventListener('resize', sync);
      sync();
      offs.push(() => {
        prev.removeEventListener('click', back);
        next.removeEventListener('click', on);
        track.removeEventListener('scroll', sync);
        removeEventListener('resize', sync);
      });
    });
    return () => offs.forEach(f => f());
  }, [root, ready]);
}

const NAV_BACK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" /></svg>;
const NAV_ON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9.5 6l6 6-6 6" /></svg>;

function ArticlesBand({ data }: { data: Articles | null | false }) {
  const list = useMemo(() => {
    if (!data) return [];
    const all = (data.articles || []).map(a => ({ link: '/articles/' + a.game + '/' + a.id, ...a })).filter(a => a.game === 'minecraft');
    // the live ones first, newest first; the coming-soon ones after them
    return all.sort((a, b) => +(b.status === 'live') - +(a.status === 'live') || (b.date || '').localeCompare(a.date || ''));
  }, [data]);
  const games = (data && data.games) || {};
  return (
    <div className="mch-ch mch-ch--play" id="ch-play" role="region" aria-label="Guides">
      <section className="as-band mch-art" id="mc-articles" aria-labelledby="asTitle">
        <div className="lob-head lob-head--row">
          <h3 className="lob-title" id="asTitle">Popular{' '}<em>articles.</em></h3>
          {' '}
          <a className="art-all" href="/articles/">View more{ARROW}</a>
        </div>
        <div className="art-track" id="mcArticles" data-game="minecraft" data-variant="slide">
          {list.map(a => <Slide key={a.id} a={a} game={games[a.game]?.name} />)}
        </div>
        <div className="art-pager">
          <div className="art-progress" data-for="mcArticles" aria-hidden="true"><span /></div>
          <div className="art-nav" data-for="mcArticles">
            <button type="button" aria-label="Previous article">{NAV_BACK}</button>
            {' '}
            <button type="button" aria-label="Next article">{NAV_ON}</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ═════════════════════════ packs, shaders, modpacks ═════════════════════════

// one row each, no tabs (Adrian, Dec 22 2026): every row has its own title, arrows and "View all", and shows 7.3 cards
// so the cut one says the row goes on
const ROWS: [string, string, string, Mod[]][] = [
  ['mlPacks', 'Resource packs', '/minecraft/java/resource-packs', PACKS],
  ['mlShaders', 'Shaders', '/minecraft/java/shaders', SHADERS],
  ['mlModpacks', 'Modpacks', '/minecraft/java/mods', MODPACKS],
];

function PacksBand() {
  return (
    <div className="mch-ch ml-band" id="ch-packs">
      <div className="mch-frame">
        <section className="mch-sec ml-row" id="packs" aria-labelledby="mc-mods-t">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h2 className="mch-sec-title" id="mc-mods-t">Popular{' '}<em>packs.</em></h2>
              <Sub>Each one opens on the site that hosts it.</Sub>
            </div>
          </header>
          {ROWS.map(([id, name, all, mods]) => (
            <div className="mlp-row" key={id} role="region" aria-labelledby={id + 'T'}>
              <div className="mlp-head">
                <h3 id={id + 'T'}>{name}</h3>
                {/* the link, then one chevron pair: no arrow on the link, so the head carries two arrows, not three */}
                <a className="art-all" href={all}>View all</a>
                <div className="art-nav mch-row-nav" data-for={id}>
                  <button type="button" aria-label={'Scroll ' + name.toLowerCase() + ' back'}>{NAV_BACK}</button>
                  <button type="button" aria-label={'Scroll ' + name.toLowerCase() + ' on'}>{NAV_ON}</button>
                </div>
              </div>
              <div className="mch-mods mch-mods--row" id={id}>
                {mods.map(([href, img, title, desc, dom, site]) => (
                  <a key={href} className="mch-mod" href={href} target="_blank" rel="noopener">
                    <div className="mch-mod-media">
                      <img src={img} alt="" loading="lazy" decoding="async" />
                    </div>
                    <h4 className="mch-mod-name" title={desc}>{title}</h4>
                    <span className="mch-src">
                      <img src={`https://www.google.com/s2/favicons?domain=${dom}&sz=64`} alt="" loading="lazy" decoding="async" />
                      <b>{site}</b>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ popular commands ═════════════════════════

function CommandsBand() {
  const data = useJson<{ commands: Cmd[] }>('/mc-commands.json');
  const { show, modal } = useCmdModal();
  const list = data ? data.commands.filter(c => (c as Cmd & { home?: number }).home).sort((a, b) => ((a as Cmd & { home: number }).home - (b as Cmd & { home: number }).home)) : [];
  return (
    <div className="mch-ch mch-ch--play ml-strip" id="ch-build" role="region" aria-label="Commands">
      <div className="mch-frame">
        <section className="mch-sec ml-cmds" id="mc-commands" aria-labelledby="mc-commands-t">
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h2 className="mch-sec-title" id="mc-commands-t">Popular{' '}<em>commands.</em></h2>
              <Sub>Copy one and paste it into chat or a command block.</Sub>
            </div>
            <div className="mch-sec-act"><AllLink href="/minecraft/java/commands">View all</AllLink></div>
          </header>
          <div className="mch-term">
            <ul className="mch-term-list" id="homeCmdList">
              {list.map(c => <TermRow key={c.name} c={c} onOpen={show} />)}
            </ul>
          </div>
        </section>
      </div>
      {modal}
    </div>
  );
}

// ═════════════════════════ the page ═════════════════════════

export function Lobby() {
  const v = useVersions();
  const news = useNews();
  const [notes, setNotes] = useState(false);
  const closeNotes = useState(() => () => setNotes(false))[0];
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const articles = useJson<Articles>('/articles.json');
  const root = useRef<HTMLDivElement>(null);
  useRowArrows(root, articles !== null);
  useReveals(root);
  return (
    <div className="coc-content" ref={root}>
      <div className="mch mlpage">
        <Hero>
          <Strip v={v} news={news} onNotes={() => setNotes(true)} />
        </Hero>
        <ToolsBand />
        <PacksBand />
        <CommandsBand />
        <WorldsBand />
        <ArticlesBand data={articles} />
      </div>
      {mounted && <NewsModal open={notes} onClose={closeNotes} list={news} />}
    </div>
  );
}
