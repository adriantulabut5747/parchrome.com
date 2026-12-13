// The rebuilt Minecraft pages, one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { normalizePage } from '~/shell/paths';
import { Anvil } from '~/sections/mc/tools/Anvil';
import type { Route } from './+types/tool';
import { MC } from './rebuilt';

export const PAGES: Record<string, () => React.ReactNode> = {
  [MC + '/tools/anvil']: Anvil,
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
