// The shared layout of a section whose pages are tabs but still show their old page body (Clash of
// Clans, the articles, About, the home page): it stays on screen while you move between the
// section's pages. See ~/tabs/TabPage.tsx.

import { useCallback } from 'react';
import { GameLayout } from '~/shell/GameLayout';
import { requestPath } from '~/legacy/requestPath';
import type { Route } from './+types/layout';
import { TAB_GROUPS, tabGroup } from './groups';

export async function loader({ request }: Route.LoaderArgs) {
  const { sectionStyles } = await import('~/legacy/load.server');
  const group = tabGroup(requestPath(request))!;
  // a path ending in / is that one page; the others take only themselves too (they have no pages under them here)
  return { group, ...sectionStyles(...TAB_GROUPS[group]) };
}

export const shouldRevalidate = () => false;

export default function TabsLayout({ loaderData }: Route.ComponentProps) {
  const { group, ...styles } = loaderData;
  const isRebuilt = useCallback((p: string) => tabGroup(p) === group, [group]);
  return <GameLayout styles={styles} isRebuilt={isRebuilt} skeleton={group === 'coc'} />;
}
