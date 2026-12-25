// The words of the Hollow Knight tool pages. A detail stands here only when two guides agree on it;
// what they disagree on is in docs/triple-a/research/hollow-knight.md.
import type { Mod, Puzzle, Source } from '~/sections/aaa';

export interface Boss { name: string; where: string; reach?: string; gets?: string; secret?: boolean }
export const SEA_BOSSES: Boss[] = [
  { name: 'Captain Blueblood', where: 'First in Pharloom Bay, then again at Hatchery Rock', reach: 'The first fight comes after you have the Seafarer Crest', gets: 'The second win evolves the Seafarer Crest' },
  { name: 'Plasmalax', where: 'Under the Gamorga Laboratory', gets: 'The Seaswimmer, a submarine' },
  { name: 'Dreadclaw', where: 'The Drowned Depths', gets: 'The Lodestone' },
  { name: 'Abersham the Insatiable', where: 'The Salty Shell, then The Pillars', reach: 'A Grand Hunt you can skip', gets: 'The Groll Plume. Give it to Gurly at the Salty Shell for a Pale Rosary Necklace' },
  { name: 'Plasmidia', where: 'A hidden pool at the bottom of the Drowned Depths', reach: 'You fish it up', secret: true },
];
export const SEA_PUZZLES: Puzzle[] = [
  { id: 'sea-start', title: 'How to start it', answer: 'Go to the far east of Putrified Ducts, by Fleatopia, and break the wall there. The path behind it leads to the Chapel of the Seafarer.', landmark: 'Fleatopia, the fleas’ camp', when: 'From the second half of Act 2, or in Act 3' },
  { id: 'sharpshoal-bells', title: 'The four bells of Sharpshoal Reef', answer: 'Hit the Landward Isle bell 2 times, the Highest Shell bell 3 times, the Spikecrust Nest bell once, and the bell at the eastern edge once.', landmark: 'The first bell is up a mast, near where you arrive', gets: 'It shows you the way to Scourer’s Fort', steps: ['Read the riddle before you ring anything.', 'Landward Isle: 2 hits.', 'Highest Shell: 3 hits.', 'Spikecrust Nest: 1 hit. You bounce on the nets to reach it.', 'Eastern edge: 1 hit.'] },
  { id: 'seafarer-crest', title: 'The Seafarer Crest', answer: 'At the top of Scourer’s Fort, climb above Meego’s room and head left, then up and right into a dark cavern. Use the shell there and beat the waves of enemies that come.', landmark: 'Meego’s room', needs: 'The four bells of Sharpshoal Reef, solved', gets: 'The Crest of the Seafarer: your needle becomes a harpoon, with 2 red, 2 blue and 2 yellow tool slots' },
];
export const SEA_SOURCES: Source[] = [
  ['Silksong DLC Guide: wishes', 'https://silksongdlcguide.com/wishes'], ['OSLink: wishes', 'https://www.oslink.io/blog/guide/hollow-knight-silksong-dlc-wishes-and-quest-guide.html'],
  ['Game8: walkthrough', 'https://game8.co/games/Hollow-Knight-Silksong/archives/649685'], ['Game8: Seafarer Crest', 'https://game8.co/games/Hollow-Knight-Silksong/archives/649358'], ['Game8: bell puzzle', 'https://game8.co/games/Hollow-Knight-Silksong/archives/649346'],
  ['KeenGamer: bosses', 'https://www.keengamer.com/articles/guides/silksong-sea-of-sorrow-dlc-all-boss-locations-and-rewards/'], ['KeenGamer: Seafarer Crest', 'https://www.keengamer.com/articles/guides/silksong-dlc-how-to-get-the-seafarer-crest/'],
  ['GamesRadar: bosses', 'https://www.gamesradar.com/games/action/hollow-knight-silksong-sea-of-sorrow-bosses/'], ['Nintendo Life: bell puzzle', 'https://www.nintendolife.com/guides/hollow-knight-silksong-sea-of-sorrow-chime-puzzle-solution'], ['Silksong DLC Guide: Seafarer Crest', 'https://silksongdlcguide.com/seafarer-crest'],
];

