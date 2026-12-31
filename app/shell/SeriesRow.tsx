// The games of a series as small pictures under the name, in the side menus on PC and phones: one tap opens the page you are on
// in another of its games (Adrian, Dec 29 2026: from GTA IV to V "you need to go to discover page first").
import type { MouseEvent } from 'react';
import { normalizePage, withBase } from './paths';
import { pickGame, type SeriesLink } from './series';
import { useShell } from './ShellContext';
import type { SubNav } from './subnav';
import { closeAllOverlays, overlayOpen } from './useBackClose';

export function SeriesRow({ nav }: { nav: SubNav }) {
  const { current } = useShell();
  if (!nav.series) return null;
  // Some games share their pages: there the page stays and only the game changes.
  const pick = ({ game, href }: SeriesLink) => (e: MouseEvent) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || normalizePage(href) !== current) return;
    e.preventDefault();
    const go = () => { if (game.id !== nav.game?.id) pickGame(nav.id.href.slice(1), game.id); };
    // Closing a phone menu takes its own Back step first; switch after it.
    if (overlayOpen()) closeAllOverlays().then(go); else go();
  };
  return (
    <nav className="sw" aria-label="Games in this series">
      {nav.series.map(s => (
        <a key={s.game.id} href={withBase(s.href)} onClick={pick(s)} {...(s.game.id === nav.game?.id ? { 'aria-current': 'true' as const } : {})}>
          <img src={withBase(s.game.pic)} alt="" decoding="async" /><span>{s.game.name}</span>
        </a>
      ))}
    </nav>
  );
}
