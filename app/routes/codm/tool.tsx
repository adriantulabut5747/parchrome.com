// The rebuilt Call of Duty: Mobile pages, one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { normalizePage } from '~/shell/paths';
import { Attachments } from '~/sections/codm/Attachments';
import { BotChecker } from '~/sections/codm/BotChecker';
import { ColorCodes } from '~/sections/codm/ColorCodes';
import { GunStats } from '~/sections/codm/GunStats';
import { HudSettings } from '~/sections/codm/HudSettings';
import { Loadouts } from '~/sections/codm/Loadouts';
import { Lobby } from '~/sections/codm/Lobby';
import { Season } from '~/sections/codm/Season';
import { Sensitivity } from '~/sections/codm/Sensitivity';
import { Tools } from '~/sections/codm/Tools';
import type { Route } from './+types/tool';
import { CODM } from './rebuilt';

export const PAGES: Record<string, () => React.ReactNode> = {
  [CODM]: Lobby,
  [CODM + '/loadouts']: Loadouts,
  [CODM + '/attachments']: Attachments,
  [CODM + '/tools']: Tools,
  [CODM + '/bot-checker']: BotChecker,
  [CODM + '/color-codes']: ColorCodes,
  [CODM + '/gun-stats']: GunStats,
  [CODM + '/season']: Season,
  [CODM + '/sensitivity']: Sensitivity,
  [CODM + '/hud-settings']: HudSettings,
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
