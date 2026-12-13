// Desktop hover menus under the bar's links (PCs with a mouse only).
// Opens 110 ms after the pointer reaches a link (at once when moving from one
// open menu to the next), closes 180 ms after it leaves both link and menu.
// Arrow keys move through the rows; Escape closes. A page scroll, a resize or
// crossing the PC width closes it.
// Ported from window.stbHubMenus in 11layout.js. The side panel and live
// counts it also supports aren't used by any section's data, so they wait.

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Menu } from './nav';
import { withBase } from './paths';
import { LineIcon } from './Raw';

const DESK_HOVER = '(min-width: 971px) and (hover: hover)';

export interface HubMenusApi {
  menus: Menu[];
  openKey: string | null;
  shownKey: string | null; // rendered (also while fading out)
  pos: { left: number; top: number; maxHeight: number } | null;
  has: (key: string) => boolean;
  linkProps: (key: string) => Record<string, unknown>;
  panelProps: (key: string) => Record<string, unknown>;
  close: (instant?: boolean) => void;
}

export function useHubMenus(menus: Menu[]): HubMenusApi {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [shownKey, setShownKey] = useState<string | null>(null);
  const [pos, setPos] = useState<HubMenusApi['pos']>(null);
  const timers = useRef({ open: 0, close: 0, hide: 0 });
  const openRef = useRef<string | null>(null);
  const links = useRef<Record<string, HTMLElement | null>>({});
  const byKey = new Map(menus.map(m => [m.key, m]));

  const close = useCallback((instant = false) => {
    const t = timers.current;
    clearTimeout(t.close);
    if (!openRef.current) return;
    openRef.current = null;
    setOpenKey(null);
    clearTimeout(t.hide);
    if (instant) setShownKey(null);
    else t.hide = window.setTimeout(() => setShownKey(k => (openRef.current ? k : null)), 150);
  }, []);

  const open = useCallback((key: string) => {
    const link = links.current[key];
    if (!link) return;
    clearTimeout(timers.current.hide);
    openRef.current = key;
    setShownKey(key);
    setOpenKey(null); // start from the closed state so the entrance runs
    const r = link.getBoundingClientRect();
    // Width is known after render; place centred under the link, clamped 12 px from the edges.
    requestAnimationFrame(() => {
      const panel = document.getElementById('stbMenu-' + key);
      const w = panel ? panel.offsetWidth : 0;
      setPos({
        left: Math.round(Math.min(Math.max(12, r.left + r.width / 2 - w / 2), window.innerWidth - w - 12)),
        top: Math.round(r.bottom + 8),
        maxHeight: Math.max(200, window.innerHeight - r.bottom - 24),
      });
      requestAnimationFrame(() => { if (openRef.current === key) setOpenKey(key); });
    });
  }, []);

  const scheduleClose = useCallback(() => {
    clearTimeout(timers.current.close);
    timers.current.close = window.setTimeout(() => close(), 180);
  }, [close]);

  useEffect(() => {
    const desk = window.matchMedia(DESK_HOVER);
    const onResize = () => close(true);
    const onScroll = (e: Event) => {
      const t = e.target as Element | Document;
      const pageScroll = t === document || t === document.documentElement || t === document.body ||
        ((t as Element).classList && (t as Element).classList.contains('coc-main'));
      if (openRef.current && pageScroll) close(true);
    };
    window.addEventListener('resize', onResize);
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    desk.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('scroll', onScroll, { capture: true });
      desk.removeEventListener('change', onResize);
    };
  }, [close]);

  return {
    menus,
    openKey,
    shownKey,
    pos,
    has: key => !!byKey.get(key)?.rows.length,
    linkProps: key => ({
      ref: (el: HTMLElement | null) => { links.current[key] = el; },
      'data-menu': key,
      'aria-controls': 'stbMenu-' + key,
      'aria-expanded': openKey === key,
      onMouseEnter: () => {
        if (!window.matchMedia(DESK_HOVER).matches) return;
        const t = timers.current;
        clearTimeout(t.close); clearTimeout(t.open);
        t.open = window.setTimeout(() => open(key), openRef.current ? 0 : 110);
      },
      onMouseLeave: () => { clearTimeout(timers.current.open); scheduleClose(); },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown' && window.matchMedia(DESK_HOVER).matches) {
          e.preventDefault();
          open(key);
          setTimeout(() => document.querySelector<HTMLElement>(`#stbMenu-${key} .stb-dd-row`)?.focus(), 30);
        } else if (e.key === 'Escape') close();
      },
    }),
    panelProps: key => ({
      onMouseEnter: () => clearTimeout(timers.current.close),
      onMouseLeave: scheduleClose,
      onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
        const rows = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('.stb-dd-row'));
        const i = rows.indexOf(document.activeElement as HTMLElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length]?.focus();
        } else if (e.key === 'Escape') { close(); links.current[key]?.focus(); }
      },
      onBlur: (e: React.FocusEvent<HTMLElement>) => {
        const to = e.relatedTarget as Node | null;
        if (!e.currentTarget.contains(to) && to !== links.current[key]) close();
      },
    }),
    close,
  };
}

export function HubMenus({ menus: api }: { menus: HubMenusApi }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <>
      {api.menus.filter(m => m.rows.length).map(m => (
        <div key={m.key} id={'stbMenu-' + m.key} role="navigation" aria-label={m.label}
          className={'stb-dd stb-dd--' + m.key + (m.cols > 1 ? ` stb-dd--${m.cols}col` : '') + (api.openKey === m.key ? ' is-open' : '')}
          hidden={api.shownKey !== m.key}
          style={api.shownKey === m.key && api.pos ? { left: api.pos.left, top: api.pos.top, maxHeight: api.pos.maxHeight } : undefined}
          {...api.panelProps(m.key)}>
          <div className="stb-dd-list">
            {m.rows.map((r, i) => (
              <a key={i} className={'stb-dd-row' + (r.on ? ' is-on' : '') + (r.soon ? ' is-soon' : '') + (r.svg || r.icon ? '' : ' no-ico')}
                href={r.href ? withBase(r.href) : '#'} {...(r.on ? { 'aria-current': 'page' } : {})}>
                {r.svg
                  ? <span className="stb-dd-ico is-svg"><LineIcon markup={r.svg} /></span>
                  : r.icon ? <span className="stb-dd-ico"><img src={withBase(r.icon)} alt="" loading="lazy" decoding="async" /></span> : null}
                <span className="stb-dd-text"><span className="stb-dd-name">{r.name}</span>{r.sub && <span className="stb-dd-sub">{r.sub}</span>}</span>
                {r.soon ? <span className="stb-dd-tag">Soon</span> : <span className="stb-dd-meta" />}
              </a>
            ))}
          </div>
        </div>
      ))}
    </>,
    document.body,
  );
}
