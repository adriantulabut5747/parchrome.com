// Ghost of Tsushima: one shared layout that stays on screen while you move between its pages, which switch like tabs.
import { GameLayout } from '~/shell/GameLayout';
import { under } from '../aaa/page';
import type { Route } from './+types/layout';

const isRebuilt = under('/ghost-of-tsushima');
export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles('/ghost-of-tsushima');
}
export const shouldRevalidate = () => false;
export default function GotLayout({ loaderData }: Route.ComponentProps) {
  return <GameLayout styles={loaderData} isRebuilt={isRebuilt} skeleton />;
}
