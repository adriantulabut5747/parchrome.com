// /tekken/fighters/<fighter>: one Tekken 8 fighter's page (sections/tekken/FighterPage.tsx).
import { data, type ShouldRevalidateFunctionArgs } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { by } from '~/sections/tekken/data';
import type { Guide } from '~/sections/tekken/facts';
import { FighterPage } from '~/sections/tekken/FighterPage';
import type { Move } from '~/sections/tekken/moves';
import type { Route } from './+types/fighter';

// Read here and not in the page, so a visitor gets one fighter's moves instead of everybody's.
export async function loader({ params: { slug } }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const guides: Partial<Record<string, () => Promise<Guide>>> = import.meta.glob<Guide>('~/data/tekken/*.json', { import: 'default' });
  const guide = guides[`/app/data/tekken/${slug}.json`];
  const shell = guide && loadShell(`/tekken/fighters/${slug}`);
  if (!shell) throw data('Not found', { status: 404 });
  const table = (await import('~/data/tekken-moves.json')).default as unknown as Record<string, Move[]>;
  return { ...shell, guide: await guide(), moves: table[slug] };
}

export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) => currentParams.slug !== nextParams.slug;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Fighter({ params: { slug }, loaderData }: Route.ComponentProps) {
  return <FighterPage key={slug} f={by[slug]} guide={loaderData.guide} moves={loaderData.moves} />;
}
