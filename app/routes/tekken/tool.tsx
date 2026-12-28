// The Tekken tool pages, one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { normalizePage } from '~/shell/paths';
import { Leaderboards } from '~/sections/tekken/Boards';
import { ComboMaker } from '~/sections/tekken/ComboMaker';
import { Combos } from '~/sections/tekken/Combos';
import { Electric } from '~/sections/tekken/Electric';
import { FightersPage } from '~/sections/tekken/FightersPage';
import { FrameData } from '~/sections/tekken/FrameData';
import { Glossary } from '~/sections/tekken/Glossary';
import { Matchup } from '~/sections/tekken/Matchup';
import { Notation } from '~/sections/tekken/Notation';
import { Player } from '~/sections/tekken/Player';
import { PunishFinder } from '~/sections/tekken/PunishFinder';
import { Quiz } from '~/sections/tekken/Quiz';
import { RandomPick } from '~/sections/tekken/RandomPick';
import { Ranks } from '~/sections/tekken/Ranks';
import { Stages } from '~/sections/tekken/Stages';
import { TierMaker } from '~/sections/tekken/TierMaker';
import { WinRates } from '~/sections/tekken/WinRates';
import type { Route } from './+types/tool';

const PAGES: Record<string, () => React.ReactNode> = {
  fighters: FightersPage, 'frame-data': FrameData, ranks: Ranks, stages: Stages, glossary: Glossary,
  'combo-maker': ComboMaker, notation: Notation, 'punish-finder': PunishFinder, combos: Combos, 'frame-quiz': Quiz, 'electric-trainer': Electric,
  random: RandomPick, matchup: Matchup, 'win-rates': WinRates, player: Player, leaderboards: Leaderboards, 'tier-list': TierMaker,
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
  const Page = PAGES[normalizePage(loaderData.page.path).split('/')[2]];
  return <Page key={loaderData.page.path} />;
}
