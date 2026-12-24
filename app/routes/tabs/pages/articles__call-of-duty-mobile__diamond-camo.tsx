// /articles/call-of-duty-mobile/diamond-camo (new in React; see ../page.ts and ../loader.server.ts)
import { Body } from '~/tabs/pages/articles__call-of-duty-mobile__diamond-camo';
import { tabLoader } from '../loader.server';
import { tabMeta } from '../page';
import { TabPage } from '~/tabs/TabPage';
import type { Route } from './+types/articles__call-of-duty-mobile__diamond-camo';

export const loader = (a: Route.LoaderArgs) => tabLoader(a.request);
export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => tabMeta(loaderData);

export default function Page({ loaderData }: Route.ComponentProps) {
  return <TabPage key={loaderData.page.path} page={loaderData.page} Body={Body} />;
}
