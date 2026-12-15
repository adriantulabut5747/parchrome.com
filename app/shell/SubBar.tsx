// The second desktop bar (971px and wider; phones never show it): the page
// trail on the left, the section's groups as tabs in the middle, and under
// each tab a panel of picture tiles with every page of that group.
//
// Tabs: the active one carries a thin underline in the game's colour that
// slides when you move between pages of the same game. Panels open 120 ms
// after the pointer rests on a tab (at once when moving from one open panel
// to the next), close 180 ms after it leaves tab and panel, fade and drop in
// over 150 ms. Keys: ArrowDown on a tab opens its panel; arrows move through
// the tiles; Escape closes and returns to the tab. On a touch screen at PC
// width, the first tap on a tab with a panel opens it, the second follows
// the link. A page scroll, a resize or leaving PC width closes it.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { SubNav, SubTab, SubTile } from './subnav';
import { withBase } from './paths';
import { LineIcon } from './Raw';

const DESK = '(min-width: 971px)';
const HOVER = '(hover: hover) and (pointer: fine)';
const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function Pic({ img, svg, className }: { img?: string; svg?: string; className: string }) {
  if (img) return <img className={className} src={withBase(img)} alt="" decoding="async" loading="lazy" draggable={false} />;
  if (svg) return <LineIcon className={className + ' is-svg'} markup={svg} width={2.1} />;
  return null;
}

const Chev = () => <svg className="stb2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" /></svg>;
const Sep = () => <svg className="stb2-sep" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" /></svg>;

/** The section's name and picture, at the left of the top bar on PCs. */
export function SectionId({ nav }: { nav: SubNav }) {
  return (
    <a className="stb-id" href={withBase(nav.id.href)} style={{ ['--stb2-accent' as string]: nav.accent }}>
      <Pic img={nav.id.img} svg={nav.id.svg} className="stb-id-pic" />
      <span className="stb-id-name">{nav.id.name}</span>
    </a>
  );
}

