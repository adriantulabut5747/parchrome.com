// The shared layout of a rebuilt game: it stays on screen while you move
// between the game's pages, which switch like tabs (no page load). The styles
// of every rebuilt page of the game load once, and only the page on screen
// has its own sheets switched on. Each game's layout route
// (routes/<game>/layout.tsx) loads the styles and hands them here.

import { useLayoutEffect, useMemo } from 'react';
import { Outlet, useMatches } from 'react-router';
import { LegacyStyles, switchSheets } from '~/legacy/LegacyStyles';
import type { LegacyPage, LegacyParts } from '~/legacy/types';
import { AppShell } from './AppShell';
import { useClientLinks } from './clientLinks';
import { Preload } from './Preload';

export interface GameStyles {
  styles: LegacyPage['styles'];
  inlineCss: Record<string, string>;
  byPage: Record<string, string[]>;
}

/** `skeleton`: the game's pages open with the loading skeleton (PageSkeleton.tsx). Clash of Clans first; the switch goes once every game has it. */
export function GameLayout({ styles: d, isRebuilt, skeleton = false }: { styles: GameStyles; isRebuilt: (pathname: string) => boolean; skeleton?: boolean }) {
  // The page's own settings (title, body class, which bars show) come from the page route below.
  const child = useMatches()
    .map(m => m.loaderData as { page?: LegacyPage; parts?: LegacyParts } | undefined)
    .reverse()
    .find(x => x?.page)!;
  useClientLinks(isRebuilt);
  const path = child.page!.path;
  const active = useMemo(() => new Set(d.byPage[path] ?? []), [d, path]);
  useLayoutEffect(() => switchSheets(active), [active]);
  return (
    <>
      <LegacyStyles styles={d.styles} inlineCss={d.inlineCss} active={active} />
      {skeleton && <Preload isClientPath={isRebuilt} />}
      <AppShell page={child.page!} parts={child.parts!} skeleton={skeleton}>
        <Outlet />
      </AppShell>
    </>
  );
}
