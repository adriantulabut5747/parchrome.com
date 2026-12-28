// Resources: every button of the game, drawn as the ones you picked.
import { Controller, Section, type ControlGroup } from '~/sections/aaa';
import { ART, GotPage, sources } from '../core';
import SRC from '../data/sources.json';

const BUTTONS: ControlGroup[] = [
  ['Sword', [['Light attack', 'square', 'Left_Mouse'], ['Heavy attack', 'triangle', 'Right_Mouse'], ['Block, or tap just before a hit to parry', 'L1', 'Q'], ['Change stance', 'R2+cross', '1'], ['Challenge to a Standoff', 'up', 'X'], ['Heal with Resolve', 'down', 'Z']]],
  ['Move', [['Dodge', 'circle', 'Left_Alt'], ['Jump', 'cross', 'Space'], ['Crouch', 'R3', 'C'], ['Call your horse', 'left', 'H']]],
  ['Bow and ghost weapons', [['Aim the bow, then shoot', 'L2 R2', 'Shown_in_game'], ['Throw a ghost weapon', 'R1', 'F'], ['Pick a ghost weapon', 'R2+up', 'R']]],
  ['World', [['Guiding Wind: swipe up', 'touchpad', 'G'], ['Play the flute: swipe left', 'touchpad', 'Y'], ['Sheathe your sword: swipe right', 'touchpad', '5'], ['Photo Mode', 'right', 'P']]],
];
export const Controls = () => (
  <GotPage title="Controls" art={ART('flute')} intro="Pick your buttons at the top. Every key on the page changes to yours." sources={sources([1, 35, 76, 39, 25, 72].map(i => SRC.guides[i]))} noSpoilers>
    <Section id="buttons" title="Every button">
      <Controller game="got" groups={BUTTONS} />
      <p className="aa-note got-gap">Stances on a keyboard are 1 to 4 (Stone, Water, Wind, Moon), or T for the wheel. On a pad, hold R2 and press the face button for the stance. Every key can be changed in Options, Controls, so check there if one doesn’t work.</p>
    </Section>
  </GotPage>
);
