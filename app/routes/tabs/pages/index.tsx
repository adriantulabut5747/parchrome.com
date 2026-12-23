// / : the home page (app/sections/home).
import { Home } from '~/sections/home/Home';
import { tabLoader } from '../loader.server';
import { tabMeta } from '../page';
import type { Route } from './+types/index';

export const loader = (a: Route.LoaderArgs) => tabLoader(a.request);
export const shouldRevalidate = () => false;
export const meta = ({ loaderData }: Route.MetaArgs) => tabMeta(loaderData);

export default Home;
