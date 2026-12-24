// /minecraft: the lobby. The banner is the design Adrian picked (Dec 21 2026): the title on the left, a window onto worlds
// on the right, the newest version and Mojang's news at its foot. Then the popular tools (as /coc/'s), three short lists
// of packs, popular commands, the top 10 worlds and the articles. Dec 24 2026: no small labels over titles, nothing
// hidden behind arrows, and every world and pack says who made it and which site it is on.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { favicon, useCmdModal, useJson, type Cmd } from '../hub/parts';
import { List, NewsModal, useNews } from '../hub/News';
import { longAgo, useVersions, type Ver, type Vers } from '../hub/versions';
import { TOOLS } from '../hub/Hubs';
import { CmdRows } from '../java/Commands';
import { Pic, to, useList } from '../java/parts';
import { startHeroFx } from './heroFx';
import { PACKS, PICKS, SLIDES, TOP_TOOLS, WORLDS } from './data';
import './lobby.css';

const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
// the tools hub also lists Commands (a Java page); the count is the /minecraft/tools/ pages, as the nav has them
const LIVE_TOOLS = TOOLS.filter(t => t.href.startsWith('/minecraft/tools/'));

/** A section's title, its one line and the link to the whole page. */
function Head({ id, title, last, sub, all, children }: { id: string; title: string; last: string; sub: string; all?: string; children?: ReactNode }) {
  return (
    <header className="mch-sec-head">
      <div className="mch-sec-text">
        <h2 className="mch-sec-title" id={id}>{title}{' '}<em>{last}.</em></h2>
        <p className="mch-sec-sub">{sub}</p>
      </div>
      {all && <div className="mch-sec-act"><a className="art-all" href={all}>{children}{ARROW}</a></div>}
    </header>
  );
}

