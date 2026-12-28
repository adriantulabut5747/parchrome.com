// The second bar under the top bar. On phones it shows the section icon and
// title; on PCs it is the only bar: title or breadcrumb on the left, the
// section's links in the middle (with hover menus), search on the right.
// Ported from 11layout.js "ONE DESKTOP BAR", buildCrumbs and initHubNav.

import { useEffect, useRef } from 'react';
import type { Crumbs, HubItem } from './nav';
import { withBase } from './paths';
import { LineIcon, Raw } from './Raw';
import { useShell } from './ShellContext';
import { HubMenus, useHubMenus } from './HubMenus';
import { Trail } from './Trail';
import { BarTools } from './BarTools';

const esc = (t: string) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** The trail, as markup: it goes inside the title block, which is page markup for now. */
function crumbsHtml(c: Crumbs): string {
  const sep = '<span class="stb-crumb-sep" aria-hidden="true">›</span>';
  const home = c.home.short
    ? `<span class="stb-crumb-long">${esc(c.home.name)}</span><span class="stb-crumb-short">${esc(c.home.short)}</span>`
    : esc(c.home.name);
  return '<nav class="stb-crumbs" aria-label="Breadcrumb">' +
    `<a href="${withBase(c.home.href)}">${home}</a>` + sep +
    (c.mid ? (c.mid.href ? `<a href="${withBase(c.mid.href)}">` : '<a>') + `${esc(c.mid.name)}</a>` + sep : '') +
    `<a href="${withBase(c.here.href)}" aria-current="page">${esc(c.here.name)}</a></nav>`;
}

export function HubIcon({ item }: { item: HubItem }) {
  if (item.img) return <img className="gn-pic" src={withBase(item.img)} alt="" decoding="async" />;
  return <LineIcon markup={item.svg || ''} />;
}

export function DesktopBar({ onSearch }: { onSearch: () => void }) {
  const { page, parts, nav, sub, panelHidden, togglePanel } = useShell();
  const barRef = useRef<HTMLDivElement>(null);
  const menus = useHubMenus(nav?.menus || []);
  const sec = page.secondary;
  // The site home has no bar of its own: it gets a plain one with "Discover".
  const generated = !sec;
  const crumbs = sec && !sec.hasCrumbs && nav?.crumbs ? crumbsHtml(nav.crumbs) : '';
  const leftHtml = generated
    ? `<img class="th-icon" src="${withBase('/icons/parchrome-logo.svg')}" alt=""><div class="secondary-content">Discover</div>`
    : sec.leftHtml + crumbs;
  const hub = sec?.hub;
  const buildStrip = !!hub && !hub.off && !!nav;

  useFitBar(barRef);

  return (
    <div ref={barRef} className={generated ? 'secondary-top-bar stb-generated' : sec.className} id="secondary-top-bar"
      onClick={e => {
        // A tap on the bar itself scrolls the page back to the top (desktop scroller).
        if ((e.target as HTMLElement).closest('a, button, input, .stb-dd')) return;
        document.querySelector('.coc-main')?.scrollTo({ top: 0, behavior: 'smooth' });
      }}>
      {sub && (
        <button type="button" className="stb-panel" aria-label={sub.id.name + ' menu'} aria-expanded={!panelHidden}
          title={panelHidden ? 'Show the menu' : 'Hide the menu'} onClick={togglePanel}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="3" /><path d="M8.5 4v16" />
            {/* points the way the menu will go */}
            <path d={panelHidden ? 'M13.5 9l3 3-3 3' : 'M16.5 9l-3 3 3 3'} /></svg>
        </button>
      )}
      {sub && <Trail nav={sub} />}
      <Raw className={(generated ? 'secondary-left' : sec.leftClass) + (crumbs ? ' has-crumbs' : '')} html={leftHtml} />
      {sec?.hasDivider && <div className="stb-divider" aria-hidden="true" />}
      {hub && (hub.off
        ? <Raw as="nav" className="stb-hub-nav" id="stbHubNav" data-hub-nav="off" aria-label={hub.label} html={parts.hubHtml || ''} />
        : <nav className="stb-hub-nav" id="stbHubNav" aria-label={hub.label}>
            <div className="dsn-categories-scroll" id="stbHubNavScroll">
              {buildStrip && nav.hub.map(item => item.href == null
                ? <a key={item.name} className="stb-hub-link is-soon" aria-disabled="true" title="Coming soon"><HubIcon item={item} /><span>{item.name}</span></a>
                : <a key={item.name} href={item.href.startsWith('#') ? item.href : withBase(item.href)}
                    className={'stb-hub-link' + (item.active ? ' active' : '') + (item.menuKey && menus.openKey === item.menuKey ? ' is-open' : '')}
                    {...(item.menuKey && menus.has(item.menuKey) ? menus.linkProps(item.menuKey) : {})}>
                    <HubIcon item={item} /><span>{item.name}</span>
                    {item.menuKey && menus.has(item.menuKey) && <svg className="hub-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" /></svg>}
                  </a>)}
            </div>
          </nav>)}
      {parts.barExtrasHtml && <Raw as="div" style={{ display: 'contents' }} html={parts.barExtrasHtml} />}
      <div className="stb-search-wrap">
        <button type="button" className="stb-search" aria-label="Search Parchrome" onClick={onSearch}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 20 20" /></svg>
          <span>Search layouts, armies, tools and guides</span><kbd>/</kbd>
        </button>
      </div>
      <BarTools onSearch={onSearch} />
      <HubMenus menus={menus} />
    </div>
  );
}

