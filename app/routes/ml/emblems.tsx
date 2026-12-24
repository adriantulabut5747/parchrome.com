// /mobile-legends/emblems (sections/ml/EmblemsPage.tsx). Who plays which set is read from the builds here, at build time.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { EmblemsPage } from '~/sections/ml/EmblemsPage';
import type { Route } from './+types/emblems';

export async function loader() {
  const { loadShell } = await import('~/legacy/load.server'), shell = loadShell('/mobile-legends/emblems');
  if (!shell) throw data('Not found', { status: 404 });
  const { readTakers } = await import('~/sections/ml/emblems.server');
  return { ...shell, ...readTakers() };
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function EmblemsRoute({ loaderData: { takers, taken } }: Route.ComponentProps) {
  return <EmblemsPage takers={takers} taken={taken} />;
}
