// Save files: saves other players made, by where they start, and how to put one in safely. Every page was read, none of the saves were played.
import { Fold, SaveFiles as Files, type SaveShelf } from '~/sections/aaa';
import { HzPage } from '../core';

const nexus = (id: number) => 'https://www.nexusmods.com/horizonforbiddenwest/mods/' + id, CUP = 'It opens every achievement its maker already had.';
const KINDS: SaveShelf[] = [
  { title: 'Go on with the story', line: 'You played it on a PlayStation, or you lost your save.', pic: 'hfw-in-story', at: 50, files: [
    { name: 'In the Bulwark', pic: 'hfw-bulwark', spot: 'The Broken Sky', short: 'Early in the story, in the mountains of the Tenakth.', progress: 'You stand in the Bulwark, in the main quest The Broken Sky. Its maker put it up for people who come from a PlayStation.', by: 'robbie333', href: nexus(109), when: 'Mar 2025', downloads: '730' },
    { name: 'A save for every main mission', pic: 'hfw-every-mission', spot: 'Any mission', short: 'Start any mission you like, with everything around it done.', progress: 'One long run on Ultra Hard with everything done, and a save after each main mission, up to the end of Burning Shores. Some were also changed to Normal.', by: 'Me', href: nexus(19), when: 'Apr 2024', downloads: '30,000', pick: '6. Main story and dlc 100 percent chapterized' },
    { name: 'Level 26, 17 hours in', pic: 'hfw-level-26', spot: 'Late in the story', short: 'A normal run, with most of the story done.', progress: 'A normal run of 17 hours at level 26. Its maker says the story is almost complete.', by: 'Robin', href: nexus(6), when: 'Mar 2024', downloads: '2,200' },
  ] },
  { title: 'Everything done', line: 'Look around with all gear, or start Burning Shores.', pic: 'hfw-in-done', at: 50, files: [
    { name: 'Ready for Burning Shores', pic: 'hfw-burning-shores', spot: 'Story done', short: 'Level 62, right for the expansion.', progress: 'The main story is done at level 62. Use it to start Burning Shores or New Game+.', by: 'BLACKxMAMBA', href: nexus(21), when: 'Mar 2024', downloads: '5,000' },
    { name: '100% on Very Hard', pic: 'hfw-all-very-hard', spot: '100%', short: 'The game and the expansion, with every machine scanned.', progress: 'Every quest, place, weapon, outfit, skill, collectible and machine scan of the game and Burning Shores. Nothing in it is modded, and the stash is full.', by: 'Nirvan Thakuria', href: nexus(159), when: 'Dec 2025', downloads: '2,200', note: 'It is a first run, so it has no weapons from New Game+.' },
    { name: '100%, in the Base', pic: 'hfw-all-dlc', spot: '100%', short: 'Go through the door and start New Game+.', progress: 'The main game and Burning Shores at 100%. You are in the Base, a few steps from where New Game+ starts.', by: 'Treviso', href: nexus(40), when: 'Mar 2024', downloads: '10,000', note: 'Loading it opens almost all achievements.' },
  ] },
  { title: 'Start New Game+', line: 'With everything, with nothing, or with an empty map.', pic: 'hfw-in-again', at: 45, files: [
    { name: 'Everything unlocked', pic: 'hfw-everything', spot: 'New Game+', short: 'Level 96, all gear, and a Sunwing from the start.', progress: 'All weapons and outfits, with plenty of ammo, coils and parts. There are starts on Normal and on Ultra Hard, and some already have the Sunwing.', by: 'Me', href: nexus(19), when: 'Apr 2024', downloads: '30,000', pick: '1. Everything unlocked. Number 2 is the same at level 1, without skills.', note: 'It doesn’t show which machines you have scanned in this run. Pick number 4 on the same page if you want 100%.' },
    { name: 'Nothing unlocked', pic: 'hfw-nothing', spot: 'New Game+', short: 'A fast run of the story that picked up almost nothing.', progress: 'The story was finished without picking up anything extra. You can start New Game+ or Burning Shores at level 25 or at level 1.', by: 'Me', href: nexus(19), when: 'Apr 2024', downloads: '30,000', pick: '4. Nothing unlocked - Character level 25 and 1' },
    { name: 'The cleanest one', pic: 'hfw-cleanest', spot: 'New Game+', short: 'Small bags, no coils, few weapons.', progress: 'The story is done at level 25 with as few weapons, outfits and parts as possible. No bag is upgraded and there are no coils.', by: 'NoobPlayEX', href: nexus(103), when: 'Jan 2025', downloads: '1,000' },
    { name: 'No skills, but you can fly', pic: 'hfw-zero', spot: 'New Game+', short: 'No skills and plain weapons, with a flying mount early.', progress: 'No skills and no upgraded weapons. You can fly almost from the start, and the metal flowers can be picked up at once.', by: 'md_max', href: nexus(105), when: 'Feb 2025', downloads: '640' },
    { name: 'Best gear, empty map', pic: 'hfw-untouched', spot: 'New Game+', short: 'The story is done, and every question mark is still there.', progress: 'Two saves with the story done and the best gear fully upgraded. No side quest, camp or cauldron is touched. One is from before Burning Shores, one from after it.', by: 'lakaka7964', href: nexus(216), when: 'Sep 2026', downloads: '350', pick: 'The folder with or without the expansion. You need manualsave0.dat and profile.dat.' },
    { name: 'Ready for Ultra Hard', pic: 'hfw-ultra-ready', spot: 'New Game+', short: 'All strong gear, upgraded, with full bags.', progress: 'All strong weapons and outfits, fully upgraded, with the parts to go with them. Nothing in it is modded.', by: 'ITsJustDark330', href: nexus(70), when: 'Apr 2024', downloads: '5,900', pick: 'after complete ng plus ultra hard. Its maker says to take that one.' },
  ] },
  { title: 'One achievement away', line: 'Its last step is left for you.', pic: 'hfw-in-cup', at: 40, files: [
    { name: 'New Game+ and Ultra Hard', pic: 'hfw-ultra-hard', spot: 'Achievement', short: 'The last mission, the last boss, or just the end.', progress: 'Three saves on Ultra Hard: before the last mission, before the last boss, and after it. The achievement comes after the credits.', by: 'KrokoSVK', href: nexus(51), when: 'Apr 2024', downloads: '2,400', note: CUP },
    { name: 'All New Game+ rewards', pic: 'hfw-rewards', spot: 'Achievement', short: 'Enough tokens to buy all of it.', progress: 'You have enough Champion’s Tokens for all the weapons, dyes and face paints.', by: 'KrokoSVK', href: nexus(52), when: 'Apr 2024', downloads: '2,300', note: 'Steam counts what you buy yourself. Its maker had bought three things already and isn’t sure if they count for you.' },
    { name: 'All Hunting Grounds', pic: 'hfw-stripes', spot: 'Achievement', short: 'Only the easiest trial is left.', progress: 'Three stripes in every trial but one, the easiest. Shoot off energy cells with any bow and you are done.', by: 'KrokoSVK', href: nexus(55), when: 'Apr 2024', downloads: '560', note: CUP },
    { name: 'All skills learned', pic: 'hfw-skills', spot: 'Achievement', short: 'One skill to learn.', progress: 'Learn the last skill, the bottom one of the Machine Master tree, and the achievement comes.', by: 'KrokoSVK', href: nexus(46), when: 'Mar 2024', downloads: '480', note: CUP },
  ] },
];
export const SaveFiles = () => (
  <HzPage game="forbidden-west" checked="2026-12-29" title="Save files" art={6} noButtons noSpoilers intro="Start where you want, with a save another player made. PC only."
    sources={[['Nexus Mods: the page of each save', 'https://www.nexusmods.com/horizonforbiddenwest'], ['Nixxes: where the saves are', 'https://support.nixxes.com/hc/en-us/articles/48432093584403'], ['Nixxes: the game is not saving', 'https://support.nixxes.com/hc/en-us/articles/48431335652371']]}>
    <Files kinds={KINDS} places={[{ path: '%USERPROFILE%\\Documents\\Horizon Forbidden West Complete Edition' }]} risk="A finished save can open most of your achievements the moment you load it." check={['Stuck at 99% page', 'stuck-at-99']}
      steps={[
        ['Close the game', 'Copy your whole save folder to a safe place first. That copy is the only way back.'],
        ['Switch off Steam Cloud', 'Right-click the game in Steam, open Properties, then General. If it stays on, Steam can put your old save back.'],
        ['Put the file in your folder', 'It is the one with a long number as its name. Saves are named like manualsave0.dat. If you already have that one, give the new file a free number, like manualsave5.dat.'],
        ['Start and load', 'Pick the save in the game. When all is well, switch Steam Cloud on again.'],
      ]}>
      <Fold title="The folder isn’t there">OneDrive may have moved your Documents. Look in OneDrive, then Documents, for Horizon Forbidden West Complete Edition.</Fold>
      <Fold title="Your old save comes back">Steam Cloud put it there. Switch it off for this game, then put the new file in again.</Fold>
      <Fold title="You play on Epic">The folder in Documents is the same. In it is a folder named with a long number or with letters and numbers. Take the one with .dat files in it. Most makers only tried their save on Steam.</Fold>
      <Fold title="You play on a PlayStation">These files don’t work there. The game also has no way to bring your PlayStation save to a PC.</Fold>
    </Files>
  </HzPage>
);
