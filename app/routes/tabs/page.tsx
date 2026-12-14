// One page of a tab section (see layout.tsx and ~/tabs/TabPage.tsx). Its data is read at build time.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { TabPage } from '~/tabs/TabPage';
import type { Route } from './+types/page';

export async function loader({ request }: Route.LoaderArgs) {
  const { findPage, loadPage } = await import('~/legacy/load.server');
  const page = findPage(requestPath(request));
  if (!page) throw data('Not found', { status: 404 });
  const { parts, content, extras } = loadPage(page);
  return { page, parts, content, extras };
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Tab({ loaderData: d }: Route.ComponentProps) {
  return <TabPage key={d.page.path} page={d.page} content={d.content} extras={d.extras} />;
}
