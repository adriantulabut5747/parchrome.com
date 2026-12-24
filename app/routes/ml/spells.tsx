// /mobile-legends/battle-spells (sections/ml/SpellsPage.tsx). Who takes which spell is read from the builds here, at build time.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { Spells } from '~/sections/ml/SpellsPage';
import type { Route } from './+types/spells';

export async function loader() {
  const { loadShell } = await import('~/legacy/load.server'), shell = loadShell('/mobile-legends/battle-spells');
  if (!shell) throw data('Not found', { status: 404 });
  const { readTakers } = await import('~/sections/ml/spells.server');
  return { ...shell, ...readTakers() };
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function SpellsRoute({ loaderData: { takers, taken } }: Route.ComponentProps) {
  return <Spells takers={takers} taken={taken} />;
}
