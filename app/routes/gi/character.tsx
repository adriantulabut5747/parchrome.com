// /genshin-impact/characters/<slug>: one character's page, a tab of the Genshin layout like the rest.
// The page's markup is written ahead of time (see sections/gi/Character.tsx); the loader reads it at
// build time, so each page is in its own prerendered data file and never in the app's code.
import { data, type ShouldRevalidateFunctionArgs } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { Character } from '~/sections/gi/Character';
import type { Route } from './+types/character';
import { GI, GI_CHARACTERS } from './rebuilt';

export async function loader({ params }: Route.LoaderArgs) {
  const { findPage, loadPage } = await import('~/legacy/load.server');
  const page = GI_CHARACTERS.includes(params.slug) && findPage(`${GI}/characters/${params.slug}`);
  if (!page) throw data('Not found', { status: 404 });
  const { parts, content } = loadPage(page);
  const m = content.match(/<main class="([^"]*)"(?: style="([^"]*)")?>([\s\S]*)<\/main>/);
  if (!m) throw new Error(`${page.key}: no <main> in the page`);
  return { page, parts, main: { className: m[1], style: m[2] || '', html: m[3] } };
}

export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) => currentParams.slug !== nextParams.slug;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function CharacterRoute({ loaderData }: Route.ComponentProps) {
  return <Character key={loaderData.page.path} main={loaderData.main} />;
}
