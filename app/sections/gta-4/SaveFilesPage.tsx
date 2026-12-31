// Save files: where GTA IV keeps its saves, how to swap one in, and saves other players made. Read on their own pages, never played.
import { Fold, SaveFiles, type SaveShelf } from '~/sections/aaa';
import { GtaGame } from '../gta/GtaGame';

const nexus = (id: number) => 'https://www.nexusmods.com/gta4/mods/' + id;
const SOURCES = [['Nexus Mods: saves for GTA IV', 'https://www.nexusmods.com/games/gta4/mods?tag=Saved+games'], ['LibertyCity: saves for GTA IV', 'https://libertycity.net/files/gta-4/'], ['GamePressure: a save with all missions done, and where it goes', 'https://www.gamepressure.com/download/grand-theft-auto-iv-100-save-mod/z11456a'], ['Pictures: Grand Theft Wiki (CC BY-SA 3.0, cropped). The game belongs to Rockstar Games', 'https://www.grandtheftwiki.com/Missions_in_GTA_IV']] as const;
const KINDS: SaveShelf[] = [
  { title: 'Everything done', line: 'The whole city is open, and nothing is left to do.', pic: 'iv-in-done', at: 45, files: [
    { name: 'All three stories at 100%', pic: 'iv-all-three', x: 45, spot: '100%', short: 'Niko, Johnny and Luis, each one finished.', progress: '100% in the main game and in both episodes, The Lost and Damned and The Ballad of Gay Tony.', by: 'kovac00', href: nexus(440), when: 'Sep 2024', downloads: '35,000', note: 'For the Complete Edition.' },
    { name: 'All missions won', pic: 'iv-all-missions', x: 75, spot: 'Story done', short: 'Every mission is behind you.', progress: 'All missions are completed. Its page says no more than that.', by: 'MAGUISRA', href: 'https://www.gamepressure.com/download/grand-theft-auto-iv-100-save-mod/z11456a', when: 'Jan 2023', downloads: '30,000' },
    { name: '100% with a few extras', pic: 'iv-extras', x: 50, spot: '100%', short: 'The newest one, from this December.', progress: '100%, with what its maker calls bonuses. The page doesn’t say what they are.', by: 'Alparslan Erdal', href: 'https://libertycity.net/files/gta-4/249602-100-save-game-with-bonuses.html', when: 'Dec 2026', downloads: '200' },
  ] },
  { title: 'Start somewhere else', line: 'A head start, or only the last mission.', pic: 'iv-in-start', at: 50, files: [
    { name: 'A start and a 100% in one', pic: 'iv-starter', x: 50, spot: 'Start and 100%', short: 'Two saves: one full starter, one finished.', progress: 'Two saves. One is a “full starter”, the other one is at 100%.', by: 'Alexkander', href: nexus(244), when: 'Dec 2022', note: 'Its page says version 1.2.0.32. The game is newer today, so try it before you count on it.' },
    { name: 'The last mission of Gay Tony', pic: 'iv-gay-tony', x: 40, spot: 'Last mission', short: 'Luis has $76,887 and one mission to go.', progress: 'The Ballad of Gay Tony, right before its last mission. Everything before it is done, and Luis has $76,887 for guns.', by: 'Sweetghy', href: 'https://libertycity.net/files/gta-4/213855-before-the-final-mission-tbogt.html', when: 'Sep 2024', downloads: '400' },
  ] },
];
export const SaveFilesPage = () => (
  <GtaGame game="gta-4" pic="save-files" at="30% 70%" title="Save files" intro="Start where you want, with a save another player made. PC only." sources={SOURCES} noButtons noSpoilers>
    <SaveFiles kinds={KINDS} own="copy the folder that opens" check={['100% tracker', 'tracker']} risk="A save from another version can crash the game or not load at all. When that happens, put your own copy back."
      places={[{ path: '%USERPROFILE%\\Documents\\Rockstar Games\\GTA IV\\Profiles' }]}
      steps={[
        ['Close the game', 'Copy your whole Profiles folder to a safe place first. That copy is the only way back.'],
        ['Open the folder in it', 'Its name is your own Rockstar number, so it looks different on every PC. No folder there? Start the game and save once.'],
        ['Put the save in', 'Unpack the download first. A file with the same name takes the place of yours.'],
        ['Hold the left Shift key while the game starts', 'The Complete Edition goes straight into the last save. With Shift you get the menu, where you can load the new one.'],
      ]}>
      <Fold title="It says that loading failed">The save was made for another version, or it lies in the wrong folder. Look at the version on its page, and put your own copy back if nothing helps.</Fold>
      <Fold title="It crashes after loading">A save with a car from a mod does that when you don’t have the mod. Take another save.</Fold>
      <Fold title="On an Xbox or a PlayStation 3">These saves don’t work there. They are for a PC only.</Fold>
    </SaveFiles>
  </GtaGame>
);
