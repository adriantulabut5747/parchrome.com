// The rebuilt part of Valorant: one shared layout that stays on screen while
// you move between its pages, which switch like tabs (no page load). The
// styles of every rebuilt page load once, here, and only the page on screen's
// own sheets are switched on. Pages not rebuilt yet still
// come from routes/page.tsx and load as pages.

import { useLayoutEffect, useMemo } from 'react';
import { Outlet, useMatches } from 'react-router';
import { LegacyStyles, switchSheets } from '~/legacy/LegacyStyles';
import type { LegacyPage, LegacyParts } from '~/legacy/types';
import { AppShell } from '~/shell/AppShell';
import { useClientLinks } from '~/shell/clientLinks';
import type { Route } from './+types/layout';
import { isRebuiltValorant, VALORANT_STYLES } from './rebuilt';

export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(...VALORANT_STYLES);
}

export const shouldRevalidate = () => false;

export default function ValorantLayout({ loaderData: d }: Route.ComponentProps) {
  // The page's own settings (title, body class, which bars show) come from the page route below.
  const child = useMatches()
    .map(m => m.loaderData as { page?: LegacyPage; parts?: LegacyParts } | undefined)
    .reverse()
    .find(x => x?.page)!;
  useClientLinks(isRebuiltValorant);
  const path = child.page!.path;
  const active = useMemo(() => new Set(d.byPage[path] ?? []), [d, path]);
  useLayoutEffect(() => switchSheets(active), [active]);
  return (
    <>
      <LegacyStyles styles={d.styles} inlineCss={d.inlineCss} active={active} />
      <AppShell page={child.page!} parts={child.parts!}>
        <Outlet />
      </AppShell>
    </>
  );
}
