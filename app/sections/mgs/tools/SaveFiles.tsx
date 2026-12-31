// Save files: where both games keep them on PC, how to swap one in without losing yours, and saves other players made.
import { Fold, SaveFiles as Files, SAVES_CHECKED, type SaveShelf } from '~/sections/aaa';
import { MgPage, src, useWhich, type Which } from '../core';

const nexus = (id: number) => 'https://www.nexusmods.com/metalgearsolidvtpp/mods/' + id, run = (id: string) => 'https://www.speedrun.com/mgsdse/resources/' + id;
const KINDS: Record<Which, SaveShelf[]> = {
  v: [
    { title: 'The first missions', line: 'Skip the long opening and begin around Mission 2.', pic: 'mgv-in-start', at: 12, files: [
      { name: 'Free roam starts', pic: 'mgv-free-roam-starts', spot: 'After Mission 2', short: 'Nothing collected and nothing developed.', progress: 'Right after Mission 2, when the game opens up. Nothing is collected or developed but the cardboard box.', by: 'RiskyBizznue', href: nexus(882), when: 'Aug 2019', downloads: '28,000', pick: 'Quick Start Save File. The GZ Edition comes with the Ground Zeroes bonus.' },
      { name: 'Clean, without a trace', pic: 'mgv-clean-without-a-trace', x: 84, spot: 'Missions 0 to 2', short: 'Never seen and nobody killed.', progress: 'Three saves: after the prologue, after Mission 1 and after Mission 2. Nobody saw Snake, nobody died, and nothing is picked up.', by: 'Mastahbossu', href: nexus(1233), when: 'Jun 2021', downloads: '3,600' },
      { name: 'A sniper from the start', pic: 'mgv-sniper-from-the-start', x: 20, spot: 'After Mission 2', short: 'With a sniper rifle in your hands.', progress: 'After Mission 2, with the Renov-ickx sniper rifle and the AM D114 pistol in your hands.', by: 'ac', href: nexus(1790), when: 'May 2023', downloads: '1,500' },
      { name: 'With the online extras', pic: 'mgv-with-the-online-extras', spot: 'Mission 2', short: 'Every emblem and color, nothing modded.', progress: 'Mission 2 with the Ground Zeroes bonus, all emblems, and every color for your base and weapons. No soldier or weapon is changed.', by: 'GlennCroft', href: nexus(1307), when: 'Sep 2021', downloads: '5,400', pick: 'Number 4. Number 6 has the same at Mission 22.' },
    ] },
    { title: 'Later in the story', line: 'Before Africa, Chapter 2 or Mission 43.', pic: 'mgv-in-later', at: 45, files: [
      { name: 'The first half, point by point', pic: 'mgv-first-half-point-by-point', spot: 'First half', short: 'Many saves, with every Side Op still open.', progress: 'Many saves through the first half with every Side Op still open, and the GMP and resources of that moment not spent.', by: 'Soviet Zombine', href: nexus(991), when: 'May 2020', downloads: '5,500' },
      { name: 'Before Africa', pic: 'mgv-before-africa', spot: 'Before Africa', short: 'The story in Afghanistan is done, nothing else.', progress: 'The story in Afghanistan is done, and nothing else. The road to Africa is next.', by: 'Doobnemesis', href: nexus(1413), when: 'Feb 2022', downloads: '2,100', pick: 'Afghanistan Story Complete' },
      { name: 'Ready for Chapter 2', pic: 'mgv-ready-for-chapter-2', x: 70, spot: 'After Mission 31', short: 'Nothing developed, and Quiet waits in the brig.', progress: 'Missions 1 to 31 done and nothing developed. Quiet waits in the brig and the Battle Gear is built.', by: 'Doobnemesis', href: nexus(1413), when: 'Feb 2022', downloads: '2,100', pick: 'New Game Plus' },
      { name: 'Before Mission 43', pic: 'mgv-before-mission-43', x: 68, spot: 'Mission 43', short: 'For when it doesn’t start in your own game.', progress: 'For when Mission 43 doesn’t start in your own game.', by: 'M7med807', href: nexus(2452), when: 'May 2026', downloads: '290' },
    ] },
    { title: 'Speedrun practice', line: 'The parts that runners race, one by one.', pic: 'mgv-in-run', at: 50, files: [
      { name: 'Chapter 1 for speedrunners', pic: 'mgv-chapter-1-for-speedrunners', spot: 'Chapter 1', short: 'One save for each part of a beginner’s guide.', progress: 'One save for each part of a beginner’s speedrun guide. The folders have the names of its videos.', by: 'NickRPGreen', href: 'https://www.speedrun.com/mgsvtpp/resources/isfpc', when: 'Mar 2026' },
      { name: 'Practice for Missions 6 to 21', pic: 'mgv-practice-for-missions-6-to-21', x: 64, spot: 'Missions 6 to 21', short: 'The hard spots, and the fight with Sahelanthropus.', progress: 'The hard spots of these missions, and both sides of the fight with Sahelanthropus. From the speedrun page of the game.', by: 'metsametsa', href: 'https://www.speedrun.com/mgsvtpp/resources/fo4t2', when: 'Dec 2017' },
    ] },
    { title: 'Everything unlocked', line: 'All done, or a new start with all the gear.', pic: 'mgv-in-all', at: 24, files: [
      { name: 'Everything done', pic: 'mgv-everything-done', spot: 'Story done', short: 'An S rank and every task, without cheats.', progress: 'An S rank and every task in all missions, played without cheats. Quiet is back at your side. Not every item is developed.', by: 'Jack Zadar', href: nexus(2076), when: 'Aug 2026', downloads: '12,000' },
      { name: 'Quiet, fully geared', pic: 'mgv-quiet-fully-geared', x: 32, spot: 'Story done', short: 'Every weapon, and all buddies at full bond.', progress: 'The end of the game with every weapon and outfit, and all buddies at full bond with all their gear.', by: 'JPopcorn', href: nexus(336), when: 'Aug 2026', downloads: '154,000', pick: '100 Percent Completed', note: 'Its maker says to use it offline only.' },
      { name: 'The start, with everything unlocked', pic: 'mgv-start-with-everything-unlocked', x: 32, spot: 'The start', short: 'Every weapon, item and buddy from the beginning.', progress: 'The story from the beginning with every weapon, item and buddy ready.', by: 'JPopcorn', href: nexus(336), when: 'Aug 2026', downloads: '154,000', pick: 'GamePlus Full Farm, or No Farm to earn your own resources. “Skip the Tutorial Only” unlocks nothing but the bonuses.', note: 'Its maker says to use it offline only.' },
      { name: 'The story again, with gear', pic: 'mgv-story-again-with-gear', x: 38, spot: 'The start', short: 'Many items ready, and the story feels new.', progress: 'The start with many items developed and extra GMP, but no tapes and only the first soldiers, so the story feels new.', by: 'Snaksolid', href: nexus(105), when: 'Jan 2016', downloads: '12,000', pick: 'New Game Plus Save File Only', note: 'It is from 2016. Its maker says to put it in after Ocelot’s training on Mother Base.' },
      { name: 'Only women on Mother Base', pic: 'mgv-only-women-on-mother-base', x: 28, spot: 'Start or end', short: 'Every unit full, with 600 more waiting.', progress: 'Every unit is full, with 600 more waiting, and everything offline is unlocked. For a new start or for the end of the game.', by: 'go1dendragon23', href: nexus(2349), when: 'Oct 2025', downloads: '1,400', pick: 'NGPlus or Endgame. “Read Only” forgets every change you make to the staff.', note: 'Switch off Steam Cloud first.' },
      { name: 'The last blueprint', pic: 'mgv-last-blueprint', x: 68, spot: 'Achievements', short: 'One step from the last blueprint.', progress: 'Finish the last combat deployments, and the last blueprint and its achievement are yours.', by: 'zzc', href: nexus(2411), when: 'Mar 2026', downloads: '270' },
    ] },
  ],
  delta: [
    { title: 'From a point in the story', line: 'Fresh on European Extreme, or right before The End.', pic: 'mgd-in-start', at: 30, files: [
      { name: 'Operation Snake Eater starts', pic: 'mgd-operation-snake-eater-starts', spot: 'The start', short: 'A pack on European Extreme, up to Sokrovenno.', progress: 'A pack that goes from the start of the game to Sokrovenno, on European Extreme.', by: 'Iridescence', href: run('yxw0o'), when: 'Sep 2025', note: 'The game holds 31 saves at most. Move your own out first.' },
      { name: 'Before The End', pic: 'mgd-before-the-end', x: 11, spot: 'Sokrovenno', short: 'The End waits for you in these woods.', progress: 'The last saves of the same pack. They stop at Sokrovenno, where The End waits for you.', by: 'Iridescence', href: run('yxw0o'), when: 'Sep 2025' },
      { name: 'A second run on European Extreme', pic: 'mgd-second-run-on-european-extreme', x: 18, spot: 'New Game+', short: 'Saves through a whole second run.', progress: 'Saves through a whole New Game+. A text file inside says where each one starts.', by: 'Brakk0n', href: run('q5mnu'), when: 'Sep 2025', note: 'Switch off Steam Cloud first, or it writes over the pack.' },
    ] },
    { title: 'Story finished', line: 'Everything found, or every difficulty open.', pic: 'mgd-in-all', at: 10, files: [
      { name: 'Everything found', pic: 'mgd-everything-found', x: 58, spot: '100%', short: 'All camos, food and film reels, and FOXHOUND.', progress: 'All camos, food and film reels, the FOXHOUND rank and Snake vs Monkey. Older saves from the same run on Extreme are in it too.', by: 'dualipaa', href: 'https://www.nexusmods.com/metalgearsoliddeltasnakeeater/mods/39', when: 'Aug 2025', downloads: '12,000', note: 'Players say that the New Game++ save unlocks every achievement when you load it.' },
      { name: 'Story finished once', pic: 'mgd-story-finished-once', spot: 'Story done', short: 'Every difficulty open, all frogs and ducks found.', progress: 'Finished on Extreme, so every difficulty is open. All 64 frogs and all 64 ducks are found.', by: 'Brakk0n', href: run('4ee4h'), when: 'Sep 2025' },
    ] },
  ],
};

