// Save files: the front for sharing saves, where the folder is, why a save is tied to one Steam account, and how to get your own back.
import { Fold, Key, Page, Paste, SaveFiles, Steps, type SaveFile } from '~/sections/aaa';
import { at, Sec } from './bits';
import './eld.css';
import { CHECKED, ELD } from './data';

const SOURCES = [
  ['TechRadar: where the save file is', 'https://www.techradar.com/how-to/where-to-find-your-elden-ring-save-file-location-on-pc'], ['Destructoid: a broken save', 'https://www.destructoid.com/how-to-fix-elden-ring-and-shadow-of-the-erdtree-corrupted-save-files/'], ['Elden Ring Save Manager: saves and Steam IDs', 'https://elden-ring-save-manager.readthedocs.io/en/main/user-guide/steamid-patcher/'],
  ['Seamless Co-op: its saves', 'https://www.nexusmods.com/eldenring/mods/510'], ['The Windows Club: the save won’t load', 'https://www.thewindowsclub.com/failed-to-load-save-data-error-in-elden-ring'],
] as const;
const PC = 'Elden Ring on Steam', FILES: SaveFile[] = [
  { name: 'Ready for the expansion', icon: at('dlc-start'), progress: 'Radahn and Mohg beaten, standing at the way into the Land of Shadow', version: PC },
  { name: 'Before the capital burns', icon: at('erdtree'), progress: 'Everything in Leyndell still there, all quests still open', version: PC },
  { name: 'Before the last boss', icon: at('grace'), progress: 'Five endings open, so you can see one after the other', version: PC },
  { name: 'Everything found', icon: at('checklist'), progress: 'Every item of the 100% checklist, for trying out builds', version: PC },
];
export const SaveFilesPage = () => (
  <Page game={ELD} className="eld-page" checked={CHECKED} title="Save files" art="/aaa/elden-ring/photos/ant-cave.webp" intro="Start where you want, or share your own game. The downloads are on their way. The folder and the steps below already work." sources={SOURCES} noButtons noSpoilers>
    <Sec id="files" ico="chest" title="Get a save" sub="PC only. A console doesn’t let you swap save files.">
      <SaveFiles files={FILES} places={[{ name: 'Steam on Windows', path: '%APPDATA%\\EldenRing\\<Steam ID>\\ER0000.sl2', sure: false }]}
        warn="All ten characters are in this one file. A new file takes the place of all of them. Play offline with a downloaded save: the game’s anti-cheat can ban you for one that was changed."
        steps={[
          ['Close the game', 'And copy your whole EldenRing folder to a safe place.'],
          ['Open the folder', <>Press Windows and R, and paste this. <Paste text="%APPDATA%\EldenRing" /></>],
          ['Open the folder with the long number', 'That number is your own Steam ID. More than one folder means more than one Steam account played on this PC.'],
          ['Make the save yours', 'A save only opens for the Steam account it was made with. Change the ID in the file first, see below.'],
          ['Put ER0000.sl2 in', 'Then start the game in offline mode and load a character.'],
        ]} />
    </Sec>
    <Sec id="steam-id" ico={228} title="Why a save doesn’t open" sub="Each file knows whose it is.">
      <div className="aa-box eld-pad">
        <p>The Steam ID isn’t only the name of the folder. It is written inside the file too, in eleven places. When it isn’t yours, the game won’t load it. A free program like Elden Ring Save Manager changes all of them at once.</p>
        <Steps steps={[['Find your Steam ID', 'It is the 17 digits in the name of your own save folder.'], ['Open the save in the program', 'Pick the save, choose to change the Steam ID and paste yours.'], ['Put the file in your own folder', 'The name of the folder and the ID in the file have to be the same.']]} />
        <div className="eld-gap"><Key href="https://elden-ring-save-manager.readthedocs.io/en/main/user-guide/steamid-patcher/" end="ext">How the program does it</Key></div>
      </div>
    </Sec>
    <Sec id="own" ico="hold" title="Your own save" sub="Keep it safe, or get it back.">
      <Fold title="Make a copy" sub="One minute, before every big change.">Close the game, copy the folder EldenRing to another disk and write the date in its name. Do it before a mod, before a new ending and before Rykard, Mohg and Maliketh. Then you can go back for a quest you lost.</Fold>
      <Fold title="“Save data is corrupted”" sub="The game keeps a second file for this.">
        Let Steam check the game files first. Then move ER0000.sl2 out of the folder. Next to it is ER0000.sl2.bak, the copy the game made itself. Take “.bak” off its name and start the game. If the broken one comes back, switch off Steam Cloud for Elden Ring and do it again.
      </Fold>
      <Fold title="On a console" sub="Your save stays in the console’s own cloud.">Start the game again first: press OK and load it once more. On an Xbox Series, take Elden Ring out of Quick Resume. PlayStation keeps a copy online with PlayStation Plus, and you can load that one back in the settings.</Fold>
      <Fold title="A save from Seamless Co-op" sub="It ends in .co2, not in .sl2.">The mod keeps its own file so your normal one stays clean. Leave it like that. Its maker warns that a co-op save in the normal game can get you banned.</Fold>
      <div className="eld-gap"><Key href="/elden-ring/tools/save-check" end="go">What am I missing</Key></div>
    </Sec>
  </Page>
);
