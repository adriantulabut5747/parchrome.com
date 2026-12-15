// The shared layout every page sits in: top bar, desktop bar, sidebar, page
// area with the footer, More sheet, bottom bar, search, loader and pull to
// refresh. Which parts a page shows comes from its entry in the page list.

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { mountFeedback } from './feedback';
import { useLocation } from 'react-router';
import type { LegacyPage, LegacyParts } from '~/legacy/types';
import { BottomBar } from './BottomBar';
import { DesktopBar } from './DesktopBar';
import { Footer } from './Footer';
import { MoreSheet } from './MoreSheet';
import gameNav from '~/data/game-nav.json';
import { buildSectionNav } from './nav';
import { SubBar } from './SubBar';
import { buildSubNav } from './subnav';
import { PageLoader } from './PageLoader';
import { normalizePage } from './paths';
import { PullToRefresh } from './PullToRefresh';
import { SearchPanel } from './SearchPanel';
import { DESKTOP, ShellContext, type ShellState } from './ShellContext';
import { Sidebar, SidebarBackdrop } from './Sidebar';
import { TopBar } from './TopBar';

declare global {
  interface Window {
    toggleMoreMenu?: () => void;
    closeMoreMenu?: () => void;
    toggleSidebar?: () => void;
    toggleSearch?: () => void;
    toggleTripleA?: () => void;
    toggleHelp?: (e?: Event) => void;
    pcJSON?: (url: string) => Promise<unknown>;
    pcView?: () => void;
    pcMarkViews?: () => void;
  }
}

