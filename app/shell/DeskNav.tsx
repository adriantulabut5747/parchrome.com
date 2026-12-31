// The PC navigation (971px and wider; phones keep the Sidebar drawer):
// a thin Parchrome strip across the very top, then on the left a rail of
// icons (Parchrome, Articles, the featured games, every Triple A game) and,
// on a section's pages, a panel listing every page of that section.
//
// Dec 20 2026, Adrian picked "V3a" with Triple A option A on the design
// canvas: "add another one that is fullwidth ... very very very thin, in the
// middle add the parchrome icon and logo"; "on the sidebar inner, display all
// the contents": layouts, armies and every tool with its icon.
//
// The home page has no section, so there the rail widens to the panel's size
// and names each game (Adrian, Dec 22 2026). On every other page the same wide
// rail opens over the panel while the pointer or the keyboard is on it (Dec 23
// 2026); that part is in shell.css, and Escape closes it.
//
// Dec 23 2026, "go do all of them": the Triple A games and each group's coming
// pages fold into one row, the panel can be hidden (the button is in
// DesktopBar.tsx), closed groups stay closed, and any page can be pinned to
// the top of its panel. All of it is remembered in this browser (saved.ts).
//
// Dec 23 2026, Adrian picked C of four: the arrow beside a game in the open
// rail shows that game's pages in the panel's place ("peek"), and the page
// behind stays where it is. "Its unclear": so the panel opens with the
// game's art and says which page you are still on, and that page dims (a click
// on it goes back). The arrow stays a plain one: he had "Browse" taken off it.

import { useEffect, useMemo, useRef, useState } from 'react';
import sidebarJson from '~/data/sidebar.json';
import { strip, TRIPLE_A } from './games';
import { underPrefix, withBase } from './paths';
import { LineIcon } from './Raw';
import { useSaved } from './saved';
import './series.css';
import { SeriesRow } from './SeriesRow';
import { useShell } from './ShellContext';
import { peekSubNav, type SubNav, type SubTab, type SubTile } from './subnav';

interface SideItem { name: string; link?: string; activePrefix?: string | string[]; icon: string; card?: { name?: string; tile?: string } }
const sidebar = sidebarJson as unknown as { topBox: SideItem[]; games: SideItem[]; upcoming?: SideItem[]; tripleA: SideItem[] };

const isActive = (item: SideItem, current: string) => underPrefix(current, item.activePrefix ?? item.link);

