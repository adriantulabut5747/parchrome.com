// Pull down from the very top of a page on a phone to reload it. The arrow
// follows the finger (up to 110 px) and turns ready at 70 px; letting go
// then reloads. It never starts while a sheet, the search, the sidebar or a
// popup is open, or on something that uses the finger itself (a hero dragged
// down the map reloaded the page). Touch screens at phone width only.
// Ported from 11layout.js "PULL TO REFRESH".

import { useEffect, useRef, useState } from 'react';
import { PHONE } from './ShellContext';

const THRESHOLD = 70;
const MAX_PULL = 110;

export function PullToRefresh() {
  const [touch, setTouch] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => setTouch('ontouchstart' in window), []);

  useEffect(() => {
    const ind = ref.current;
    if (!touch || !ind) return;
    let startY: number | null = null;
    let pulling = false;
    let refreshing = false;

    const scrollTop = () => {
      const winY = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const main = document.querySelector('.coc-main');
      return Math.max(winY, main ? main.scrollTop : 0);
    };
    const phone = () => window.matchMedia(PHONE).matches;
    const locked = () =>
      document.documentElement.classList.contains('no-scroll') ||
      document.documentElement.classList.contains('dc-lock') ||
      document.body.classList.contains('search-modal-open') ||
      document.body.classList.contains('stb-dd-scroll-locked') ||
      !!document.querySelector('dialog[open], .sidebar.active');
    /** `touch-action` says so: up and down is not for scrolling here. */
    const taken = (el: Element | null) => { for (; el; el = el.parentElement) if (!/auto|manipulation|pan-y|pan-down/.test(getComputedStyle(el).touchAction)) return true; return false; };
    const reset = () => ind.classList.remove('ptr-visible', 'ptr-ready');

    // The sidebar is "active" on PCs too, but this only runs at phone width.
    const start = (e: TouchEvent) => {
      if (refreshing || !phone() || locked() || scrollTop() > 0 || taken(e.target as Element)) return;
      startY = e.touches[0].clientY;
      pulling = true;
    };
    const move = (e: TouchEvent) => {
      if (!pulling || refreshing || startY === null) return;
      if (!phone() || locked()) { pulling = false; reset(); return; }
      const delta = e.touches[0].clientY - startY;
      if (delta <= 0) { reset(); return; }
      if (scrollTop() > 0) { pulling = false; reset(); return; }
      const pull = Math.min(delta, MAX_PULL);
      ind.style.transform = `translateY(${pull - 40}px) rotate(${pull * 3}deg)`;
      ind.classList.add('ptr-visible');
      ind.classList.toggle('ptr-ready', delta >= THRESHOLD);
    };
    const end = () => {
      if (!pulling || refreshing) { pulling = false; return; }
      pulling = false;
      if (ind.classList.contains('ptr-ready')) {
        refreshing = true;
        ind.classList.add('ptr-loading');
        ind.style.transform = 'translateY(10px) rotate(0deg)';
        setTimeout(() => location.reload(), 250);
      } else {
        reset();
        ind.style.transform = '';
      }
      startY = null;
    };
    document.addEventListener('touchstart', start, { passive: true });
    document.addEventListener('touchmove', move, { passive: true });
    document.addEventListener('touchend', end);
    return () => {
      document.removeEventListener('touchstart', start);
      document.removeEventListener('touchmove', move);
      document.removeEventListener('touchend', end);
    };
  }, [touch]);

  if (!touch) return null;
  return (
    <div id="ptr-indicator" ref={ref}>
      <svg viewBox="0 0 512 512" fill="currentColor"><path d="M463.5 224H472c13.3 0 24-10.7 24-24V72c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1c-87.5 87.5-87.5 229.3 0 316.8s229.3 87.5 316.8 0c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0c-62.5 62.5-163.8 62.5-226.3 0s-62.5-163.8 0-226.3c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8H463.5z" /></svg>
    </div>
  );
}
