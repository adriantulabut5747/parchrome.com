// /tekken/7/<fighter>: one Tekken 7 fighter's page (sections/tekken/Seven.tsx).
import { data, type ShouldRevalidateFunctionArgs } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { loadCombos7, loadMoves } from '~/sections/tekken/data';
import { Seven } from '~/sections/tekken/Seven';
import type { Route } from './+types/seven';

// Read here and not in the page, so a visitor gets one fighter's moves instead of everybody's.
export async function loader({ params: { slug } }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = loadShell(`/tekken/7/${slug}`);
  if (!shell) throw data('Not found', { status: 404 });
  return { ...shell, moves: (await loadMoves('7'))[slug], combos: (await loadCombos7())[slug] };
}

export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) => currentParams.slug !== nextParams.slug;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function SevenPage({ params: { slug }, loaderData }: Route.ComponentProps) {
  return <Seven key={slug} id={slug} moves={loaderData.moves} combos={loaderData.combos} />;
}
