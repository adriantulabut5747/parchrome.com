// The phone menus (970px and narrower; PCs have DeskNav and DesktopBar). Adrian picked "1D, floating bar" on
// Dec 24 2026: Parchrome with its logo on top, between the menu and the profile, and a floating bottom bar with the
// search beside it. Everything else opens as a card near what was tapped.
//
// One thing is open at a time, `layer` in ShellContext: the drawer ("menu"), the profile ("me"), or the pages of one
// group of the bottom bar (its SubTab key). A tap outside, Escape, Back, the X or a pull with the finger closes it.

import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { NEWS, useUnseen } from './BarTools';
import { isArticle, Pic, short } from './DeskNav';
import { ALL_GAMES as GAMES, FEATURED, TRIPLE_A } from './games';
import { normalizePage, underPrefix, withBase } from './paths';
import { LineIcon } from './Raw';
import { useSaved } from './saved';
import { useShell } from './ShellContext';
import { peekSubNav, type SubNav, type SubTab, type SubTile } from './subnav';
import { closeAllOverlays, useBackClose } from './useBackClose';
import './phone-nav.css';

const LOGO = '/icons/parchrome-logo.svg', ARTICLES = '/articles/', ARTICLES_PIC = '/icons/articles.svg';
const D = {
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  find: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/>',
  chev: '<path d="M7 10l5 5 5-5"/>',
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

export function PhoneNav() {
  const { page, current, sub, layer, setLayer, setSearchOpen } = useShell();
  const bar = useRef<HTMLElement>(null), side = useRef<HTMLElement>(null), list = useRef<HTMLElement>(null), me = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [visit, setVisit] = useState(0); // the drawer and the profile start afresh each time they open
  const [group, setGroup] = useState(''); // the list keeps its pages while it fades out
  const [unseen, markSeen] = useUnseen();
  const close = () => setLayer('');
  const open = (what: string) => (e: MouseEvent<HTMLElement>) => {
    if (what === layer) return close();
    const b = e.currentTarget, r = b.getBoundingClientRect();
    opener.current = b;
    if (what === 'menu' || what === 'me') setVisit(visit + 1);
    else { setGroup(what); list.current!.style.setProperty('--x', r.left + r.width / 2 - 10 + 'px'); }
    setLayer(what);
  };

  const isGame = GAMES.some(g => g.link === sub?.id.href);
  const tabs = isGame ? sub!.tabs : [];
  const tab = tabs.find(t => t.key === group);
  const listOpen = !!layer && layer !== 'menu' && layer !== 'me';

  useBackClose(!!layer, close);
  useAutoHide(bar, page.path);
  usePull(side, 'x', -1, close);
  usePull(list, 'y', 1, close);
  usePull(me, 'y', -1, close);
  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', !!layer);
    if (!layer) return;
    const panel = [side, list, me][layer === 'menu' ? 0 : layer === 'me' ? 2 : 1].current!;
    panel.style.transform = '';
    if (!panel.contains(document.activeElement)) panel.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLayer(''); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); opener.current?.focus({ preventScroll: true }); };
  }, [layer, setLayer]);

  // The page you are on is not opened again: its link closes the menu.
  const onPick = (e: MouseEvent<HTMLElement>) => {
    const a = (e.target as Element).closest('a');
    if (!a || a.pathname !== location.pathname || a.search !== location.search) return;
    e.preventDefault();
    close();
  };
  // Without waiting when nothing is open: iPhones only bring the keyboard up during the tap itself.
  const search = () => { if (layer) closeAllOverlays().then(() => setSearchOpen(true)); else setSearchOpen(true); };

  const key = (t: SubTab) => {
    const inner = <><Pic img={t.img} svg={t.svg} className="pn-pic" /><span>{t.name}</span></>;
    return t.panel
      ? <button key={t.key} type="button" aria-haspopup="dialog" aria-expanded={layer === t.key} className={t.active ? 'is-here' : ''} onClick={open(t.key)}>{inner}</button>
      : <a key={t.key} href={withBase(t.href!)} className={t.active ? 'is-here' : ''} {...here(t.active)} onClick={onPick}>{inner}</a>;
  };
  const line = (name: string, d: string, href: string) => {
    const on = href === '/' ? current === '/' : underPrefix(current, href);
    return <a href={withBase(href)} className={on ? 'is-here' : ''} {...here(on)}><LineIcon markup={d} /><span>{name}</span></a>;
  };

  return (
    <div className={'pn' + (layer === 'me' ? ' is-me' : '')}>
      <header className={'pn-top' + (layer === 'me' ? ' is-over' : '')}>
        <button type="button" className="pn-ib" aria-label="Menu" aria-haspopup="dialog" aria-expanded={layer === 'menu'} onClick={open('menu')}><LineIcon markup={D.menu} /></button>
        <a className="pn-brand" href={withBase('/')} aria-label="Parchrome home"><img src={withBase(LOGO)} alt="" decoding="async" />Parchrome</a>
        <button type="button" className="pn-ib" aria-label="Profile" aria-haspopup="dialog" aria-expanded={layer === 'me'} onClick={open('me')}>
          <span className="pn-face"><LineIcon markup={D.user} />{unseen > 0 && <i />}</span>
        </button>
      </header>

      <nav ref={bar} id="bottomNav" className={'pn-bot' + (listOpen ? ' is-over' : '')} aria-label={isGame ? sub!.label : 'Parchrome'}>
        <div className="pn-dock">
          {isGame ? tabs.map(key) : <>
            {line('Home', D.home, '/')}
            <button type="button" aria-haspopup="dialog" aria-expanded={false} onClick={open('menu')}><LineIcon markup={D.games} /><span>Games</span></button>
            {line('Articles', D.news, ARTICLES)}
          </>}
        </div>
        <button type="button" className="pn-ask" aria-label="Search" onClick={search}><LineIcon markup={D.find} /></button>
      </nav>

      <div className={'pn-dim' + (layer ? ' is-open' : '')} onClick={close} />
      <aside ref={side} className={'pn-side' + (layer === 'menu' ? ' is-open' : '')} role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1} inert={layer !== 'menu'} onClick={onPick}>
        {visit > 0 && <Drawer key={visit} at={isGame || underPrefix(sub?.id.href ?? '', ARTICLES) ? sub! : null} />}
      </aside>
      <section ref={list} className={'pn-card pn-list' + (listOpen ? ' is-open' : '')} role="dialog" aria-modal="true" aria-label={tab?.name} tabIndex={-1} inert={!listOpen} onClick={onPick}>
        {tab?.panel && <List tab={tab} />}
      </section>
      <section ref={me} className={'pn-card pn-me' + (layer === 'me' ? ' is-open' : '')} role="dialog" aria-modal="true" aria-label="Profile" tabIndex={-1} inert={layer !== 'me'} onClick={onPick}>
        {visit > 0 && <Profile key={visit} unseen={unseen} markSeen={markSeen} />}
      </section>
    </div>
  );
}

