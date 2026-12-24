// /mobile-legends/items (sections/ml/ItemsPage.tsx), on its own so the 105 items aren't in every tool page's code.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { ItemsPage } from '~/sections/ml/ItemsPage';
import type { Route } from './+types/items';

export async function loader() {
  const { loadShell } = await import('~/legacy/load.server'), shell = loadShell('/mobile-legends/items');
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default ItemsPage;