export function SaveFiles() {
  const [which] = useWhich(), v = which === 'v';
  return (
    <MgPage checked={SAVES_CHECKED} title="Save files" art={v ? 'v2' : 'd4'} at={v ? '50% 30%' : '50% 40%'} noSpoilers noButtons intro="Start where you want, with a save another player made. PC only." sources={v ? src(
      ['MGSV Modding Wiki: save files', 'https://mgsvmodding.wiki/Save_files/'], ['Nexus Mods: where the saves are', 'https://www.nexusmods.com/metalgearsolidvtpp/articles/14'], ['MGSV SaveTranslator', 'https://github.com/mi5hmash/MGSV_SaveTranslator'],
    ) : src(['SteamDB: the game’s cloud folder', 'https://steamdb.info/app/2417610/ufs/'], ['Prima Games: save file place', 'https://primagames.com/tips/metal-gear-solid-delta-snake-eater-save-file'], ['Sportskeeda: how to save', 'https://www.sportskeeda.com/esports/how-save-metal-gear-solid-delta'])}>
      {v ? (
        <Files key="v" kinds={KINDS.v} places={[{ path: '%PROGRAMFILES(X86)%\\Steam\\userdata', sure: false }]} own="open the folder with your number and copy 311340"
          risk="Never delete the folder 311340. Steam calls it Ground Zeroes, but your Phantom Pain save is in it."
          steps={[
            ['Close the game', 'Copy the folder 311340 to a safe place first. That copy is the only way back.'],
            ['Switch off Steam Cloud', 'Right-click the game in Steam, open Properties, then General. If it stays on, Steam puts your old save back.'],
            ['Put the file in 311340', 'In userdata, open the folder with your number, then 311340, then remote. The file with your progress is TPP_GAME_DATA.'],
            ['Load the game', 'Look at Mother Base to see if it worked. When all is well, switch Steam Cloud on again.'],
          ]}>
          <Fold title="Your old save comes back">Steam Cloud put it there. Switch it off for this game, then put the new file in again.</Fold>
          <Fold title="A save from a PlayStation">It does not work on a PC as it is.</Fold>
          <Fold title="When the game saves">It saves on its own at checkpoints, and there is no list of saves to choose from. So your own copy is the only one you can go back to.</Fold>
        </Files>
      ) : (
        <Files key="delta" kinds={KINDS.delta} places={[{ path: '%LOCALAPPDATA%\\MGSDelta\\Saved\\SaveGames', sure: false }]} risk="Leave the folder with Foxhunt in its name alone. That mode keeps its own save."
          steps={[
            ['Close the game', 'Copy your whole SaveGames folder to a safe place first. That copy is the only way back.'],
            ['Switch off Steam Cloud', 'Right-click the game in Steam, open Properties, then General. If it stays on, Steam puts your old save back.'],
            ['Put the file in your folder', 'It is the one with the long number, your Steam ID. Saves end in .sav. A file with the same name takes the place of yours.'],
            ['Start and load', 'Pick Load Game. When all is well, switch Steam Cloud on again.'],
          ]}>
          <Fold title="Your old save comes back">Steam Cloud put it there. Switch it off for this game, then put the new file in again.</Fold>
          <Fold title="How to save in the game">Call Para-Medic on 145.73. The game also saves on its own when you walk into a new area and after cutscenes. Load Game shows both kinds.</Fold>
        </Files>
      )}
    </MgPage>
  );
}