const CloseKey = () => {
  const { setLayer } = useShell();
  return <button type="button" className="pn-ib" aria-label="Close" onClick={() => setLayer('')}><LineIcon markup={D.x} /></button>;
};

/** One page in a list; a page that isn't made yet is grey and opens nothing. */
function Row({ x, note }: { x: SubTile; note?: boolean }) {
  const inner = <>{!isArticle(x) && <Pic img={x.img} svg={x.svg} className="pn-pic" />}<span>{short(x.name)}{note && x.sub && <small>{x.sub}</small>}</span></>;
  return x.href
    ? <a className="pn-r" href={withBase(x.href)} {...here(x.on)}>{inner}</a>
    : <span className="pn-r is-soon">{inner}<em>Soon</em></span>;
}
const liveFirst = (tiles: SubTile[]) => [...tiles.filter(x => x.href), ...tiles.filter(x => !x.href)];
const isTownHalls = (tiles: SubTile[]) => tiles.every(x => short(x.name) !== x.name);

/** The pages of one group, over the button that opened it. */
function List({ tab }: { tab: SubTab }) {
  const { tiles, allHref, allLabel } = tab.panel!;
  const halls = isTownHalls(tiles), one = isArticle(tiles[0]) || tiles.length < 5;
  return <>
    <header className="pn-head"><h2>{tab.name}</h2>{allHref && <a className="pn-all" href={withBase(allHref)}>{allLabel}</a>}<CloseKey /></header>
    <div className={'pn-scroll ' + (halls ? 'pn-halls' : one ? '' : 'pn-two')}>
      {halls
        ? tiles.map(x => <a key={x.name} href={withBase(x.href!)} {...here(x.on)}><Pic img={x.img} className="pn-pic" />{short(x.name)}</a>)
        : liveFirst(tiles).map(x => <Row key={x.name} x={x} note={one && !isArticle(x)} />)}
    </div>
  </>;
}

