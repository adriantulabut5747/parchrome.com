// The phone menus (970px and narrower; PCs have DeskNav and DesktopBar). Adrian picked the parts on Dec 26 2026: the
// first top bar of four (menu, Parchrome, search), the breadcrumb he already had with tools at its right end and the
// old bottom bar with the round More button. The menu is the PC side menu made for a thumb (Games, further down).
//
// One thing is open at a time, `layer` in ShellContext: the games ("menu"), the sheet over the bottom bar ("more"), What's new
// ("new") or the profile ("me"). A tap outside, Escape, Back, the X or a pull with the finger closes it.

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { NEWS, useUnseen } from './BarTools';
import { isArticle, Pic, short } from './DeskNav';
import { ALL_GAMES as GAMES, FEATURED, strip, TRIPLE_A, type SideGame } from './games';
import { normalizePage, underPrefix, withBase } from './paths';
import { LineIcon } from './Raw';
import { useSaved } from './saved';
import { SeriesRow } from './SeriesRow';
import { useShell } from './ShellContext';
import { peekSubNav, type SubNav, type SubTab, type SubTile } from './subnav';
import { closeAllOverlays, useBackClose } from './useBackClose';
import './phone-nav.css';

const LOGO = '/icons/parchrome-logo.svg', ARTICLES = '/articles/';
const D = {
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  find: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/>',
  go: '<path d="M9.5 6l6 6-6 6"/>',
  back: '<path d="M14.5 6l-6 6 6 6"/>',
  down: '<path d="M6.5 9.5l5.5 5.5 5.5-5.5"/>',
  more: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4"/>',
  home: '<path d="M4 11l8-7 8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.5a.5.5 0 0 1-.5-.5z"/>',
  games: '<path d="M7.5 7h9a5 5 0 0 1 5 4.2l.7 4.1a2.7 2.7 0 0 1-4.8 2.1L15.5 15h-7l-1.9 2.4a2.7 2.7 0 0 1-4.8-2.1l.7-4.1a5 5 0 0 1 5-4.2z"/><path d="M8.5 9.7v3M7 11.2h3M15 11.2h2"/>',
  news: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.5V8.5h5M9.5 13h6M9.5 16.5h6"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.4-3.8 4.2-5.6 7.5-5.6s6.1 1.8 7.5 5.6"/>',
  bell: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  pin: '<path d="M9 4h6l-1 5 3 3H7l3-3z"/><path d="M12 12v8"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.5a2.4 2.4 0 1 1 3.5 2.2c-.8.4-1.2.9-1.2 1.8M12 16.5v.01"/>',
};

