// /coc/town-hall-19/layouts (see ../page.ts and ../loader.server.ts)
import { Body, Extras } from '~/tabs/pages/coc__town-hall-19__layouts';
import { tabLoader } from '../loader.server';
import { tabMeta } from '../page';
import { TabPage } from '~/tabs/TabPage';
import type { Route } from './+types/coc__town-hall-19__layouts';

export const loader = (a: Route.LoaderArgs) => tabLoader(a.request);
export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => tabMeta(loaderData);

export default function Page({ loaderData }: Route.ComponentProps) {
  return <TabPage key={loaderData.page.path} page={loaderData.page} Body={Body} Extras={Extras} />;
}
