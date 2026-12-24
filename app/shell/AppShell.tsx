// The shared layout every page sits in: top bar, desktop bar, sidebar, page
// area with the footer, More sheet, bottom bar, search, loader and pull to
// refresh. Which parts a page shows comes from its entry in the page list.

import { useCallback, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { mountFeedback } from './feedback';
import { flushSync } from 'react-dom';
import { useLocation } from 'react-router';
import type { LegacyPage, LegacyParts } from '~/legacy/types';
import { BottomBar } from './BottomBar';
import { countFiles } from './busy';
import { DesktopBar } from './DesktopBar';
import { Footer } from './Footer';
import { MoreSheet } from './MoreSheet';
import { buildSectionNav } from './nav';
import { BrandStrip, DeskNav } from './DeskNav';
import { buildSubNav } from './subnav';
import { PageLoader } from './PageLoader';
import { PageSkeleton, useOpening } from './PageSkeleton';
import { normalizePage, underPrefix } from './paths';
import { PullToRefresh } from './PullToRefresh';
import { SearchPanel } from './SearchPanel';
import { useSaved } from './saved';
import { whenSettled } from './skeleton';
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

/**
 * An article is in its game's menu too, and keeps the menu you came from (Adrian, Dec 23 2026): the Articles one while
 * you move inside Articles, else the game's, also when it is opened directly.
 */
function usePageHere(own: LegacyPage): LegacyPage {
  const side = (was: boolean) => (own.inGame ? was : !!own.gameNav?.startsWith('articles'));
  const [at, setAt] = useState({ path: own.path, articles: side(false) });
  const articles = at.path === own.path ? at.articles : side(at.articles);
  if (at.path !== own.path) setAt({ path: own.path, articles });
  return useMemo(() => (own.inGame && !articles ? { ...own, ...own.inGame } : own), [own, articles]);
}

export function AppShell({ page: own, parts, skeleton, children }: { page: LegacyPage; parts: LegacyParts; skeleton: boolean; children: ReactNode }) {
  const page = usePageHere(own);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [moreOpen, setMoreOpenState] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // The query string only counts after the first paint, so the built HTML and the browser agree.
  // Inside a rebuilt game the address changes without a page load, so follow the router.
  const [search, setSearch] = useState('');
  const routerSearch = useLocation().search;
  useEffect(() => setSearch(location.search), [routerSearch]);

  // The menus light up the page being opened at the click, before it is here.
  const opening = useOpening(page.path);
  const current = (skeleton && opening) || normalizePage(page.path);
  const section = page === own ? current : '/' + page.gameNav;
  const navKey = page.gameNav ?? (underPrefix(current, '/coc') ? 'coc' : null);
  const nav = useMemo(() => (navKey ? buildSectionNav(navKey, current, search) : null), [navKey, current, search]);
  // The PC second bar: trail and every page of the section (null on the home page).
  const sub = useMemo(() => (page.topBar ? buildSubNav(current, page.gameNav, page.title, search) : null), [page.topBar, current, page.gameNav, page.title, search]);
  // The More sheet is a phone thing: on PCs the button isn't there.
  const setMoreOpen = useCallback((open: boolean) => setMoreOpenState(open), []);

  // Hiding the panel moves the whole page: it is laid out once, and the browser slides the old picture to the new one.
  const [panelHidden, setPanelHidden] = useSaved('pc-nav-hidden', false);
  const togglePanel = () => {
    const root = document.documentElement, flip = () => flushSync(() => setPanelHidden(() => !panelHidden));
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return flip();
    root.classList.add('panel-moving');
    document.startViewTransition(flip).finished.finally(() => root.classList.remove('panel-moving'));
  };

  const shell: ShellState = {
    page, parts, current, section, nav, sub,
    panelHidden, togglePanel,
    sidebarOpen, setSidebarOpen,
    moreOpen, setMoreOpen,
    searchOpen, setSearchOpen,
  };

  useLegacyHooks(shell);
  useViewLinks(setSearch, setMoreOpen);
  const open = useOpen();
  useDesktopScrollRestore(page.path);
  useEffect(() => mountFeedback(), [page.path]);

  const hasShell = page.topBar;
  return (
    <ShellContext.Provider value={shell}>
      {page.loader && <PageLoader path={page.path} open={open} />}
      {hasShell && <SkipLink />}
      {hasShell && <TopBar />}
      {hasShell && <DesktopBar onSearch={() => setSearchOpen(!searchOpen)} />}
      {hasShell && <BrandStrip />}
      {page.sidebar || page.mainClass ? (
        <div className="main">
          {page.sidebar && <DeskNav />}
          {page.sidebar && <Sidebar />}
          <div className={page.mainClass || 'coc-main'}>
            {children}
            {page.footer && <Footer path={page.path} />}
            {skeleton && <PageSkeleton path={page.path} />}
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

/** PCs: the first Tab stop, past the bars and the sidebar to the page area (which is what scrolls). */
function SkipLink() {
  return (
    <button type="button" className="skip-link" onClick={() => {
      const main = document.querySelector<HTMLElement>('.coc-main');
      if (main) { main.tabIndex = -1; main.focus(); }
    }}>Skip to content</button>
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
      const a = (e.target as Element).closest?.('.stb-dd a[href*="?"], .sp-nav a[href*="?"], #moreOverlay a[href*="?"]');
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

/**
 * The first page of a visit is hidden behind the cube screen until it is open (html.loaded shows it): once what is on
 * screen has come. The pictures further down and other sites' scripts keep loading behind it.
 */
function useOpen() {
  const [open, setOpen] = useState(false);
  useLayoutEffect(countFiles, []); // before the page's own code asks for its files
  useEffect(() => whenSettled(document.body, () => {
    document.documentElement.classList.add('loaded');
    window.dispatchEvent(new Event('pc:open')); // the home banner's entrance waits for it
    setOpen(true);
  }, true), []);
  return open;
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
    // An address that names a section (/tekken/#ranks) opens there.
    const section = location.hash && document.getElementById(location.hash.slice(1));
    if (section) { section.scrollIntoView({ behavior: 'instant' }); return () => main.removeEventListener('scroll', save); }
    // A tab switch keeps the same page area, so a page never seen starts at the top.
    main.scrollTop = saved ? parseInt(saved, 10) : 0;
    const t = saved ? window.setTimeout(() => { main.scrollTop = parseInt(saved!, 10); }, 100) : 0;
    return () => { main.removeEventListener('scroll', save); clearTimeout(t); };
  }, [path]);
}
