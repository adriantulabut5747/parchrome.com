// The shared layout every page sits in: top bar, desktop bar, sidebar, page
// area with the footer, More sheet, bottom bar, search, loader and pull to
// refresh. Which parts a page shows comes from its entry in the page list.

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { LegacyPage, LegacyParts } from '~/legacy/types';
import { BottomBar } from './BottomBar';
import { DesktopBar } from './DesktopBar';
import { Footer } from './Footer';
import { MoreSheet } from './MoreSheet';
import { buildSectionNav } from './nav';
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
  }
}

export function AppShell({ page, parts, children }: { page: LegacyPage; parts: LegacyParts; children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [moreOpen, setMoreOpenState] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // The query string only counts after the first paint, so the built HTML and the browser agree.
  const [search, setSearch] = useState('');
  useEffect(() => setSearch(location.search), []);

  const current = normalizePage(page.path);
  const nav = useMemo(() => (page.gameNav ? buildSectionNav(page.gameNav, current, search) : null), [page.gameNav, current, search]);
  // The More sheet is a phone thing: on PCs the button isn't there.
  const setMoreOpen = useCallback((open: boolean) => setMoreOpenState(open), []);

  const shell: ShellState = {
    page, parts, current, nav,
    sidebarOpen, setSidebarOpen,
    moreOpen, setMoreOpen,
    searchOpen, setSearchOpen,
  };

  useLegacyHooks(shell);
  useLoadedFlag();
  useDesktopScrollRestore(page.path);

  const hasShell = page.topBar;
  return (
    <ShellContext.Provider value={shell}>
      {page.loader && <PageLoader path={page.path} />}
      {hasShell && <TopBar />}
      {hasShell && <DesktopBar onSearch={() => setSearchOpen(!searchOpen)} />}
      {page.sidebar || page.mainClass ? (
        <div className="main">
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
    const t = saved ? window.setTimeout(() => { main.scrollTop = parseInt(saved!, 10); }, 100) : 0;
    return () => { main.removeEventListener('scroll', save); clearTimeout(t); };
  }, [path]);
}
