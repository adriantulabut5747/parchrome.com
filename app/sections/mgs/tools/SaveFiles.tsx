// Save files: where both games keep them on PC, how to swap one in without losing yours, and ready saves (placeholders for now).
import { SaveFiles as Files, to, type SaveFile, type SavePlace, type Step, Section } from '~/sections/aaa';
import { HOME, MgPage, src, Tabs, useWhich, type Which } from '../core';
import { at } from '../signs';

const D: Record<Which, { files: SaveFile[]; places: SavePlace[]; steps: Step[]; warn: string }> = {
  v: {
    files: [
      { name: 'Everything done', icon: at('100-percent'), progress: 'All 50 missions, 157 Side Ops and every platform built', version: 'PC, version 1.15' },
      { name: 'Ready for Chapter 2', icon: at('book'), progress: 'Missions 1 to 31 done, all buddies at your side', version: 'PC, version 1.15' },
      { name: 'Free roam starts', icon: at('map'), progress: 'The first missions done, Mother Base just opened', version: 'PC, version 1.15' },
      { name: 'Quiet, fully geared', icon: at('scope'), progress: 'Full bond and all her gear, before Side Op 150', version: 'PC, version 1.15' },
    ],
    places: [
      { name: 'On your PC: progress, settings and graphics', path: '%PROGRAMFILES(X86)%\\Steam\\userdata\\<user ID>\\287700\\local\\', sure: false },
      { name: 'The copy that Steam keeps in the cloud', path: '%PROGRAMFILES(X86)%\\Steam\\userdata\\<user ID>\\311340\\remote\\', sure: false },
    ],
    steps: [
      ['Close the game', 'Quit to the desktop, and wait until Steam says that the cloud is up to date.'],
      ['Switch off Steam Cloud', 'Right-click the game in Steam, open Properties, General, and switch it off. Else Steam puts the old save back.'],
      ['Find your number', 'Open userdata in your Steam folder. <user ID> is the folder with a number as its name. Most people have only one.'],
      ['Put the file in 311340', 'The file with your progress is TPP_GAME_DATA. The modding wiki says to replace the one in 311340\\remote.'],
      ['Start and look', 'Load the game and check Mother Base. When all is well, switch Steam Cloud on again.'],
    ],
    warn: 'Never delete the folder 311340. Steam lists that number as Ground Zeroes, so it looks like the wrong game, but your Phantom Pain save is in it. A save from a PlayStation does not work on a PC as it is.',
  },
  delta: {
    files: [
      { name: 'Everything found', icon: at('100-percent'), progress: 'All 64 frogs, all 64 ducks and every camo you can find', version: 'PC, version 1.2.4' },
      { name: 'Before The End', icon: at('moon'), progress: 'In front of Sokrovenno, with Thermal Goggles and the SVD', version: 'PC, version 1.2.4' },
      { name: 'Operation Snake Eater starts', icon: at('balloon'), progress: 'Virtuous Mission done with no alert and no kill', version: 'PC, version 1.2.4' },
      { name: 'Story finished once', icon: at('camo'), progress: 'All 26 camos that a finished story opens', version: 'PC, version 1.2.4' },
    ],
    places: [{ name: 'On your PC', path: '%LOCALAPPDATA%\\MGSDelta\\Saved\\SaveGames\\<Steam ID>\\', sure: false }],
    steps: [
      ['Close the game', 'Quit to the desktop, and wait until Steam says that the cloud is up to date.'],
      ['Switch off Steam Cloud', 'Right-click the game in Steam, open Properties, General, and switch it off. Else Steam puts the old save back.'],
      ['Open the folder', 'Press the Windows key and R, paste the path up to SaveGames, and press Enter. Inside is one folder with a long number: your Steam ID.'],
      ['Put the file in', 'Saves end in .sav. A new file with the same name replaces yours, so copy yours out first.'],
      ['Start and load', 'Pick Load Game. When all is well, switch Steam Cloud on again.'],
    ],
    warn: 'Fox Hunt keeps its own save in a folder with Foxhunt in its name. Leave that one alone.',
  },
};

export function SaveFiles() {
  const [which, pick] = useWhich(), d = D[which], v = which === 'v';
  return (
    <MgPage tabs={<Tabs which={which} pick={pick} />} title="Save files" art={v ? 'v2' : 'd4'} at={v ? '50% 30%' : '50% 40%'} noSpoilers noButtons intro="Where your save is on PC, how to put another one in without losing yours, and saves to start from." sources={v ? src(
      ['MGSV Modding Wiki: save files', 'https://mgsvmodding.wiki/Save_files/'], ['Nexus Mods: where the saves are', 'https://www.nexusmods.com/metalgearsolidvtpp/articles/14'], ['MGSV SaveTranslator', 'https://github.com/mi5hmash/MGSV_SaveTranslator'],
    ) : src(['SteamDB: the game’s cloud folder', 'https://steamdb.info/app/2417610/ufs/'], ['Prima Games: save file place', 'https://primagames.com/tips/metal-gear-solid-delta-snake-eater-save-file'], ['Sportskeeda: how to save', 'https://www.sportskeeda.com/esports/how-save-metal-gear-solid-delta'])}>
      <Section id="files" title="Saves to start from" sub="Pick a moment of the story. The files come soon, and the folder and steps below already work for any save you have."><Files key={which} files={d.files} places={d.places} steps={d.steps} warn={d.warn} /></Section>
      <Section id="how" title={v ? 'When the game saves' : 'How to save in the game'}>
        <p className="aa-note">{v ? 'The game saves on its own at checkpoints, and there is no list of saves to choose from. It keeps one older copy of each file as a rescue, but that is not a backup you can pick.'
          : 'Call Para-Medic on 145.73 and she saves your game. It also saves on its own every time you walk into a new area and after cutscenes. Load Game shows both kinds.'}</p>
        <p className="aa-note mg-gap">Want to know what is still missing in your own game? The <a {...to(HOME + '/tools/save-check')}>save check</a> has the full list.</p>
      </Section>
    </MgPage>
  );
}
