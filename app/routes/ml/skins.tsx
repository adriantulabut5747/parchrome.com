// /mobile-legends/skins (sections/ml/SkinsPage.tsx). A route of its own, so the list of skins only loads here.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { SkinsPage } from '~/sections/ml/SkinsPage';
import type { Route } from './+types/skins';

export async function loader() {
  const { loadShell } = await import('~/legacy/load.server'), shell = loadShell('/mobile-legends/skins');
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default SkinsPage;
