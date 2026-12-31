// Resources: every button of the old game and of the Definitive Edition, drawn as the ones you picked, by where you are.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { GtaGame } from '../gta/GtaGame';
import type { Version } from './cheatList';
import { useVersion, VersionSeg } from './version';

const ASK = 'Shown_in_game'; // the lists we have don't name this key
type Place = readonly [name: string, groups: ControlGroup[]];
/** The Definitive Edition: its "Modern" buttons. The original: the PlayStation 2 buttons, and the Xbox ones where they differ. */
const PLACES: Record<Version, readonly Place[]> = {
  de: [
    ['On foot', [
      ['Move', [['Run (hold), sprint (tap)', 'cross', 'Shift'], ['Jump or climb', 'square', 'Space'], ['Crouch', 'L3', 'C'], ['Sneak (move the stick a little)', 'LS', 'Ctrl'], ['Get in a car', 'triangle', 'F']]],
      ['Fight', [['Aim', 'L2', 'Right_Mouse'], ['Shoot or hit', 'R2', 'Left_Mouse'], ['Next weapon (hold for all of them)', 'L1', 'Tab'], ['Swap a weapon, answer the phone', 'R1', 'E'], ['Look behind you', 'R3', 'Z']]],
      ['People and the map', [['Call your gang (aim at one first)', 'up', 'Up'], ['Tell them to wait', 'down', 'Down'], ['Friendly answer', 'right', ASK], ['Rude answer, or your stats (hold)', 'left', ASK], ['Change the view', 'touchpad', 'V']]],
    ]],
    ['In a car', [
      ['Drive', [['Gas', 'R2', 'W'], ['Brake and reverse', 'L2', 'S'], ['Handbrake', 'R1', 'Space'], ['Nitro', 'cross', 'X'], ['Lean on a bike', 'LS', ASK]]],
      ['Shoot', [['Look left', 'square', 'Q'], ['Look right', 'circle', 'E'], ['Shoot out of that window', 'L1', 'Left_Mouse'], ['Look behind you', 'R3', 'Z']]],
      ['The car', [['Horn, siren', 'L3', 'H'], ['Radio (hold for all stations)', 'right', 'Tab'], ['Start the car’s job: taxi, police …', 'up', 'R'], ['Change the view', 'touchpad', 'V'], ['Get out', 'triangle', 'F']]],
    ]],
    ['In the air', [
      ['Fly', [['Faster, or up', 'R2', 'Left_Mouse'], ['Slower, or down', 'L2', 'Right_Mouse'], ['Tilt', 'LS', 'Left Right'], ['Nose down, nose up', 'LS', 'Up Down'], ['Turn left', 'L1', ASK], ['Turn right', 'R1', ASK]]],
      ['The plane', [['Guns', 'cross', 'E'], ['Rockets', 'circle', 'Q'], ['Wheels in and out', 'L3', ASK], ['Hover in one place', 'up', 'R'], ['Look around', 'RS', ASK], ['Jump out', 'triangle', 'F']]],
    ]],
    ['Bike and water', [
      ['Bicycle', [['Pedal (tap to go faster)', 'cross', 'W'], ['Brake', 'square', 'S'], ['Hop (hold to go higher)', 'L1', 'Shift'], ['Ring the bell', 'L3', 'H'], ['Shoot', 'circle', 'Left_Mouse']]],
      ['Swim', [['Swim (tap to go faster)', 'cross', 'Shift'], ['Climb out', 'square', 'Space'], ['Dive', 'R2', 'Left_Mouse']]],
    ]],
  ],
  og: [
    ['On foot', [
      ['Move', [['Run (hold), sprint (tap)', 'cross', 'Space'], ['Jump, climb, block', 'square', 'Shift'], ['Crouch', 'L3', 'C'], ['Walk (move the stick a little)', 'LS', 'Alt'], ['Get in a car', 'triangle', 'F']]],
      ['Fight', [['Aim', 'R1', 'Right_Mouse', 'R2'], ['Shoot or hit', 'circle', 'Left_Mouse'], ['Weapon before', 'L2', 'Q', 'L1'], ['Next weapon', 'R2', 'E', 'R1'], ['Look behind you', 'R3', 'Middle_Mouse']]],
      ['People', [['Call your gang (aim at one first)', 'up', 'G'], ['Tell them to wait', 'down', 'H'], ['Friendly answer', 'right', 'Y'], ['Rude answer', 'left', 'N'], ['Your stats (hold)', 'L1', 'Tab', 'L2'], ['Change the view', 'touchpad', 'V']]],
    ]],
    ['In a car', [
      ['Drive', [['Gas', 'cross', 'W', 'R2'], ['Brake and reverse', 'square', 'S', 'L2'], ['Handbrake', 'R1', 'Space', 'square'], ['Nitro, or shoot', 'circle', 'Left_Mouse'], ['Lean on a bike', 'LS', ASK]]],
      ['Look', [['Look left', 'L2', 'Q', 'L1'], ['Look right', 'R2', 'E', 'R1'], ['Look behind you', 'L2+R2', 'Q+E', 'L1+R1'], ['Change the view', 'touchpad', 'V']]],
      ['The car', [['Horn, siren', 'L3', 'H'], ['Next station', 'up', 'Mouse_Wheel'], ['Station before', 'down', 'Mouse_Wheel'], ['Start the car’s job: taxi, police …', 'R3', '2'], ['Skip the ride, when the game offers it', 'right', 'Y'], ['Get out', 'triangle', 'F']]],
    ]],
    ['In the air', [
      ['Fly', [['Faster, or up', 'cross', 'W', 'R2'], ['Slower, or down', 'square', 'S', 'L2'], ['Tilt', 'LS', 'A D'], ['Turn left', 'L2', 'Q', 'L1'], ['Turn right', 'R2', 'E', 'R1']]],
      ['The plane', [['Guns', 'L1', 'Alt', 'circle'], ['Rockets', 'circle', 'Ctrl', 'cross'], ['Lock on, in the Hydra', 'R1', 'Space', 'square'], ['Wheels in and out', 'R3', '2'], ['Hover, or the police light', 'L3', 'H'], ['Turn the jets of the Hydra', 'RS', 'Up Down'], ['Jump out', 'triangle', 'F']]],
    ]],
    ['Bike and water', [
      ['Bicycle', [['Pedal (tap to go faster)', 'cross', 'W', 'R2'], ['Brake', 'square', 'S', 'L2'], ['Hop (hold to go higher)', 'L1', 'Shift', 'circle'], ['Look left, then shoot', 'L2', 'Q', 'L1']]],
      ['Swim', [['Swim (tap to go faster)', 'cross', 'Space'], ['Climb out', 'square', 'Shift'], ['Dive', 'circle', 'Left_Mouse']]],
    ]],
  ],
};
const TIPS = [
  ['The old buttons in the new game', 'Options, Controls, Control scheme. Classic brings back the PlayStation 2 buttons. Modern Alt is Modern with the looking and the shooting swapped in cars.'],
  ['Hop higher', 'Hold the hop button on a BMX until CJ crouches, then let go. You land on walls and low roofs with it.'],
  ['Swim up, not down', 'Under water, push the stick or the mouse where you want to go. The bar next to your health is your air.'],
  ['Keys that type a cheat', 'In the old game the letters you drive with can spell a cheat by accident. If the weather or your clothes change, that was it. Don’t save.'],
] as const;

