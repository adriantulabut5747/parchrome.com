import { Btn, Spoiler, Tips } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function IkiIsland() {
  return (
    <GotGuide title="When to go to Iki" art={ART('iki-flute')} sources={[32, 74, 10, 48, 20, 31, 6, 14, 57, 61]}
      intro="When Iki Island opens, how to start it, and what to bring."
      lead={<p><b>In short:</b> Iki opens when Act 2 begins, after the Act 1 mission Shadow of the Samurai. Start it with the tale Journey into the Past in Toyotama. It is tougher than Izuhara, so most guides say to grow stronger in Toyotama first.</p>}
      parts={[
        { id: 'start', title: 'How to start', body: <>
          <p>Once Act 2 begins, the tale <b>Journey into the Past</b> appears on Drowned Man’s Shore in Toyotama. At its end, a boatman takes you to Iki. You can also go with a finished save; nothing on Tsushima is lost by going.</p>
        </> },
        { id: 'ready', title: 'Are you ready?', body: <Tips tips={[
          ['Upgrade your gear first', 'Iki’s enemies hit harder. No guide gives a level, but all say more of Toyotama first helps.'],
          ['Kill the shamans first', 'New shaman enemies chant to make the Mongols around them stronger. Stop the chant and the fight gets easier.'],
          ['Fight from the horse', 'Once you have the horse charge, open fights by riding through the group.'],
        ]} /> },
        { id: 'horse', title: 'Get your horse back early', body: <>
          <p>Do the tale <b>A Lost Friend</b> early. It brings your horse back and teaches the horse charge: hold <Btn ps="L1" pc="Shown_in_game" /> at a gallop to ride through enemies. It uses Resolve while it lasts.</p>
          <p>The Mythic Tale <Go href="tools/mythic-tales#mythic-the-legacy-of-kazumasa-sakai">The Legacy of Kazumasa Sakai</Go> gives horse armor that makes the charge stronger.</p>
        </> },
        { id: 'what', title: 'What is on Iki', body: <><Fig k="iki" />
          <p>Nine main tales, seven side tales and two Mythic Tales, plus animal sanctuaries, archery challenges and the Hidden Cove duels. The <Go href="tools/mythic-tales#mythic-the-legend-of-black-hand-riku">Sarugami Armor</Go> and three armor looks from other PlayStation games, on our <Go href="tools/easter-eggs">easter eggs page</Go>, are the best rewards.</p>
          <p>The <Go href="map">map</Go> has an Iki tab with every spot.</p>
        </> },
        { id: 'story', title: 'What the story is about', body: <Spoiler what="Iki's story"><p>A Mongol tribe led by a shaman called the Eagle has landed on Iki, where Jin’s father died years before. Jin is captured and drugged with her “medicine”, and her visions make him face his past while he helps Iki’s raiders take their island back.</p></Spoiler> },
      ]} />
  );
}
