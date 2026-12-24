// Minecraft, rebuilt: one shared layout (~/shell/GameLayout) that
// stays on screen while you move between its pages, which switch like tabs.

import { GameLayout } from '~/shell/GameLayout';
import type { Route } from './+types/layout';
import { MC_STYLES, isRebuiltMc } from './rebuilt';
import '~/sections/mc/page.css';

export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(...MC_STYLES);
}

export const shouldRevalidate = () => false;

export default function McLayout({ loaderData }: Route.ComponentProps) {
  return <GameLayout styles={loaderData} isRebuilt={isRebuiltMc} />;
}
