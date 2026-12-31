// Save files: saves other players made for Odyssey, and how to put one in. A save is tied to one Ubisoft account, so it has to be converted.
import { Fold, SaveFiles, to, type SaveShelf } from '~/sections/aaa';
import { AcPage } from '../core';

const TOOL = 'https://github.com/linuslin0/ACST/releases', HOME = 'C:\\Program Files (x86)\\Ubisoft\\Ubisoft Game Launcher\\savegames';
const nexus = (id: number) => 'https://www.nexusmods.com/assassinscreedodyssey/mods/' + id;
const KINDS: SaveShelf[] = [
  { title: 'Start with a head start', line: 'The story from its first hours, without the long climb to a good level.', pic: 'aco-in-start', at: 50, files: [
    { name: 'Kassandra, level 50', pic: 'aco-kass-50', spot: 'First hours', short: 'On the dock of Kephallonia, with most of the map done.', progress: 'You stand on the dock of Kephallonia, at the quest Learning the Ropes. All fast travel points are open, most places are cleared, all 60 stone riddles are found, and you have legendary gear and money. The main story and the big side quests are still to play.', by: 'longjohn119', href: nexus(217), when: 'Jun 2023', downloads: '4,500', note: 'It gives you more XP and money. You can turn that off in the inventory.' },
    { name: 'Alexios, level 45', pic: 'aco-alex-45', spot: 'First hours', short: 'The same start, with him.', progress: 'The same place and the same quest as with Kassandra, at level 45. The map is open, the riddles are found, and legendary gear is ready to wear.', by: 'longjohn119', href: nexus(208), when: 'Feb 2023', downloads: '4,200', note: 'It gives you more XP and money. You can turn that off in the inventory.' },
    { name: 'Only the quests are left', pic: 'aco-first-sail', spot: 'First hours', short: 'Level 45, just before you sail with Barnabas.', progress: 'Level 45, before the first trip with Barnabas. All small places on the map are done, but for those that need a quest.', by: 'avidemic', href: nexus(199), when: 'Oct 2022', downloads: '3,800' },
    { name: 'After Megaris, no expansions', pic: 'aco-megaris', spot: 'Megaris', short: 'For the plain game, with money to spend.', progress: 'Megaris is done and nothing after it. Most fast travel points near the big forts are open, no chest is touched, and you have as much money and material as the game allows.', by: 'CitizenSlayer', href: nexus(400), when: 'Mar 2026', downloads: '580', pick: 'It holds two saves. 7 is in Megaris, 8 is at the arena on Pephka.', note: 'Made without the expansions, so it fits when you don’t own them. Its maker filled up the money with a cheat tool.' },
  ] },
  { title: 'The map is done, the story isn’t', line: 'For players who want the quests and not the question marks.', pic: 'aco-in-open', at: 50, files: [
    { name: 'All places done, story early', pic: 'aco-all-places', spot: 'Chapter 7', short: 'Kassandra, level 99, at Memories Awoken.', progress: 'You are at the quest Memories Awoken. Every place on the map is done but for the fort on Lemnos and a few small ones. Level 99, all gear, all engravings and a full ship. Nikolaos lives.', by: 'Episcopicide', href: nexus(424), when: 'Jun 2026', downloads: '1,200' },
    { name: 'Five saves, from Kephallonia to the end', pic: 'aco-five', spot: 'Five points', short: 'Pick how much of the story is done.', progress: 'All gear and the whole map in each one. The first starts right after you leave Kephallonia. Then come one with every quest done, one after Legacy of the First Blade and one after The Fate of Atlantis.', by: 'hosamnasr', href: nexus(371), when: 'Dec 2025', downloads: '2,800', pick: 'All in one. Its maker’s page lists what is done in each number.' },
    { name: 'Half of everything', pic: 'aco-half', spot: 'Half way', short: 'Kassandra, level 52, with all legendary gear.', progress: 'About half of the story, the expansions and the map. Level 52, all legendary gear, nearly all engravings and a full ship.', by: 'Aluc4d', href: nexus(323), when: 'Mar 2025', downloads: '3,300', note: 'Its maker added items with an editor. You need every expansion.' },
  ] },
  { title: 'Everything done', line: 'To start New Game Plus, or to try any gear and any fight.', pic: 'aco-in-done', at: 45, files: [
    { name: 'Alexios at 100%', pic: 'aco-alex-100', spot: 'All done', short: 'The one most people take.', progress: 'Level 99 with every legendary item, all engravings, a full ship and both expansions finished. One chest in the Underworld is missing. New Game Plus is ready.', by: 'xVayden', href: nexus(187), when: 'Jul 2022', downloads: '38,000', note: 'Its maker added some items with an editor.' },
    { name: 'Played by hand to 100%', pic: 'aco-perfect', spot: 'All done', short: 'Every place, every chest and every quest, on all five maps.', progress: 'Every place found and every chest opened in Greece, Korfu and the three worlds of Atlantis, with every quest done. Its maker played it all. Ready for New Game Plus.', by: 'BlackElf123', href: nexus(222), when: 'Dec 2025', downloads: '24,000', note: 'You need every expansion.' },
    { name: 'Kassandra at 100%', pic: 'aco-kass-100', spot: 'All done', short: 'The same idea, with her.', progress: 'The story, the expansions and the map at 100%, all legendary items and engravings, and a full ship.', by: 'Aluc4d', href: nexus(370), when: 'Nov 2025', downloads: '3,500', note: 'Its maker added items with an editor. You need every expansion.' },
    { name: 'One save before each boss', pic: 'aco-bosses', spot: 'Nine fights', short: 'The Minotaur, the Sphinx, Medusa and the bosses of Atlantis.', progress: 'One file for each fight, right before it starts: the Minotaur, the Sphinx, Medusa and the big bosses of The Fate of Atlantis. You have every item of the game with you.', by: 'Aluc4d', href: nexus(379), when: 'Dec 2025', downloads: '1,000', pick: 'The file with the name of the boss.', note: 'The names of the files give away who you fight in Atlantis.' },
  ] },
];
export const SaveFilesPage = () => (
  <AcPage game="odyssey" checked="2026-12-30" title="Save files" art="save-files" at="50% 50%" noButtons noSpoilers intro="Start where you want, with a save another player made. PC only."
    sources={[['ACSaveTool, by Linus L.', 'https://github.com/linuslin0/ACST'], ['Nexus Mods: the page of each save', 'https://www.nexusmods.com/assassinscreedodyssey'], ['Steam forum: where the saves are', 'https://steamcommunity.com/app/812140/discussions/1/1639789306587373004'], ['Magic Game World: where the saves are', 'https://www.magicgameworld.com/save-game-locations-for-assassinss-creed-odyssey/'], ['Pictures: Ubisoft, from the Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
    <SaveFiles kinds={KINDS} places={[{ path: HOME }]} own="copy the folder with the long name" risk="Turn off cloud saves before you swap a file. If they stay on, Ubisoft can put your old save back over it." check={['100% checklist', 'checklist']}
      steps={[
        ['Close the game and copy your saves', 'Copy the folder with the long name to a safe place. The name is your account.'],
        ['Make the save yours', 'A save opens only for the account that made it. Open it in ACSaveTool, a free program, and pick Assassin’s Creed Odyssey. Tick Detect, press the button on the right and show it one of your own saves. Then press Convert.'],
        ['Give it a free number', 'Look at the numbers of your own saves and take one that is free, so nothing gets lost.'],
        ['Turn off cloud saves', 'You find the switch in the settings of Ubisoft Connect.'],
        ['Copy it to your saves', 'Open the folder with the long name, then 5059. On Steam it is 5092.'],
        ['Load it in the game', 'It stands under Load Game. Once it works you can turn cloud saves on again.'],
      ]}>
      <Fold title="Where do I get ACSaveTool?">From its maker, <a className="aa-in" {...to(TOOL)}>on GitHub</a>. It needs Windows 10 or newer, and it keeps the save as it was in a folder named acst_backup.</Fold>
      <Fold title="The save isn’t in the list">Look at three things. It must be converted with one of your own saves, it must be in the right folder (5059, or 5092 on Steam), and it needs a number that no other save has. No save of your own yet? Start a new game and save once.</Fold>
      <Fold title="My old saves came back">That was the cloud. Close the game, turn off cloud saves in Ubisoft Connect, copy the file in again, and start.</Fold>
      <Fold title="Some gear is missing">Gear from an expansion or from the shop needs that content on your own account.</Fold>
      <Fold title="You play on a console">A console doesn’t let you put in a file, and Odyssey can’t move a save from PC to console.</Fold>
    </SaveFiles>
  </AcPage>
);
