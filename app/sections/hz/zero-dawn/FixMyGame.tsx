import { to } from '~/sections/aaa';
import type { Fix } from '../../ac/Fixer';
import { COMMON as C, FixPage, NIXXES, nixxes, saving, start, step } from '../FixPage';

const FIXES: Fix[] = [
  C.crash, C.update,
  { id: 'import', name: 'My old save won’t load', when: 'The Remastered crashes when you import it, or doesn’t show it.', steps: [step('Update the Complete Edition', 'The Remastered can’t read saves from an old version of it.'), step('Load your save in the old game', 'Then save again, so it writes a new file. Close the game.'), step('Import the new one', 'In the Remastered choose Load, then the tab Imported Saves.')] },
  { id: 'travel', name: 'Aloy won’t move', when: 'After a fast travel in the Remastered.', steps: [step('Load your last save', 'It happens when you save and travel at the same moment.'), step('Don’t save right before you travel', 'The game saves by itself when you arrive.'), step('Want a save at both campfires? Wait', 'Let the first one finish, then travel.')] },
  C.memory, C.stutter, C.slow,
  start('Hold your PC against the list on the Discover page. A processor older than the smallest one there may not start the game.'), saving('%USERPROFILE%\\Documents\\Horizon Zero Dawn Remastered'),
  C.sound, C.pad,
  { id: 'deck', name: 'Steam Deck', when: 'The Remastered is Verified and holds 30 frames.', steps: [step('Start it once with internet', 'The first start needs it. After that you can play offline.'), step('Put Textures on Medium', 'Never on High. Best Settings has the whole list for the Deck.'), step('Hold it at 30 frames', 'Press the button with the three dots and set the frame limit to 30. Leave frame generation off.')] },
];
export const FixMyGame = () => (
  <FixPage game="zero-dawn" art={6} at="50% 40%" fixes={FIXES} pics={{ crash: 6, update: 3, import: 7, travel: 2, memory: 4, stutter: 5, slow: 8, start: 1, save: 7, sound: 3, pad: 4, deck: 2 }}
    sources={[...NIXXES, nixxes('the game crashes when I import a save', 49281617196435), nixxes('stuck after fast travel', 49281809997075)]}>
    These steps are for the Remastered. Moving a save on a Steam Deck is in <a {...to('/horizon/zero-dawn/save-files#help')}>Save Files</a>. Too slow? Copy a list from <a {...to('/horizon/zero-dawn/best-settings')}>Best Settings</a>.
  </FixPage>
);
