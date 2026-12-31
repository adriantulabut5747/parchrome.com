// Save files: saves other players made for Shadows, and how to put one in. A save is tied to one Ubisoft account, so it has to be converted.
import { Fold, SaveFiles, to, type SaveShelf } from '~/sections/aaa';
import { AcPage } from '../core';

const TOOL = 'https://github.com/linuslin0/ACST/releases', HOME = 'C:\\Program Files (x86)\\Ubisoft\\Ubisoft Game Launcher\\savegames';
const nexus = (id: number) => 'https://www.nexusmods.com/assassinscreedshadows/mods/' + id;
const KINDS: SaveShelf[] = [
  { title: 'The first hours', line: 'Skip the start, or get around faster from day one.', pic: 'acs-in-start', at: 35, files: [
    { name: 'The whole map open', pic: 'acs-open-map', x: 62, spot: 'Hideout just opened', short: 'Every viewpoint and kakurega, and nothing else done.', progress: 'You have just spoken to Tomiko and the hideout is open. Every viewpoint, every kakurega and every question mark on the map is found, and you have 19 skill points from it.', by: 'thunderlasso', href: nexus(177), when: 'Jan 2026', downloads: '2,100' },
    { name: 'After An Eye for an Eye', pic: 'acs-eye', x: 50, spot: 'Act 1', short: 'For people who want to earn the rest themselves.', progress: 'Right after the main quest An Eye for an Eye, early in the game.', by: 'itslydiabxtch', href: nexus(57), when: 'Mar 2025', downloads: '970' },
    { name: 'All skills and full bags', pic: 'acs-pain', x: 45, spot: 'Act 1', short: 'Fast travel points open, the story untouched.', progress: 'Early in the story, at the quest Pain and Promises. All fast travel points are open, all skills are learned and most materials are full.', by: 'tannerubi', href: nexus(77), when: 'Apr 2025', downloads: '2,500', note: 'It was changed with a cheat tool, and it was made with version 1.0.1.' },
  ] },
  { title: 'The story is done', line: 'To explore, or to start again with your gear.', pic: 'acs-in-story', at: 25, files: [
    { name: 'Story done', pic: 'acs-story', x: 55, spot: 'After the end', short: 'The main story is over, and the rest is yours.', progress: 'The main story is done. Its page doesn’t say what else is.', by: 'bwong1006491', href: nexus(38), when: 'Mar 2025', downloads: '7,600' },
    { name: 'New Game Plus, story done', pic: 'acs-second', x: 60, spot: 'After the end', short: 'A second run through the main story, few side quests.', progress: 'The main story of a New Game Plus run is done. Its maker hardly did any side quests.', by: 'RedDead0001', href: nexus(153), when: 'Sep 2025', downloads: '1,500' },
    { name: 'Knowledge rank 10', pic: 'acs-rank', x: 30, spot: 'After the end', short: 'You get two achievements when you load it.', progress: 'Knowledge rank 10. Its maker says you get the achievement for it, and Worth Its Wait for finishing New Game Plus.', by: 'ZENITHFLIX', href: nexus(161), when: 'Sep 2025', downloads: '1,700' },
  ] },
  { title: 'Everything done', line: 'To try things out, or to go straight to Awaji.', pic: 'acs-in-done', at: 40, files: [
    { name: '100%, with the golden katanas', pic: 'acs-gold', x: 35, spot: 'All done', short: 'The one most people take, Awaji included.', progress: 'Level 100, knowledge rank 10, every legendary piece, the whole hideout and Claws of Awaji at 100%. The golden katanas of New Game Plus are yours. The Dead by Daylight quest is left open.', by: 'altair720230', href: nexus(165), when: 'Oct 2025', downloads: '12,000', note: 'Its maker owns items from the shop. You won’t see those without buying them.' },
    { name: '100% of the main game', pic: 'acs-hundred', x: 85, spot: 'Story done', short: 'Every target, place and piece of gear.', progress: 'Both stories, all targets, viewpoints and activities, every legendary piece and the whole hideout.', by: 'lepix66', href: nexus(54), when: 'Mar 2025', downloads: '11,000', note: 'The gear was changed with a cheat tool. Its maker says to leave the chest with Loyal Traveler in Kii closed, because it can break the save.' },
    { name: 'Ready for Claws of Awaji', pic: 'acs-awaji', x: 50, spot: 'Before Awaji', short: 'All gear at its best, the expansion untouched.', progress: 'Level 100, knowledge rank 10, all legendary gear at the highest level and the whole hideout. The expansion is not started.', by: 'BrokenMoon829', href: nexus(164), when: 'Sep 2025', downloads: '5,900', pick: 'The first file. In the optional one Awaji is done too.' },
  ] },
];
export const SaveFilesPage = () => (
  <AcPage game="shadows" checked="2026-12-30" title="Save files" art="save-files" at="50% 45%" noButtons noSpoilers intro="Start where you want, with a save another player made. PC only."
    sources={[['ACSaveTool, by Linus L.', 'https://github.com/linuslin0/ACST'], ['Prima Games: where the saves are', 'https://primagames.com/?p=308671'], ['Nexus Mods: the page of each save', 'https://www.nexusmods.com/assassinscreedshadows'], ['Pictures: Ubisoft, and the pages of the saves', 'https://store.steampowered.com/app/3159330/']]}>
    <SaveFiles kinds={KINDS} places={[{ path: HOME }]} own="copy the folder with the long name" risk="Turn off cloud saves before you swap a file. If they stay on, Ubisoft can put your old save back over it." check={['100% checklist', 'checklist']}
      steps={[
        ['Close the game and copy your saves', 'Copy the folder with the long name to a safe place. The name is your account.'],
        ['Make the save yours', 'A save opens only for the account that made it. Open it in ACSaveTool, a free program. Tick Detect, press the three dots and show it one of your own saves. Then press Convert.'],
        ['Give it a free number', 'Look at the numbers of your own saves and take one that none of them has, so nothing gets lost.'],
        ['Turn off cloud saves', 'You find the switch in the settings of Ubisoft Connect.'],
        ['Copy it to your saves', 'Open the folder with the long name, then 8006. On Steam it is 1081.'],
        ['Load it in the game', 'Once it works you can turn cloud saves on again.'],
      ]}>
      <Fold title="Where do I get ACSaveTool?">From its maker, <a className="aa-in" {...to(TOOL)}>on GitHub</a>. Take the newest version.</Fold>
      <Fold title="The save isn’t in the list">Look at three things. It must be converted with one of your own saves, it must be in the right folder (8006, or 1081 on Steam), and it needs a number that no other save has.</Fold>
      <Fold title="My old saves came back">That was the cloud. Close the game, turn off cloud saves in Ubisoft Connect, copy the file in again, and start.</Fold>
      <Fold title="You play on a console">A console doesn’t let you put in a file. Your own saves can move, though: they are in Ubisoft’s cloud, so sign in with the same account.</Fold>
    </SaveFiles>
  </AcPage>
);
