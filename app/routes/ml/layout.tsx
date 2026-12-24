// Mobile Legends (new in React, Dec 2026): one shared layout (~/shell/GameLayout) that
// stays on screen while you move between its pages, which switch like tabs.

import '~/sections/ml/base.css'; // here and nowhere else, so the build always puts it before the pages' own styles
import { GameLayout } from '~/shell/GameLayout';
import type { Route } from './+types/layout';
import { isRebuiltMl, ML } from './rebuilt';

export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(ML); // the lobby and every page under it: one left out would lose its web fonts
}

export const shouldRevalidate = () => false;

export default function MlLayout({ loaderData }: Route.ComponentProps) {
  return <GameLayout styles={loaderData} isRebuilt={isRebuiltMl} />;
}
