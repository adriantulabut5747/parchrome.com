// Elden Ring: one shared layout that stays on screen while you move between its pages, which switch like tabs.
import { useEffect } from 'react';
import { watchPictures } from '~/sections/eld/again';
import { GameLayout } from '~/shell/GameLayout';
import { under } from '../aaa/page';
import type { Route } from './+types/layout';

const isRebuilt = under('/elden-ring');
export async function loader() {
  const { sectionStyles } = await import('~/legacy/load.server');
  return sectionStyles('/elden-ring');
}
export const shouldRevalidate = () => false;
export default function EldenRingLayout({ loaderData }: Route.ComponentProps) {
  useEffect(watchPictures, []);
  return <GameLayout styles={loaderData} isRebuilt={isRebuilt} skeleton />;
}
