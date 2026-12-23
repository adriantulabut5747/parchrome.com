// /genshin-impact/characters/<slug>: one character's page, a tab of the Genshin layout like the rest.
// Its words are in the old site's prebuilt page; the loader reads them into data at build time (character.server.ts),
// so each page is in its own prerendered data file and never in the app's code.
import { data, type ShouldRevalidateFunctionArgs } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { Character } from '~/sections/gi/Character';
import type { Route } from './+types/character';
import { GI, GI_CHARACTERS } from './rebuilt';

export async function loader({ params }: Route.LoaderArgs) {
  const { findPage, loadPage } = await import('~/legacy/load.server');
  const page = GI_CHARACTERS.includes(params.slug) && findPage(`${GI}/characters/${params.slug}`);
  if (!page) throw data('Not found', { status: 404 });
  const { readCharacter } = await import('~/sections/gi/character.server');
  const { parts, content } = loadPage(page);
  return { page, parts, c: readCharacter(content) };
}

export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) => currentParams.slug !== nextParams.slug;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function CharacterRoute({ loaderData }: Route.ComponentProps) {
  return <Character key={loaderData.page.path} c={loaderData.c} />;
}
