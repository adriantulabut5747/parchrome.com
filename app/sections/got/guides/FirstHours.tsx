import { Btn, Steps } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function FirstHours() {
  return (
    <GotGuide title="The first hours" art={ART('traveler')} sources={[9, 59, 75, 51, 54, 8, 40, 36, 43, 27]}
      intro="What to do first in Izuhara: the tools to get, the two pickups that pay off all game, and where your first points should go."
      lead={<p><b>In short:</b> follow the story until you have the bow and the grappling hook, pick up the Traveler's Attire and the Charm of Inari, do your allies' tales, and spend your first points on parrying.</p>}
      parts={[
        { id: 'order', title: 'The story missions of Act 1', body: <>
          <p>Act 1 takes place in Izuhara, the south of the island. Its story missions come in this order, and each one opens the next:</p>
          <Steps steps={['The Warrior’s Code', 'The Tale of Sensei Ishikawa: you get the half bow.', 'The Tale of Lady Masako', 'Blood on the Grass: you get the Ronin Attire.', 'The Broken Blacksmith', 'Hammer and Forge', 'The Tale of Ryuzo', 'The Iron Hook: you get the grappling hook.', 'Shadow of the Samurai: the end of Act 1.']} />
          <p>You can leave the story at any point to explore, but the early missions give you the tools that most climbs and camps need.</p>
        </> },
        { id: 'pickups', title: 'Two pickups that pay off all game', body: <>
          <p><b>Traveler's Attire.</b> The first merchant you talk to gives it to you. Wear it when you explore: the controller buzzes near collectibles, the wind can lead to them, and more of the map's fog clears.</p>
          <p><b>Charm of Inari.</b> It sits at the top of the Arrow Peak Shrine in Izuhara and adds to every supply and material you pick up. The sooner you have it, the more it gives. The climb is on our <Go href="tools/shrines">shrines page</Go>.</p>
        </> },
        { id: 'fight', title: 'How fighting works', body: <><Fig k="katana" />
          <p>Block with <Btn ps="L1" pc="Q" />. Tap it just before a hit lands and it is a parry, which opens the enemy up. Dodge with <Btn ps="circle" pc="Left_Alt" />.</p>
          <p>A blue glint means the attack can be parried. A red or orange one cannot be blocked: dodge it.</p>
          <p>At a camp, you can call one enemy out to a Standoff with <Btn ps="up" pc="X" />. Hold the button and let go the moment he really attacks, not when he only twitches, and he falls in one cut.</p>
        </> },
        { id: 'points', title: 'Where your first points go', body: <>
          <p>Each new Legend rank gives technique points. Most guides agree on the Deflection techniques first: the <b>Perfect Parry</b> opens enemies up for a deadly counter and is needed for the trophy Flash of Steel, and <b>Deflect Arrows</b> saves you from archers you can't see.</p>
          <p>Your first ghost weapon, the kunai, comes with an early Legend rank. It staggers anyone it hits and finishes a wounded enemy.</p>
        </> },
        { id: 'allies', title: 'Do your allies’ tales', body: <>
          <p>Ishikawa and Lady Masako each have a chain of their own tales. They give good gear and a lot of Legend, so do the ones on offer before the last mission of each act. Every ally's tales are on our <Go href="guides/tales-and-allies">tales guide</Go>.</p>
          <p>The Mythic Tales are the other early win: <Go href="tools/mythic-tales">The Heavenly Strike</Go> gives a move that cuts through any guard.</p>
        </> },
        { id: 'leaders', title: 'Stances come from leaders', body: <p>You start in Stone stance, which breaks swordsmen. The next three come from Mongol leaders: sneak up and watch one unseen, then kill him. Both count, so doing both gets you the next stance twice as fast. Our <Go href="tools/stances">stances page</Go> shows which one breaks which enemy.</p> },
      ]} />
  );
}
