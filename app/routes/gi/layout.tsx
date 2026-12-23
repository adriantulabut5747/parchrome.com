// Genshin Impact, rebuilt: one shared layout (~/shell/GameLayout) that stays on screen while you move
// between its pages, which switch like tabs. The help button sits at the end of the second bar.

import { useEffect } from 'react';
import { GiHelp } from '~/sections/gi/Help';
import { pageShown } from '~/sections/gi/skeleton';
import '~/sections/gi/shared.css';
import { GameLayout } from '~/shell/GameLayout';
import type { Route } from './+types/layout';
import { GI_STYLES, isRebuiltGi } from './rebuilt';

export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(...GI_STYLES);
}

export const shouldRevalidate = () => false;

export default function GiLayout({ loaderData }: Route.ComponentProps) {
  useEffect(pageShown, []);
  return (
    <>
      <GameLayout styles={loaderData} isRebuilt={isRebuiltGi} />
      <GiHelp />
    </>
  );
}