/**
 * Each half of the bar gives way on its own when space runs out:
 * 1) .stb-tight  search shrinks to an icon (only when the right half overflows)
 * 2) .stb-flow   the links leave the centre and sit in the row
 * 3) .stb-icons  the links show only their icon
 * Re-checked whenever the bar or anything in it changes size.
 */
function useFitBar(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const hub = bar.querySelector<HTMLElement>('.stb-hub-nav');
    const left = bar.querySelector<HTMLElement>('.secondary-left');
    const id = bar.querySelector<HTMLElement>('.stb-id'); // PC section name, left of everything
    const rightItems = () => Array.from(bar.children)
      .flatMap(c => (getComputedStyle(c).display === 'contents' ? Array.from(c.children) : [c]))
      .filter((c): c is HTMLElement => c !== hub && c !== left && c !== id && !c.classList.contains('stb-panel') && (c as HTMLElement).offsetWidth > 0);
    const setHubWidth = () => {
      const gap = parseFloat(getComputedStyle(bar).columnGap) || 0;
      const act = rightItems().filter(c => !c.classList.contains('stb-search-wrap')).reduce((w, c) => w + c.offsetWidth + gap, 0);
      bar.style.setProperty('--hub-w', (hub ? hub.offsetWidth : 0) + 'px');
      bar.style.setProperty('--act-w', act + 'px');
    };
    const clipped = (n: Element) => n.getClientRects().length > 0 && n.scrollWidth > n.clientWidth + 1;
    const leftOverflows = () =>
      (!!left && left.scrollWidth > left.clientWidth + 1) ||
      Array.from(bar.querySelectorAll('.stb-crumbs, .secondary-left > .secondary-content:not(.has-crumbs)')).some(clipped);
    const rightOverflows = () => {
      const b = bar.getBoundingClientRect();
      const edge = b.right - parseFloat(getComputedStyle(bar).paddingRight) + 1;
      const h = hub && hub.offsetWidth ? hub.getBoundingClientRect() : null;
      return rightItems().some(c => {
        const r = c.getBoundingClientRect();
        return r.right > edge || (!!h && r.left < h.right + 11);
      });
    };
    const overflowing = () => rightOverflows() || leftOverflows();
    const fit = () => {
      bar.classList.remove('stb-tight', 'stb-flow', 'stb-icons');
      setHubWidth();
      // A shortened step keeps about 4 letters and "..." (48px), or its own width if shorter.
      bar.querySelectorAll<HTMLElement>('.stb-crumbs a:not([aria-current])').forEach(a => {
        a.style.minWidth = '';
        a.style.minWidth = Math.min(a.scrollWidth, 48) + 'px';
      });
      if (rightOverflows()) bar.classList.add('stb-tight');
      if (!overflowing()) return;
      bar.classList.add('stb-flow');
      if (!overflowing()) return;
      bar.classList.add('stb-icons');
      setHubWidth();
      bar.querySelectorAll<HTMLElement>('.stb-hub-link:not([title])').forEach(a => { a.title = (a.textContent || '').trim(); });
    };
    const ro = new ResizeObserver(fit);
    [bar, hub, left, ...rightItems()].forEach(el => el && ro.observe(el));
    // Old page scripts add buttons to the bar after it first fits (the
    // Genshin and CoC help buttons): watch those too and fit again.
    const mo = new MutationObserver(() => { rightItems().forEach(el => ro.observe(el)); fit(); });
    mo.observe(bar, { childList: true });
    fit();
    return () => { ro.disconnect(); mo.disconnect(); };
  }, [ref]);
}
