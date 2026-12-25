import { Stops, type Stop } from '~/sections/aaa';
import { DELTA, HOME, Tabs, useWhich, V } from '../core';
import { at } from '../signs';
import { L, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

const G = HOME + '/guides/', T = HOME + '/tools/';
/** In story order, so you see where they fall away. Steam, Nov 16 and Dec 16 2026. */
export const STOPS_V: Stop[] = [
  { name: 'The first real mission', img: at('bandana'), pct: 78.1, what: 'About one in ten leaves between the hospital and the end of Mission 1.', href: G + 'before-you-start', link: 'Start well' },
  { name: 'Mission 6', img: at('bolt'), pct: 59.4, what: 'The first time you meet enemies you should run from. Take the weapon and go, you don’t have to win.', href: G + 'v-stealth', link: 'Sneak better' },
  { name: 'Mission 12', img: at('horse'), pct: 48, what: 'A long escape with something huge behind you. Stay low, wait for its light to turn, and move from rock to rock.', href: T + 's-rank', link: 'The simple path' },
  { name: 'The end of Chapter 1', img: at('heli'), pct: 31.3, what: 'Mission 31. Two in three have stopped by now.', href: T + 'gear', link: 'Better gear' },
  { name: 'The hidden ending', img: at('file-46'), pct: 17.9, what: 'Mission 46 only shows up after a list of things the game never gives you.', href: G + 'v-true-ending', link: 'The list' },
];
export const STOPS_DELTA: Stop[] = [
  { name: 'The Pain', img: at('hornet'), pct: 63.7, what: 'One in five who finish the first mission never beat the first boss. Smoke blows his hornets off, and water keeps them off you.', href: T + 'bosses', link: 'Beat him' },
  { name: 'The Fear', img: at('crossbow'), pct: 56, what: 'He is invisible. Thermal goggles show him, and hungry he comes down to you.', href: T + 'bosses', link: 'Beat him' },
  { name: 'The Fury', img: at('fire'), pct: 50.5, what: 'Fire in dark halls. Stay a full corridor away, shoot round a corner, and move.', href: T + 'bosses', link: 'Beat him' },
  { name: 'The whole story', img: at('flower'), pct: 44.2, what: 'More than half never see the end.', href: G + 'delta-stealth', link: 'Sneak better' },
  { name: 'All 64 frogs', img: at('frog'), pct: 12.5, what: 'Most people miss the five that are only there in the first mission.', href: HOME + '/map?game=delta&kind=kerotan', link: 'All on the map' },
];

export function WherePlayersStop() {
  const [which, pick] = useWhich(), v = which === 'v';
  return (
    <MgGuide key={which} title="Where players stop" art={v ? 'v2' : 'd7'} at={v ? '50% 25%' : '50% 30%'} noButtons tabs={<Tabs which={which} pick={pick} />}
      intro={`The places in ${v ? V : DELTA} where most people put the game down, from real numbers, and what gets you past each one.`}
      sources={v ? read('vStats', 'gpTruth', 'gr20') : read('dStats2', 'dStats', 'dTrophies', 'dMiss')}
      lead={v ? <p><b>In short:</b> half of all players are gone by Mission 12, and two in three never finish the first chapter. Nearly all of them stopped at three spots, and each has a simple way through.</p>
        : <p><b>In short:</b> the first boss stops one in five. After him fewer and fewer leave: nearly nine in ten of those who beat The Fury see the end.</p>}
      parts={v ? [
        { id: 'numbers', title: 'The numbers', body: <><p>How many Steam players got each achievement, read in November 2026:</p><Stops stops={STOPS_V} /></> },
        { id: 'six', title: 'Mission 6: Where Do the Bees Sleep?', body: <Pts i="rifle horse dish">
          <li>You need the weapon, not the fight. Land close, go straight in and take it.</li>
          <li>Strange soldiers show up in the fog when you leave. You don’t have to beat them: ride away on D-Horse.</li>
          <li>Break the radar at that base before you start. Then the helicopter can land closer.</li>
        </Pts> },
        { id: 'twelve', title: 'Mission 12: Hellbound', body: <Pts i="night eye people">
          <li>Go at night. Hang off the side of D-Horse and ride past the guard posts on the road.</li>
          <li>When the huge machine looks for you, don’t shoot at it. Crawl when its searchlight comes, and move when it turns away.</li>
          <li>Leave the same way with the engineer, and get out of the area in the south.</li>
        </Pts> },
        { id: 'end', title: 'The second chapter', body: <p>Many people stop because they don’t know that it goes on, or because the list fills up with harder repeats. You can skip all of those. <L at="guides/v-true-ending">The real ending</L> shows the ten steps that count.</p> },
      ] : [
        { id: 'numbers', title: 'The numbers', body: <><p>How many of the Steam players that Exophase follows got each achievement, read in December 2026. Among all Steam players 37.9% have finished the story.</p><Stops stops={STOPS_DELTA} /></> },
        { id: 'pain', title: 'The Pain', body: <Pts i="grenade swim mistakes">
          <li>His hornets stop your darts. A smoke grenade, a stun grenade or a shotgun blast blows them off him. Then shoot his head.</li>
          <li>The swarm comes at you? Jump in the water and dive.</li>
          <li>Don’t throw normal grenades. He throws them back.</li>
        </Pts> },
        { id: 'fear', title: 'The Fear', body: <Pts i="goggles frog syringe">
          <li>Put on the thermal goggles. Without them you can’t see him.</li>
          <li>His trick costs him STAMINA, so he gets hungry. Throw rotten meat or a poison frog near him when he jumps down: he eats it and gets ill.</li>
          <li>His first arrow poisons you. Open the Cure menu: Serum first, then knife, disinfectant and styptic.</li>
        </Pts> },
        { id: 'end', title: 'The End takes long', body: <p>He is an old sniper in a huge forest, and the hunt for him can take very long. Follow his footprints with the thermal goggles and walk up behind him. There are also two ways to skip him. <L at="tools/easter-eggs">Both tricks</L></p> },
      ]} />
  );
}
