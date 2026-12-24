// /mobile-legends/heroes/<hero>: one hero's page (sections/ml/Hero.tsx). Its words and pictures are read here, at build
// time, so each page carries its own and the app's code carries none.
import { data, type ShouldRevalidateFunctionArgs } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { H, slug } from '~/sections/ml/data';
import { Hero } from '~/sections/ml/Hero';
import type { Route } from './+types/hero';

export async function loader({ params }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const i = H.findIndex((_, k) => slug(k) === params.slug), shell = i >= 0 && loadShell(`/mobile-legends/heroes/${params.slug}`);
  if (!shell) throw data('Not found', { status: 404 });
  const { readHero } = await import('~/sections/ml/hero.server');
  return { ...shell, i, g: readHero(i) };
}

export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) => currentParams.slug !== nextParams.slug;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function HeroRoute({ loaderData: { i, g } }: Route.ComponentProps) {
  return <Hero key={i} i={i} g={g} />;
}