export const JUDGE: Puzzle[] = [
  { id: 'judge-reach', title: 'Getting to the fight', answer: 'Ring the five old bells of lower Pharloom, in any order, then climb the Blasted Steps to the Grand Gate and play the Needolin.', needs: 'All five Bellshrines rung. Ring each one when your way takes you past it' },
  { id: 'judge-one', title: 'The first half', answer: 'Hit once or twice, then move. Heal or use a tool during the slow slam: it is the safest moment you get.', steps: [['Flail throw', 'It flies straight at where you last stood, and can hit you again on its way back. Stay out of that line until it is back.'], ['Leap and slam', 'Dash away from where it will land, then hit while it recovers.'], ['Spin', 'It reaches far, so back well off. Far away, this is also a good moment to heal.']] },
  { id: 'judge-two', title: 'The second half', answer: 'Past half health, fire joins in. The spin now throws waves of heat: stand between them. The charge leaves pillars of fire: jump over it and land between two pillars.' },
  { id: 'judge-end', title: 'The last blast', answer: 'Beaten, it blows itself up. Dash as far away as you can the moment it falls, or it can still take you with it.', lose: { title: 'The fight is not over when it falls', text: 'Keep moving until the blast has gone off.' } },
  { id: 'judge-bring', title: 'What to bring', answer: 'The Magma Bell. It cuts the fire damage of the second half.' },
];
export const JUDGE_SOURCES: Source[] = [
  ['Game8: Last Judge', 'https://game8.co/games/Hollow-Knight-Silksong/archives/549951'], ['Silksong Wiki: Last Judge', 'https://silksongwiki.com/bosses/last-judge/'], ['Prima Games: Last Judge', 'https://primagames.com/tips/how-to-beat-last-judge-in-hollow-knight-silksong'],
  ['Screen Rant: Last Judge', 'https://screenrant.com/hollow-knight-silksong-last-judge-boss-guide-runback/'], ['GamesRadar: Last Judge', 'https://www.gamesradar.com/games/action/hollow-knight-silksong-last-judge/'], ['Hardcore Gamer: Last Judge', 'https://hardcoregamer.com/hollow-knight-silksong-last-judge/'], ['Insider Gaming: the old bells', 'https://insider-gaming.com/hollow-knight-silksong-old-bell/'], ['Silksong Wiki: Grand Gate', 'https://silksongwiki.com/quests/grand-gate/'], ['Steam: achievement numbers', 'https://steamcommunity.com/stats/1030300/achievements/'],
];

export const CRESTS: Puzzle[] = [
  { id: 'crest-reaper', title: 'Reaper', answer: 'Go to the Chapel of the Reaper, at the far west of Greymoor. Beat the enemies that lock you in, climb to the top and Bind at the shrine.', landmark: 'The far west side of Greymoor' },
  { id: 'crest-wanderer', title: 'Wanderer', answer: 'Open the Chapel of the Wanderer in Bonegrave, west of Moss Grotto.', needs: 'A Simple Key, and Cling Grip to climb the walls' },
  { id: 'crest-beast', title: 'Beast', answer: 'Beat the Savage Beastfly in the Chapel of the Beast.', landmark: 'Hunter’s March' },
  { id: 'crest-witch', title: 'Witch', answer: 'Finish the Rite of the Pollip for Greyroot in Shellwood, bring her the Twisted Bud from Bilewater, then take the Steel Spines to Yarnaby.', landmark: 'Yarnaby’s house, at the top left of Greymoor', needs: 'Rosaries for the Steel Spines, which are sold in Sinner’s Road',
    lose: { title: 'You are cursed on the way', before: 'Yarnaby cures you', text: 'Once Greyroot has the bud you lose your tools, your crest and your healing. Buy what you need first.' } },
  { id: 'crest-architect', title: 'Architect', answer: 'Buy the Architect’s Key from the Twelfth Architect, then open the locked chapel just above her room.', landmark: 'Beside The Cauldron, in the Underworks', needs: '110 rosaries for the key' },
  { id: 'crest-shaman', title: 'Shaman', answer: 'Go to the Ruined Chapel in Moss Grotto, where the Snail Shamans are.', when: 'Act 3 only', needs: 'Silk Soar' },
  { ...SEA_PUZZLES[2], title: 'Seafarer', when: 'Sea of Sorrow, the free expansion' },
];
export const CREST_SOURCES: Source[] = [
  ['Game8: all crests', 'https://game8.co/games/Hollow-Knight-Silksong/archives/548970'], ['TechRaptor: every crest', 'https://techraptor.net/gaming/guides/how-to-get-every-crest-in-hollow-knight-silksong'], ['KeenGamer: all crests', 'https://www.keengamer.com/articles/guides/hollow-knight-silksong-all-crest-locations/'],
  ['Sportskeeda: Witch Crest', 'https://www.sportskeeda.com/esports/where-find-witch-crest-hollow-knight-silksong'], ['PC Gamer: Twisted Bud', 'https://www.pcgamer.com/games/action/silksong-twisted-bud-infestation-operation'], ['Gamer Guides: Architect’s Key', 'https://www.gamerguides.com/hollow-knight-silksong/guide/crests/architect/architect-key-crest'],
  ['Game8: Seafarer Crest', 'https://game8.co/games/Hollow-Knight-Silksong/archives/649358'],
];

