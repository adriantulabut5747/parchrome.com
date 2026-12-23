// The Mobile Legends tool pages, one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { Builds } from '~/sections/ml/Builds';
import { Counters } from '~/sections/ml/Counters';
import { DraftHelper } from '~/sections/ml/DraftHelper';
import { HeroStats } from '~/sections/ml/HeroStats';
import { M8 } from '~/sections/ml/M8';
import { TierPage } from '~/sections/ml/TierPage';
import { normalizePage } from '~/shell/paths';
import type { Route } from './+types/tool';

const TOOLS: Record<string, () => React.ReactNode> = {
  '/mobile-legends/hero-stats': HeroStats,
  '/mobile-legends/tier-list': TierPage,
  '/mobile-legends/counter-picks': Counters,
  '/mobile-legends/draft-helper': DraftHelper,
  '/mobile-legends/hero-builds': Builds,
  '/mobile-legends/m8': M8,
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
