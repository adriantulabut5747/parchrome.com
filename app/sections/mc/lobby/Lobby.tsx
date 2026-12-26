// /minecraft: the lobby. The banner is the design Adrian picked (Dec 21 2026): the title on the left, a window onto worlds
// on the right, the newest version and Mojang's news at its foot. Everything under it is what he picked on a board
// (Dec 26 2026, "doesnt feel alive"): the tools as an inventory, a crafting table to try, three pack posters, commands as loot, a ranking of worlds and two article covers. No small labels over titles,
// nothing hidden behind arrows, and every world and pack says who made it and which site it is on.
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import articles from '~/data/articles.json';
import { itemPic, reducedMotion, u } from '../core';
import { scene } from '../Hero';
import { useCmdModal, type Cmd } from '../hub/parts';
import { List, NewsModal, useNews } from '../hub/News';
import { longAgo, useVersions, type Ver, type Vers } from '../hub/versions';
import { TOOLS } from '../hub/Hubs';
import { isLong } from '../java/find';
import { to, useList } from '../java/parts';
import { CopyBtn } from '../parts';
import { book, type Data as RecipeData } from '../tools/Recipes';
import { startHeroFx } from './heroFx';
import { ANIMALS, COVERS, MAKE, PACKS, PICKS, SLIDES, WORLDS } from './data';
import './lobby.css';

const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
// the tools hub also lists Commands (a Java page); the count is the /minecraft/tools/ pages, as the nav has them
const LIVE_TOOLS = TOOLS.filter(t => t.href.startsWith('/minecraft/tools/'));

// here and not in public/, which git leaves out
const ART = import.meta.glob<string>('./art/*.webp', { eager: true, query: '?no-inline', import: 'default' });
/** One of the lobby's own pictures (lobby/art): the pack screenshots, the first world, the two animals, the articles' covers. */
const art = (name: string) => ART[`./art/${name}.webp`];

/** A section's title and the link to the whole page. */
const Head = ({ id, title, all, children }: { id: string; title: string; all?: string; children?: ReactNode }) => (
  <header className="mln-head">
    <h2 className="mch-sec-title" id={id}>{title}</h2>
    {all && <a className="art-all" href={u(all)}>{children}{ARROW}</a>}
  </header>
);

/** Who made it, and the site it is on. */
const From = ({ by, site }: { by: string; site: string }) => <small className="mlf">{by ? `by ${by} on ${site}` : 'On ' + site}</small>;

/** [ref, is it this near the screen]. What is heavy loads then. With `follow` it starts true and turns false when it has
    left the screen, so what moves can stop (.is-still). */
