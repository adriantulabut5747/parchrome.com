// Controls: every button for Naoe, for Yasuke and on a horse, then the moves the game says once.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { AcPage } from '../core';
import '../valhalla/resources.css';

const MOVE: ControlGroup = ['Move', [['Sprint', 'L3', 'Shift'], ['Climb, jump up, swim up', 'cross', 'Space'], ['Climb down, drop, dive', 'circle', 'Ctrl'], ['Crouch', 'square', 'C']]];
const HEAL = ['Heal', 'up', 'H'] as const, SWAP = ['Change weapon', 'right', 'R'] as const, LOCK = ['Look at one enemy', 'R3', 'Middle_Mouse'] as const, MAP = ['World map', 'touchpad', 'M'] as const, TALK = ['Open, take, talk', 'triangle', 'E'] as const, BAG = ['Inventory', 'options', 'I'] as const;
const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['Naoe', [
    MOVE,
    ['Stay hidden', [['Lie down (hold)', 'square', 'C'], ['Eagle Vision (hold)', 'R3', 'V'], ['Grappling hook', 'L1', 'Q'], ['Assassinate', 'R1', 'F'], ['Aim a tool', 'L2', 'Right_Mouse']]],
    ['Fight', [['Light attack (hold for posture)', 'R1', 'Left_Mouse'], ['Heavy attack', 'R2', 'Shift+Left_Mouse'], ['Deflect', 'L1', 'Q'], ['Dodge', 'circle', 'Alt'], LOCK]],
    ['Useful', [HEAL, SWAP, TALK, MAP, BAG, ['Show the way (hold)', 'left', 'Tab']]],
  ]],
  ['Yasuke', [
    MOVE,
    ['Fight', [['Light attack (hold for posture)', 'R1', 'Left_Mouse'], ['Heavy attack', 'R2', 'Shift+Left_Mouse'], ['Parry (hold to block)', 'L1', 'Q'], ['Dodge', 'circle', 'Alt'], LOCK]],
    ['Bow and teppo', [['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'L2+R2', 'Right_Mouse+Left_Mouse'], ['Pick arrows or bullets', 'L2+right', 'Right_Mouse+1']]],
    ['Useful', [HEAL, SWAP, TALK, MAP, BAG, ['Show the way (hold)', 'left', 'Tab']]],
  ]],
  ['On a horse', [
    ['Ride', [['Call it (hold)', 'down', 'X'], ['Gallop', 'L3', 'Shift'], ['Get off (hold)', 'circle', 'C'], ['Show the way (hold)', 'left', 'Tab'], MAP]],
  ]],
];
const KEYS: readonly (readonly [string, readonly (readonly [string, string])[]])[] = [
  ['Menus', [['I', 'Inventory'], ['M', 'World map'], ['O', 'Objectives'], ['Y', 'Mastery, your skills'], ['P', 'Codex']]],
  ['Abilities', [['1', 'The hero’s own ability'], ['2 and 3', 'Abilities of the weapon'], ['5 and 6', 'Call an ally'], ['1 to 4', 'Pick a tool or arrow, while you aim']]],
  ['On the way', [['Z', 'Walk or ride on by itself'], ['Ctrl', 'Climb down, dive'], ['X', 'Whistle'], ['Tab', 'What can I do here?']]],
  ['The screen', [['`', 'Hide everything on the screen'], ['L', 'Skip time, with the Nando at level 2 (hold)'], ['H', 'Change season, on the map'], ['Esc', 'Pause']]],
];
const TIPS = [
  ['Lie down where the shadows are thin', 'Hold the crouch button. You fit under floors, and Naoe can roll to the side while she lies down.'],
  ['Red glow: dodge it', 'You can’t block or deflect that attack. The same goes for arrows and bullets when you play Naoe.'],
  ['Blue glow: deflect all of it', 'It is a row of hits. Deflect every one, and only then strike back.'],
  ['Orange glow: hit now', 'The enemy is vulnerable. You get this with a deflect or a dodge at the last moment.'],
  ['Hold the attack to break a guard', 'A tap bounces off someone who blocks. Hold light or heavy, wait for the right moment and let go.'],
  ['Let your horse find the way', 'Put a marker on the map and turn on Pathfinder. The horse then follows the road by itself.'],
] as const;

export function ControlsPage() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <AcPage game="shadows" checked="2026-12-30" title="Controls" art="controls" at="50% 45%" noSpoilers intro="Every button for Naoe and for Yasuke, for a controller and for a keyboard."
      sources={[['Prima Games, all controls', 'https://primagames.com/tips/assassins-creed-shadows-complete-controls-for-pc-controller'], ['Game8, list of controls', 'https://game8.co/games/Assassins-Creed-Shadows/archives/504850'], ['Gamer Guides, how fights work', 'https://www.gamerguides.com/assassins-creed-shadows/guide/getting-started/gameplay/combat-mechanics-in-assassins-creed-shadows'], ['VideoGamer, parry and deflect', 'https://www.videogamer.com/guides/assassins-creed-shadows-parry-deflect'], ['Shacknews, breaking a guard', 'https://shacknews.com/article/143384/how-to-guard-break-assassins-creed-shadows'], ['Ubisoft, updates 1.0.2 and 1.1.1', 'https://store.steampowered.com/news/app/3159330']]}>
      <Section id="buttons" title="Every button" sub="Pick your buttons at the top. Every key on the page changes to yours.">
        <div className="aa-tools"><Seg label="Who you play" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="acs" groups={PLACES.find(p => p[0] === at)![1]} />
        <p className="aa-note">These are the ones the game starts with. You can change them in the settings.</p>
      </Section>
      <Section id="keys" title="More keys on a keyboard">
        <div className="va-keys">{KEYS.map(([name, list]) => <div key={name}><h3>{name}</h3><dl>{list.map(([k, what]) => <div key={k}><dt>{k}</dt><dd>{what}</dd></div>)}</dl></div>)}</div>
      </Section>
      <Section id="tips" title="Things the game says once"><ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul></Section>
    </AcPage>
  );
}
