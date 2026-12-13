// Clash Royale, rebuilt: one shared layout (~/shell/GameLayout) that
// stays on screen while you move between its pages, which switch like tabs.

import { GameLayout } from '~/shell/GameLayout';
import type { Route } from './+types/layout';
import { CR_STYLES, isRebuiltCr } from './rebuilt';

export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(...CR_STYLES);
}

export const shouldRevalidate = () => false;

export default function CrLayout({ loaderData }: Route.ComponentProps) {
  return <GameLayout styles={loaderData} isRebuilt={isRebuiltCr} />;
}
