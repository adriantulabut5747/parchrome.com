// Valorant: one shared layout (~/shell/GameLayout) that stays on screen while you move between its pages.

import { GameLayout } from '~/shell/GameLayout';
import type { Route } from './+types/layout';
import { isRebuiltValorant, VALORANT_STYLES } from './rebuilt';

export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(...VALORANT_STYLES);
}

export const shouldRevalidate = () => false;

export default function ValorantLayout({ loaderData }: Route.ComponentProps) {
  return <GameLayout styles={loaderData} isRebuilt={isRebuiltValorant} />;
}
