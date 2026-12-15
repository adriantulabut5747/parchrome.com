// The left menu: Parchrome and Articles, the games, then Triple A games.
// Open on PCs all the time; on phones it slides in from the hamburger with a
// dim backdrop that closes it, and Back closes it too.
// Ported from 11layout.js "SHARED SIDEBAR LOGIC".

import { useEffect, useState } from 'react';
import sidebarJson from '~/data/sidebar.json';
import { normalizePage, underPrefix, withBase } from './paths';
import { Raw } from './Raw';
import { DESKTOP, PHONE, useShell } from './ShellContext';
import { useBackClose } from './useBackClose';

interface SideItem {
  name: string;
  link?: string;
  icon: string;
  glyph?: string;
  activeOn?: string[];
  activePrefix?: string;
}
const sidebar = sidebarJson as unknown as {
  topBox: SideItem[];
  games: SideItem[];
  upcoming?: SideItem[];
  tripleAHeader?: { name: string; icon: string };
  tripleA: SideItem[];
};

function isActive(item: SideItem, current: string) {
  return (
    (!!item.link && normalizePage(item.link) === current) ||
    !!item.activeOn?.map(normalizePage).includes(current) ||
    underPrefix(current, item.activePrefix)
  );
}

export function Sidebar() {
  const { current, page, sidebarOpen, setSidebarOpen } = useShell();
  const [tripleOpen, setTripleOpen] = useState(true);

  // PCs: always open (also after resizing up from phone width).
  useEffect(() => {
    const desk = window.matchMedia(DESKTOP);
    const sync = () => { if (desk.matches) setSidebarOpen(true); };
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [setSidebarOpen]);

  // Phones: lock the page behind and let Back close it.
  const phoneOpen = sidebarOpen && typeof window !== 'undefined' && window.matchMedia(PHONE).matches;
  useEffect(() => {
    document.body.classList.toggle('sidebar-open', phoneOpen);
    return () => document.body.classList.remove('sidebar-open');
  }, [phoneOpen]);
  useBackClose(phoneOpen, () => setSidebarOpen(false));

  const staticHeader = page.sidebar?.tripleHeaderHtml;
  const header = sidebar.tripleAHeader;

  return (
    <div className={'sidebar' + (sidebarOpen ? ' active' : '')} id="sidebar">
      <div className="top-box" id="top-box">
        {sidebar.topBox.map(item => (
          <a key={item.name} href={withBase(item.link || '/')} className={'top-box-item' + (isActive(item, current) ? ' active' : '')}>
            <img src={withBase(item.icon)} className="topbox-icon" alt="" />
            <span>{item.name}</span>
          </a>
        ))}
      </div>
      <div className="games-container" id="games-container">
        {sidebar.games.concat(sidebar.upcoming || []).map(game => (
          <a key={game.name} href={game.link ? withBase(game.link) : undefined} className={'game' + (isActive(game, current) ? ' active' : '')}>
            {/* the games' own icons (Adrian, Dec 12 2026); the one-colour glyph is only a fallback now */}
            {game.icon || !game.glyph
              ? <img src={withBase(game.icon)} className="sidebar-icon" alt="" />
              : <i className="sidebar-glyph" style={{ '--glyph': `url('${withBase(game.glyph)}')` } as React.CSSProperties} aria-hidden="true" />}
            <span>{game.name}</span>
          </a>
        ))}
      </div>
      <div className="triple-a-container">
        {staticHeader ? (
          <Raw className={'triple-a-header ' + (tripleOpen ? 'open' : 'closed')} html={staticHeader}
            onClick={() => setTripleOpen(o => !o)} />
        ) : (
          <div className={'triple-a-header ' + (tripleOpen ? 'open' : 'closed')} id="triple-a-header" onClick={() => setTripleOpen(o => !o)}>
            {header && <>
              <img src={withBase(header.icon)} className="tripleimg" alt="" />
              {header.name}
              <span className="arrow">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 8l4 4-4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </>}
          </div>
        )}
        <div className="triple-a-list" id="triple-a-list" style={{ display: tripleOpen ? 'flex' : 'none' }}>
          {sidebar.tripleA.map(game => (
            <a key={game.name} href={game.link ? withBase(game.link) : undefined} className="triple-a-game">
              <img src={withBase(game.icon)} className="sidebar-icon" alt="" />
              {/* The data's "# " prefix: phones keep it, desktop hides it (.ta-hash). */}
              <span>{game.name.startsWith('# ') ? <><span className="ta-hash"># </span>{game.name.slice(2)}</> : game.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The dim layer behind the phone sidebar; a tap on it closes the sidebar. */
export function SidebarBackdrop() {
  const { sidebarOpen, setSidebarOpen } = useShell();
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return (
    <div id="sidebar-overlay" className={'sidebar-overlay' + (sidebarOpen && phone ? ' active' : '')}
      onClick={() => setSidebarOpen(false)} />
  );
}
