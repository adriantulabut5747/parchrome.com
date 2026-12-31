// The one page header (Adrian, Dec 23 2026: the Layouts / Armies banner everywhere, one code): every Clash of Clans,
// Valorant, Minecraft, Genshin and Tekken page except the lobbies. An icon, the title and one line on a raised box, a picture
// fading in from the right. Change it here and in page-banner.css only.
import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import { buildSectionNav, gameNav } from './nav';
import { normalizePage, stripBase, withBase } from './paths';
import './page-banner.css';

/** This page's menu: its game's, or its own in a series ("assassins-creed/odyssey"). */
function useNav() {
  const page = normalizePage(stripBase(useLocation().pathname)), [, game, one] = page.split('/');
  return buildSectionNav(gameNav[`${game}/${one}`] ? `${game}/${one}` : game, page);
}

const rowOn = (nav: ReturnType<typeof useNav>) => nav?.menus.flatMap(m => m.rows).find(r => r.on);
/** This page's row in it: name, icon and one-line text. */
export const useNavRow = () => rowOn(useNav());

/**
 * `icon` is the page's menu icon (Tools and Archive: their group's) unless given; `art` is a picture's address, or an element with class "pb-art".
 * `kicker` = the small line over the title, `children` = the one line under it, `extra` = anything below that,
 * `beside` = after the title.
 */
export function PageBanner({ title, icon, art, kicker, beside, extra, className = '', children }: {
  title: ReactNode; icon?: ReactNode; art: ReactNode; kicker?: ReactNode[]; beside?: ReactNode;
  extra?: ReactNode; className?: string; children?: ReactNode;
}) {
  const nav = useNav();
  const pic = icon ?? rowOn(nav)?.icon ?? nav?.hub.find(h => h.active)?.img;
  return (
    <header className={`pb ${className}`.trim()}>
      {typeof art === 'string' ? <img className="pb-art" src={withBase(art)} alt="" decoding="async" fetchPriority="high" /> : art}
      <div className="pb-body">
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