/** The games on a rail, and beside it the pages of the one tapped; it opens on the game you are in. */
function Drawer({ at }: { at: SubNav | null }) {
  const [peek, setPeek] = useState(at?.id.href ?? '');
  const shown = useMemo(() => (peek === at?.id.href ? at : peek ? peekSubNav(peek) : null), [peek, at]);
  const railKey = (g: { name: string; link: string; icon: string }) => <button key={g.link} type="button" aria-label={g.name} aria-pressed={peek === g.link} onClick={() => setPeek(g.link)}><img src={withBase(g.icon)} alt="" /></button>;
  const row = (g: { name: string; link: string; icon: string }) => (
    <button key={g.link} type="button" className="pn-r is-big" onClick={() => setPeek(g.link)}>
      <img src={withBase(g.icon)} alt="" /><span>{g.name}</span><LineIcon markup={D.chev} className="pn-chev" />
    </button>
  );
  return <>
    <nav className="pn-rail" aria-label="Games">
      <button type="button" className="is-logo" aria-label="All games" aria-pressed={!peek} onClick={() => setPeek('')}><img src={withBase(LOGO)} alt="" /></button>
      <hr />
      {FEATURED.map(railKey)}
      <hr />
      {TRIPLE_A.length > 0 && <>{TRIPLE_A.map(railKey)}<hr /></>}
      <a href={withBase(ARTICLES)} aria-label="Articles" className={peek === ARTICLES ? 'is-here' : ''}><img src={withBase(ARTICLES_PIC)} alt="" /></a>
    </nav>
    <div className="pn-pan">
      <header className="pn-head"><h2>{shown?.id.name ?? 'Parchrome'}</h2><CloseKey /></header>
      {shown ? <Pages key={peek} nav={shown} /> : (
        <div className="pn-scroll">
          <a className="pn-r is-big" href={withBase('/')}><img src={withBase(LOGO)} alt="" className="is-logo" /><span>Home</span></a>
          <a className="pn-r is-big" href={withBase(ARTICLES)}><img src={withBase(ARTICLES_PIC)} alt="" /><span>Articles</span></a>
          <hr />
          {FEATURED.map(row)}
          {TRIPLE_A.length > 0 && <><hr />{TRIPLE_A.map(row)}</>}
        </div>
      )}
    </div>
  </>;
}

