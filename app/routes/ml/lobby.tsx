// The Mobile Legends lobby (sections/ml/Lobby.tsx).
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { Lobby } from '~/sections/ml/Lobby';
import type { Route } from './+types/lobby';

export async function loader({ request }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = loadShell(requestPath(request));
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function LobbyPage() {
  return <Lobby />;
}
