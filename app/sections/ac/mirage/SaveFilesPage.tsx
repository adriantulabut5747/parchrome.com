// Save files: saves other players made for Mirage, and how to put one in. A save is tied to one Ubisoft account, so it has to be converted.
import { Fold, SaveFiles, to, type SaveShelf } from '~/sections/aaa';
import { AcPage } from '../core';

const TOOL = 'https://github.com/linuslin0/ACST/releases', HOME = 'C:\\Program Files (x86)\\Ubisoft\\Ubisoft Game Launcher\\savegames';
const nexus = (id: number) => 'https://www.nexusmods.com/assassinscreedmirage/mods/' + id;
const KINDS: SaveShelf[] = [
  { title: 'The first day in Baghdad', line: 'Skip the opening and Alamut, and start in the city.', pic: 'acm-in-start', at: 45, files: [
    { name: 'After the opening', pic: 'acm-prolog', spot: 'Baghdad', short: 'The opening is done, nothing else is.', progress: 'The opening of the game is over. It is for a second run when you don’t want to see it again.', by: 'BL3CKde', href: nexus(6), when: 'Oct 2023', downloads: '1,800', note: 'It is from the first week of the game.' },
    { name: 'Just arrived in Harbiyah', pic: 'acm-first-day', spot: 'Harbiyah', short: 'The gear you start with, and an empty map.', progress: 'Basim has just arrived in Harbiyah with the gear the game gives him. Nothing in the city is done.', by: 'Rattus78', href: nexus(41), when: 'Oct 2023', downloads: '800' },
    { name: 'The start, with a full purse', pic: 'acm-rich', spot: 'Early', short: '1% done, and all the money you need.', progress: 'The game is at 1%, on the Assassin difficulty, with as much money as you can carry. Throwing knives and elixirs don’t run out.', by: 'lilnande', href: nexus(77), when: 'Mar 2024', downloads: '1,700', note: 'Its maker changed the numbers with a tool.' },
  ] },
  { title: 'Start again with everything', line: 'New Game+ with all gear, so you don’t have to finish the game first.', pic: 'acm-in-again', at: 40, files: [
    { name: 'New Game+ with every reward', pic: 'acm-ng-107', spot: 'New Game+', short: 'Rayhan’s outfit and the grey dyes too.', progress: 'A new run with everything unlocked, the rewards of Full Synchronization too: Rayhan’s outfit and the new dyes.', by: 'lavandina', href: nexus(78), when: 'Mar 2024', downloads: '11,000' },
    { name: '100%, ready for New Game+', pic: 'acm-ng-106', spot: 'All done', short: 'Everything is done. You press New Game+ yourself.', progress: 'The game at 100%, with about 19,000 dirhams. Open the main menu and start New Game+ from it.', by: 'Treviso', href: nexus(64), when: 'Dec 2023', downloads: '7,700' },
    { name: 'All collectibles from the start', pic: 'acm-collected', spot: 'Early', short: 'All that lies around is already yours.', progress: 'The story is at its beginning and all collectibles are already found.', by: 'pradume', href: nexus(56), when: 'Oct 2023', downloads: '2,600', note: 'Made before New Game+ was in the game. It has the extras of the Deluxe Edition, and you only keep those if you own it.' },
    { name: 'Grey dyes for every outfit', pic: 'acm-grey', spot: 'New Game+', short: 'The newest one, with no mission done yet.', progress: 'A New Game+ on version 1.1.1 with a grey dye for every outfit. No mission is done.', by: 'fahad11448', href: nexus(240), when: 'Jul 2026', downloads: '160' },
  ] },
  { title: 'Everything done', line: 'To look around, or to go straight to AlUla.', pic: 'acm-in-done', at: 35, files: [
    { name: 'The game and Valley of Memory', pic: 'acm-valley', spot: 'All done', short: 'Version 1.1.1, with AlUla done too.', progress: 'New Game+ is finished and Valley of Memory is done. The page has two more: one that finished Full Synchronization, and one where the expansion is still open.', by: 'GhostTR123', href: nexus(238), when: 'Jul 2026', downloads: '2,300', pick: 'New Game Plus DLC All Finished. For the expansion still to play, take 100 save file DLC incomplete.' },
    { name: 'The main game at 100%', pic: 'acm-most', spot: 'Story done', short: 'The one most people take.', progress: 'The main game at 100%, from before the expansion came out.', by: 'donaldusa666', href: nexus(50), when: 'Oct 2023', downloads: '12,000' },
    { name: 'All of the map', pic: 'acm-all-map', spot: 'Story done', short: 'Another one at 100%, from version 1.0.4.', progress: 'The main game at 100%, saved on version 1.0.4.', by: 'ARTA', href: nexus(44), when: 'Oct 2023', downloads: '3,000' },
  ] },
];
export const SaveFilesPage = () => (
  <AcPage game="mirage" checked="2026-12-30" title="Save files" art="save-files" at="50% 40%" noButtons noSpoilers intro="Start where you want, with a save another player made. PC only."
    sources={[['ACSaveTool, by Linus L.', 'https://github.com/linuslin0/ACST'], ['Ubisoft Help: saved games in Mirage', 'https://www.ubisoft.com/help/article/000105455'], ['Ubisoft Help: cloud saves', 'https://www.ubisoft.com/help/article/000063189'], ['DigiStatement: where the saves are', 'https://digistatement.com/assassins-creed-ac-mirage-save-file-location-where-is-it/'], ['Nexus Mods: the page of each save', 'https://www.nexusmods.com/assassinscreedmirage'], ['Pictures: the Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
    <SaveFiles kinds={KINDS} places={[{ path: HOME }]} own="copy the folder with the long name" risk="Turn off cloud saves before you swap a file. If they stay on, Ubisoft can put your old save back over it. We have not tried these saves ourselves." check={['100% checklist', 'checklist']}
      steps={[
        ['Close the game and copy your saves', 'Copy the folder with the long name to a safe place. The name is your account.'],
        ['Make the save yours', 'A save opens only for the account that made it. Open it in ACSaveTool, a free program, and pick Assassin’s Creed Mirage. Tick Detect, press the three dots and show it one of your own saves. Then press Convert.'],
        ['Give it a free number', 'Its name looks like ACMirage[ManualSave07].save. Look at the numbers of your own saves and take the next one, so nothing gets lost. There is room for 20.'],
        ['Turn off cloud saves', 'In Ubisoft Connect: your profile, Settings, General.'],
        ['Copy it to your saves', 'Open the folder with the long name, then 6100. On Steam it is 6101.'],
        ['Load it in the game', 'It stands in the list of saves. Once it works you can turn cloud saves on again.'],
      ]}>
      <Fold title="Where do I get ACSaveTool?">From its maker, <a className="aa-in" {...to(TOOL)}>on GitHub</a>. It needs Windows 10 or newer, and it keeps the save as it was in a folder named acst_backup.</Fold>
      <Fold title="The save isn’t in the list">Look at three things. It must be converted with one of your own saves, it must be in the right folder (6100, or 6101 on Steam), and it needs a number that no other save has.</Fold>
      <Fold title="My old saves came back">That was the cloud. Close the game, turn off cloud saves in Ubisoft Connect, copy the file in again, and start.</Fold>
      <Fold title="It is from an older version">The game updates an old save when you load it. An old one can’t have what came later, like the skills of update 1.1.0. If it doesn’t open at all, take a newer one.</Fold>
      <Fold title="You play on a console">A console doesn’t let you put in a file. Your own saves can move, though: they are in Ubisoft’s cloud, so sign in with the same account.</Fold>
    </SaveFiles>
  </AcPage>
);