const here = (on: boolean) => (on ? { 'aria-current': 'page' as const } : {});
/** The game's name of a page: "TH16 Layouts", since "TH16" alone is two pages. */
const fullName = (x: SubTile, t: SubTab) => (short(x.name) === x.name ? x.name : `${short(x.name)} ${t.name}`);
const liveFirst = (tiles: SubTile[]) => [...tiles.filter(x => x.href), ...tiles.filter(x => !x.href)];
const isTownHalls = (t: SubTab) => !!t.panel && t.panel.tiles.every(x => short(x.name) !== x.name);
const series = (nav?: SubNav | null) => (nav?.game ? ' in-series' : '');
const isArticles = (t: SubTab) => !!t.panel?.tiles[0] && isArticle(t.panel.tiles[0]);
const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function PhoneNav() {
  const { page, current, sub, layer, setLayer, setSearchOpen } = useShell();
  const bar = useRef<HTMLElement>(null), side = useRef<HTMLElement>(null), sheet = useRef<HTMLElement>(null), card = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [visit, setVisit] = useState(0); // what opens starts afresh each time
  const [menus, setMenus] = useState(0); // the same for the list of games, which keeps its place while it slides away
  const [group, setGroup] = useState(''); // whose pages the sheet shows; none: everything
  const [top, setTop] = useState(''); // which card came last, so it keeps its content while it fades out
  const [unseen, markSeen] = useUnseen();
  const [pins, setPins] = useSaved<string[]>('pc-nav-pins', []); // the same pins as the PC side menu
  const [said, setSaid] = useState('');
  const close = () => setLayer('');
  const open = (what: string, at = '') => (e: MouseEvent<HTMLElement>) => {
    if (what === layer && at === group) return close();
    if (!layer) opener.current = e.currentTarget;
    setVisit(visit + 1);
    if (what === 'menu') setMenus(menus + 1);
    setGroup(at);
    setSaid('');
    if (what === 'new' || what === 'me') setTop(what);
    if (what === 'new') markSeen();
    setLayer(what);
  };

  const game = sub && sub.tabs.length > 1 && GAMES.some(g => g.link === sub.id.href) ? sub : null; // a game with one page has nothing to list: it gets the site's own bar
  const groups = game ? game.tabs.filter(t => !isArticles(t)) : [];
  const half = game ? Math.ceil(groups.length / 2) : 2;
  // Outside the games: the articles by game and the pages about Parchrome
  const site = useMemo(() => [['articles', 'Articles', D.news, ARTICLES], ['about', 'About Parchrome', '', '/about/']].map(([key, name, svg, link]): SubTab => ({
    key, name, svg, href: link, soon: false, active: underPrefix(current, link),
    panel: { title: name, tiles: peekSubNav(link)!.tabs.map(t => ({ name: t.name, href: t.href, img: t.img, svg: t.svg, on: !!t.href && normalizePage(t.href) === current })) },
  })), [current]);
  const home: SubTab = { key: 'home', name: 'Home', href: '/', svg: D.home, active: current === '/', soon: false };
  // What the sheet can show, the articles first (Adrian, Dec 26 2026)
  const lists = game ? game.tabs.filter(t => t.panel).sort((a, b) => +isArticles(b) - +isArticles(a)) : site;
  // What the bar marks: the group whose pages are open, or the one you are in (-1: none of them)
  const keys = game ? groups : [home, null, site[0]];
  const mark = keys.findIndex(t => t && (layer === 'more' && group ? t.key === group : t.active));

  useBackClose(!!layer, close);
  useAutoHide(bar, page.path);
  usePull(side, 'x', -1, close);
  usePull(sheet, 'y', 1, close);
  usePull(card, 'y', -1, close);
  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', !!layer);
    if (!layer) return;
    const panel = (layer === 'menu' ? side : layer === 'more' ? sheet : card).current!;
    panel.style.transform = '';
    if (!panel.contains(document.activeElement)) panel.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLayer(''); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); };
  }, [layer, setLayer]);
  useEffect(() => { if (!layer) opener.current?.focus({ preventScroll: true }); }, [layer]);
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(''), 2200); return () => clearTimeout(t); }, [said]);

  // The page you are on is not opened again: its link closes the menu.
  const onPick = (e: MouseEvent<HTMLElement>) => {
    const a = (e.target as Element).closest('a');
    if (!a || a.pathname !== location.pathname || a.search !== location.search) return;
    e.preventDefault();
    close();
  };
  // Without waiting when nothing is open: iPhones only bring the keyboard up during the tap itself.
  const search = () => { if (layer) closeAllOverlays().then(() => setSearchOpen(true)); else setSearchOpen(true); };

  // A group shows its own pages and nothing else, in the sheet; one without a list (Lobby, Map) goes to its page.
  const key = (t: SubTab, i: number) => {
    const inner = <><Pic img={t.img} svg={t.svg} className="pn-pic" now /><span>{t.name}</span></>, cls = 'pn-key' + (i === mark ? ' is-on' : '');
    return t.panel
      ? <button key={t.key} type="button" aria-haspopup="dialog" aria-expanded={layer === 'more' && group === t.key} aria-current={t.active || undefined} className={cls} onClick={open('more', t.key)}>{inner}</button>
      : <a key={t.key} href={withBase(t.href!)} className={cls} {...here(t.active)} onClick={onPick}>{inner}</a>;
  };

  // The page you are on, when it can be pinned
  const all = useMemo(() => GAMES.flatMap(g => (peekSubNav(g.link)?.tabs ?? []).flatMap(t => (t.panel?.tiles ?? []).map(x => ({ ...x, name: fullName(x, t), sub: g.name })))), []);
  const now = sub?.tabs.flatMap(t => (t.panel?.tiles ?? []).filter(x => x.on && x.href)).at(-1)?.href;
  const pinned = !!now && pins.includes(now);
  const pin = () => { setPins(p => (pinned ? p.filter(h => h !== now) : [...p, now!])); setSaid(pinned ? 'Unpinned' : 'Pinned to your profile'); };

  return (
    <div className="pn">
      <header className="pn-top">
        <button type="button" className="pn-ib" aria-label="Menu" aria-haspopup="dialog" aria-expanded={layer === 'menu'} onClick={open('menu')}><LineIcon markup={D.menu} /></button>
        <a className="pn-brand" href={withBase('/')} aria-label="Parchrome home"><img src={withBase(LOGO)} alt="" decoding="async" />Parchrome</a>
        <button type="button" className="pn-ib" aria-label="Search" onClick={search}><LineIcon markup={D.find} /></button>
      </header>
      <div className="pn-second">
        <Crumbs sub={sub} open={open} />
        <div className="pn-tools">
          {now && <button type="button" className="pn-ib is-pin" aria-label={pinned ? 'Unpin this page' : 'Pin this page'} aria-pressed={pinned} onClick={pin}><LineIcon markup={D.pin} /></button>}
          <button type="button" className="pn-ib" aria-label={"What's new" + (unseen ? `, ${unseen} new` : '')} aria-haspopup="dialog" aria-expanded={layer === 'new'} onClick={open('new')}><LineIcon markup={D.bell} />{unseen > 0 && <b>{unseen}</b>}</button>
          <button type="button" className="pn-ib" aria-label="Profile" aria-haspopup="dialog" aria-expanded={layer === 'me'} onClick={open('me')}><span className="pn-face"><LineIcon markup={D.user} /></span></button>
        </div>
        <p className={'pn-said' + (said ? ' is-on' : '')} role="status">{said}</p>
      </div>

      <nav ref={bar} id="bottomNav" className={'pn-bot' + (layer === 'more' ? ' is-over' : '') + series(game)} aria-label={game ? game.label : 'Parchrome'}>
        <div className="pn-row">
          <span className="pn-mark" style={{ transform: `translateX(${100 * (mark < half ? Math.max(mark, 0) : 3 + mark - half)}%)`, opacity: mark < 0 ? 0 : 1 }} aria-hidden="true" />
          {game ? groups.slice(0, half).map(key) : <>
            {key(home, 0)}
            <button type="button" className="pn-key" aria-haspopup="dialog" aria-expanded={false} onClick={open('menu')}><LineIcon markup={D.games} /><span>Games</span></button>
          </>}
          <button type="button" className={'pn-key pn-more' + (game?.tabs.some(t => t.active && isArticles(t)) ? ' is-here' : '')} aria-haspopup="dialog" aria-expanded={layer === 'more' && !group} onClick={open('more')}>
            <i><LineIcon markup={D.more} width={1.8} /><LineIcon markup={D.x} width={2} /></i><span>More</span>
          </button>
          {game ? groups.slice(half).map((t, i) => key(t, half + i)) : <>
            {key(site[0], 2)}
            <button type="button" className="pn-key" onClick={search}><LineIcon markup={D.find} /><span>Search</span></button>
          </>}
        </div>
      </nav>

      <div className={'pn-dim' + (layer ? ' is-open' : '')} onClick={close} />
      <aside ref={side} className={'pn-side' + (layer === 'menu' ? ' is-open' : '')} role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1} inert={layer !== 'menu'} onClick={onPick}>
        {menus > 0 && <Games key={menus} at={game} />}
      </aside>
      <section ref={sheet} className={'pn-sheet' + (layer === 'more' ? ' is-open' : '') + series(game)} role="dialog" aria-modal="true" aria-label={lists.find(t => t.key === group)?.name ?? 'More'} tabIndex={-1} inert={layer !== 'more'} onClick={onPick}>
        {visit > 0 && <Sheet nav={game} lists={lists} at={group} visit={visit} on={layer === 'more'} />}
      </section>
      <section ref={card} className={'pn-card' + (layer === 'new' || layer === 'me' ? ' is-open' : '') + (top === 'new' ? ' is-new' : '')} role="dialog" aria-modal="true" aria-label={top === 'new' ? "What's new" : 'Profile'} tabIndex={-1} inert={layer !== 'new' && layer !== 'me'} onClick={onPick}>
        {top === 'new' ? <News /> : top && <Profile pins={pins.flatMap(h => all.find(x => x.href === h) ?? [])} unpin={h => setPins(p => p.filter(x => x !== h))} />}
      </section>
    </div>
  );
}