function useNear<T extends Element>(margin: string, follow = false) {
  const ref = useRef<T>(null), [near, set] = useState(follow);
  useEffect(() => {
    const o = new IntersectionObserver(e => { const on = e.at(-1)!.isIntersecting; if (on || follow) set(on); if (on && !follow) o.disconnect(); }, { rootMargin: margin });
    o.observe(ref.current!);
    return () => o.disconnect();
  }, [margin, follow]);
  return [ref, near] as const;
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
  const [hero, live] = useNear<HTMLElement>('0px', true);
  useEffect(() => {
    const fx = startHeroFx(hero.current) as { stop: () => void } | null;
    return () => fx?.stop();
  }, [hero]);
  return (
    <header className={'ml-hero mlh' + (live ? '' : ' is-still')} id="mlHero" ref={hero}>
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

const pace = (v: Record<string, string>) => v as CSSProperties;

// ═════════════════════════ tools ═════════════════════════

const slug = (href: string) => href.split('/').at(-1)!;
const START = LIVE_TOOLS.findIndex(t => t.href.endsWith('/seed-map'));

// The 24 tools as an inventory. Pointing at one (or moving to it with Tab) fills the screen above with its scene and a
// click opens it; a finger can't point, so its first tap shows the tool and the next one opens it.
function ToolsBand() {
  const [on, setOn] = useState(START);
  const [pics, setPics] = useState([START]); // the scene on top, and the one it fades in over
  const finger = useRef(false), [ref, live] = useNear<HTMLElement>('0px', true);
  const t = LIVE_TOOLS[on];
  useEffect(() => {
    let here = true;
    const img = new Image();
    img.src = scene(slug(LIVE_TOOLS[on].href));
    img.decode().catch(() => {}).then(() => here && setPics(p => (p.at(-1) === on ? p : [p.at(-1)!, on])));
    return () => { here = false; };
  }, [on]);
  return (
    <section className={'mch-frame' + (live ? '' : ' is-still')} id="tools" aria-labelledby="toolsT" ref={ref}>
      <Head id="toolsT" title={LIVE_TOOLS.length + ' free tools.'} />
      <div className="mlt ml-box">
        <div className="mlt-see">
          {pics.map(i => <img key={i} className="mlt-scene" src={scene(slug(LIVE_TOOLS[i].href))} alt="" width="1600" height="560" loading="lazy" decoding="async" />)}
          <div className="mlt-t" key={on}>
            <img src={u(t.icon)} alt="" width="64" height="64" />
            <h3>{t.name}</h3>
            <p>{t.desc}</p>
            <a className="ml-btn ml-btn--red" href={u(t.href)} aria-label={'Open ' + t.name}>Open tool{ARROW}</a>
          </div>
        </div>
        <ul className="mlt-slots" onPointerDown={e => { finger.current = e.pointerType !== 'mouse'; }}>
          {LIVE_TOOLS.map((x, i) => (
            <li key={x.href}>
              {/* on the way down (capture): the site's own link handler listens there too, after React */}
              <a
                href={u(x.href)} aria-label={x.name} className={i === on ? 'is-on' : ''}
                onPointerEnter={e => { if (e.pointerType === 'mouse') setOn(i); }}
                onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setOn(i); }}
                onClickCapture={e => { if (finger.current && i !== on) { e.preventDefault(); setOn(i); } }}
              ><img src={u(x.icon)} alt="" loading="lazy" decoding="async" /></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ═════════════════════════ the crafting table ═════════════════════════

/** Tap an item and its recipe drops into the grid, piece by piece. The recipes load once this is near the screen. */
function CraftBand() {
  const [ref, near] = useNear<HTMLElement>('700px'), [table, seen] = useNear<HTMLDivElement>('-25% 0px');
  return (
    <section className="mch-frame" id="crafting" aria-labelledby="craftT" ref={ref}>
      <Head id="craftT" title="How to make it." all="/minecraft/tools/recipes">All recipes</Head>
      <div className={'mlk ml-box' + (seen ? ' is-seen' : '')} ref={table} style={{ backgroundImage: near ? `url(${scene('recipes')})` : undefined }}>
        {near && <Craft />}
      </div>
    </section>
  );
}

function Craft() {
  const d = useList<RecipeData>('recipes'), b = useMemo(() => d && book(d), [d]);
  const [item, setItem] = useState('enchanting_table');
  const r = b ? b.made.get(b.id.get(item)!)![0] : null;
  // any planks, any egg: the slot goes through them, as in the game
  const [tick, setTick] = useState(0), turns = !!r?.[3].some(s => s < -1);
  useEffect(() => {
    if (!turns || reducedMotion()) return;
    const t = setInterval(() => setTick(x => x + 1), 1300);
    return () => clearInterval(t);
  }, [turns]);
  if (d === false) return <p className="mlk-none" role="status">The recipes did not load. Refresh the page to try again.</p>;
  if (!d || !b || !r) return null;
  const name = b.name(b.id.get(item)!), need = new Map<string, number>();
  for (const s of r[3]) if (s !== -1) need.set(b.say(s), (need.get(b.say(s)) ?? 0) + 1);
  const pic = (s: number) => { const of = b.of(s); return itemPic(d.items[of[tick % of.length]]); };
  return (
    <>
      <div className="mlk-make" key={item} aria-hidden="true">
        <div className="mlk-grid">{Array.from({ length: 9 }, (_, i) => { const s = r[3][i] ?? -1; return <span key={i} style={pace({ '--i': i + '' })}>{s !== -1 && <img src={pic(s)} alt="" />}</span>; })}</div>
        {ARROW}
        <span className="mlk-out"><img src={itemPic(item)} alt="" />{r[2] > 1 && <i>{r[2]}</i>}</span>
      </div>
      <div className="mlk-pick ml-box">
        <div role="status"><h3>{name}</h3><p>{[...need].map(([n, k]) => n + (k > 1 ? ' ×' + k : '')).join(', ')}{r[0] === 'l' && '. Any order works'}</p></div>
        <ul>{MAKE.map(x => { const n = b.name(b.id.get(x)!); return <li key={x}><button type="button" aria-label={n} title={n} aria-pressed={x === item} onClick={() => setItem(x)}><img src={itemPic(x)} alt="" /></button></li>; })}</ul>
        <p>The full page has {b.made.size.toLocaleString('en-US')} items.</p>
      </div>
    </>
  );
}

// ═════════════════════════ packs, shaders, modpacks ═════════════════════════

/** One poster for each kind: its first pick big, the other five under it. */
const PacksBand = () => (
  <section className="mch-frame" id="packs" aria-labelledby="mc-mods-t">
    <Head id="mc-mods-t" title="Packs and shaders." />
    <div className="mlp">
      {PACKS.map(({ name, all, list: [[title, by, site, img, href], ...rest] }) => (
        <section key={name} className="ml-box" aria-label={name}>
          <h3><a href={u(all)}>{name}<span>See all{ARROW}</span></a></h3>
          <a className="mlp-top" {...to(href)}><img src={art(img)} alt="" width="800" height="450" loading="lazy" decoding="async" /><span><b>{title}</b><From by={by} site={site} /></span></a>
          <ol>
            {rest.map(([title, by, site, img, href]) => (
              <li key={title}><a {...to(href)}><img src={art(img)} alt="" width="400" height="225" loading="lazy" decoding="async" /><span><b>{title}</b><From by={by} site={site} /></span></a></li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  </section>
);

// ═════════════════════════ commands ═════════════════════════

/** Five commands as loot: what you get floats in its own light. The name opens the whole command and its versions. */
function CommandsBand() {
  const data = useList<{ commands: (Cmd & { home?: number })[] }>('commands');
  const { show, modal } = useCmdModal(), [ref, live] = useNear<HTMLElement>('0px', true);
  const list = data ? data.commands.filter(c => c.home).sort((a, b) => a.home! - b.home!) : [];
  return (
    <section className={'mch-frame' + (live ? '' : ' is-still')} id="mc-commands" aria-labelledby="mc-commands-t" ref={ref}>
      <Head id="mc-commands-t" title="Commands to copy." all="/minecraft/java/commands">All commands</Head>
      {data === false ? <p className="mlc-none ml-box">The commands did not load. Refresh the page to try again.</p> : (
        <ul className="mlc" aria-busy={!data}>
          {data ? list.map((c, i) => (
            <li key={c.name} className="ml-box" style={pace({ '--i': i + '' })}>
              <span className="mlc-art">
                {ANIMALS[c.name] ? <img className="is-animal" src={art(ANIMALS[c.name])} alt="" loading="lazy" decoding="async" />
                  : <span style={pace({ '--pic': `url("${u(c.icon)}")` })}><img src={u(c.icon)} alt="" loading="lazy" decoding="async" /><i /></span>}
              </span>
              <button type="button" className="mlc-name" aria-label={'See the whole command: ' + c.name} onClick={() => show(c)}>{c.name}</button>
              <p>{c.note}{isLong(c.cmd) && <em>Needs a command block</em>}</p>
              <CopyBtn className={'ml-btn' + (i ? '' : ' ml-btn--red')} icon={null} text={c.cmd} aria-label={'Copy the command: ' + c.name} />
            </li>
          )) : Array.from({ length: 5 }, (_, i) => <li key={i} className="ml-box" />)}
        </ul>
      )}
      {modal}
    </section>
  );
}

// ═════════════════════════ top 10 worlds ═════════════════════════

/** The ranking: number one huge, two and three big, the rest in one row. */
const WorldsBand = () => (
  <section className="mch-frame" id="worlds" aria-labelledby="worldsT">
    <Head id="worldsT" title="Top 10 worlds." all="/minecraft/java/worlds">All worlds</Head>
    <ol className="mlw">
      {WORLDS.map((w, i) => (
        <li key={w.name}><a {...to(w.href)}>
          <span className="mlw-pic"><img src={art(w.img) ?? u(w.img)} alt="" loading="lazy" decoding="async" /><i>{i + 1}</i></span>
          <span className="mlw-t"><b>{w.name}</b>{i < 3 && <span className="mlw-desc">{w.desc}</span>}<From {...w} /></span>
        </a></li>
      ))}
    </ol>
  </section>
);

// ═════════════════════════ articles ═════════════════════════

// the ones you can read, newest first: an article that isn't written yet is not listed. The cover says what it is called
// up to the first comma or colon ("Your First Hardcore World"), then what you get
const READ = articles.articles.filter(a => a.game === 'minecraft' && a.status === 'live').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
const ArticlesBand = () => (
  <section className="mch-frame" id="mc-articles" aria-labelledby="asTitle">
    <Head id="asTitle" title="Guides." all="/articles/">All articles</Head>
    <div className="mla">
      {READ.map(a => (
        <a key={a.id} className="ml-box" href={u(`/articles/${a.game}/${a.id}`)}>
          <img src={art(a.id) ?? u(a.image)} alt="" loading="lazy" decoding="async" />
          <span><b>{a.title.split(/[,:]/)[0]}</b><small>{COVERS[a.id] ?? a.read + ' min read'}</small></span>
        </a>
      ))}
    </div>
  </section>
);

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
        {/* the ground is the site's own, with mc-lobby.css's darker one under #ch-tools and #ch-worlds. A cave of lava and
            sparks was here for a day (Adrian: "too colorful", and it lagged): nothing behind the page moves */}
        <div className="mln">
          <div id="ch-tools"><ToolsBand /><CraftBand /></div>
          <div><PacksBand /><CommandsBand /></div>
          <div id="ch-worlds"><WorldsBand /></div>
          <div><ArticlesBand /></div>
        </div>
      </div>
      {mounted && <NewsModal open={notes} onClose={closeNotes} list={news} />}
    </div>
  );
}