export function AppShell({ page, parts, children }: { page: LegacyPage; parts: LegacyParts; children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [moreOpen, setMoreOpenState] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // The query string only counts after the first paint, so the built HTML and the browser agree.
  // Inside a rebuilt game the address changes without a page load, so follow the router.
  const [search, setSearch] = useState('');
  const routerSearch = useLocation().search;
  useEffect(() => setSearch(location.search), [routerSearch]);

  const current = normalizePage(page.path);
  const nav = useMemo(() => (page.gameNav ? buildSectionNav(page.gameNav, current, search) : null), [page.gameNav, current, search]);
  // The PC second bar: trail and every page of the section (null on the home page).
  const sub = useMemo(() => (page.topBar ? buildSubNav(current, page.gameNav, page.title, search) : null), [page.topBar, current, page.gameNav, page.title, search]);
  // The More sheet is a phone thing: on PCs the button isn't there.
  const setMoreOpen = useCallback((open: boolean) => setMoreOpenState(open), []);

  const shell: ShellState = {
    page, parts, current, nav, sub,
    sidebarOpen, setSidebarOpen,
    moreOpen, setMoreOpen,
    searchOpen, setSearchOpen,
  };

  useLegacyHooks(shell);
  useViewLinks(setSearch, setMoreOpen);
  useLoadedFlag();
  useDesktopScrollRestore(page.path);
  useEffect(() => mountFeedback(), [page.path]);

  const hasShell = page.topBar;
  return (
    <ShellContext.Provider value={shell}>
      {page.loader && <PageLoader path={page.path} />}
      {hasShell && <TopBar />}
      {hasShell && <DesktopBar onSearch={() => setSearchOpen(!searchOpen)} />}
      {hasShell && sub && <SubBar nav={sub} path={page.path} />}
      {page.sidebar || page.mainClass ? (
        // --game-accent: the section's own colour (CoC gold, Minecraft green...), used on
        // desktop for the picked sidebar row, picked chips and main buttons (shell.css "PREMIUM FLAT").
        <div className="main" style={sub ? ({ ['--game-accent' as string]: sub.accent } as React.CSSProperties) : undefined}>
          {page.sidebar && <Sidebar />}
          <div className={page.mainClass || 'coc-main'}>
            {children}
            {page.footer && <Footer path={page.path} />}
          </div>
        </div>
      ) : (
        <>
          {children}
          {page.footer && <Footer path={page.path} />}
        </>
      )}
      <MoreSheet />
      <BottomBar />
      {hasShell && <SearchPanel />}
      {page.sidebar && <SidebarBackdrop />}
      {hasShell && <PullToRefresh />}
    </ShellContext.Provider>
  );
}

/** Today's page markup calls a few global functions from onclick; point them at the shell. */
function useLegacyHooks(s: ShellState) {
  const { setMoreOpen, moreOpen, setSidebarOpen, sidebarOpen, setSearchOpen, searchOpen } = s;
  useEffect(() => {
    window.toggleMoreMenu = () => setMoreOpen(!moreOpen);
    window.closeMoreMenu = () => setMoreOpen(false);
    window.toggleSidebar = () => setSidebarOpen(!sidebarOpen);
    window.toggleSearch = () => setSearchOpen(!searchOpen);
  }, [setMoreOpen, moreOpen, setSidebarOpen, sidebarOpen, setSearchOpen, searchOpen]);

  // A link to a More-sheet section ("#gn-sec-1", a group with no page yet)
  // opens the sheet there on phones and never changes the address.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#gn-sec-"]');
      if (!a) return;
      e.preventDefault();
      if (window.matchMedia(DESKTOP).matches || !document.getElementById('moreOverlay')) return;
      setMoreOpen(true);
      const id = a.getAttribute('href')!.slice(1);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [setMoreOpen]);

  // The help popup (CoC pages): its button toggles it, any other click closes it.
  useEffect(() => {
    window.toggleHelp = (e?: Event) => {
      e?.stopPropagation();
      const popup = document.getElementById('help-popup');
      if (popup) popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
    };
    const close = () => { const p = document.getElementById('help-popup'); if (p) p.style.display = 'none'; };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);
}

// One download per JSON file per page, shared by every old page script that
// asks (window.pcJSON in 11layout.js). Callers share the parsed object.
const jsonCache: Record<string, Promise<unknown>> = {};
if (typeof window !== 'undefined') {
  window.pcJSON = url => (jsonCache[url] ||= fetch(url).then(r => {
    if (!r.ok) throw new Error(url + ' ' + r.status);
    return r.json();
  }));
  // The home page script still calls these two from 11layout.js by name.
  const w = window as unknown as Record<string, unknown>;
  const get = (u: string) => window.pcJSON!(u) as Promise<any>;
  w.loadSidebarData = () => get('/sidebar.json').catch(err => console.error('Sidebar load error:', err));
  w.loadFeaturedGroups = () => get('/home.json').then((d: any) => Promise.all((d.featured || []).map((g: any) =>
    featuredTilesOf(g, get).catch(() => []).then(tiles => Object.assign({}, g, { tiles })))));
}

type Tile = { name: string; sub: string; link?: string; icon?: string; soon: boolean };
/** Ported from 11layout.js featuredTilesOf: a home page group's tiles, from the menus themselves. */
function featuredTilesOf(g: any, get: (u: string) => Promise<any>): Promise<Tile[]> {
  const out: Tile[] = [], seen = new Set<string>();
  const add = (name: string, sub?: string, link?: string, icon?: string, soon?: boolean) => {
    if (link ? link.indexOf('?') > -1 || seen.has(link) : !soon) return;
    if (link) seen.add(link);
    out.push({ name, sub: sub || g.title, link, icon, soon: !!soon });
  };
  let pages: Promise<void> = Promise.resolve();
  if (g.cocNav) {
    pages = get('/coc-nav-data.json').then(d => {
      const prim = d.primaryNav || {};
      add('Lobby', '', '/coc/', (prim.home || {}).icon);
      add('All tools', '', '/coc/tools/', (prim.guides || {}).icon);
      (d.guides || []).forEach((t: any) => add(t.name, t.desc, t.href, t.icon, t.soon));
      (d.townhalls || []).forEach((t: any) => add(t.label + ' Layouts', 'Town Hall ' + t.label.slice(2) + ' bases', t.layoutHref, t.navIcon));
      (d.townhalls || []).forEach((t: any) => add(t.label + ' Armies', 'Town Hall ' + t.label.slice(2) + ' attacks', t.armyHref, t.navArmyIcon));
    });
  } else if (g.gameNav) {
    // the nav data the bars use too (app/data, bundled), so a new page shows here without a re-import
    pages = Promise.resolve(gameNav as Record<string, any>).then(n => {
      const nav = n[g.gameNav] || {};
      (nav.groups || []).forEach((gr: any) => {
        const pp = gr.pages || [];
        if (gr.link && !pp.some((p: any) => p.link === gr.link)) add(gr.name, '', gr.link, gr.img || gr.icon);
        pp.forEach((p: any) => add(p.name, p.sub || p.desc, p.link, p.img || p.icon, p.soon));
      });
      (nav.pages || []).forEach((p: any) => add(p.name, p.sub || p.desc, p.link, p.img || p.icon, p.soon));
    });
  }
  return pages.then(() => {
    (g.tiles || []).forEach((t: any) => add(t.name, t.sub, t.link, t.icon, t.soon));
    return out;
  });
}

/**
 * Views of one page (CODM loadouts "?type=smg"): a page that defines
 * window.pcView switches in place when a view link in the hub menus or the
 * More sheet points at itself, instead of reloading (11layout.js "VIEW
 * LINKS"). The nav lights the view that matches the address.
 */
function useViewLinks(setSearch: (s: string) => void, setMoreOpen: (o: boolean) => void) {
  useEffect(() => {
    window.pcMarkViews = () => setSearch(location.search);
    const onClick = (e: MouseEvent) => {
      if (typeof window.pcView !== 'function' || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('.stb-dd a[href*="?"], .stb2-panel a[href*="?"], #moreOverlay a[href*="?"]');
      if (!a) return;
      const u = new URL(a.getAttribute('href')!, location.href);
      if (u.origin !== location.origin || normalizePage(u.pathname) !== normalizePage(location.pathname)) return;
      e.preventDefault();
      (a as HTMLElement).blur();
      const dd = a.closest<HTMLElement>('.stb-dd');
      if (dd) dd.hidden = true;
      const go = () => {
        history.pushState(null, '', u.pathname + u.search);
        window.pcView?.();
        setSearch(location.search);
      };
      // Closing the More sheet takes its own Back step first; switch after it.
      if (document.getElementById('moreOverlay')?.classList.contains('open')) {
        setMoreOpen(false);
        let done = false;
        const once = () => { if (done) return; done = true; window.removeEventListener('popstate', once); go(); };
        window.addEventListener('popstate', once);
        setTimeout(once, 400);
      } else go();
    };
    const onPop = () => {
      if (typeof window.pcView !== 'function') return;
      window.pcView();
      setSearch(location.search);
    };
    document.addEventListener('click', onClick, true); // capture: the More sheet stops clicks bubbling
    window.addEventListener('popstate', onPop);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPop);
    };
  }, [setSearch, setMoreOpen]);
}

