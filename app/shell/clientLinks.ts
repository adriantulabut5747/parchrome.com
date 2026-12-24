// In-app links: inside a rebuilt game, moving between its pages is a tab
// switch, not a page load (Adrian, Dec 11 2026: "loading only happens when
// switching games"). Every link on the page counts, whether React drew it or
// it is old markup (the sidebar, the menus, a card), so one click listener
// does it: a plain left click on a link to another rebuilt page of the same
// game is handed to the router. Anything else loads as a page, as today.

import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { stripBase } from './paths';
import { closeAllOverlays, overlayOpen } from './useBackClose';

/** The page of the same game that a click here would open, if any. */
export function clientLink(e: Event, isClientPath: (pathname: string) => boolean): URL | null {
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return null;
  if (!isClientPath(stripBase(url.pathname)) || !isClientPath(stripBase(location.pathname))) return null;
  // Same page, only the query or a #section changes: the page's own click
  // handler (a roulette history row, say) or the browser deals with it.
  return url.pathname === location.pathname ? null : url;
}

export function useClientLinks(isClientPath: (pathname: string) => boolean) {
  const navigate = useNavigate();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = clientLink(e, isClientPath);
      if (!url) return;
      e.preventDefault();
      const go = () => navigate(stripBase(url.pathname) + url.search + url.hash);
      if (overlayOpen()) closeAllOverlays().then(go);
      else go();
    };
    // Capture: the More sheet's markup stops clicks from bubbling.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate, isClientPath]);
}
