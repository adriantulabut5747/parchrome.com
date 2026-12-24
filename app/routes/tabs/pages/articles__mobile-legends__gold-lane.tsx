// /articles/mobile-legends/gold-lane (new in React; see ../page.ts and ../loader.server.ts)
import { Body } from '~/tabs/pages/articles__mobile-legends__gold-lane';
import { tabLoader } from '../loader.server';
import { tabMeta } from '../page';
import { TabPage } from '~/tabs/TabPage';
import type { Route } from './+types/articles__mobile-legends__gold-lane';

export const loader = (a: Route.LoaderArgs) => tabLoader(a.request);
export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => tabMeta(loaderData);

export default function Page({ loaderData }: Route.ComponentProps) {
  return <TabPage key={loaderData.page.path} page={loaderData.page} Body={Body} />;
}
