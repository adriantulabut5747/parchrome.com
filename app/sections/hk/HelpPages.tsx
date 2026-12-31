// Fix my game, Can I...? and Controls: the shared parts with this section's words (answers.ts).
import { Controller, Section, type ControlGroup } from '~/sections/aaa';
import { Can } from '~/sections/ac/Can';
import { Fixer } from '~/sections/ac/Fixer';
import type { Which } from './data';
import { CAN_SOURCES, FIXES, FIX_SOURCES, HELP, pic, TOPICS } from './answers';
import { Art, HkPage, useWhich } from './HkPage';

const DAY = '2026-12-30';
export const Fix = () => (
  <HkPage title="Fix my game" intro="Pick what is wrong and do one step at a time. Try the game after each one. For both games, on PC and on consoles." sources={FIX_SOURCES} checked={DAY} noButtons noSpoilers>
    <Section id="problem" title="What is wrong?"><Fixer fixes={FIXES} pic={pic} help={['Team Cherry’s help', HELP]} last="Write to Team Cherry. Their help page has a form for bug reports. Say what you play on and what you tried." /></Section>
  </HkPage>
);

export function CanI() {
  const tabs = useWhich(), [which] = tabs;
  return <HkPage tabs={tabs} title="Can I...?" intro="What everyone asks, with a yes or a no. Answers about the story stay covered until you want them." sources={CAN_SOURCES} checked={DAY} noButtons><Can key={which} topics={TOPICS[which]} pic={pic} /></HkPage>;
}

const GROUPS: Record<Which, readonly ControlGroup[]> = {
  hk: [
    ['Move', [['Jump', 'cross', 'Z'], ['Dash', 'R2', 'C'], ['Crystal Heart (hold)', 'L2', 'S'], ['Walk', 'ls', 'Left Right']]],
    ['Fight', [['Attack', 'square', 'X'], ['Nail art (hold, let go)', 'square', 'X'], ['Heal (hold)', 'circle', 'A'], ['Spell (tap)', 'circle', 'A'], ['Quick spell', 'R1', 'F']]],
    ['The rest', [['Dream Nail (hold)', 'triangle', 'D'], ['Map (hold)', 'L1', 'Tab'], ['Inventory and charms', 'touchpad', 'I'], ['Pause', 'options', 'Esc']]],
  ],
  ss: [
    ['Move', [['Jump', 'cross', 'Z'], ['Dash (hold to sprint)', 'R2', 'C'], ['Clawline', 'L2', 'S'], ['Walk', 'ls', 'Left Right']]],
    ['Fight', [['Attack', 'square', 'X'], ['Bind, to heal', 'circle', 'A'], ['Silk skill', 'R1', 'F'], ['Red tool', 'up+R1', 'Up+F'], ['Second red tool', 'down+R1', 'Down+F']]],
    ['The rest', [['Needolin (hold)', 'triangle', 'D'], ['Map (hold)', 'L1', 'Tab'], ['Inventory', 'touchpad', 'I'], ['Pause', 'options', 'Esc']]],
  ],
};
/** Moves that are easy to miss: the game says them once, or never. */
const MOVES: Record<Which, readonly (readonly [art: string, name: string, how: string])[]> = {
  hk: [
    ['dive', 'Choose your spell', 'Tap the spell button alone for the shot, with down for the dive, with up for the scream.'],
    ['claw', 'Bounce on things', 'In the air, hold down and attack. You bounce off enemies, spikes and saws.'],
    ['great-slash', 'Pick your nail art', 'Let go standing still for Great Slash, during a dash for Dash Slash, and with up or down for Cyclone Slash.'],
    ['charm-7', 'Heal in small steps', 'Let go of the button to stop. Each mask you finished stays, and you lose no more soul.'],
    ['heart', 'Fly farther', 'Hold Crystal Heart until it glows, then let go. Press jump to stop. It works from a wall too.'],
    ['dream-nail', 'Read minds', 'Hit anyone with the Dream Nail. You see what they think, and enemies give soul.'],
  ],
  ss: [
    ['ss-dash', 'Sprint and leap', 'Keep the dash button down to sprint. Jump out of it to go farther, or attack for a stab.'],
    ['ss-cling', 'Bounce on things', 'In the air, hold down and attack. With your first crest Hornet dives at an angle. Other crests hit straight down.'],
    ['ss-drift', 'Glide', 'Jump, then press and hold jump again in the air. Warm air lifts you.'],
    ['ss-silkspear', 'Heal on the move', 'You can Bind in the air. It takes a full nine silk and gives three masks at once.'],
    ['ss-needolin', 'Ask people for songs', 'Play near anyone. Many sing back, and some doors only open that way.'],
    ['ss-clawline', 'Pull yourself to enemies', 'Clawline catches rings and enemies. You bounce off and can attack again.'],
  ],
};
const CONTROL_SOURCES = [['Prima Games: Silksong controls', 'https://primagames.com/tips/hollow-knight-silksong-complete-controls'], ['Gamer Blurb: Silksong controls', 'https://gamerblurb.com/articles/hollow-knight-silksong-controls-for-pc-and-controller'], ['Magic Game World: Hollow Knight controls', 'https://www.magicgameworld.com/hollow-knight-controls-guide-pc-and-xbox/']] as const;
export function ControlsPage() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} title="Controls" intro="Every button, on your own controller or keyboard, and the moves the game says only once." sources={CONTROL_SOURCES} checked={DAY} noSpoilers>
      <Section id="buttons" title="Your buttons" sub="As the game sets them. You can change all of them in its options."><Controller key={which} game={which} groups={GROUPS[which]} /></Section>
      <Section id="moves" title="Moves that are easy to miss"><ul className="hk-cards" key={which}>{MOVES[which].map(([art, name, how]) => <li key={name} className="aa-box"><span className="hk-face"><Art id={art} /></span><div><h3>{name}</h3><p>{how}</p></div></li>)}</ul></Section>
    </HkPage>
  );
}
