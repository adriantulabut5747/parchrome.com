// The rebuilt Genshin Impact pages, one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { normalizePage } from '~/shell/paths';
import { Discover } from '~/sections/gi/Discover';
import { Codes } from '~/sections/gi/Codes';
import { Glossary } from '~/sections/gi/Glossary';
import { Banners } from '~/sections/gi/Banners';
import { Abyss } from '~/sections/gi/Abyss';
import { AllEvents } from '~/sections/gi/AllEvents';
import { Timers } from '~/sections/gi/Timers';
import { Reactions } from '~/sections/gi/Reactions';
import { Artifacts } from '~/sections/gi/Artifacts';
import { Farm } from '~/sections/gi/Farm';
import { Characters } from '~/sections/gi/Characters';
import { Nations } from '~/sections/gi/Nations';
import { Reruns } from '~/sections/gi/Reruns';
import { Scorer } from '~/sections/gi/Scorer';
import { Weapons } from '~/sections/gi/Weapons';
import { TierList } from '~/sections/gi/TierList';
import { Birthdays } from '~/sections/gi/Birthdays';
import { Achievements } from '~/sections/gi/Achievements';
import { Enemies } from '~/sections/gi/Enemies';
import { WishSim } from '~/sections/gi/WishSim';
import { Player } from '~/sections/gi/Player';
import { Lobby } from '~/sections/gi/Lobby';
import type { Route } from './+types/tool';
import { GI } from './rebuilt';

export const PAGES: Record<string, () => React.ReactNode> = {
  [GI]: Lobby,
  [GI + '/database']: Discover,
  [GI + '/events']: Discover,
  [GI + '/tools']: Discover,
  [GI + '/codes']: Codes,
  [GI + '/glossary']: Glossary,
  [GI + '/banners']: Banners,
  [GI + '/abyss']: Abyss,
  [GI + '/all-events']: AllEvents,
  [GI + '/timers']: Timers,
  [GI + '/reactions']: Reactions,
  [GI + '/artifacts']: Artifacts,
  [GI + '/farm']: Farm,
  [GI + '/characters']: Characters,
  [GI + '/nations']: Nations,
  [GI + '/reruns']: Reruns,
  [GI + '/artifact-scorer']: Scorer,
  [GI + '/weapons']: Weapons,
  [GI + '/tier-list']: TierList,
  [GI + '/birthdays']: Birthdays,
  [GI + '/achievements']: Achievements,
  [GI + '/enemies']: Enemies,
  [GI + '/wish-simulator']: WishSim,
  [GI + '/player']: Player,
};

export async function loader({ request }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = loadShell(requestPath(request));
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Tool({ loaderData }: Route.ComponentProps) {
  const Page = PAGES[normalizePage(loaderData.page.path)];
  return <Page key={loaderData.page.path} />;
}
