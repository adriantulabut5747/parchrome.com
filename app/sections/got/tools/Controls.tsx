// Resources: every button of the game, drawn as the ones you picked.
import { Controller, Section, type ControlGroup } from '~/sections/aaa';
import { ART, GotPage, sources } from '../core';
import SRC from '../data/sources.json';

const BUTTONS: ControlGroup[] = [
  ['Sword', [['Light attack', 'square', 'Left_Mouse'], ['Heavy attack', 'triangle', 'Right_Mouse'], ['Block, or tap just before a hit to parry', 'L1', 'Q'], ['Change stance', 'R2+cross', '1'], ['Challenge to a Standoff', 'up', 'X'], ['Heal with Resolve', 'down', 'Z'], ['Heavenly Strike', 'triangle+circle', 'V'], ['Ghost Stance, when its bar is full', 'L3+R3', 'Shown_in_game']]],
  ['Move', [['Run', 'L3', 'Left_Shift'], ['Dodge', 'circle', 'Left_Alt'], ['Jump', 'cross', 'Space'], ['Crouch', 'R3', 'C'], ['Call your horse', 'left', 'H'], ['Throw the grapple', 'R2', 'Shown_in_game']]],
  ['Bow and ghost weapons', [['Aim the bow, then shoot', 'L2 R2', 'Ctrl Left_Mouse'], ['Throw a ghost weapon', 'R1', 'F'], ['Pick a ghost weapon', 'R2+up', 'R']]],
  ['World', [['Focused Hearing: press', 'touchpad', 'Middle_Mouse', 'Shown_in_game'], ['Guiding Wind: up', 'touchpad', 'G', 'right+rs'], ['Bow to someone: down', 'touchpad', '6', 'right+rs'], ['Play the flute: left', 'touchpad', 'Y', 'right+rs'], ['Draw or sheathe your sword: right', 'touchpad', '5', 'right+rs'], ['Photo Mode', 'right', 'P']]],
];
export const Controls = () => (
  <GotPage title="Controls" checked="2026-12-30" art={ART('controls')} intro="Pick your buttons at the top. Every key on the page changes to yours." sources={sources([1, 35, 76, 39, 25, 72, 50, 77].map(i => SRC.guides[i]))} noSpoilers>
    <Section id="buttons" title="Every button">
      <Controller game="got" groups={BUTTONS} />
      <p className="aa-note got-gap">Up, down, left and right: swipe the touchpad that way. An Xbox controller has none, so hold right on the D‑pad and push the right stick that way.</p>
      <p className="aa-note got-gap">Stances on a keyboard are 1 to 4 (Stone, Water, Wind, Moon), or T for the wheel. On a pad, hold R2 and press the face button for the stance. Every key can be changed in Options, Controls, so check there if one doesn’t work.</p>
    </Section>
  </GotPage>
);
