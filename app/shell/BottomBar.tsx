// The phone bottom bar: the section's main links split around the round More
// button. It hides after you scroll 70 px down and comes back after 55 px up
// (always shown within 40 px of the top). Clash of Clans hides after 8 px, as
// today. Ported from 11layout.js initHubNav (bottom bar) and "BOTTOM NAV AUTO-HIDE".

import { useEffect, useLayoutEffect, useRef } from 'react';
import { HubIcon } from './DesktopBar';
import type { HubItem } from './nav';
import { normalizePage, withBase } from './paths';
import { Raw } from './Raw';
import { useShell } from './ShellContext';

export function BottomBar() {
  const { page, parts, nav, sub, current, moreOpen, setMoreOpen } = useShell();
  const ref = useRef<HTMLDivElement>(null);
  useAutoHide(ref, page.bottom?.off ? 8 : 70, moreOpen);
  // Clash of Clans' own markup has its page's link lit: move the light while another page is being opened.
  useLayoutEffect(() => {
    const on = sub?.tabs.find(t => t.active)?.name;
    if (!page.bottom?.off || !on || current === normalizePage(page.path)) return;
    const links = [...ref.current!.querySelectorAll('[style*="contents"] > .bn-item')], was = links.map(a => a.classList.contains('active'));
    links.forEach(a => a.classList.toggle('active', a.textContent!.trim() === on));
    return () => links.forEach((a, i) => a.classList.toggle('active', was[i]));
  }, [page, sub, current]);

  if (!page.bottom) return null;
  const items = nav?.bottom || [];
  const splitAt = Math.ceil(items.length / 2);
  const link = (item: HubItem) => item.href == null
    ? <a key={item.name} className="bn-item is-soon" aria-disabled="true" title="Coming soon"><HubIcon item={item} /><span>{item.name}</span></a>
    : <a key={item.name} href={item.href.startsWith('#') ? item.href : withBase(item.href)} className={'bn-item' + (item.active ? ' active' : '')}>
        <HubIcon item={item} /><span>{item.name}</span>
      </a>;

  // Clash of Clans still ships its own bar markup until its section is rebuilt; its articles come after it.
  if (page.bottom.off) {
    return (
      <div ref={ref} className="bn-bar" id="bottomNav" data-hub-nav="off">
        <Raw style={{ display: 'contents' }} html={parts.bottomHtml || ''} />
        {items.map(link)}
      </div>
    );
  }

  return (
    <div ref={ref} className="bn-bar" id="bottomNav">
      {items.slice(0, splitAt).map(link)}
      <div className={'bn-more-wrap' + (moreOpen ? ' open' : '')} id="bnMoreWrap">
        <div className="bn-more-spacer" />
        <button type="button" className="bn-more" id="bnMoreBtn" aria-label="More" onClick={() => setMoreOpen(!moreOpen)}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3.5" y="3.5" width="7" height="7" rx="1.4" strokeWidth="1.8" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.4" strokeWidth="1.8" />
            <rect x="3.5" y="13.5" width="7" height="7" rx="1.4" strokeWidth="1.8" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.4" strokeWidth="1.8" />
          </svg>
        </button>
        <span className="bn-more-label">More</span>
      </div>
      {items.slice(splitAt).map(link)}
    </div>
  );
}

const UP_SHOW = 55;
const TOP_ZONE = 40;

/** Toggles .bn-hidden straight on the element: it changes on every scroll, so it stays out of React state. */
function useAutoHide(ref: React.RefObject<HTMLDivElement | null>, downHide: number, moreOpen: boolean) {
  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const main = document.querySelector('.coc-main');
    const scrollY = () => Math.max(window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0, main ? main.scrollTop : 0);
    // While something holds the page still, its scroll position briefly reads 0: ignore that.
    const locked = () =>
      document.documentElement.classList.contains('no-scroll') ||
      document.body.classList.contains('search-modal-open') ||
      document.body.classList.contains('stb-dd-scroll-locked') ||
      document.body.classList.contains('sidebar-open');
    let lastY = scrollY(), up = 0, down = 0, ticking = false;
    const onScroll = () => {
      ticking = false;
      if (locked()) return;
      const y = scrollY();
      const delta = y - lastY;
      if (y <= TOP_ZONE) {
        bar.classList.remove('bn-hidden');
        up = down = 0;
      } else if (delta > 0) {
        down += delta; up = 0;
        if (down > downHide) bar.classList.add('bn-hidden');
      } else if (delta < 0) {
        up += -delta; down = 0;
        if (up > UP_SHOW) bar.classList.remove('bn-hidden');
      }
      lastY = y;
    };
    const tick = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
    window.addEventListener('scroll', tick, { passive: true });
    main?.addEventListener('scroll', tick, { passive: true });
    return () => {
      window.removeEventListener('scroll', tick);
      main?.removeEventListener('scroll', tick);
    };
  }, [ref, downHide]);

  // Opening the More sheet always brings the bar back.
  useEffect(() => { if (moreOpen) ref.current?.classList.remove('bn-hidden'); }, [moreOpen, ref]);
}
