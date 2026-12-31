import { to } from '~/sections/aaa';
import type { Fix } from '../../ac/Fixer';
import { COMMON as C, FixPage, NIXXES, nixxes, saving, start, step } from '../FixPage';

const FIXES: Fix[] = [
  C.crash, C.update, C.memory, C.stutter, C.slow,
  start('It needs one with AVX and F16C. Most processors since 2012 have both.'), saving('%USERPROFILE%\\Documents\\Horizon Forbidden West Complete Edition'),
  { id: 'stuck', name: 'I am stuck in a quest', when: 'A door stays shut, or somebody stopped walking.', steps: [step('Go back to the last checkpoint', 'Open the pause menu and pick Restart from Last Checkpoint.'), step('Load an older save', 'The game saves by itself at every big step. Pick one from before the trouble.'), step('The Wound in the Sand: be quick at the valve', 'It runs on a timer. Pull the lever, then turn the valve right away. If that fails, load a save from before you went into the room.'), step('Jetakka doesn’t move? Load a save from before the quest', 'He is in the same quest, The Wound in the Sand.')] },
  C.sound, C.pad,
  { id: 'deck', name: 'Steam Deck', when: 'It runs at about 30 frames, on low settings.', steps: [step('Set everything low', 'Valve calls the game Playable, not Verified: on its default settings it isn’t fast enough. Best Settings has the list for the Deck.'), step('Hold it at 30 frames', 'Press the button with the three dots and set the frame limit to 30.'), step('Buttons in the wrong place? Update the game', 'Patch 1.5.80 repaired them for the Nintendo Button Layout.')] },
];
export const FixMyGame = () => (
  <FixPage game="forbidden-west" art={8} at="50% 40%" fixes={FIXES} pics={{ crash: 8, update: 1, memory: 3, stutter: 2, slow: 7, start: 6, save: 5, stuck: 5, sound: 4, pad: 3, deck: 2 }}
    sources={[...NIXXES, nixxes('I am stuck', 48738441890579), nixxes('The Wound in the Sand', 48738459059731), nixxes('processors', 48738373841043)]}>
    At a locked door? The code is in <a {...to('/horizon/forbidden-west/door-codes')}>Door Codes</a>. Too slow? Copy a list from <a {...to('/horizon/forbidden-west/best-settings')}>Best Settings</a>.
  </FixPage>
);