/** Every page of a game, one group unfolded at a time. */
function Pages({ nav }: { nav: SubNav }) {
  const [open, setOpen] = useState(() => (nav.tabs.find(t => t.active && t.panel) ?? nav.tabs.find(t => t.panel))?.key);
  const row = (t: SubTab) => <SubLink key={t.key} t={t} on={t.active} name={t.name} />;
  return (
    <div className="pn-scroll">
      {nav.tabs.map(t => {
        if (!t.panel) return row(t);
        const { tiles, allHref, allLabel } = t.panel, on = open === t.key;
        return (
          <div key={t.key}>
            <button type="button" className="pn-r is-fold" aria-expanded={on} onClick={() => setOpen(on ? '' : t.key)}>
              <Pic img={t.img} svg={t.svg} className="pn-pic" /><span>{t.name}</span><LineIcon markup={D.chev} className="pn-chev" />
            </button>
            {on && (
              <div className={'pn-kids' + (isTownHalls(tiles) ? ' is-halls' : '')}>
                {allHref && <SubLink t={t} href={allHref} name={allLabel!} on={t.active && !tiles.some(x => x.on)} />}
                {liveFirst(tiles).map(x => <Row key={x.name} x={x} />)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
const SubLink = ({ t, href = t.href!, name, on }: { t: SubTab; href?: string; name: string; on: boolean }) => (
  <a className="pn-r" href={withBase(href)} {...here(on)}><Pic img={t.img} svg={t.svg} className="pn-pic" /><span>{name}</span></a>
);

/** There are no accounts yet, so it says so; what's new and the pinned pages already work without one. */
function Profile({ unseen, markSeen }: { unseen: number; markSeen: () => void }) {
  const [view, setView] = useState<'' | 'new' | 'pins'>('');
  const [fresh] = useState(unseen); // the count stays put while this is open
  const back = (title: string, body: ReactNode) => <>
    <header className="pn-head"><button type="button" className="pn-ib is-back" aria-label="Back" onClick={() => setView('')}><LineIcon markup={D.chev} /></button><h2>{title}</h2></header>
    <div className="pn-scroll">{body}</div>
  </>;
  if (view === 'pins') return back('Pinned pages', <Pins />);
  if (view === 'new') return back("What's new", NEWS.map(n => (
    <a key={n.id} className="pn-r pn-new" href={withBase(n.link)}>{n.img && <img src={withBase(n.img)} alt="" decoding="async" />}<span>{n.title}<small>{n.game}</small></span></a>
  )));
  return <>
    <div className="pn-who"><span className="pn-face"><LineIcon markup={D.user} /></span><p><b>Guest</b>Accounts are coming soon</p></div>
    <div className="pn-scroll">
      <button type="button" className="pn-r" onClick={() => { setView('new'); markSeen(); }}><LineIcon markup={D.bell} /><span>What's new</span>{fresh > 0 && <b className="pn-count">{fresh}</b>}</button>
      <button type="button" className="pn-r" onClick={() => setView('pins')}><LineIcon markup={D.pin} /><span>Pinned pages</span></button>
      <a className="pn-r" href={withBase('/about/contact')}><LineIcon markup={D.help} /><span>Help and contact</span></a>
    </div>
  </>;
}

/** The same pins as the PC side menu, from every game. */
function Pins() {
  const { sub } = useShell();
  const [pins, setPins] = useSaved<string[]>('pc-nav-pins', []);
  const all = useMemo(() => GAMES.flatMap(g => (peekSubNav(g.link)?.tabs ?? []).flatMap(t => (t.panel?.tiles ?? []).map(x => ({ ...x, name: fullName(x, t), sub: g.name })))), []);
  const list = pins.flatMap(h => all.find(x => x.href === h) ?? []);
  const now = sub?.tabs.flatMap(t => (t.panel?.tiles ?? []).filter(x => x.on && x.href)).at(-1)?.href;
  const add = all.find(x => x.href === now && !pins.includes(now!));
  return <>
    {list.map(x => (
      <div key={x.href} className="pn-pin">
        <a className="pn-r" href={withBase(x.href!)}><Pic img={x.img} svg={x.svg} className="pn-pic" /><span>{x.name}<small>{x.sub}</small></span></a>
        <button type="button" className="pn-ib" aria-label={`Unpin ${x.name}`} onClick={() => setPins(p => p.filter(h => h !== x.href))}><LineIcon markup={D.x} /></button>
      </div>
    ))}
    {!list.length && <p className="pn-none">Keep the pages you open most in one place.{!add && ' Open a page of a game, then pin it here.'}</p>}
    {add && <button type="button" className="pn-add" onClick={() => setPins(p => [...p, add.href!])}><LineIcon markup={D.pin} />Pin {add.name}</button>}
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
