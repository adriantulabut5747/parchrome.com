import { Controls, type GuidePart } from '~/sections/aaa';
import { GtaGuide } from '../GtaPage';
import { P, Pts } from './bits';

const PARTS: GuidePart[] = [
  { id: 'hidden', title: 'The ones people miss', body: <><Controls rows={[
    ['Special ability', 'L3+R3', 'Caps_Lock'], ['Throw a grenade while you aim', 'L2+left', 'G'], ['Set off sticky bombs', 'left', 'G'], ['Combat roll', 'L2+square', 'Right_Mouse+Space'], ['Duck in a car', 'cross', 'X'], ['Look behind you', 'R3', 'C'],
    ['Open or close the roof, standing still (hold)', 'right', 'H'], ['Call a taxi', 'right', 'E'], ['Film camera in a car', 'circle', 'R'], ['Change the view, first person too', 'touchpad', 'V'],
  ]} /></> },
  { id: 'foot', title: 'On foot', body: <Controls rows={[
    ['Run (tap to sprint)', 'cross', 'Shift'], ['Jump or climb', 'square', 'Space'], ['Take cover', 'R1', 'Q'], ['Sneak', 'L3', 'Ctrl'], ['Get in a car', 'triangle', 'F'], ['Reload or hit', 'circle', 'R'], ['Weapon wheel (hold)', 'L1', 'Tab'], ['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'R2', 'Left_Mouse'],
    ['Change character (hold)', 'down', 'Alt'], ['Phone', 'up', '↑'],
  ]} /> },
  { id: 'car', title: 'In a car', body: <Controls rows={[
    ['Gas', 'R2', 'W'], ['Brake and reverse', 'L2', 'S'], ['Handbrake', 'R1', 'Space'], ['Horn or siren', 'L3', 'E'], ['Lights', 'right', 'H'], ['Radio (hold for the wheel)', 'left', 'Q'], ['Aim out of the window', 'L1', 'Right_Mouse'], ['Shoot out of the window', 'L1+R1', 'Left_Mouse'],
  ]} /> },
  { id: 'air', title: 'In the air', body: <Controls rows={[
    ['Up, or more speed', 'R2', 'W'], ['Down, or less speed', 'L2', 'S'], ['Turn left', 'L1', 'A'], ['Turn right', 'R1', 'D'], ['Nose down and up', 'LS', 'Num_8 Num_5'], ['Roll', 'LS', 'Num_4 Num_6'], ['Landing gear', 'L3', 'G'],
  ]} /> },
  { id: 'menus', title: 'Menus that save time', body: <Pts>
    <P i="pin"><b>Set your own marker:</b> open the map and press the button on any place. The yellow or purple line shows the way.</P>
    <P i="limo"><b>Skip a taxi ride,</b> and skip most of a drive with a friend by calling a taxi for both of you.</P>
    <P i="missions"><b>Replay a mission</b> from the pause menu, under Game. You keep the better medal.</P>
    <P i="save-files"><b>Quicksave</b> from the phone, on the PC, PS4, PS5 and Xbox One versions and newer.</P>
  </Pts> },
];
export const Shortcuts = () => (
  <GtaGuide pic="shortcuts" at="50% 50%" title="Shortcuts and controls" intro="Pick your buttons at the top. Every key on the page changes to yours." parts={PARTS}
    sources={[['StrategyWiki: controls', 'https://strategywiki.org/wiki/Grand_Theft_Auto_V/Controls'], ['GTA Wiki: controls', 'https://www.gta.wiki/w/Controls_for_GTA_V'], ['GTA BOOM: PC keys', 'https://www.gtaboom.com/gta-5-pc-keyboard-controls-guide/']]} />
);
