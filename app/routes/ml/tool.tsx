// The Mobile Legends tool pages, one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { CodesPage } from '~/sections/ml/CodesPage';
import { Counters } from '~/sections/ml/Counters';
import { DraftHelper } from '~/sections/ml/DraftHelper';
import { Heroes } from '~/sections/ml/Heroes';
import { HeroStats } from '~/sections/ml/HeroStats';
import { LiveMap } from '~/sections/ml/LiveMap';
import { M8 } from '~/sections/ml/M8';
import { MakerPage } from '~/sections/ml/MakerPage';
import { NamePage } from '~/sections/ml/NamePage';
import { Planner } from '~/sections/ml/Planner';
import { RankTracker } from '~/sections/ml/RankTracker';
import { RoulettePage } from '~/sections/ml/RoulettePage';
import { RanksPage } from '~/sections/ml/RanksPage';
import { StarPage } from '~/sections/ml/StarPage';
import { TierPage } from '~/sections/ml/TierPage';
import { WinRatePage } from '~/sections/ml/WinRatePage';
import { normalizePage } from '~/shell/paths';
import type { Route } from './+types/tool';

const TOOLS: Record<string, () => React.ReactNode> = {
  '/mobile-legends/hero-stats': HeroStats,
  '/mobile-legends/tier-list': TierPage,
  '/mobile-legends/counter-picks': Counters,
  '/mobile-legends/draft-helper': DraftHelper,
  '/mobile-legends/heroes': Heroes,
  '/mobile-legends/m8': M8,
  '/mobile-legends/rank-tracker': RankTracker,
  '/mobile-legends/strategy-planner': Planner,
  '/mobile-legends/win-rate-calculator': WinRatePage,
  '/mobile-legends/star-calculator': StarPage,
  '/mobile-legends/hero-roulette': RoulettePage,
  '/mobile-legends/tier-list-maker': MakerPage,
  '/mobile-legends/name-maker': NamePage,
  '/mobile-legends/codes': CodesPage,
  '/mobile-legends/map': LiveMap,
  '/mobile-legends/ranks': RanksPage,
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
  const Page = TOOLS[normalizePage(loaderData.page.path)];
  return <Page key={loaderData.page.path} />;
}
