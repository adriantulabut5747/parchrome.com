// Hollow Knight mods, as the official mod list has them (hk-modding/modlinks, read on December 25, 2026).
// Dates and downloads: all releases on GitHub together, counted on December 31, 2026. ItemSync shares its page with MultiWorld.
import type { Mod, ModPack, Source, Step } from '~/sections/aaa';

const LUMA: Step = ['Get Lumafly', 'It is the installer most Hollow Knight mods are made for. It finds your game by itself.'];
const put = (name: string): Step[] => [LUMA, [`Search for ${name} and press install`, 'Lumafly also gets the parts it needs.'], 'Start the game. Mods are listed at the top left of the main menu.'];
const mod = (id: string, name: string, by: string, repo: string, kind: string, version: string, n: string, does: string, needs: string[] = [], warn?: string): Mod => ({ id, name, by, href: 'https://github.com/' + repo, site: 'GitHub', kind, version, rated: n + ' downloads on GitHub', does, needs, install: put(name), warn });
export const HK_MODS: Mod[] = [
  mod('hkmp', 'HKMP', 'Extremelyd1', 'Extremelyd1/HKMP', 'With friends', '2.4.3, Oct 2025', '1.1 million', 'Play online with friends. You see each other in the same world.'),
  mod('hkmp-tag', 'HKMP Tag', 'Extremelyd1', 'Extremelyd1/HKMP.Tag', 'With friends', '2.3.2, Nov 2024', '70,000', 'A game of tag through Hallownest.', ['hkmp']),
  mod('itemsync', 'ItemSync', 'dpinela', 'dpinela/HollowKnight.MultiWorld', 'With friends', '2.7.3, Jan 2026', '80,000', 'What one of you finds in a random run, all of you get.', ['rando']),
  mod('rando', 'Randomizer 4', 'homothetyhk', 'homothetyhk/RandomizerMod', 'New run', '4.1.6, Jan 2026', '940,000', 'Puts every item in a different place. It makes sure you can still finish.', ['benchwarp', 'qol', 'ItemChanger', 'MenuChanger', 'RandomizerCore']),
  mod('randomap', 'RandoMapMod', 'syyePhenomenol', 'syyePhenomenol/RandoMapMod', 'New run', '3.6.9, Nov 2026', '254,000', 'Shows on the map where items of a random run can be.', ['rando']),
  mod('enemyrando', 'Enemy Randomizer', 'Kerr1291', 'Kerr1291/EnemyRandomizer', 'New run', '2023.0, Jun 2023', '175,000', 'Swaps the enemies around, bosses too if you like.', ['Satchel']),
  mod('benchwarp', 'Benchwarp', 'homothetyhk', 'homothetyhk/HollowKnight.BenchwarpMod', 'Easier', '3.2.6.1, Jan 2026', '1.4 million', 'Travel to any bench from the pause menu. You can also put down your own.'),
  mod('qol', 'QoL', 'fifty-six', 'fifty-six/HollowKnight.QoL', 'Easier', '4.10, Nov 2026', '1 million', 'Many small things: shorter waits, faster menus, skipped scenes.', ['Vasi']),
  mod('compass', 'CompassAlwaysOn', 'flibber-hk', 'flibber-hk/HollowKnight.CompassAlwaysOn', 'Easier', '1.2.1, Feb 2026', '390,000', 'You always see yourself on the map, without the charm.'),
  mod('easy', 'EasyMode', 'homothetyhk', 'homothetyhk/HollowKnight.EasyMode', 'Easier', '1.1, Aug 2021', '153,000', 'Makes the game a little easier. You can switch it on and off.'),
  mod('notches', 'More Charm Notches', 'meanwhile-labs', 'meanwhile-labs/hk-more-charm-notches', 'Easier', '1.0, Sep 2025', '39,000', 'Twice as many notches. You start with 6.'),
  mod('hpbar', 'Enemy HP Bar', 'ygsbzr', 'ygsbzr/Enemy-HP-Bars', 'Easier', '3.1.5, Jan 2023', '1.2 million', 'A health bar over every enemy and boss.', ['Satchel']),
  mod('saves', 'MoreSaves', 'TheMulhima', 'TheMulhima/MoreSaves', 'Easier', '0.7.10, Apr 2023', '169,000', 'As many saves as you like, with copies you can go back to.', ['Satchel', 'HKMirror']),
  mod('knight', 'Custom Knight', 'PrashantMohta', 'PrashantMohta/HollowKnight.CustomKnight', 'Looks', '3.5, May 2025', '1.7 million', 'New looks for the Knight and for enemies.', ['Satchel']),
  mod('palecourt', 'Pale Court', 'the Pale Court team', 'PaleCourt/PaleCourt', 'Bosses', '1.1.1.7, Mar 2025', '571,000', 'The five great knights as bosses, with new charms and music.', ['SFCore', 'FrogCore', 'Vasi']),
  mod('mantisgods', 'Mantis Gods', 'fifty-six', 'fifty-six/HollowKnight.Mantis-Gods', 'Bosses', '1.3, Mar 2022', '53,000', 'The Mantis Lords, much stronger.', ['Vasi']),
  mod('quirrel', 'QuirrelBoss', 'gao94612', 'gao94612/QuirrelBoss', 'Bosses', '1.7, Dec 2026', '4,900', 'Fight Quirrel in a dream, at the Blue Lake or in Godhome.', ['More Godhome Space']),
  mod('anyrad', 'Any Radiance 3.0', 'jngo102', 'jngo102/AnyRadiance', 'Bosses', '1.0, Apr 2023', '70,000', 'For those who find Absolute Radiance too easy.', ['Vasi']),
];
export const HK_PACKS: ModPack[] = [
  { id: 'friends', name: 'Play with friends', line: 'See each other, share the travel points and play tag when you are bored.', mods: ['hkmp', 'hkmp-tag', 'benchwarp', 'qol'], clashes: 'Everyone needs the same mods and the same version. Leave boss mods out while you play together.' },
  { id: 'random', name: 'Random run', line: 'The whole game again, with everything somewhere else.', mods: ['benchwarp', 'qol', 'rando', 'randomap'], clashes: 'Don’t add Pale Court or other mods that put new items into the world. Start a new save for it.' },
  { id: 'relaxed', name: 'Relaxed', line: 'For the story and the world, with less walking and less pain.', mods: ['compass', 'benchwarp', 'qol', 'easy', 'notches', 'saves'], clashes: 'We know of nothing that breaks this pack. Leave Randomizer 4 out if you want your things where the maps show them.' },
  { id: 'bosses', name: 'New bosses', line: 'You beat everything? Not this.', mods: ['palecourt', 'mantisgods', 'quirrel', 'hpbar'], clashes: 'Mantis Gods changes the Mantis Lords for good while it is on. Turn it off if you still have to beat them.' },
];
export const HK_MOD_SOURCES: Source[] = [['The official mod list', 'https://github.com/hk-modding/modlinks'], ['Lumafly', 'https://github.com/TheMulhima/Lumafly'], ['Hollow Knight Modding API', 'https://github.com/hk-modding/api']];
