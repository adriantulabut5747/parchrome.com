// Resources: every button of the game, drawn as the ones you picked.
import { Controller, Page, Section, type ControlGroup } from '~/sections/aaa';
import { CHECKED, ELD } from './data';
import './eld.css';

const SOURCES = [['Shacknews: controls', 'https://shacknews.com/article/128968/elden-ring-controls-and-pc-keybindings'], ['VULKK: controls', 'https://vulkk.com/2022/02/26/elden-ring-pc-and-console-controls-guide-and-lists/'], ['Game8: controls', 'https://game8.co/games/Elden-Ring/archives/351883']] as const;
const BUTTONS: ControlGroup[] = [
  ['Fight', [['Attack', 'R1', 'Left_Mouse'], ['Strong attack, hold to charge', 'R2', 'Shift+Left_Mouse'], ['Block', 'L1', 'Right_Mouse'], ['Skill of your weapon or shield', 'L2', 'Shift+Right_Mouse'], ['Lock on, or turn the camera', 'R3', 'Q'], ['Hold your right weapon in both hands', 'triangle+R1', 'E+Left_Mouse'], ['Hold your left weapon in both hands', 'triangle+L1', 'E+Right_Mouse']]],
  ['Move', [['Roll, or hold to run', 'circle', 'Space'], ['Jump', 'cross', 'F'], ['Crouch', 'L3', 'X'], ['Get off your horse', 'L3', 'X']]],
  ['Items and spells', [['Drink or use the item', 'square', 'R'], ['Next item', 'down', 'Down'], ['Next spell', 'up', 'Up'], ['Change your right hand', 'right', 'Right'], ['Change your left hand', 'left', 'Left'], ['Use a pouch slot', 'triangle+up', 'E+Up']]],
  ['World and menus', [['Talk, open, pick up', 'triangle', 'E'], ['Map', 'touchpad', 'G'], ['Menu', 'options', 'Esc']]],
];
export const Controls = () => (
  <Page game={ELD} className="eld-page" checked={CHECKED} title="Controls" art="/aaa/elden-ring/photos/sun-leap.webp" intro="Pick your buttons at the top. Every key on the page changes to yours." sources={SOURCES} noSpoilers>
    <Section id="buttons" title="Every button" sub="These are the ones the game starts with. If you changed them, look in System, Button Settings.">
      <Controller game="eld" groups={BUTTONS} />
    </Section>
  </Page>
);