/** Where you are: the game's icon and name, the group, the page. When it's tight the name goes first, then the group; the icon stays. */
function Crumbs({ sub, open }: { sub: SubNav | null; open: (what: string, at?: string) => (e: MouseEvent<HTMLElement>) => void }) {
  const ref = useRef<HTMLOListElement>(null);
  const steps = sub?.trail ?? [{ name: 'Home', href: '/' }];
  useIsoLayout(() => {
    const ol = ref.current!, box = ol.closest<HTMLElement>('.pn-second')!, help = document.getElementById('secondary-top-bar');
    const fit = () => {
      if (help) box.style.setProperty('--help', help.offsetWidth + 'px'); // the page's own help key sits in this bar too
      for (const drop of ['', 'name', 'group']) { ol.dataset.drop = drop; if (ol.scrollWidth <= ol.clientWidth) break; }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    if (help) ro.observe(help);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [sub]);
  const icon = sub ? <Pic img={sub.id.img} svg={sub.id.svg} className="pn-pic" now /> : <LineIcon markup={D.home} />;
  return (
    <nav className="pn-trail" aria-label="Breadcrumb">
      <ol ref={ref}>
        {steps.map((s, i) => {
          const last = i === steps.length - 1, group = !s.href && sub?.tabs.find(t => t.name === s.name);
          const inner = <>{i === 0 && icon}<span>{short(s.name)}</span></>;
          return (
            <li key={i}>
              {i > 0 && <LineIcon markup={D.go} className="pn-sep" />}
              {last ? <span className="pn-step" aria-current="page">{inner}</span>
                : s.href ? <a className="pn-step" href={withBase(s.href)} aria-label={s.name}>{inner}</a>
                  : group ? <button type="button" className="pn-step" aria-haspopup="dialog" onClick={open('more', group.key)}>{inner}</button>
                    : <span className="pn-step">{inner}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const CloseKey = () => {
  const { setLayer } = useShell();
  return <button type="button" className="pn-ib" aria-label="Close" onClick={() => setLayer('')}><LineIcon markup={D.x} /></button>;
};

/** One page in a list, bare = its name alone (articles); a page that isn't made yet is grey and opens nothing. */
function Row({ x, className = 'pn-r', bare }: { x: Pick<SubTile, 'name' | 'href' | 'img' | 'svg' | 'on'>; className?: string; bare?: boolean }) {
  const inner = <>{!bare && <Pic img={x.img} svg={x.svg} className="pn-pic" now />}<span>{short(x.name)}</span></>;
  return x.href
    ? <a className={className} href={withBase(x.href)} {...here(x.on)}>{inner}</a>
    : <span className={className + ' is-soon'}>{inner}<em>Soon</em></span>;
}

/** Over the bottom bar: one group's pages, or everything (the round More button). */
function Sheet({ nav, lists, at, visit, on }: { nav: SubNav | null; lists: SubTab[]; at: string; visit: number; on: boolean }) {
  const head = useRef<HTMLElement>(null), tall = useRef(0);
  const only = lists.find(t => t.key === at);
  // From one group to the next it grows or shrinks to its new height.
  useLayoutEffect(() => {
    const sheet = head.current!.parentElement!, from = tall.current, to = on ? sheet.offsetHeight : 0;
    tall.current = to;
    if (from && to && from !== to && !reduced()) sheet.animate([{ transform: `translateY(${to - from}px)` }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' });
  }, [at, on]);
  return <>
    <header ref={head} className="pn-head">
      {only ? <Pic img={only.img} svg={only.svg} className="pn-pic" now /> : nav ? <Pic img={nav.id.img} svg={nav.id.svg} className="pn-pic is-game" now /> : <img className="pn-pic" src={withBase(LOGO)} alt="" />}
      <h2>{only?.name ?? nav?.id.name ?? 'Parchrome'}</h2><CloseKey />
    </header>
    <div key={at + visit} className="pn-scroll">
      {(only ? [only] : lists).map(t => {
        const { tiles, allHref, allLabel } = t.panel!, bare = isArticles(t), halls = isTownHalls(t);
        return (
          <section key={t.key}>
            {!only && <h3>{t.name}</h3>}
            <div className={halls ? 'pn-halls' : 'pn-tiles' + (bare ? ' is-text' : '')}>
              {allHref && <Row x={{ name: allLabel!, href: allHref, img: t.img, svg: t.svg, on: t.active && !tiles.some(x => x.on) }} className="pn-tile" />}
              {liveFirst(tiles).map(x => <Row key={x.name} x={x} className={halls ? 'pn-hall' : 'pn-tile'} bare={bare} />)}
            </div>
          </section>
        );
      })}
    </div>
  </>;
}

/** A game's pictures are on their way from the moment the finger lands on it. */
const warm = (g: SideGame) => {
  const nav = peekSubNav(g.link), pics = nav?.tabs.flatMap(t => [t.img, ...(t.panel?.tiles ?? []).map(x => x.img)]) ?? [];
  for (const src of new Set([strip(g.link, nav?.game), ...pics.flatMap(x => (x ? withBase(x) : []))])) if (src) new Image().src = src;
};
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A box that opens and closes: it grows, and what is in it slides down with it. */
const Fold = ({ open, className = '', children }: { open: boolean; className?: string; children: ReactNode }) => (
  <div className={'pn-fold' + (open ? ' is-open' : '')} inert={!open}><div><div className={className}>{children}</div></div></div>
);

/**
 * The PC side menu for a thumb (Adrian, Dec 26 2026: not the whole screen, with the icons, "similar to pc"). First every game
 * with its name; its arrow slides that game's pages over the names, so what is left of the list is the PC's row of game boxes.
 * The icons never move. In a game it opens on that game's pages, as the PC does.
 */
function Games({ at }: { at: SubNav | null }) {
  const { current } = useShell();
  const [game, setGame] = useState<SideGame | null>(() => GAMES.find(g => g.link === at?.id.href) ?? null); // kept while its pages slide away
  const [inside, setInside] = useState(!!game);
  const [aaa, setAaa] = useSaved('pn-nav-aaa', true);
  const list = useRef<HTMLDivElement>(null), spot = useRef<HTMLElement>(null), panel = useRef<HTMLDivElement>(null), moved = useRef(false);
  const nav = useMemo(() => (!game ? null : game.link === at?.id.href ? at : peekSubNav(game.link)), [game, at]);
  const seen = () => list.current!.querySelector<HTMLElement>('.is-seen');
  // The grey box slides to the game whose pages are open.
  useLayoutEffect(() => { const row = seen(); if (row) spot.current!.style.transform = `translateY(${row.offsetTop}px)`; }, [game, inside]);
  useLayoutEffect(() => { const row = seen(), box = list.current!; if (row && row.offsetTop + row.offsetHeight > box.clientHeight - 40) box.scrollTop = row.offsetTop - box.clientHeight / 2; }, []);
  // The keyboard follows, but not as the menu opens.
  useEffect(() => {
    if (!moved.current) return;
    (inside ? panel.current! : list.current!).querySelector<HTMLElement>(inside ? '.pn-allg' : '.is-last .pn-go')?.focus({ preventScroll: true });
  }, [inside]);
  const show = (g: SideGame | null) => { moved.current = true; if (g) setGame(g); setInside(!!g); };

  const row = (g: SideGame) => {
    const on = g.link === at?.id.href, open = inside && g === game;
    return (
      <div key={g.link} onPointerDown={() => { if (!open) warm(g); }} className={'pn-g' + (on ? ' is-here' : '') + (open ? ' is-seen' : '') + (g === game ? ' is-last' : '')}>
        {/* beside open pages the names are covered: a tap on the box shows that game's pages, a second one brings the names back */}
        <a href={withBase(g.link)} {...here(on)} {...(inside ? { role: 'button', 'aria-label': `${g.name} pages`, 'aria-expanded': open } : {})}
          onClick={e => { if (!inside) return; e.preventDefault(); e.stopPropagation(); show(open ? null : g); }}>
          <img src={withBase((on && at?.game?.pic) || g.icon)} alt="" decoding="async" /><span>{g.name}</span>
        </a>
        <button type="button" className="pn-go" aria-label={`Show ${g.name} pages`} tabIndex={inside ? -1 : 0} onClick={() => show(g)}><LineIcon markup={D.go} /></button>
      </div>
    );
  };
  const inAaa = TRIPLE_A.some(g => g === game), aaaOpen = aaa || (inside && inAaa);
  return (
    <div className={'pn-two' + (inside ? ' is-in' : '')}>
      <div className="pn-list">
        <a className="pn-home" href={withBase('/')} {...here(current === '/')}><img src={withBase(LOGO)} alt="" /><span>Parchrome</span></a>
        <nav ref={list} className="pn-scroll" aria-label="Games">
          <i ref={spot} className={'pn-spot' + (inside && game && game.link !== at?.id.href ? ' is-on' : '')} aria-hidden="true" />
          <div className={'pn-g is-plain' + (underPrefix(current, ARTICLES) ? ' is-here' : '')}><a href={withBase(ARTICLES)} aria-label="Articles" {...here(current === '/articles')}><img src={withBase('/icons/articles.svg')} alt="" /><span>Articles</span></a></div>
          <hr />
          {FEATURED.map(row)}
          <hr />
          <button type="button" className="pn-g pn-aaa" aria-label="Triple A games" aria-expanded={aaaOpen} onClick={() => setAaa(() => !aaaOpen)}><b>AAA</b><span>Triple A games</span><LineIcon markup={D.down} /></button>
          <Fold open={aaaOpen}>{TRIPLE_A.map(row)}</Fold>
        </nav>
      </div>
      <div ref={panel} className="pn-panel" inert={!inside}>
        {game && nav && (
          <div key={game.link} className={'pn-swap' + series(nav)}>
            <header className="pn-cover">
              <img src={strip(game.link, nav.game)} alt="" />
              <button type="button" className="pn-allg" onClick={() => show(null)}><LineIcon markup={D.back} />All games</button>
              <h2>{nav.game?.name ?? game.name}{nav.game?.of && <small>{nav.game.of}</small>}</h2>
            </header>
            <SeriesRow nav={nav} />
            <Pages nav={nav} />
          </div>
        )}
      </div>
      <CloseKey />
    </div>
  );
}

/** A game's pages: each group a box that opens, the one with the page you are on (or the first) open from the start. */
function Pages({ nav }: { nav: SubNav }) {
  const lists = nav.tabs.filter(t => t.panel), box = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(() => [(lists.find(t => t.panel!.tiles.some(x => x.on)) ?? lists.find(t => t.active) ?? lists[0])?.key]);
  // Open on the page you are on, when it lies further down.
  useLayoutEffect(() => {
    const b = box.current!, on = b.querySelector<HTMLElement>('.pn-kids [aria-current]');
    if (on) { const y = on.getBoundingClientRect().top - b.getBoundingClientRect().top; if (y > b.clientHeight - 60) b.scrollTop = y - b.clientHeight / 2; }
  }, []);
  const toggle = (key: string) => (e: MouseEvent<HTMLElement>) => {
    const part = e.currentTarget.parentElement!, opens = !open.includes(key);
    setOpen(o => (opens ? [...o, key] : o.filter(k => k !== key)));
    if (opens) setTimeout(() => part.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }), 300); // once it has grown
  };
  return (
    <nav ref={box} className="pn-scroll" aria-label={nav.label}>
      {nav.tabs.map(t => {
        if (!t.panel) return <Row key={t.key} x={{ ...t, on: t.active }} className="pn-r pn-lone" />;
        const { tiles, allHref, allLabel } = t.panel, on = open.includes(t.key), articles = isArticles(t);
        return (
          <section key={t.key} className={'pn-grp' + (on ? ' is-open' : '') + (tiles.some(x => x.on) ? ' is-in' : '')}>
            <button type="button" className="pn-gh" aria-expanded={on} onClick={toggle(t.key)}><Pic img={t.img} svg={t.svg} className="pn-pic" now /><span>{t.name}</span><small>{tiles.length}</small><LineIcon markup={D.down} /></button>
            <Fold open={on} className={'pn-kids' + (isTownHalls(t) ? ' is-two' : '') + (articles ? ' is-text' : '')}>
              {allHref && <Row x={{ name: allLabel!, href: allHref, img: t.img, svg: t.svg, on: t.active && !tiles.some(x => x.on) }} />}
              {liveFirst(tiles).map(x => <Row key={x.name} x={x} bare={articles} />)}
            </Fold>
          </section>
        );
      })}
    </nav>
  );
}

const News = () => <>
  <header className="pn-head"><h2>What's new</h2><CloseKey /></header>
  <div className="pn-scroll">
    {NEWS.map(n => <a key={n.id} className="pn-r pn-new" href={withBase(n.link)}>{n.img && <img src={withBase(n.img)} alt="" decoding="async" />}<span>{n.title}<small>{n.game}</small></span></a>)}
  </div>
</>;

/** There are no accounts yet, so it says so; the pinned pages already work without one. */
function Profile({ pins, unpin }: { pins: SubTile[]; unpin: (href: string) => void }) {
  return <>
    <header className="pn-who"><span className="pn-face"><LineIcon markup={D.user} /></span><p><b>Guest</b>Accounts are coming soon</p><CloseKey /></header>
    <div className="pn-scroll">
      <h3>Pinned pages</h3>
      {pins.map(x => (
        <div key={x.href} className="pn-pin">
          <a className="pn-r" href={withBase(x.href!)}><Pic img={x.img} svg={x.svg} className="pn-pic" now /><span>{x.name}<small>{x.sub}</small></span></a>
          <button type="button" className="pn-ib" aria-label={`Unpin ${x.name}`} onClick={() => unpin(x.href!)}><LineIcon markup={D.x} /></button>
        </div>
      ))}
      {!pins.length && <p className="pn-none">Tap the pin at the top of a page to keep it here.</p>}
      <hr />
      <a className="pn-r" href={withBase('/about/contact')}><LineIcon markup={D.help} /><span>Help and contact</span></a>
    </div>
  </>;
}

/**
 * Pull a panel towards its closed side: it follows the finger, and past 28% of its size, or on a flick, it closes.
 * Touch events, because a list that scrolls cancels pointer events. A list first scrolls to its end.
 */
function usePull(ref: RefObject<HTMLElement | null>, axis: 'x' | 'y', sign: 1 | -1, close: () => void) {
  const shut = useRef(close);
  shut.current = close;
  useEffect(() => {
    const el = ref.current!;
    let p: { x: number; y: number; d: number; t: number; v: number; on: boolean } | null = null;
    const ended = (at: Element | null) => {
      for (; at && at !== el.parentElement; at = at.parentElement) if (sign > 0 ? at.scrollTop > 0 : at.scrollTop + at.clientHeight < at.scrollHeight - 1) return false;
      return true;
    };
    const start = (e: TouchEvent) => { const t = e.touches[0]; p = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, d: 0, t: e.timeStamp, v: 0, on: false } : null; };
    const move = (e: TouchEvent) => {
      if (!p) return;
      const dx = e.touches[0].clientX - p.x, dy = e.touches[0].clientY - p.y;
      const along = (axis === 'x' ? dx : dy) * sign, across = Math.abs(axis === 'x' ? dy : dx);
      if (!p.on) {
        if (Math.max(Math.abs(along), across) < 5) return;
        if (along <= across || (axis === 'y' && !ended(e.target as Element))) { p = null; return; }
        p.on = true;
        el.classList.add('is-pulled');
      }
      if (e.cancelable) e.preventDefault();
      const d = Math.max(0, along);
      if (e.timeStamp > p.t) p.v = (d - p.d) / (e.timeStamp - p.t);
      p.d = d; p.t = e.timeStamp;
      el.style.transform = `translate${axis.toUpperCase()}(${d * sign}px)`;
    };
    const end = () => {
      if (!p?.on) return;
      const far = p.d > (axis === 'x' ? el.offsetWidth : el.offsetHeight) * 0.28 || p.v > 0.6;
      p = null;
      el.classList.remove('is-pulled');
      if (far) shut.current();
      // the drawer slides on from where it was let go; a card fades out there, and is put back when it opens again
      if (!far || axis === 'x') requestAnimationFrame(() => { el.style.transform = ''; });
    };
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchmove', move, { passive: false });
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
    return () => { el.removeEventListener('touchstart', start); el.removeEventListener('touchmove', move); el.removeEventListener('touchend', end); el.removeEventListener('touchcancel', end); };
  }, [ref, axis, sign]);
}

const DOWN_HIDE = 70, UP_SHOW = 55, TOP_ZONE = 40;

/**
 * The bottom bar leaves after 70 px down and is back after 55 px up; always there near the top.
 * .bn-hidden goes straight on the element: it changes on every scroll, so it stays out of React state.
 */
function useAutoHide(ref: RefObject<HTMLElement | null>, path: string) {
  useEffect(() => {
    const bar = ref.current!;
    bar.classList.remove('bn-hidden');
    let last = window.scrollY, up = 0, down = 0;
    const onScroll = () => {
      // While something holds the page still, its scroll position briefly reads 0: ignore that.
      if (document.documentElement.classList.contains('no-scroll') || /search-modal-open|stb-dd-scroll-locked/.test(document.body.className)) return;
      const y = window.scrollY, d = y - last;
      last = y;
      if (y <= TOP_ZONE) { bar.classList.remove('bn-hidden'); up = down = 0; }
      else if (d > 0) { down += d; up = 0; if (down > DOWN_HIDE) bar.classList.add('bn-hidden'); }
      else { up -= d; down = 0; if (up > UP_SHOW) bar.classList.remove('bn-hidden'); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ref, path]);
}