const nexus = (n: number) => 'https://www.nexusmods.com/hollowknightsilksong/mods/' + n;
const plug = 'Put its files in BepInEx\\plugins, inside the game’s folder.';
export const MODS: Mod[] = [
  { id: 'compass', name: 'Always Have Compass Effect', by: 'its page on Nexus Mods', href: nexus(21), site: 'Nexus Mods', kind: 'Easier', does: 'You always see yourself on the map, and the compass no longer takes a tool slot.', needs: ['BepInEx 5, the x64 version'], install: ['Install BepInEx 5 and start the game once.', plug] },
  { id: 'bonfire', name: 'Bonfire Teleport', by: 'its page on Nexus Mods', href: nexus(156), site: 'Nexus Mods', kind: 'Easier', does: 'Travel between the benches you have unlocked. Its settings can limit that to when you sit on a bench.', needs: ['BepInEx 5.4.23.3'], install: ['Install BepInEx 5 and start the game once.', plug, 'Start the game again. Its settings are now in silksong.mod.BonfireTeleport.cfg.'] },
  { id: 'coop', name: 'SilklessCoop', by: 'its page on Nexus Mods', href: nexus(73), site: 'Nexus Mods', kind: 'With friends', does: 'See your friends in your world while you all play.', needs: ['BepInEx 5, tested on 5.4.23.3'], install: ['Install BepInEx 5 and start the game once.', 'Unpack SilklessCoop.zip into the game’s own folder, not into plugins.'] },
];
export const MOD_SOURCES: Source[] = MODS.map(m => ['Nexus Mods: ' + m.name, m.href]);

/** Team Cherry's own help page lists these three. */
export const SAVE_PLACES: Record<'hk' | 'ss', readonly (readonly [string, string])[]> = {
  hk: [['Windows', '%USERPROFILE%\\AppData\\LocalLow\\Team Cherry\\Hollow Knight'], ['Mac', '~/Library/Application Support/unity.Team Cherry.Hollow Knight'], ['Linux', '~/.config/unity3d/Team Cherry/Hollow Knight']],
  ss: [['Windows', '%USERPROFILE%\\AppData\\LocalLow\\Team Cherry\\Hollow Knight Silksong']],
};
export const SAVE_SOURCES: Source[] = [
  ['Team Cherry: help', 'https://www.hollowknight.com/help'], ['Hollow Knight Wiki: save data', 'https://hollowknight.wiki/w/Save_Data_(Hollow_Knight)'], ['Hollow Knight Modding API: charms', 'https://radiance.synthagen.net/apidocs/_images/Charms.html'],
  ['ReznorMichael: completion check, used to compare', 'https://github.com/ReznorMichael/hollow-knight-completion-check'], ['Silksong Completionist, by Br3zzly and Sai Kishore Komanduri (MIT)', 'https://github.com/br3zzly/silksong-completionist'],
];