/** "# Assassins Creed" (the drawer's old label) -> "Assassin's Creed IV Black Flag" */
const aaaName = (g: SideItem) => g.card?.name || g.name.replace(/^#\s*/, '');
/** "Town Hall 16" -> "TH16": only the Town Halls sit two per row, every other page has its own (Adrian, Dec 23 2026). */
export const short = (name: string) => name.replace(/^Town Hall (\d+)$/, 'TH$1');
const CHEV = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" /></svg>;
export const isArticle = (x: SubTile) => /\/articles\//.test(x.img || '') || /^\/articles\/./.test(x.href || '');
// shortcut: per-picture sizes for Clash tool icons with wide empty margins; move into the nav data if more sections need it.
const SCALE: Record<string, number> = {
  '/clashofclans/coctools/army-camp.webp': 1.55, '/icons/legend-trophy.webp': 1.35,
  '/clashofclans/buildings/monolith/1.webp': 1.2, '/icons/leaderboards.webp': 1.15, '/icons/fireball.webp': 1.1,
};

export function BrandStrip() {
  return (
    <header className="brand-strip">
      <a href={withBase('/')} aria-label="Parchrome home">
        <img src={withBase('/icons/parchrome-logo.svg')} alt="" />Parchrome
      </a>
    </header>
  );
}

export function DeskNav() {
  const { current, section, sub, panelHidden } = useShell();
  const [aaaOpen, setAaaOpen] = useSaved('pc-nav-aaa', false);
  const railRef = useRef<HTMLElement>(null);
  const [more, setMore] = useState(false); // the rail has more below

  useEffect(() => {
    const r = railRef.current;
    if (!r) return;
    const on = () => setMore(r.scrollTop + r.clientHeight < r.scrollHeight - 2);
    on();
    r.addEventListener('scroll', on, { passive: true });
    const ro = new ResizeObserver(on);
    ro.observe(r);
    ro.observe(r.lastElementChild!); // the Triple A list, as it opens and closes
    return () => { r.removeEventListener('scroll', on); ro.disconnect(); };
  }, []);

  // The game being looked at. It lies over the panel, so nothing moves, and it stays in the page while it
  // slides away. Another page, or hiding the panel, ends it.
  const place = current + panelHidden;
  const [peek, setPeek] = useState({ link: '', place: '', open: false });
  const peekSub = useMemo(() => (peek.link && peek.place === place ? peekSubNav(peek.link) : null), [peek.link, peek.place, place]);
  const peeking = !!peekSub && peek.open;
  const endPeek = () => setPeek(p => ({ ...p, open: false }));

  // Escape closes the open rail until the pointer or the keyboard has left it, and then the peek.
  const wrapRef = useRef<HTMLDivElement>(null);
  const [shut, setShut] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const at = document.activeElement;
      if (!shut && wrapRef.current?.matches(':hover, :focus-within')) setShut(true);
      else if (at === document.body || colRef.current?.contains(at)) endPeek(); // not while a search or a menu has the keyboard
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shut]);

  // The panel is as wide as its longest name, so the bar and --col-w follow
  // what it measures; under 971px the column is hidden (0 wide) and the
  // drawer keeps its own --sidebar-width.
  const colRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = colRef.current, root = document.documentElement.style;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.offsetWidth;
      if (w) root.setProperty('--sidebar-width', w + 'px'); else root.removeProperty('--sidebar-width');
    });
    ro.observe(el);
    return () => { ro.disconnect(); root.removeProperty('--sidebar-width'); };
  }, []);

  // The keyboard follows: into the peek, and back to the panel under it.
  useEffect(() => {
    const over = colRef.current?.querySelector('.is-peek');
    if (peeking) over?.querySelector<HTMLElement>('.sp-back')?.focus();
    else if (over?.contains(document.activeElement)) colRef.current?.querySelector<HTMLElement>('.spanel:not(.is-peek) .sp-id')?.focus();
  }, [peeking, peek]);

  const onAaa = TRIPLE_A.some(g => isActive(g, section)); // on one of them its list stays open, so its icon shows
  const [home, articles] = sidebar.topBox;
  const games = sidebar.games.concat(sidebar.upcoming || []);

  const railItem = (g: SideItem, cls: string, label: string) => {
    const on = isActive(g, section);
    const inner = <>
      <img src={withBase((on && sub?.game?.pic) || g.icon)} alt="" decoding="async" />
      <span className="rail-name">{label}</span>
      {!g.link && <span className="rail-soon">Soon</span>}
    </>;
    return g.link
      ? <a key={g.name} className={cls + (on ? ' is-here' : '') + (peeking && g.link === peek.link ? ' is-peeked' : '')} href={withBase(g.link)} aria-label={label}
          {...(on ? { 'aria-current': 'page' as const } : {})}>{inner}</a>
      : <span key={g.name} className={cls + ' is-soon'}>{inner}</span>;
  };

  // A featured game's row, with the arrow that shows its pages here; the game you're in has its panel already.
  const gameRow = (g: SideItem, cls = 'rail-i', name = g.name) => {
    const { link } = g;
    if (!link || isActive(g, section)) return railItem(g, cls, name);
    const label = `Show ${name} pages`;
    return (
      // the art is on its way before the click
      <div key={g.name} className="rail-row" onMouseEnter={() => { if (g.card?.tile) new Image().src = withBase(g.card.tile); }}>
        {railItem(g, cls, name)}
        <button type="button" className="rail-go" aria-label={label} title={label}
          onClick={() => { setShut(true); setPeek({ link, place, open: true }); }}>{CHEV}</button>
      </div>
    );
  };

  return (
    <div ref={colRef} className={'dnav' + (sub ? '' : ' is-wide') + (peeking ? ' is-peeking' : '')}>
      <div ref={wrapRef} className={'rail-wrap' + (shut ? ' is-shut' : '')} onMouseLeave={() => setShut(false)}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.matches(':hover')) setShut(false); }}>
        <a className="rail-home" href={withBase(home.link || '/')} aria-label="Parchrome home">
          <img src={withBase(home.icon)} alt="" />
          <span className="rail-name">{home.name}</span>
        </a>
        <nav ref={railRef} className="rail" aria-label="Games">
          {railItem(articles, 'rail-i rail-doc', 'Articles')}
          <span className="rail-div" aria-hidden="true" />
          {games.map(g => gameRow(g))}
          <span className="rail-div" aria-hidden="true" />
          <details className="rail-more" open={aaaOpen || onAaa} onToggle={e => { const { open } = e.currentTarget; if (open !== (aaaOpen || onAaa)) setAaaOpen(() => open); }}>
            <summary className="rail-i">
              <span className="rail-label" aria-hidden="true">AAA</span>
              <span className="rail-name">Triple A games</span>
              <span className="rail-count">{sidebar.tripleA.filter(g => !g.link).length} soon {CHEV}</span>
            </summary>
            {sidebar.tripleA.map(g => (TRIPLE_A.some(x => x.link === g.link) ? gameRow : railItem)(g, 'rail-i rail-aaa', aaaName(g)))}
          </details>
        </nav>
        <span className={'rail-fade' + (more ? ' is-on' : '')} aria-hidden="true" />
      </div>
      <div className="peek-dim" onClick={endPeek} />
      {sub && !panelHidden && <SectionPanel sub={sub} covered={peeking} />}
      {peekSub && <SectionPanel key={peek.link} sub={peekSub} covered={!peeking} 
        back={{ from: sub?.id.name, tile: games.find(g => g.link === peek.link)?.card?.tile, go: endPeek }} />}
    </div>
  );
}

