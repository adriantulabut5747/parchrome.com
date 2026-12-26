// The rebuilt Clash Royale pages, one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { normalizePage } from '~/shell/paths';
import { Builder } from '~/sections/cr/Builder';
import { Cards } from '~/sections/cr/Cards';
import { DeckCheck } from '~/sections/cr/DeckCheck';
import { DeckRoulette } from '~/sections/cr/DeckRoulette';
import { Decks } from '~/sections/cr/Decks';
import { ElixirTrainer } from '~/sections/cr/ElixirTrainer';
import { Leaderboard } from '~/sections/cr/Leaderboard';
import { Lobby } from '~/sections/cr/Lobby';
import type { Route } from './+types/tool';
import { CR } from './rebuilt';

export const PAGES: Record<string, () => React.ReactNode> = {
  [CR]: Lobby,
  [CR + '/decks']: Decks,
  [CR + '/cards']: Cards,
  [CR + '/deck-builder']: Builder,
  [CR + '/leaderboard']: Leaderboard,
  [CR + '/deck-check']: DeckCheck,
  [CR + '/deck-roulette']: DeckRoulette,
  [CR + '/elixir-trainer']: ElixirTrainer,
};

export async function loader({ request }: Route.LoaderArgs) {
  const { loadShell } = await import('~/legacy/load.server');
  const shell = loadShell(requestPath(request));
  if (!shell) throw data('Not found', { status: 404 });
  return shell;
}

export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => pageMeta(loaderData?.page);

export default function Tool({ loaderData }: Route.ComponentProps) {
  const Page = PAGES[normalizePage(loaderData.page.path)];
  return <Page key={loaderData.page.path} />;
}
