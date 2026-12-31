// The rebuilt single Valorant pages (tools and lists), one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { normalizePage } from '~/shell/paths';
import { AimLab } from '~/sections/valorant/AimLab';
import { ChatArt } from '~/sections/valorant/ChatArt';
import { ChatArtGallery } from '~/sections/valorant/ChatArtGallery';
import { Crosshairs } from '~/sections/valorant/Crosshairs';
import { CrosshairGallery } from '~/sections/valorant/CrosshairGallery';
import { Lobby } from '~/sections/valorant/Lobby';
import { Leaderboard } from '~/sections/valorant/Leaderboard';
import { Player } from '~/sections/valorant/Player';
import { Roulette } from '~/sections/valorant/Roulette';
import { Ranks } from '~/sections/valorant/Ranks';
import { Sensitivity } from '~/sections/valorant/Sensitivity';
import { Weapons } from '~/sections/valorant/Weapons';
import { Economy } from '~/sections/valorant/Economy';
import { LineupBuilder } from '~/sections/valorant/LineupBuilder';
import { Lineups } from '~/sections/valorant/Lineups';
import { Quiz } from '~/sections/valorant/Quiz';
import { Skins } from '~/sections/valorant/Skins';
import { Teams } from '~/sections/valorant/Teams';
import type { Route } from './+types/tool';

export const TOOLS: Record<string, () => React.ReactNode> = {
  '/valorant': Lobby,
  '/valorant/sensitivity': Sensitivity,
  '/valorant/ranks': Ranks,
  '/valorant/weapons': Weapons,
  '/valorant/leaderboard': Leaderboard,
  '/valorant/instalock-roulette': Roulette,
  '/valorant/crosshairs': Crosshairs,
  '/valorant/crosshair-gallery': CrosshairGallery,
  '/valorant/aim-lab': AimLab,
  '/valorant/chat-art': ChatArt,
  '/valorant/chat-art-gallery': ChatArtGallery,
  '/valorant/player': Player,
  '/valorant/economy': Economy,
  '/valorant/lineups': Lineups,
  '/valorant/lineup-builder': LineupBuilder,
  '/valorant/quiz': Quiz,
  '/valorant/skins': Skins,
  '/valorant/teams': Teams,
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
  const Page = TOOLS[normalizePage(loaderData.page.path)];
  return <Page key={loaderData.page.path} />;
}
