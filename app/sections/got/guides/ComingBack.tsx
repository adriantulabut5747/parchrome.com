import { Controls, Spoiler } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function ComingBack() {
  return (
    <GotGuide title="Coming back" art={ART('flute')} sources={[8, 40, 1, 35, 76, 39, 25, 72]}
      intro="Back after a long break? The story so far, act by act behind spoiler covers, and every button you need again."
      lead={<p><b>In short:</b> open only the acts you have finished, then look over the buttons. Your buttons switch at the top of the page.</p>}
      parts={[
        { id: 'act1', title: 'Act 1: Izuhara', body: <><Fig k="lilies" /><Spoiler what="Act 1"><p>In 1274 the Mongols under Khotun Khan crush the samurai on Komoda beach and take Lord Shimura prisoner. His nephew Jin Sakai is left for dead and saved by the thief Yuna. After a failed attack on Castle Kaneda alone, Jin gathers allies: Yuna and her blacksmith brother Taka, the archer Ishikawa, Lady Masako, the con man Kenji and his old friend Ryuzo. He starts fighting from the shadows and people start calling him the Ghost. With Taka’s grappling hook he takes Castle Kaneda and frees his uncle. Ryuzo and his starving Straw Hats change sides and join the Khan, who has gone north to Castle Shimura.</p></Spoiler></> },
        { id: 'act2', title: 'Act 2: Toyotama', body: <Spoiler what="Act 2"><p>Jin wins over the warrior monk Norio and the bitter people of Yarikawa, learns to make poison from the old caretaker Yuriko, and gets his family’s armor back. Captured with Taka, he watches the Khan kill Taka. Shimura storms Castle Shimura head on at a heavy cost, while Jin gets inside, poisons the garrison and kills Ryuzo. Shimura sees the poison as a betrayal of the samurai code. Jin accepts being the Ghost and is arrested. His allies break him out, and his horse dies in the escape.</p></Spoiler> },
        { id: 'act3', title: 'Act 3: Kamiagata', body: <Spoiler what="Act 3 and the ending"><p>In the snowy north Jin learns the Mongols have copied his poison and plan to use it on Japan itself. He strikes their fleet at Port Izumi and kills Khotun Khan on his burning ship. The Shogun has ended Clan Sakai and orders Shimura to kill Jin. After a last afternoon together they duel, and Jin wins. You choose whether he gives Shimura a warrior’s death or spares him. Either way, Jin goes on protecting Tsushima as an outlaw.</p></Spoiler> },
        { id: 'iki', title: 'Iki Island', body: <><Fig k="iki-flute" /><Spoiler what="Iki Island"><p>A Mongol shaman called the Eagle draws Jin to Iki, where his father Kazumasa died. Captured and drugged with her “medicine”, Jin is haunted by his father and his own guilt. The raider Tenzo saves him, and together they take back Fort Sakai. Jin learns Tenzo was the masked raider who killed his father, but holds back. He sets up the same ambush that killed Kazumasa to lure the Eagle out, makes peace with his past and kills her in a duel. He and Tenzo part as friends.</p></Spoiler></> },
        { id: 'buttons', title: 'Your buttons again', body: <>
          <Controls rows={[
            ['Light attack', 'square', 'Left_Mouse'], ['Heavy attack', 'triangle', 'Right_Mouse'], ['Block, or tap just before a hit to parry', 'L1', 'Q'],
            ['Dodge', 'circle', 'Left_Alt'], ['Jump', 'cross', 'Space'], ['Crouch', 'R3', 'C'],
            ['Change stance', 'R2+cross', '1'], ['Throw a ghost weapon', 'R1', 'F'], ['Pick a ghost weapon', 'R2+up', 'R'],
            ['Aim the bow, then shoot', 'L2 R2', 'Shown_in_game'], ['Heal with Resolve', 'down', 'Z'], ['Challenge to a Standoff', 'up', 'X'],
            ['Call your horse', 'left', 'H'], ['Photo Mode', 'right', 'P'], ['Guiding Wind: swipe up', 'touchpad', 'G'],
            ['Play the flute: swipe left', 'touchpad', 'Y'], ['Sheathe your sword: swipe right', 'touchpad', '5'],
          ]} />
          <p>Stances on a keyboard are 1 to 4 (Stone, Water, Wind, Moon), or T for the wheel. On a pad, hold R2 and press the face button for the stance. Every key can be changed in Options, Controls, so check there if one doesn’t work.</p>
        </> },
        { id: 'next', title: 'Where to pick up', body: <p>The <Go href="tools/checklist">100% page</Go> and the <Go href="map">map</Go> show what you have left, ticked from this device. If you want a fresh start with all your gear, <Go href="guides/new-game-plus">New Game+</Go> keeps it.</p> },
      ]} />
  );
}
