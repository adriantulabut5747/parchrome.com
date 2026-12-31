// Controls: the whole pad and keyboard for the place you are in, then the moves the game says once.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { AcPage } from '../core';
import '../valhalla/resources.css';

const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['On foot', [
    ['Move', [['Climb up, jump', 'cross', 'Shift'], ['Climb down, crouch', 'circle', 'C'], ['Dodge (hold to roll)', 'square', 'Space'], ['Call your horse (hold)', 'down', 'X']]],
    ['Look and find', [['Send Ikaros', 'up', 'V'], ['See what is near (hold)', 'up', 'V'], ['Open, take, talk', 'triangle', 'E'], ['Map', 'touchpad', 'M']]],
    ['Useful', [['Pass the time (hold)', 'touchpad', 'M'], ['Torch (hold)', 'right', 'T'], ['Pause', 'options', 'Esc'], ['Photo mode', 'L3+R3', 'F3']]],
  ]],
  ['In a fight', [
    ['Hit', [['Light attack', 'R1', 'Left_Mouse'], ['Heavy attack', 'R2', 'Shift+Left_Mouse'], ['Assassinate', 'triangle', 'F'], ['Parry', 'L1+R1', 'Q']]],
    ['Bow and powers', [['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'L2+R2', 'Right_Mouse+Left_Mouse'], ['Powers (hold, then pick one)', 'L1', '1'], ['Bow powers (hold, then pick one)', 'L2', 'Right_Mouse+1']]],
    ['Change', [['Your other weapon', 'right', 'T'], ['Other arrows', 'left', 'G'], ['Look at one enemy', 'R3', 'Middle_Mouse'], ['Dodge (hold to roll)', 'square', 'Space']]],
  ]],
  ['On the ship', [
    ['Sail', [['Row faster', 'cross', 'W'], ['Slow down, go back', 'circle', 'S'], ['Travel speed', 'square', 'Space'], ['Take or leave the wheel', 'triangle', 'E']]],
    ['Fight', [['Aim', 'L2', 'Right_Mouse'], ['Shoot arrows and javelins', 'L2+R2', 'Right_Mouse+Left_Mouse'], ['Fire', 'R1', 'R'], ['Crew takes cover (hold)', 'L1', 'Q']]],
    ['Crew', [['Another song', 'right', 'X'], ['Stop the song', 'left'], ['Send Ikaros', 'up', 'V'], ['Map', 'touchpad', 'M']]],
  ]],
];
const KEYS: readonly (readonly [string, readonly (readonly [string, string])[]])[] = [
  ['Menus and saves', [['I', 'Inventory'], ['U', 'Abilities'], ['Tab', 'Quests'], ['O', 'Mercenaries'], ['P', 'Cultists'], ['Y', 'The ship'], ['F5', 'Quick save'], ['F9', 'Quick load']]],
  ['On the way', [['Z', 'Walk by yourself, or let the horse follow the road'], ['Ctrl', 'Walk slowly'], ['C', 'Get off the horse'], ['X', 'Whistle'], ['F1', 'Frames per second']]],
  ['In a fight', [['R', 'Finish or stun an enemy'], ['1 to 4', 'Your four powers'], ['`', 'The other four powers'], ['Alt', 'The second action the game shows']]],
  ['Ikaros', [['V', 'Send him, and come back'], ['Space', 'Fly faster'], ['Right mouse', 'Hang still in the air'], ['Left mouse', 'Mark an enemy'], ['F', 'Attack someone'], ['Shift', 'Hide the signs']]],
];
const TIPS = [
  ['Red light means dodge', 'You can’t parry an attack that glows red. Step or roll away from it.'],
  ['Ikaros marks enemies for you', 'Send him over a camp before you go in. Marked enemies stay on your screen, also behind walls.'],
  ['Spartan Kick stands in for a finish', 'Kick someone off a roof or a cliff. The fall does the rest, also with an enemy far above your level.'],
  ['Ram a ship in its middle', 'Row fast and hit the side. Most small ships break in two.'],
  ['Eight powers, four at a time', 'A second set of four opens later in the game. One key on the keyboard switches between them.'],
  ['Knock out, don’t kill', 'Sneak up and use the second action, or fight with bare hands. A strong enemy you knock out can join your ship.'],
] as const;

export function ControlsPage() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Controls" art="controls" at="50% 45%" noSpoilers intro="Every button, for a controller and for a keyboard."
      sources={[['Gosunoob', 'https://www.gosunoob.com/assassins-creed-odyssey/controls-list-basic-naval-mount-abilities/'], ['Gamepressure', 'https://www.gamepressure.com/assassins-creed-odyssey/controls/zcb60d'], ['Shacknews', 'https://www.shacknews.com/article/107665/pc-controls-and-key-bindings-in-assassins-creed-odyssey'], ['Ubisoft: starter tips', 'https://news.ubisoft.com/en-us/article/1miYEegFcfTCZk8jmWY4m9/assassins-creed-odyssey-starter-tips-and-guide']]}>
      <Section id="buttons" title="Every button" sub="Pick your buttons at the top. Every key on the page changes to yours.">
        <div className="aa-tools"><Seg label="Where you are" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="aco" groups={PLACES.find(p => p[0] === at)![1]} />
        <p className="aa-note">These are the ones the game starts with. You can change them in the settings.</p>
      </Section>
      <Section id="keys" title="More keys on a keyboard">
        <div className="va-keys">{KEYS.map(([name, list]) => <div key={name}><h3>{name}</h3><dl>{list.map(([k, what]) => <div key={k}><dt>{k}</dt><dd>{what}</dd></div>)}</dl></div>)}</div>
      </Section>
      <Section id="tips" title="Things the game says once"><ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul></Section>
    </AcPage>
  );
}
