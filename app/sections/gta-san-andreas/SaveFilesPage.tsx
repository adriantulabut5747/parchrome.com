// Save files: where both San Andreas games keep their saves, how to swap one in, and saves other players made. Read on their own pages, never played.
import { Fold, SaveFiles, type SaveShelf } from '~/sections/aaa';
import { GtaGame } from '../gta/GtaGame';

const nexus = (id: number) => 'https://www.nexusmods.com/gtasanandreas/mods/' + id, press = (id: string) => 'https://www.gamepressure.com/download/grand-theft-auto-the-trilogy-the-definitive-edition-' + id, city = (id: string) => 'https://libertycity.net/files/' + id;
const SOURCES = [['GamePressure: saves for the Definitive Edition, and where they go', press('gta-san-andr-3/z71389b')], ['LibertyCity: saves for the original', 'https://libertycity.net/files/gta-san-andreas/'], ['Nexus Mods: saves for the original', 'https://www.nexusmods.com/games/gtasanandreas/mods?tag=Saved+games'], ['Some pictures: Grand Theft Wiki (CC BY-SA 3.0, cropped). The game belongs to Rockstar Games', 'https://www.grandtheftwiki.com/Missions_in_GTA_San_Andreas']] as const;
const KINDS: SaveShelf[] = [
  { title: 'For the Definitive Edition', line: 'The remaster of 2021.', pic: 'sa-in-de', at: 55, files: [
    { name: 'Only the story is left', pic: 'sa-only-the-story', x: 60, spot: 'Story untouched', short: 'All collectibles and side jobs are done.', progress: 'All collectibles are found and all side jobs are done. The story waits for you from the start.', by: '204563678', href: press('all-collecti/z6138d6'), when: 'Dec 2021', downloads: '2,900' },
    { name: 'Before the last part', pic: 'sa-before-the-last-part', x: 40, spot: 'Los Desperados', short: 'The city burns, and the last two missions come.', progress: 'Right before the mission Los Desperados, near the end. Everything on the side is done.', by: 'Serushi', href: press('gta-san-andr-1/z3139ea'), when: 'Jan 2022', downloads: '690' },
    { name: 'For the rarest trophy', pic: 'sa-directions', x: 60, spot: 'Mike Toreno', short: 'For “Who Needs Directions?”, without a new game.', progress: 'Made for one trophy you can miss: Who Needs Directions? It comes in the mission Mike Toreno.', by: 'Archdieacon', href: press('gta-san-andr-2/z413943'), when: 'Dec 2021', downloads: '550' },
    { name: '100% done', pic: 'sa-de-100', x: 50, spot: '100%', short: 'The most downloaded one for the new version.', progress: '100% in the Definitive Edition.', by: 'GizzyVec', href: press('gta-san-andr-3/z71389b'), when: 'Nov 2021', downloads: '3,500' },
  ] },
  { title: 'For the original', line: 'The PC game of 2005.', pic: 'sa-in-og', at: 50, files: [
    { name: 'One save after each mission', pic: 'sa-each-mission', x: 60, spot: 'Any mission', short: 'Pick any point of the story.', progress: 'A save after every mission, made without mods or cheats.', by: 'ayrenv', href: nexus(2466), when: 'Nov 2018', note: 'Its page says it is only for version 2 of the game.' },
    { name: '99% and 100%', pic: 'sa-99-and-100', x: 70, spot: 'Last mission', short: 'Play the end yourself, or have it all.', progress: 'Two saves. One stands right before End of the Line. The other has everything: all homes, all clothes, all six girlfriends and all 70 stunt jumps.', by: 'ElAngel Sanchez', href: city('gta-san-andreas/249765-gta-san-andreas-99-and-100-save-games.html'), when: 'Dec 2026', downloads: '60' },
    { name: 'The most downloaded 100%', pic: 'sa-og-100', x: 50, spot: '100%', short: 'All missions, all homes, all skills full.', progress: 'All missions, all collectibles and all homes, and every skill of CJ is full.', by: 'JI771', href: city('234315-100-save-game-sa.html'), when: 'Feb 2026', downloads: '16,500' },
    { name: 'Three times 100%', pic: 'sa-three-times', x: 50, spot: '100%', short: 'One garage is full of cars nothing can hurt.', progress: 'Three saves at 100%. The one in slot 2 has rare cars, and some of them can’t be hurt by bullets, fire or bombs.', by: 'The Nika', href: city('gta-san-andreas/243321-pack-of-3-100-sa-saves.html'), when: 'Sep 2026', downloads: '440' },
    { name: 'King of San Andreas', pic: 'sa-king', x: 40, spot: '100%', short: '100% with the highest rank in the game.', progress: '100%, with the rank King of San Andreas in the stats.', by: 'kovac00', href: nexus(2757), when: 'Mar 2025', note: 'Made for version 1.0.' },
  ] },
];
export const SaveFilesPage = () => (
  <GtaGame game="gta-san-andreas" pic="save-files" at="50% 70%" title="Save files" intro="Start where you want, with a save another player made. For the original and the Definitive Edition on PC." sources={SOURCES} noButtons noSpoilers>
    <SaveFiles kinds={KINDS} own="copy the folder that opens" check={['100% tracker', 'tracker']} risk="A save only works in its own game. One from the original doesn’t load in the Definitive Edition, and one for version 2 may not load on version 1.0."
      places={[{ name: 'Definitive Edition', path: '%USERPROFILE%\\Documents\\Rockstar Games\\GTA San Andreas Definitive Edition\\Profiles' }, { name: 'Original', path: '%USERPROFILE%\\Documents\\GTA San Andreas User Files' }]}
      steps={[
        ['Close the game', 'Copy your whole save folder to a safe place first. That copy is the only way back.'],
        ['Open the right folder', 'In the Definitive Edition it is the folder with a long number in “Profiles”. In the original, the saves lie right in “GTA San Andreas User Files”.'],
        ['Put the save in', 'Unpack the download first. The original names its files GTASAsf1.b to GTASAsf8.b, one for each place in the menu. A file with the same name takes the place of yours.'],
        ['Load it from the menu', 'Save again in another slot when it works.'],
      ]}>
      <Fold title="It starts a new game instead">That is the original telling you that the save is from another version. SilentPatch lets the newer versions read the old saves.</Fold>
      <Fold title="Your old save comes back">Rockstar’s launcher keeps saves of the Definitive Edition in its cloud. Turn cloud saves off in the launcher, then put the file in again.</Fold>
      <Fold title="On a phone or a console">These saves don’t work there. They are for a PC only.</Fold>
    </SaveFiles>
  </GtaGame>
);