/** The page is hidden until it has fully loaded, as today (html.loaded shows it). */
function useLoadedFlag() {
  useEffect(() => {
    const done = () => document.documentElement.classList.add('loaded');
    if (document.readyState === 'complete') done();
    else window.addEventListener('load', done, { once: true });
    return () => window.removeEventListener('load', done);
  }, []);
}

/** On PCs the page area scrolls (not the window): Back and Forward land where you left off. */
function useDesktopScrollRestore(path: string) {
  useEffect(() => {
    const main = document.querySelector<HTMLElement>('.coc-main');
    if (!main) return;
    history.scrollRestoration = 'manual';
    const key = 'scrollPos_' + path;
    const save = () => { try { sessionStorage.setItem(key, String(main.scrollTop)); } catch { /* private mode */ } };
    main.addEventListener('scroll', save, { passive: true });
    let saved: string | null = null;
    try { saved = sessionStorage.getItem(key); } catch { /* private mode */ }
    // A tab switch keeps the same page area, so a page never seen starts at the top.
    main.scrollTop = saved ? parseInt(saved, 10) : 0;
    const t = saved ? window.setTimeout(() => { main.scrollTop = parseInt(saved!, 10); }, 100) : 0;
    return () => { main.removeEventListener('scroll', save); clearTimeout(t); };
  }, [path]);
}
