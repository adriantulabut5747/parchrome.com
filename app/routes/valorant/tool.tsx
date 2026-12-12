// The rebuilt single Valorant pages (tools and lists), one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { normalizePage } from '~/shell/paths';
import { Ranks } from '~/sections/valorant/Ranks';
import { Sensitivity } from '~/sections/valorant/Sensitivity';
import type { Route } from './+types/tool';

export const TOOLS: Record<string, () => React.ReactNode> = {
  '/valorant/sensitivity': Sensitivity,
  '/valorant/ranks': Ranks,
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
