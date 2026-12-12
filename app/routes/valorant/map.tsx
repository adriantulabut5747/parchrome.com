// /valorant/maps/<map>: one map's page.
import { data, type ShouldRevalidateFunctionArgs } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { MapPage } from '~/sections/valorant/MapPage';
import { mapBySlug } from '~/sections/valorant/maps';
import type { Route } from './+types/map';

export async function loader({ params }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = mapBySlug.has(params.slug) && loadShell(`/valorant/maps/${params.slug}`);
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) => currentParams.slug !== nextParams.slug;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Map({ params }: Route.ComponentProps) {
  return <MapPage m={mapBySlug.get(params.slug)!} />;
}
