// The words of the Hollow Knight tool pages. A detail stands here only when two guides agree on it;
// what they disagree on is in docs/triple-a/research/hollow-knight.md.
import type { Mod, Puzzle, Source } from '~/sections/aaa';

/** The four bells of Sharpshoal Reef, in Sea of Sorrow: how often to hit each. */
export const REEF_BELLS = [['Landward Isle', 2, 'Up a mast, near where you arrive.'], ['Highest Shell', 3, ''], ['Spikecrust Nest', 1, 'Bounce on the nets to reach it.'], ['Eastern edge', 1, '']] as const;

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
