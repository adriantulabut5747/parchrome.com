// The rebuilt part of Valorant: one shared layout that stays on screen while
// you move between its pages, which switch like tabs (no page load). The
// styles of every rebuilt page load once, here. Pages not rebuilt yet still
// come from routes/page.tsx and load as pages.

import { useCallback } from 'react';
import { Outlet, useMatches } from 'react-router';
import { LegacyStyles } from '~/legacy/LegacyStyles';
import type { LegacyPage, LegacyParts } from '~/legacy/types';
import { AppShell } from '~/shell/AppShell';
import { useClientLinks } from '~/shell/clientLinks';
import type { Route } from './+types/layout';

/** The Valorant addresses React draws itself, so far. */
export const REBUILT = ['/valorant/agents'];
const rebuilt = (p: string) => /^\/valorant\/agents(\/[a-z0-9-]*)?\/?$/.test(p);

export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(...REBUILT);
}

export const shouldRevalidate = () => false;

export default function ValorantLayout({ loaderData: d }: Route.ComponentProps) {
  // The page's own settings (title, body class, which bars show) come from the page route below.
  const child = useMatches()
    .map(m => m.loaderData as { page?: LegacyPage; parts?: LegacyParts } | undefined)
    .reverse()
    .find(x => x?.page)!;
  useClientLinks(useCallback(rebuilt, []));
  return (
    <>
      <LegacyStyles styles={d.styles} inlineCss={d.inlineCss} />
      <AppShell page={child.page!} parts={child.parts!}>
        <Outlet />
      </AppShell>
    </>
  );
}