export function SubBar({ nav, path }: { nav: SubNav; path: string }) {
  const barRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabEls = useRef<Record<string, HTMLElement | null>>({});
  const [openKey, setOpenKey] = useState<string | null>(null); // shown and in
  const [shownKey, setShownKey] = useState<string | null>(null); // rendered (also while fading out)
  const [pos, setPos] = useState<{ left: number; top: number; width: number; cols: number } | null>(null);
  const openRef = useRef<string | null>(null);
  const timers = useRef({ open: 0, close: 0, hide: 0 });
  const [ink, setInk] = useState<{ x: number; w: number } | null>(null);
  const [inkReady, setInkReady] = useState(false);

  const tabByKey = (k: string | null) => nav.tabs.find(t => t.key === k);

  const close = useCallback((instant = false) => {
    const t = timers.current;
    clearTimeout(t.close); clearTimeout(t.open);
    if (!openRef.current) return;
    openRef.current = null;
    setOpenKey(null);
    clearTimeout(t.hide);
    if (instant) setShownKey(null);
    else t.hide = window.setTimeout(() => { if (!openRef.current) setShownKey(null); }, 160);
  }, []);

  const place = useCallback((key: string) => {
    const bar = barRef.current, tab = tabEls.current[key], panel = nav.tabs.find(t => t.key === key)?.panel;
    if (!bar || !tab || !panel) return null;
    const b = bar.getBoundingClientRect();
    const side = parseFloat(getComputedStyle(bar).paddingLeft) || 24;
    const colL = b.left + side, colR = b.right - side;
    const n = panel.tiles.length;
    // A tile wants about 236px (an article, with its cover and two-line
    // title, 300px); few tiles make a small panel, many a wide one.
    const cover = panel.tiles.some(isCover);
    const tw = cover ? 300 : 236;
    const want = n <= 2 ? n : n <= 4 ? 2 : n <= 9 || cover ? 3 : n <= 16 ? 4 : 5;
    const cols = Math.max(1, Math.min(want, Math.floor((colR - colL - 24) / tw)));
    let width = Math.min(colR - colL, cols * tw + (cols - 1) * 4 + 20);
    // Nearly as wide as the page column: take all of it, so both edges line
    // up with the content instead of sitting a few pixels in.
    if (colR - colL - width < 64) width = colR - colL;
    const r = tab.getBoundingClientRect();
    const left = Math.round(Math.min(Math.max(colL, r.left + r.width / 2 - width / 2), colR - width));
    return { left, top: Math.round(b.bottom + 8), width: Math.round(width), cols };
  }, [nav.tabs]);

  const open = useCallback((key: string) => {
    if (!tabByKey(key)?.panel) return;
    const p = place(key);
    if (!p) return;
    clearTimeout(timers.current.hide);
    const switching = !!openRef.current && openRef.current !== key;
    openRef.current = key;
    setPos(p);
    setShownKey(key);
    if (switching) { setOpenKey(key); return; } // already in view: swap in place, no second entrance
    setOpenKey(null);
    requestAnimationFrame(() => requestAnimationFrame(() => { if (openRef.current === key) setOpenKey(key); }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [place, nav.tabs]);

  const scheduleClose = useCallback(() => {
    clearTimeout(timers.current.open);
    clearTimeout(timers.current.close);
    timers.current.close = window.setTimeout(() => close(), 180);
  }, [close]);

  // Close on a page change, scroll, resize, leaving PC width, a click elsewhere.
  useEffect(() => close(true), [path, close]);
  useEffect(() => {
    const desk = window.matchMedia(DESK);
    const onResize = () => close(true);
    const onScroll = (e: Event) => {
      const t = e.target as Element | Document;
      if (!openRef.current) return;
      if (t instanceof Element && t.closest('.stb2-panel')) return;
      if (t === document || (t as Element).classList?.contains('coc-main')) close();
    };
    const onDown = (e: PointerEvent) => {
      if (!openRef.current) return;
      const el = e.target as Element;
      if (el.closest?.('.stb2-panel') || el.closest?.('.stb2-tabs')) return;
      close();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && openRef.current) close(); };
    window.addEventListener('resize', onResize);
    desk.addEventListener('change', onResize);
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', onResize);
      desk.removeEventListener('change', onResize);
      document.removeEventListener('scroll', onScroll, { capture: true });
      document.removeEventListener('pointerdown', onDown, true);
      document.removeEventListener('keydown', onKey);
    };
  }, [close]);

  // The bar lifts with a soft shadow once the page has scrolled.
  useEffect(() => {
    const main = document.querySelector<HTMLElement>('.coc-main');
    const bar = barRef.current;
    if (!main || !bar) return;
    const on = () => bar.classList.toggle('is-scrolled', main.scrollTop > 2);
    on();
    main.addEventListener('scroll', on, { passive: true });
    return () => main.removeEventListener('scroll', on);
  }, [path]);

  // The tabs keep the right end on every page of a section, so they never
  // jump while you move between its pages. On a narrow window they drop their
  // pictures (.is-compact) to leave the trail room; then the trail drops its
  // first steps (data-drop), and only then shortens what is left.
  useIsoLayout(() => {
    const bar = barRef.current, tabs = tabsRef.current;
    if (!bar || !tabs) return;
    const trail = bar.querySelector<HTMLElement>('.stb2-trail ol');
    const fit = () => {
      bar.classList.remove('is-compact');
      bar.removeAttribute('data-drop');
      const cs = getComputedStyle(bar);
      const inner = bar.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (inner <= 0) return;
      const tight = inner - tabs.offsetWidth < 240;
      bar.classList.toggle('is-compact', tight);
      // Still too long? Drop the trail's first steps (the section's name is
      // already in the bar above), keeping at least the parent and the page.
      if (!trail) return;
      const room = inner - tabs.offsetWidth - 24;
      const steps = trail.children.length;
      for (let drop = 0; drop <= steps - 2; drop++) {
        if (drop) bar.setAttribute('data-drop', String(drop));
        trail.style.width = 'max-content';
        const need = trail.offsetWidth;
        trail.style.width = '';
        if (need <= room) break;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(bar);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [nav]);

  // The underline under the active tab: measured, then it slides from tab to tab.
  const activeKey = nav.tabs.find(t => t.active)?.key || null;
  const measureInk = useCallback(() => {
    const wrap = tabsRef.current, el = activeKey ? tabEls.current[activeKey] : null;
    if (!wrap || !el || !el.offsetWidth) { setInk(null); return; }
    const label = el.querySelector<HTMLElement>('.stb2-tab-in') || el;
    const w = wrap.getBoundingClientRect(), r = label.getBoundingClientRect();
    setInk({ x: Math.round(r.left - w.left), w: Math.round(r.width) });
  }, [activeKey]);
  useIsoLayout(() => { measureInk(); }, [measureInk, nav.tabs]);
  useEffect(() => {
    const wrap = tabsRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => measureInk());
    ro.observe(wrap);
    // Web fonts change the labels' widths once they arrive.
    document.fonts?.ready.then(measureInk).catch(() => {});
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setInkReady(true)));
    return () => { ro.disconnect(); cancelAnimationFrame(t); };
  }, [measureInk]);

  const tabProps = (t: SubTab) => {
    const hasPanel = !!t.panel;
    return {
      ref: (el: HTMLElement | null) => { tabEls.current[t.key] = el; },
      className: 'stb2-tab' + (t.active ? ' is-active' : '') + (t.soon ? ' is-soon' : '') + (openKey === t.key ? ' is-open' : ''),
      ...(t.active ? { 'aria-current': 'page' as const } : {}),
      ...(hasPanel ? { 'aria-expanded': openKey === t.key, 'aria-controls': 'stb2-panel-' + t.key, 'aria-haspopup': 'true' as const } : {}),
      onMouseEnter: () => {
        if (!hasPanel) { if (openRef.current) scheduleClose(); return; }
        if (!window.matchMedia(HOVER).matches) return;
        const tm = timers.current;
        clearTimeout(tm.close); clearTimeout(tm.open);
        tm.open = window.setTimeout(() => open(t.key), openRef.current ? 0 : 120);
      },
      onMouseLeave: () => { if (hasPanel) scheduleClose(); else clearTimeout(timers.current.open); },
      onClick: (e: React.MouseEvent) => {
        if (!hasPanel) { close(true); return; }
        const touch = !window.matchMedia(HOVER).matches;
        // No page of its own (Valorant's Database): the tab only opens its panel.
        // A touch screen: first tap opens, the second follows the link.
        if (!t.href || (touch && openRef.current !== t.key)) {
          e.preventDefault();
          if (openRef.current === t.key) close(); else open(t.key);
          return;
        }
        close(true);
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown' && hasPanel) {
          e.preventDefault();
          open(t.key);
          setTimeout(() => document.querySelector<HTMLElement>(`#stb2-panel-${t.key} .stb2-tile[href], #stb2-panel-${t.key} .stb2-all`)?.focus(), 40);
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          const els = nav.tabs.map(x => tabEls.current[x.key]).filter(Boolean) as HTMLElement[];
          const i = els.indexOf(e.currentTarget as HTMLElement);
          e.preventDefault();
          els[(i + (e.key === 'ArrowRight' ? 1 : -1) + els.length) % els.length]?.focus();
        }
      },
    };
  };

  return (
    <div ref={barRef} className="stb2" id="stb2" style={{ ['--stb2-accent' as string]: nav.accent }}>
      <nav className="stb2-trail" aria-label="Breadcrumb">
        <ol>
          {nav.trail.map((s, i) => {
            const last = i === nav.trail.length - 1;
            return (
              <li key={i} className={last ? 'is-here' : undefined}>
                {i > 0 && <Sep />}
                {last
                  ? <span aria-current="page" title={s.name}>{s.name}</span>
                  : s.href ? <a href={withBase(s.href)} title={s.name}>{s.name}</a> : <span title={s.name}>{s.name}</span>}
              </li>
            );
          })}
        </ol>
      </nav>
      <div ref={tabsRef} className={'stb2-tabs' + (inkReady ? ' is-ready' : '') + (ink ? ' has-ink' : '')} role="navigation" aria-label={nav.label}>
        {nav.tabs.map(t => {
          const inner = <span className="stb2-tab-in"><Pic img={t.img} svg={t.svg} className="stb2-tab-pic" /><span className="stb2-tab-name">{t.name}</span>{t.panel && <Chev />}{t.soon && <em className="stb2-soon">Soon</em>}</span>;
          if (t.soon) return <span key={t.key} {...tabProps(t)} aria-disabled="true" title="Coming soon">{inner}</span>;
          return t.href
            ? <a key={t.key} href={withBase(t.href)} {...tabProps(t)}>{inner}</a>
            : <button key={t.key} type="button" {...tabProps(t)}>{inner}</button>;
        })}
        <span className="stb2-ink" aria-hidden="true" style={ink ? { width: ink.w, transform: `translateX(${ink.x}px)` } : undefined} />
      </div>
      <Panels nav={nav} shownKey={shownKey} openKey={openKey} pos={pos}
        onEnter={() => clearTimeout(timers.current.close)} onLeave={scheduleClose}
        onPick={() => close(true)}
        onEsc={key => { close(); tabEls.current[key]?.focus(); }} />
    </div>
  );
}

