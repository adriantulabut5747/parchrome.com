// Resources, Tools and Archive of each game: every page of the group, from its pages.json.
import { useLocation } from 'react-router';
import { Section, ToolIndex, useHub } from '~/sections/aaa';
import { HzPage, hzOf, type HzId } from './core';

const SAY = {
  Resources: ['What to get first, and what the game doesn’t tell you.', 2], Tools: ['Tools that work with your own game. What you tick stays on this device.', 3], Archive: ['Everything to look up while you play.', 1],
} as const;
export function Hub() {
  const { id, name } = hzOf(useLocation().pathname + '/'), hub = useHub(), [say, art] = SAY[hub];
  return (
    <HzPage game={id as HzId} checked="2026-12-30" title={`${name} ${hub.toLowerCase()}`} intro={say} art={art} noButtons noSpoilers>
      <Section id="all" title={`All ${hub === 'Archive' ? 'pages' : hub.toLowerCase()}`}><ToolIndex key={id} group={hub} art={`/aaa/home/${id}/p/`} /></Section>
    </HzPage>
  );
}
