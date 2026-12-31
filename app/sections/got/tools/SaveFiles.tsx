// Save files: where the PC save lives, with a copy button, how to swap one in safely, and saves other players made.
import { Fold, SaveFiles as Files, SAVES_CHECKED, type SaveShelf } from '~/sections/aaa';
import { ART, GotPage, sources } from '../core';
import SRC from '../data/sources.json';

const nexus = (id: number) => 'https://www.nexusmods.com/ghostoftsushima/mods/' + id;
const LEGENDS = 'It can take the place of your Legends progress.';
const KINDS: SaveShelf[] = [
  { title: 'The story, act by act', line: 'From the opening to the last duel.', pic: 'got-in-start', at: 15, files: [
    { name: 'The opening skipped', pic: 'got-opening-skipped', x: 35, spot: 'Act 1', short: 'Starts where Act 1 opens up.', progress: 'Starts where Act 1 opens up, so you don’t sit through the long opening again.', by: 'princewarhero', href: nexus(59), when: 'May 2024', downloads: '8,300', pick: 'Prologue Completed Save, or Horse Selection Save to choose your horse yourself' },
    { name: 'Act 1 with the best looks', pic: 'got-act-1-with-the-best-looks', x: 14, spot: 'Act 1', short: 'The Ghost Armor and the white horse from the start.', progress: 'The rescue of Lord Shimura is next and no quest is done. The Ghost Armor, the Kensei Armor, the katana looks and the white horse are yours already.', by: 'Nguyen vu', href: nexus(733), when: 'Jul 2025', downloads: '1,600' },
    { name: 'Before the castle', pic: 'got-before-the-castle', x: 18, spot: 'Late Act 1', short: 'A fast run, so your skills are still to learn.', progress: 'Late in Act 1, right before the mission “Shadow of the Samurai”. It was a fast run, so no skill is learned yet.', by: 'Malek', href: nexus(612), when: 'Sep 2024', downloads: '1,600' },
    { name: 'Eight points of the story', pic: 'got-eight-points-of-the-story', x: 20, spot: 'Act 1 to the end', short: 'Eight stops, played on the hardest difficulty.', progress: 'From the middle of Act 1 to the fight with the Khan, and one with the story finished. Played on the hardest difficulty, with nearly everything found up to each point.', by: 'Lil joker810', href: nexus(728), when: 'Jun 2025', downloads: '4,200' },
    { name: 'Before the last act', pic: 'got-before-the-last-act', spot: 'Act 3', short: 'The island of Act 2 is free, the gear is yours.', progress: 'The first mission of Act 3, with the island of Act 2 freed and the gear unlocked.', by: 'Hazzeszz', href: nexus(56), when: 'May 2024', downloads: '96,000', pick: 'Chapter 3 Beginning Start first mission', note: LEGENDS },
    { name: 'Around the last duel', pic: 'got-around-the-last-duel', x: 100, spot: 'The last duel', short: 'Before it, in it, and after it.', progress: 'Five saves: at the last haiku, just before the duel, in it, at the choice after it, and after the credits. Most collectibles are found.', by: 'RDMETZ', href: nexus(60), when: 'May 2024', downloads: '570' },
  ] },
  { title: 'Ready for Iki Island', line: 'Tsushima is behind you and Iki comes next.', pic: 'got-in-iki', at: 40, files: [
    { name: 'Start of Iki Island', pic: 'got-start-of-iki-island', x: 36, spot: 'Story done', short: 'Tsushima is free and Iki is untouched.', progress: 'Tsushima is free and everything on it is done. Iki is still untouched.', by: 'Hazzeszz', href: nexus(56), when: 'Jul 2024', downloads: '96,000', pick: 'Iki Island Start', note: LEGENDS },
    { name: 'Iki, with the last quest open', pic: 'got-iki-with-the-last-quest-open', x: 5, spot: 'Last quest open', short: 'Every upgrade, and the end is still your choice.', progress: 'Every armor color and every upgrade. Iki isn’t started, and the last quest of the story isn’t either, so the end is still your choice.', by: 'Atego', href: nexus(681), when: 'Feb 2025', downloads: '480' },
    { name: 'After the main story', pic: 'got-after-the-main-story', x: 77, spot: 'Story done', short: 'One save for each ending.', progress: 'The main game is finished and Iki is still ahead. There is one for each ending, with the red or the white Ghost Armor.', by: 'naebram607', href: nexus(414), when: 'Jun 2024', downloads: '1,500', note: 'It changes your achievements.' },
  ] },
  { title: 'Everything done', line: 'All finished, or every achievement at once.', pic: 'got-in-all', at: 15, files: [
    { name: 'Everything done', pic: 'got-everything-done', x: 18, spot: '100%', short: 'Tsushima, Iki and Legends, ready for New Game+.', progress: 'Tsushima, Iki and Legends at 100%, ready for New Game+.', by: 'Hazzeszz', href: nexus(56), when: 'Jul 2024', downloads: '96,000', pick: '100 Percent All Everything Completed Save (latest)', note: LEGENDS },
    { name: 'Done with the first katana', pic: 'got-done-with-the-first-katana', x: 82, spot: 'Story done', short: 'All finished, with the katana still at level 1.', progress: 'The story, Iki and all tales are finished and the armor is upgraded, but the katana and the tanto are still at level 1.', by: 'exqtic', href: nexus(564), when: 'Aug 2024', downloads: '830', note: LEGENDS },
    { name: 'All achievements', pic: 'got-all-achievements', x: 20, spot: 'Achievements', short: 'Load three saves and all 77 open.', progress: 'Three saves. Load one after the other and all 77 achievements open.', by: 'DedSec', href: nexus(485), when: 'Jun 2024', downloads: '3,500' },
  ] },
  { title: 'A second run', line: 'New Game+, with all your gear or with nothing unlocked.', pic: 'got-in-again', at: 2, files: [
    { name: 'A second run, everything unlocked', pic: 'got-second-run-everything-unlocked', x: 20, spot: 'New Game++', short: 'The highest level and all gear from the start.', progress: 'The start of New Game++ with the highest level and all gear of Tsushima and Iki. Made without mods. Its page explains how to keep your Legends progress.', by: 'ThyLD', href: nexus(35), when: 'May 2024', downloads: '25,000' },
    { name: 'A clean New Game+', pic: 'got-clean-new-game', x: 89, spot: 'New Game+', short: 'Nothing unlocked, and you can skip the cutscenes.', progress: 'Nothing is unlocked, but you can skip the cutscenes and buy from Baku the Voiceless.', by: 'Jimwww', href: nexus(736), when: 'Nov 2026', downloads: '1,100' },
    { name: 'Your skills, your way', pic: 'got-your-skills-your-way', x: 0, spot: 'Before the last choice', short: 'Five saves, and no skill point is spent.', progress: 'The main game and Iki are done, and the skill points are not spent. Five saves, from nothing upgraded to nearly everything.', by: 'yticsya', href: nexus(609), when: 'Sep 2024', downloads: '2,200', pick: '01 has nothing upgraded, 05 nearly all of it.', note: 'They stop before the last choice, so they show you the end. They use your first save slot.' },
    { name: 'Everything to find again', pic: 'got-everything-to-find-again', x: 36, spot: 'New Game+', short: 'Three builds ready, and all the haiku to find.', progress: 'Haiku, bamboo strikes, pillars of honor, records and banners are there for a first time again. Three builds are ready: to explore, to sneak and to fight.', by: 'Thehappyorange', href: nexus(88), when: 'Oct 2024', downloads: '1,500', note: 'It can open some of your achievements.' },
    { name: 'Only the story behind you', pic: 'got-only-the-story-behind-you', x: 0, spot: 'New Game+', short: 'Nearly all tales and collectibles are new.', progress: 'Nothing was done on the side in the first run, only what New Game+ needs. Nearly all side tales and collectibles are new.', by: 'Rarno', href: nexus(77), when: 'May 2024', downloads: '1,900', note: 'It can open your story achievements and take the place of your Legends progress.' },
  ] },
];
export const SaveFiles = () => (
  <GotPage checked={SAVES_CHECKED} title="Save files" art={ART('save-files')} intro="Start where you want, with a save another player made. PC only." sources={sources(SRC.saves)} noButtons noSpoilers>
    <Files kinds={KINDS} places={[{ path: "%USERPROFILE%\\Documents\\Ghost of Tsushima DIRECTOR'S CUT" }]} risk="A save from a PlayStation doesn’t officially work on a PC, and Steam and Epic saves don’t mix."
      steps={[
        ['Close the game', 'Copy that whole folder to a safe place first. That copy is the only way back.'],
        ['Switch off Steam Cloud', 'Right-click the game in Steam, open Properties, then General. If it stays on, Steam puts your old save back.'],
        ['Put the file in your folder', 'It is the one with your Steam ID as its name. Saves are named like manual_0000.sav. A file with the same name takes the place of that slot.'],
        ['Start and load', 'Pick the save in the game. When all is well, switch Steam Cloud on again.'],
      ]}>
      <Fold title="Your old save comes back">Steam Cloud put it there. Switch it off for this game, then put the new file in again.</Fold>
      <Fold title="You play on Epic">The folder holds one more folder, named after your account. We could not confirm its name yet. Look for the one with .sav files inside.</Fold>
    </Files>
  </GotPage>
);
