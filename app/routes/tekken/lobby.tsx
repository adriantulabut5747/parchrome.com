// Tekken's Discover page (sections/tekken/Lobby.tsx).
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { Lobby, type Hot } from '~/sections/tekken/Lobby';
import { day, stats, type Live } from '~/sections/tekken/live';
import type { Route } from './+types/lobby';

export async function loader({ request }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = loadShell(requestPath(request));
  if (!shell) throw data('Not found', { status: 404 });
  const { default: built } = await import('~/data/tekken-live.json'), live = built as unknown as Live, all = stats(live, 'all');
  const top = (by: 'rate' | 'pick'): Hot['win'] => [...all].sort((a, b) => b[by] - a[by]).slice(0, 5).map(s => [s.id, s[by]]);
  return { ...shell, hot: { games: live.games, day: day(live.updated), win: top('rate'), pick: top('pick') } };
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function LobbyPage({ loaderData }: Route.ComponentProps) {
  return <Lobby hot={loaderData.hot} />;
}
