// A Hollow Knight page: the shared page with this section's name, and the switch between its two games.
import { useEffect, useState } from 'react';
import { Page, Seg, type PageProps } from '~/sections/aaa';
import { CHECKED, GAMES, HK, type Which } from './data';
import './hk.css';

export const HkPage = ({ checked = CHECKED, ...p }: Omit<PageProps, 'game' | 'checked'> & { checked?: string }) => <Page game={HK} checked={checked} {...p} />;

/** Which of the two games is on screen. It stands in the address (?game=silksong), so a link opens the right one. */
export function useWhich() {
  const [which, set] = useState<Which>('hk');
  useEffect(() => { const s = new URLSearchParams(location.search); if (s.get('game') === 'silksong' || s.get('pin')?.startsWith('ss-')) set('ss'); }, []); // after React has the built page
  const pick = (w: Which) => {
    const u = new URL(location.href);
    if (w === 'ss') u.searchParams.set('game', 'silksong'); else u.searchParams.delete('game');
    u.searchParams.delete('pin'); u.searchParams.delete('kind');
    history.replaceState(history.state, '', u);
    set(w);
  };
  return [which, pick] as const;
}
export const GameSwitch = ({ which, pick }: { which: Which; pick: (w: Which) => void }) => <Seg className="hk-switch" label="Which game" items={GAMES} value={which} pick={pick} />;
