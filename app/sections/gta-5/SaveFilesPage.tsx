// Save files: the front for sharing saves, where the folder is, how to put one in and how to move your own to Enhanced.
import { Key, SaveFiles, Steps, type SaveFile } from '~/sections/aaa';
import { Sec } from './bits';
import { GtaPage } from './GtaPage';

const SOURCES = [
  ['GTASnP: where the save files are', 'https://gtasnp.com/help/games/gtav'], ['MiniTool: the Enhanced save folder', 'https://www.minitool.com/news/grand-theft-auto-v-enhanced-save-file-location.html'], ['Rockstar: move your story save to Enhanced', 'https://support.rockstargames.com/articles/mmRgMVfuQC3xNzXK4Cq9b'], ['PC Gamer: transfer your save', 'https://www.pcgamer.com/games/grand-theft-auto/gta-5-enhanced-save-file-transfer-how-to'],
] as const;
const FILES: SaveFile[] = [
  { name: 'Everything done', icon: '/aaa/gta-5/icons/100-percent.svg', progress: '100% of the game, every collectible', version: 'Legacy and Enhanced on PC' }, { name: 'Before the last choice', icon: '/aaa/gta-5/icons/endings.svg', progress: 'All missions done but the ending, so you can see all three', version: 'Legacy and Enhanced on PC' },
  { name: 'Before The Big Score', icon: '/aaa/gta-5/icons/heists.svg', progress: 'Ready for the biggest heist, no stocks bought yet', version: 'Legacy and Enhanced on PC' }, { name: 'Three characters unlocked', icon: '/aaa/gta-5/icons/people.svg', progress: 'Right after Trevor joins, for a quick second run', version: 'Legacy and Enhanced on PC' },
];
export function SaveFilesPage() {
  return (
    <GtaPage pic="save-files" at="50% 45%" title="Save files" intro="Start where you want, or share your own game. The downloads are on their way. The folders and steps below already work." sources={SOURCES} noButtons noSpoilers>
      <Sec id="files" title="Get a save" ico="save-files" say="Story mode on PC only.">
        <SaveFiles files={FILES} warn="A new file with the same name takes the place of your own. Steam and Rockstar can also bring the old one back from the cloud."
          places={[{ name: 'Legacy', path: 'Documents\\Rockstar Games\\GTA V\\Profiles\\' }, { name: 'Enhanced', path: 'Documents\\Rockstar Games\\GTAV Enhanced\\Profiles\\' }]}
          steps={[['Close the game', 'And copy your whole Profiles folder to a safe place.'], ['Open the folder with eight characters', 'Its name is your own Rockstar number, so it looks different on every PC.'], ['Put the save file in', <>Files are named <b>SGTA5</b> and four digits: the slot minus one. Slot 2 is SGTA50001, and SGTA50015 is the autosave.</>], ['Start the story offline', 'Load the slot. If your old save comes back, turn off cloud saves in the Rockstar launcher and in Steam, and do it again.']]} />
      </Sec>
      <Sec id="move" title="Legacy to Enhanced" ico="can-i-run-it" say="Rockstar’s own way. It moves one story save.">
        <div className="aa-box g5-pad"><Steps steps={[['Load your save in Legacy', 'Open the pause menu, go to Game and choose Upload Save Game.'], ['Start Enhanced', 'With the same Rockstar account. Go to the story and choose to download the save.'], ['Do it within 90 days', 'After that the upload is gone. It works once for each account, and only from PC to PC.']]} /></div>
        <div className="g5-more"><Key href="/gta-5/tools/save-check" end="go">What am I missing</Key></div>
      </Sec>
    </GtaPage>
  );
}