function Panels({ nav, shownKey, openKey, pos, onEnter, onLeave, onPick, onEsc }: {
  nav: SubNav; shownKey: string | null; openKey: string | null;
  pos: { left: number; top: number; width: number; cols: number } | null;
  onEnter: () => void; onLeave: () => void; onPick: () => void; onEsc: (key: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  const t = nav.tabs.find(x => x.key === shownKey);
  if (!t?.panel || !pos) return null;
  const p = t.panel;
  const live = p.tiles.filter(x => x.href).length;
  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('.stb2-tile[href], .stb2-all'));
    const i = items.indexOf(document.activeElement as HTMLElement);
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: pos.cols, ArrowUp: -pos.cols }[e.key];
    if (step != null && i > -1) {
      e.preventDefault();
      items[Math.min(items.length - 1, Math.max(0, i + step))]?.focus();
    } else if (e.key === 'Escape') { e.stopPropagation(); onEsc(t.key); }
  };
  return createPortal(
    <div id={'stb2-panel-' + t.key} className={'stb2-panel' + (openKey === t.key ? ' is-open' : '')}
      role="region" aria-label={p.title}
      style={{ left: pos.left, top: pos.top, width: pos.width, ['--cols' as string]: pos.cols, ['--stb2-accent' as string]: nav.accent }}
      onMouseEnter={onEnter} onMouseLeave={onLeave} onKeyDown={onKeyDown}
      onClick={e => { if ((e.target as Element).closest('a[href]')) onPick(); }}>
      <div className="stb2-head">
        <span className="stb2-title">{p.title}</span>
        <span className="stb2-count">{live === p.tiles.length ? `${live} pages` : `${live} live · ${p.tiles.length - live} soon`}</span>
        {p.allHref && <a className="stb2-all" href={withBase(p.allHref)}>{p.allLabel || 'See all'}<Sep /></a>}
      </div>
      <div className="stb2-grid">
        {p.tiles.map((x, i) => <Tile key={i} x={x} />)}
      </div>
    </div>,
    document.body,
  );
}

/** An article's tile: a wide cover picture instead of an icon. */
const isCover = (x: SubTile) => !!x.img && /\/articles\//.test(x.img);

function Tile({ x }: { x: SubTile }) {
  const cover = isCover(x);
  const cls = 'stb2-tile' + (x.on ? ' is-on' : '') + (x.href ? '' : ' is-soon') + (cover ? ' is-article' : '');
  const body = <>
    <span className={'stb2-pic' + (cover ? ' is-cover' : '')}><Pic img={x.img} svg={x.svg} className="stb2-pic-in" /></span>
    <span className="stb2-text">
      <span className="stb2-name">{x.name}</span>
      {x.sub && <span className="stb2-sub">{x.sub}</span>}
    </span>
    {!x.href && <em className="stb2-soon">Soon</em>}
  </>;
  return x.href
    ? <a className={cls} href={withBase(x.href)} {...(x.on ? { 'aria-current': 'page' as const } : {})}>{body}</a>
    : <span className={cls} aria-disabled="true">{body}</span>;
}
