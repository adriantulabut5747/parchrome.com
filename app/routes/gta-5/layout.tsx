// The GTAs: one shared layout that stays on screen while you move between its pages, which switch like tabs.
import { GameLayout } from '~/shell/GameLayout';
import { under } from '../aaa/page';
import type { Route } from './+types/layout';

const HOMES = ['/gta-5', '/gta-4', '/gta-san-andreas'], isRebuilt = (path: string) => HOMES.some(h => under(h)(path));
export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles(...HOMES);
}
export const shouldRevalidate = () => false;
export default function Gta5Layout({ loaderData }: Route.ComponentProps) {
  return <GameLayout styles={loaderData} isRebuilt={isRebuilt} skeleton />;
}
