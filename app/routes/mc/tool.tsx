// The rebuilt Minecraft pages, one component each.
import { data } from 'react-router';
import { pageMeta } from '~/legacy/meta';
import { requestPath } from '~/legacy/requestPath';
import { normalizePage } from '~/shell/paths';
import { Anvil } from '~/sections/mc/tools/Anvil';
import { Repair } from '~/sections/mc/tools/Repair';
import { Circle } from '~/sections/mc/tools/Circle';
import { Coordinates } from '~/sections/mc/tools/Coordinates';
import { Beacon } from '~/sections/mc/tools/Beacon';
import { Armor } from '~/sections/mc/tools/Armor';
import { Potion } from '~/sections/mc/tools/Potion';
import { ColorCodes } from '~/sections/mc/tools/ColorCodes';
import { Tellraw } from '~/sections/mc/tools/Tellraw';
import { Book } from '~/sections/mc/tools/Book';
import { Sign } from '~/sections/mc/tools/Sign';
import { Motd } from '~/sections/mc/tools/Motd';
import { Enchant } from '~/sections/mc/tools/Enchant';
import { Firework } from '~/sections/mc/tools/Firework';
import { Banner } from '~/sections/mc/tools/Banner';
import { SkinEditor } from '~/sections/mc/tools/SkinEditor';
import { SkinLookup } from '~/sections/mc/tools/SkinLookup';
import { SeedMap } from '~/sections/mc/tools/SeedMap';
import { Mob } from '~/sections/mc/mob/Mob';
import { Recipes } from '~/sections/mc/tools/Recipes';
import { Trades } from '~/sections/mc/tools/Trades';
import { Ores } from '~/sections/mc/tools/Ores';
import { Selector } from '~/sections/mc/tools/Selector';
import { Xp } from '~/sections/mc/tools/Xp';
import { ToolsHub } from '~/sections/mc/hub/Hubs';
import { JavaHub } from '~/sections/mc/java/Hub';
import { Commands } from '~/sections/mc/java/Commands';
import { ResourcePacks } from '~/sections/mc/java/ResourcePacks';
import { Shaders } from '~/sections/mc/java/Shaders';
import { Mods } from '~/sections/mc/java/Mods';
import { DataPacks } from '~/sections/mc/java/DataPacks';
import { Seeds } from '~/sections/mc/java/Seeds';
import { Worlds } from '~/sections/mc/java/Worlds';
import { Hcpc } from '~/sections/mc/java/Hcpc';
import { Lobby } from '~/sections/mc/lobby/Lobby';
import type { Route } from './+types/tool';
import { MC } from './rebuilt';

export const PAGES: Record<string, () => React.ReactNode> = {
  [MC]: Lobby,
  [MC + '/tools/anvil']: Anvil,
  [MC + '/tools/repair']: Repair,
  [MC + '/tools/circle']: Circle,
  [MC + '/tools/coordinates']: Coordinates,
  [MC + '/tools/beacon']: Beacon,
  [MC + '/tools/armor']: Armor,
  [MC + '/tools/potion']: Potion,
  [MC + '/tools/color-codes']: ColorCodes,
  [MC + '/tools/tellraw']: Tellraw,
  [MC + '/tools/book']: Book,
  [MC + '/tools/sign']: Sign,
  [MC + '/tools/motd']: Motd,
  [MC + '/tools/enchanted-item']: Enchant,
  [MC + '/tools/firework']: Firework,
  [MC + '/tools/banner']: Banner,
  [MC + '/tools/skin-editor']: SkinEditor,
  [MC + '/tools/skin-lookup']: SkinLookup,
  [MC + '/tools/seed-map']: SeedMap,
  [MC + '/tools/mob']: Mob,
  [MC + '/tools/recipes']: Recipes,
  [MC + '/tools/villager']: Trades,
  [MC + '/tools/ores']: Ores,
  [MC + '/tools/selector']: Selector,
  [MC + '/tools/xp']: Xp,
  [MC + '/tools']: ToolsHub,
  [MC + '/java']: JavaHub,
  [MC + '/java/commands']: Commands,
  [MC + '/java/resource-packs']: ResourcePacks,
  [MC + '/java/shaders']: Shaders,
  [MC + '/java/mods']: Mods,
  [MC + '/java/data-packs']: DataPacks,
  [MC + '/java/seeds']: Seeds,
  [MC + '/java/worlds']: Worlds,
  [MC + '/java/hcpc']: Hcpc,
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