export function Controls() {
  const [at, set] = useState('On foot'), [v] = useVersion();
  return (
    <GtaGame game="gta-san-andreas" pic="controls" at="50% 35%" title="Controls" intro="Pick your buttons at the top, and the game you play. Every key on the page changes to yours." noSpoilers sources={[['GTA Wiki: controls for San Andreas', 'https://www.gta.wiki/w/Controls_for_GTA_San_Andreas'], ['GTABase: both games on every platform', 'https://www.gtabase.com/gta-san-andreas/guides/gta-san-andreas-controls-for-pc-xbox-ps4-definitive-edition'], ['Gamer Guides: Modern, Modern Alt and Classic', 'https://www.gamerguides.com/grand-theft-auto-san-andreas-the-definitive-edition/guide/game-basics/introduction/ps4-ps5-controls'], ['MagicGameWorld: the PC keys of the Definitive Edition', 'https://www.magicgameworld.com/gta-san-andreas-definitive-edition-controls-guide-pc-xbox/']]}>
      <Section id="buttons" title="Every button" sub={v === 'de' ? 'These are the Modern buttons of the Definitive Edition.' : 'These are the buttons of 2004 and 2005, as the game came out.'}>
        <div className="aa-tools"><VersionSeg /><Seg label="Where you are" items={PLACES[v].map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="sa" groups={PLACES[v].find(p => p[0] === at)![1]} />
      </Section>
      <Section id="tips" title="Things the game says once">
        <ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul>
      </Section>
    </GtaGame>
  );
}
