// The one page header (Adrian, Dec 23 2026: the Layouts / Armies banner everywhere, one code): every Clash of Clans,
// Valorant, Minecraft and Genshin page except the lobbies. An icon, the title and one line on a raised box, a picture
// fading in from the right. Change it here and in page-banner.css only.
import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import { buildSectionNav } from './nav';
import { normalizePage, stripBase, withBase } from './paths';
import './page-banner.css';

/** This page's row in its game's menu (game-nav.json): name, icon and one-line text. */
export function useNavRow() {
  const page = normalizePage(stripBase(useLocation().pathname));
  return buildSectionNav(page.split('/')[1], page)?.menus.flatMap(m => m.rows).find(r => r.on);
}

/**
 * `icon` is the page's menu icon unless given; `art` is a picture's address, or an element with class "pb-art".
 * `kicker` = the small line over the title, `children` = the one line under it, `extra` = anything below that,
 * `beside` = after the title, `back` = the section's tools page.
 */
export function PageBanner({ title, icon, art, kicker, beside, back, extra, className = '', children }: {
  title: ReactNode; icon?: ReactNode; art: ReactNode; kicker?: ReactNode[]; beside?: ReactNode; back?: string;
  extra?: ReactNode; className?: string; children?: ReactNode;
}) {
  const row = useNavRow();
  const pic = icon ?? row?.icon;
  return (
    <header className={`pb ${className}`.trim()}>
      {typeof art === 'string' ? <img className="pb-art" src={withBase(art)} alt="" decoding="async" fetchPriority="high" /> : art}
      <div className="pb-body">
        {back && (
          <a className="pb-back" href={withBase(back)}>
            <span>Back to tools</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 16l4-4-4-4M19 12H9" /></svg>
          </a>
        )}
        {typeof pic === 'string' ? <img className="pb-icon" src={withBase(pic)} alt="" /> : pic}
        <div className="pb-copy">
          {kicker && <p className="pb-kicker">{kicker.map((k, i) => <span key={i}>{k}</span>)}</p>}
          <div className="pb-head"><h1 className="pb-title">{title}</h1>{beside}</div>
          {children && <p className="pb-desc">{children}</p>}
          {extra}
        </div>
      </div>
    </header>
  );
}