/** Who made it, and the site it is on. */
const From = ({ by, site, href }: { by: string; site: string; href: string }) => (
  <small className="mlf">{by && <span>by {by}</span>}<span className="mlf-site"><img src={href.startsWith('http') ? favicon(new URL(href).hostname) : '/icons/parchrome-logo.svg'} alt="" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} />{site}</span></small>
);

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
          <span className="mlx-txt" key={on}><b>{w.name}</b><small>by {w.by} on Planet Minecraft</small></span>
          <span className="ml-btn mlx-get">Get world{ARROW}</span>
        </span>
      </a>
      <div className="mlx-more">
        {PICKS.map(x => (
          <a key={x.img} href={x.href} target="_blank" rel="noopener">
            <img src={x.img} alt="" decoding="async" />
            <span><b>{x.name}</b><small><i>by </i>{x.by}</small></span>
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

// the newest versions, then Mojang's three newest Java posts (the hub's own feed and rows); the key opens them all
function Strip({ v, news, onNotes }: { v: Vers; news: News; onNotes: () => void }) {
  const rel = v && v.release, snap = v && v.snapshot;
  const when = (x: Ver) => x.days !== null && <i>{longAgo(x.days)}</i>;
  return (
    <div className="mch-frame">
      <div className="mls">
        <div className="mls-top">
          <p className="mls-line">
            <span id="mlRel">Newest Java <b>{rel ? rel.id : v === false ? 'N/A' : '…'}</b>{rel && when(rel)}</span>
            {snap && <span id="mlSnap">Snapshot <b>{snap.id}</b>{when(snap)}</span>}
          </p>
          <button type="button" className="mls-notes" onClick={onNotes} aria-label="All Java news">{NOTES}<span>All Java news</span></button>
        </div>
        <div className="mch-wire-list mls-news" role="region" aria-label="Java news from Mojang"><List list={news} count={3} short /></div>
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
          <Head id="toolsT" title="Popular" last="tools" sub="Free, with nothing to install." all="/minecraft/tools/">All {LIVE_TOOLS.length} tools</Head>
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

// every row opens its world; on a PC, pointing at one (or moving to it with Tab) shows it large beside the list
function WorldsBand() {
  const [on, setOn] = useState(0);
  const w = WORLDS[on];
  return (
    <div className="mch-ch ml-band" id="ch-worlds">
      <div className="mch-frame">
        <section className="mch-sec" id="worlds" aria-labelledby="worldsT">
          <Head id="worldsT" title="Top 10" last="worlds" sub="Parkour maps, whole cities and one-block starts." all="/minecraft/java/worlds">All worlds</Head>
          <div className="mlw">
            <a className="mlw-view" {...to(w.href)}>
              <span className="mlw-pic">
                {WORLDS.map((x, i) => <img key={x.img} src={x.img} alt="" loading={i ? 'lazy' : undefined} decoding="async" className={i === on ? 'is-on' : ''} />)}
              </span>
              <span className="mlw-cap">
                <b>{w.name}</b>
                <span className="mlw-desc">{w.desc}{w.ver && `. For Java ${w.ver}`}</span>
                <From {...w} />
                <span className="ml-btn ml-btn--red mlw-play">{w.href.startsWith('http') ? 'Get world' : 'Open'}{ARROW}</span>
              </span>
            </a>
            <ol className="mlw-list">
              {WORLDS.map((x, i) => (
                <li key={x.name}>
                  <a
                    className={i === on ? 'is-on' : ''} {...to(x.href)}
                    onPointerEnter={e => { if (e.pointerType === 'mouse') setOn(i); }}
                    onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setOn(i); }}
                  >
                    <i>{i + 1}</i>
                    <img src={x.img} alt="" loading="lazy" decoding="async" />
                    <span><b>{x.name}</b><From {...x} /></span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ articles ═════════════════════════

interface Article { id: string; game: string; title: string; image: string; date?: string; status: string; link?: string }

// the ones you can read, newest first: an article that isn't written yet is not listed
function ArticlesBand() {
  const data = useJson<{ articles?: Article[] }>('/articles.json');
  const list = data ? (data.articles || []).filter(a => a.game === 'minecraft' && a.status === 'live').sort((a, b) => (b.date || '').localeCompare(a.date || '')) : [];
  if (data !== null && !list.length) return null;
  return (
    <div className="mch-ch mch-ch--play ml-strip" id="ch-play">
      <div className="mch-frame">
        <section className="mch-sec" id="mc-articles" aria-labelledby="asTitle">
          <Head id="asTitle" title="Popular" last="articles" sub="Step by step, with pictures." all="/articles/">All articles</Head>
          <div className="mla">
            {list.map(a => (
              <a key={a.id} href={a.link || `/articles/${a.game}/${a.id}`}>
                <span className="mla-pic"><img src={a.image} alt="" loading="lazy" decoding="async" /></span>
                <b>{a.title}</b>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ packs, shaders, modpacks ═════════════════════════

function PacksBand() {
  return (
    <div className="mch-ch ml-band" id="ch-packs">
      <div className="mch-frame">
        <section className="mch-sec" id="packs" aria-labelledby="mc-mods-t">
          <Head id="mc-mods-t" title="Popular" last="packs" sub="Each one opens on its own site." />
          <div className="mlp">
            {PACKS.map(({ name, all, list }) => (
              <section key={name} aria-label={name}>
                <h3><a href={all}>{name}<span>See all{ARROW}</span></a></h3>
                <ol>
                  {list.map(([title, by, site, img, href]) => (
                    <li key={title}><a {...to(href)}><span className="mlp-pic"><Pic src={img} /></span><span><b>{title}</b><From by={by} site={site} href={href} /></span></a></li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// ═════════════════════════ popular commands ═════════════════════════

function CommandsBand() {
  const data = useList<{ commands: (Cmd & { home?: number })[] }>('commands');
  const { show, modal } = useCmdModal();
  const list = data ? data.commands.filter(c => c.home).sort((a, b) => a.home! - b.home!) : [];
  return (
    <div className="mch-ch mch-ch--play ml-strip" id="ch-build" role="region" aria-label="Commands">
      <div className="mch-frame">
        <section className="mch-sec ml-cmds" id="mc-commands" aria-labelledby="mc-commands-t">
          <Head id="mc-commands-t" title="Popular" last="commands" sub="Paste one into chat or a command block." all="/minecraft/java/commands">All commands</Head>
          <div className="mr mlc">
            {data === false ? <p className="mr-none">The commands did not load. Refresh the page to try again.</p>
              : data ? <CmdRows cmds={list} show={show} />
                : <div className="mr-cmds" aria-busy="true">{Array.from({ length: 5 }, (_, i) => <div key={i} className="mr-row" />)}</div>}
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
  return (
    <div className="coc-content">
      <div className="mch mlpage">
        <Hero>
          <Strip v={v} news={news} onNotes={() => setNotes(true)} />
        </Hero>
        <ToolsBand />
        <PacksBand />
        <CommandsBand />
        <WorldsBand />
        <ArticlesBand />
      </div>
      {mounted && <NewsModal open={notes} onClose={closeNotes} list={news} />}
    </div>
  );
}
