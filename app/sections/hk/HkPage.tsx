// A Hollow Knight page: the shared page with this section's name, and the switch between its two games.
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { withBase } from '~/shell/paths';
import { GameTabs, Guide, Page, useGameTab, type PageProps } from '~/sections/aaa';
import { CHECKED, GAMES, HK, type Which } from './data';
import './hk.css';

type Tabs = readonly [which: Which, pick: (w: Which) => void];
type Props = Omit<PageProps, 'game' | 'checked' | 'top'> & { checked?: string; /** useWhich(), on a page that covers both games. */ tabs?: Tabs; /** The one game a page is about. */ only?: Which };
const NAME = Object.fromEntries(GAMES) as Record<Which, string>;
export const GameSwitch = ({ tabs: [which, pick] }: { tabs: Tabs }) => <GameTabs label="Which game" items={GAMES} value={which} pick={pick} />;
const top = (tabs?: Tabs, only?: Which) => (tabs ? <GameSwitch tabs={tabs} /> : only ? <span className="hk-only">{NAME[only]}</span> : undefined);
/** The banner is a piece of our own map: public/aaa/hollow-knight/banners/<page>.webp, and <page>-ss.webp where a page covers both games. */
function Pic({ tabs }: { tabs?: Tabs }) {
  const id = useLocation().pathname.replace(/\/$/, '').split('/').pop();
  return <img className="pb-art" src={withBase(`/aaa/hollow-knight/banners/${id}${tabs?.[0] === 'ss' ? '-ss' : ''}.webp`)} alt="" decoding="async" fetchPriority="high" />;
}
export const HkPage = ({ checked = CHECKED, tabs, only, className = '', ...p }: Props) => <Page game={HK} checked={checked} top={top(tabs, only)} art={<Pic tabs={tabs} />} className={'hk ' + className} {...p} />;
export const HkGuide = ({ checked = CHECKED, tabs, only, ...p }: Omit<Props, 'children' | 'hero'> & Pick<Parameters<typeof Guide>[0], 'parts' | 'lead' | 'after'>) => <Guide game={HK} checked={checked} top={top(tabs, only)} art={<Pic />} className="hk" noButtons noSpoilers {...p} />;

/** Which of the two games is on screen. It is kept on the device and stands in the address (?game=silksong); a pin's link opens its own game. */
export function useWhich(): Tabs {
  const [id, set] = useGameTab(HK, ['hollow-knight', 'silksong'] as const);
  useEffect(() => { const pin = new URLSearchParams(location.search).get('pin'); if (pin) set(pin.startsWith('ss-') ? 'silksong' : 'hollow-knight'); }, []); // after React has the built page
  const pick = (w: Which) => {
    const u = new URL(location.href);
    u.searchParams.delete('pin'); u.searchParams.delete('kind');
    history.replaceState(history.state, '', u);
    set(w === 'ss' ? 'silksong' : 'hollow-knight');
  };
  return [id === 'silksong' ? 'ss' : 'hk', pick];
}
