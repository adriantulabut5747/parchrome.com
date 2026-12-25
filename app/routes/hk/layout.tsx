// Hollow Knight and Silksong: one shared layout that stays on screen while you move between its pages, which switch like tabs.
import { GameLayout } from '~/shell/GameLayout';
import { under } from '../aaa/page';
import type { Route } from './+types/layout';

const isRebuilt = under('/hollow-knight');
export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles('/hollow-knight');
}
export const shouldRevalidate = () => false;
export default function HollowKnightLayout({ loaderData }: Route.ComponentProps) {
  return <GameLayout styles={loaderData} isRebuilt={isRebuilt} skeleton />;
}