/** now: part of a menu just opened, so it goes before the pictures of the page behind it. */
export function Pic({ img, svg, className, now }: { img?: string; svg?: string; className: string; now?: boolean }) {
  if (img) return <img className={className} src={withBase(img)} alt="" decoding="async" loading={now ? 'eager' : 'lazy'} fetchPriority={now ? 'high' : 'auto'}
    style={SCALE[img] ? { transform: `scale(${SCALE[img]})` } : undefined} />;
  if (svg) return <LineIcon className={className + ' is-svg'} markup={svg} width={2} />;
  return <span className={className} aria-hidden="true" />;
}

/** covered: out of reach, under a peek or put away. back: this is a peek; from = the section you're in (none on the home page). */
function SectionPanel({ sub, covered, back }: { sub: SubNav; covered: boolean; back?: { from?: string; tile?: string; go: () => void } }) {
  const [shut, setShut] = useSaved<Record<string, boolean>>('pc-nav-shut', {});
  const [pins, setPins] = useSaved<string[]>('pc-nav-pins', []); // addresses, in the order they were pinned
  const [fresh, setFresh] = useState(''); // the one pinned just now slides in
  const navRef = useRef<HTMLElement>(null);

  // Open on the page you're on, if the list is taller than the panel.
  useEffect(() => {
    const nav = navRef.current, el = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !el) return;
    const top = el.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    if (top + el.offsetHeight > nav.clientHeight) nav.scrollTop += top - nav.clientHeight / 2;
  }, [sub.id.href]);

  const link = (key: string, name: string, href: string | null, on: boolean, cls: string, pic?: React.ReactNode, title?: string) => {
    const c = cls + (on ? ' is-here' : '') + (href ? '' : ' is-soon');
    if (!href) return <span key={key} className={c} title={title || 'Coming soon'}>{pic}<span>{name}</span></span>;
    return (
      <a key={key} className={c} href={withBase(href)} title={title} {...(on ? { 'aria-current': 'page' as const } : {})}>
        {pic}<span>{name}</span>
      </a>
    );
  };

  // A page's row with its pin. Only the page you're on and the pinned rows put the pin in the Tab order,
  // or every list would take twice as many presses.
  const item = (x: SubTile, t: SubTab, cls: string, pinned = false) => {
    const label = short(x.name) === x.name ? x.name : `${short(x.name)} ${t.name}`; // "TH16 Layouts"
    const pic = cls.includes('is-text') ? undefined : <Pic img={x.img} svg={x.svg} className="sp-kpic" />;
    const row = link(x.name, pinned ? label : short(x.name), x.href, x.on, cls, pic, pic && label === x.name ? undefined : x.name);
    if (!x.href) return row;
    const href = x.href, on = pins.includes(href), action = (on ? 'Unpin ' : 'Pin ') + label;
    return (
      <div key={href + x.name} className={'sp-item' + (pinned && href === fresh ? ' is-new' : '')}>
        {row}
        <button type="button" className={'sp-pin' + (on ? ' is-on' : '')} aria-label={action} title={action} tabIndex={x.on || pinned ? 0 : -1}
          onClick={() => { setFresh(on ? '' : href); setPins(p => on ? p.filter(h => h !== href) : [...p.filter(h => h !== href), href]); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6l-1 5 3 3H7l3-3z" /><path d="M12 15v5" /></svg>
        </button>
      </div>
    );
  };
  const kidClass = (tiles: SubTile[]) => tiles.some(isArticle) ? 'sp-kid is-text' : 'sp-kid';
  const pages = sub.tabs.flatMap(t => (t.panel?.tiles || []).map(x => ({ x, t })));
  const pinned = pins.flatMap(h => pages.find(p => p.x.href === h) ?? []);

  const group = (t: SubTab) => {
    const tiles = t.panel?.tiles;
    const pic = <Pic img={t.img} svg={t.svg} className="sp-pic" />;
    if (!tiles?.length) return link(t.key, t.name, t.href, t.active, 'sp-row', pic);
    const id = sub.id.href + t.name;
    const open = !shut[id];
    const onTile = tiles.some(x => x.on);
    const toggle = () => setShut(s => ({ ...s, [id]: open }));
    // Closed on the page you're on: the group's name marks the place instead.
    const rowCls = 'sp-row' + (t.active ? ' is-in' : '') + (onTile && !open ? ' is-here' : '');
    const cls = kidClass(tiles);
    const grid = tiles.every(x => short(x.name) !== x.name);
    const soon = tiles.filter(x => !x.href), fold = soon.length > 1;
    // A group with no page of its own: its whole name opens and closes it.
    return (
      <div key={t.key} className={'sp-group' + (open ? ' is-open' : '')}>
        <div className="sp-head">
          {t.href
            ? <>
                {link(t.key, t.name, t.href, t.active && !onTile, rowCls, pic)}
                <button type="button" className="sp-chev" aria-expanded={open} aria-label={(open ? 'Hide ' : 'Show ') + t.name} onClick={toggle}>{CHEV}</button>
              </>
            : <button type="button" className={rowCls + ' sp-toggle'} aria-expanded={open} onClick={toggle}>
                {pic}<span>{t.name}</span><span className="sp-chev" aria-hidden="true">{CHEV}</span>
              </button>}
        </div>
        {/* a shut group stays in the page, hidden, so its names still set the panel's width */}
        <div className={(grid ? 'sp-kids is-grid' : 'sp-kids') + (open ? '' : ' is-shut')}>
          {tiles.filter(x => x.href || !fold).map(x => item(x, t, cls))}
          {fold && (
            <details className="sp-soon">
              <summary>{soon.length} {soon.length < tiles.length ? 'more coming' : 'coming soon'}{CHEV}</summary>
              {soon.map(x => item(x, t, cls))}
            </details>
          )}
        </div>
      </div>
    );
  };

  return (
    <aside className={'spanel' + (back ? ' is-peek' : '') + (sub.game ? ' in-series' : '')} aria-label={(back ? 'Browsing ' : '') + sub.id.name} inert={covered}>
      {back ? <>
        <button type="button" className="sp-back" onClick={back.go}>{CHEV}<span>Back to {back.from || 'all games'}</span></button>
        <a className="sp-art" href={withBase(sub.id.href)}>
          {(sub.game || back.tile) && <img src={sub.game ? strip(sub.id.href, sub.game) : withBase(back.tile!)} alt="" decoding="async" />}
          <small>Browsing</small>
          <b>{sub.id.name}</b>
        </a>
        <p className="sp-still">You're still on <b>{back.from || 'Home'}</b> until you pick a page.</p>
      </> : (
        <a className="sp-id" href={withBase(sub.trail[0]?.href ?? sub.id.href)}>
          {sub.game ? <img key={sub.game.id} src={strip(sub.id.href, sub.game)} alt="" decoding="async" /> : <Pic img={sub.id.img} svg={sub.id.svg} className="sp-id-pic" />}
          <span>{sub.id.name}{sub.game?.of && <small>{sub.game.of}</small>}</span>
        </a>
      )}
      <SeriesRow nav={sub} />
      <nav ref={navRef} className="sp-nav" aria-label={sub.label}>
        {pinned.length > 0 && (
          <div className="sp-pinned" role="group" aria-label="Pinned pages">
            <span className="sp-cap" aria-hidden="true">Pinned</span>
            {pinned.map(p => item(p.x, p.t, kidClass([p.x]), true))}
          </div>
        )}
        {sub.tabs.map(group)}
      </nav>
    </aside>
  );
}
