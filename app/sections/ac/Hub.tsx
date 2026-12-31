// Resources, Tools and Archive of each game: every page of the group, from its pages.json.
import { useLocation } from 'react-router';
import { Section, ToolIndex, useHub } from '~/sections/aaa';
import { AcPage, acOf, type AcId } from './core';

const SAY = {
  Resources: ['What to get first, and what the game doesn’t tell you.', 2], Tools: ['Tools that work with your own game. What you tick stays on this device.', 3], Archive: ['Everything to look up while you play.', 1],
} as const;
/** The games that are redone, with the day: their group pages show picture cards. Add yours once every page has its picture in public/aaa/home/<game>/p/. */
const DONE: Partial<Record<AcId, string>> = { shadows: '2026-12-30', 'black-flag': '2026-12-30', valhalla: '2026-12-29', mirage: '2026-12-30', odyssey: '2026-12-30' };
export function Hub() {
  const { id, name } = acOf(useLocation().pathname + '/'), hub = useHub(), [say, art] = SAY[hub];
  return (
    <AcPage game={id as AcId} checked={DONE[id as AcId] ?? '2026-12-28'} title={`${name} ${hub.toLowerCase()}`} intro={say} art={art} noButtons noSpoilers>
      <Section id="all" title={`All ${hub === 'Archive' ? 'pages' : hub.toLowerCase()}`}><ToolIndex key={id} group={hub} art={DONE[id as AcId] && `/aaa/home/${id}/p/`} /></Section>
    </AcPage>
  );
}
