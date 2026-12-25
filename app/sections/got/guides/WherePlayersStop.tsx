import { Stops } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';
import { STOPS } from '../data/lobby';

export function WherePlayersStop() {
  return (
    <GotGuide title="Where players stop" art={ART('vista')} sources={[66, 61]}
      intro="The goals that most players never reach, from Steam’s own figures, and the one thing that gets you past each."
      lead={<p><b>In short:</b> about four in five Steam players never win every duel. The duels, Iki’s fights and freeing all of Tsushima are where most people stop.</p>}
      parts={[
        { id: 'numbers', title: 'The numbers', body: <>
          <p>The share of Steam players who reached each goal, read in December 2026:</p>
          <Stops stops={STOPS} />
        </> },
        { id: 'duels', title: 'Every duel: 19.8%', body: <><Fig k="duel" /><p>Some duels hide inside tales you can ride past, and others only open late. Our <Go href="tools/duels">duels page</Go> lists all 25 with a tick for each. In a duel, wait for the blue glint, parry, then strike twice. Never swing while the enemy is still in his first combo.</p></> },
        { id: 'iki', title: 'Finishing Iki: 21.4%', body: <p>Iki’s enemies hit harder, and its shamans make the Mongols around them stronger. Kill shamans first, and arrive with your gear upgraded. The <Go href="guides/iki-island">Iki guide</Go> says when to go.</p> },
        { id: 'free', title: 'Freeing all of Tsushima: 21.9%', body: <p>Most of what is left at the end sits in the north. Free areas as you pass them instead of saving them all for later, and use the <Go href="map">map</Go> to see what is still open.</p> },
        { id: 'sword', title: 'The last sword levels: 34.1%', body: <p>The top katana levels need gold, and gold comes from freeing strongholds. Our <Go href="tools/upgrades">upgrade costs</Go> show exactly how much.</p> },
      ]} />
  );
}
