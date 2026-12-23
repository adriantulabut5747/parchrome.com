// Tekken: one shared layout (~/shell/GameLayout) that stays on screen while you move between its
// pages, which switch like tabs.

import { GameLayout } from '~/shell/GameLayout';
import type { Route } from './+types/layout';
import { isRebuiltTekken, TEKKEN } from './rebuilt';

export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(TEKKEN);
}

export const shouldRevalidate = () => false;

export default function TekkenLayout({ loaderData }: Route.ComponentProps) {
  return <GameLayout styles={loaderData} isRebuilt={isRebuiltTekken} />;
}
