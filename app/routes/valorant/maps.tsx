// /valorant/maps/: every map.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { MapsIndex } from '~/sections/valorant/MapsIndex';
import type { Route } from './+types/maps';

export async function loader() {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = loadShell('/valorant/maps/');
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Maps() {
  return <MapsIndex />;
}
