// The five mods that stand on top of each Mods page: [id, tag, why]. The first one is the big one, with the tag "Recommended".
// "Most popular" is never typed here: ModList counts it from what the mods' own pages say, and that mod has to be one of the five (tests/mod-picks.test.mjs).
export type ModPick = readonly [id: string, tag: string, why: string];
const BEST = 'Recommended';
export const MOD_PICKS: Record<string, readonly [ModPick, ModPick, ModPick, ModPick, ModPick]> = {
  eld: [
    ['seamless', BEST, 'It changes how you play more than anything else here, and it is still updated.'],
    ['convergence', 'Best second run', '27 new classes and hundreds of spells. It feels like a new game.'],
    ['random', 'Different every time', 'Every item and enemy is somewhere else, so you explore again.'],
    ['reforged', 'Best fights', 'The world you know, with new moves and better boss cameras.'],
    ['transmog', 'Best looking', 'Keep the stats of your best armor and wear the one you like.'],
  ],
  gta: [
    ['menyoo', BEST, 'One menu, and the whole city is your toy box. It works on both versions of the game.'],
    ['nve', 'Best looking', 'New light, sky and water. It wants a strong graphics card.'],
    ['chases', 'Best rated', 'Police who lose you when they can’t see you. 4.92 of 5.'],
    ['eai', 'Most to explore', 'Walk into the houses, clubs and bunkers of GTA Online.'],
    ['visualv', 'Best for an older PC', 'Better weather and light for much less power.'],
  ],
  iv: [
    ['fusion', BEST, 'If you install only one mod, make it this one.'],
    ['cars', 'Best looking', 'Sharper paint, lights and plates on every car, still the same cars.'],
    ['handling', 'Best driving', 'New weight, brakes and grip for everything with an engine.'],
    ['loadout', 'Feels like GTA V', 'The weapon wheel and the radio wheel, in Liberty City.'],
    ['online', 'Best with friends', 'Online play is back, on free servers, with the copy you own.'],
  ],
  sa: [
    ['silent', BEST, 'The old game, only without its old bugs.'],
    ['first', 'Something new', 'The whole game through CJ’s eyes, even in the air.'],
    ['sky', 'Best looking', 'The orange evenings of the PlayStation 2, back on the PC.'],
    ['mta', 'Best with friends', 'Races and role play with other people, for free.'],
    ['mega', 'Best for the new version', 'Faces, signs and the radar of the Definitive Edition, repaired.'],
  ],
  acb: [
    ['fix', BEST, 'The first thing to install, before anything prettier.'],
    ['royal', 'Best ship', 'Take the wheel of Bartholomew Roberts’ own ship.'],
    ['workshop', 'Most to try', 'Paint Edward, his weapons and the sails, or use somebody’s design.'],
    ['anne', 'A new hero', 'Put on the Whaler outfit and you are Anne Bonny.'],
    ['weather', 'Hidden gem', 'Call a storm, giant waves or a clear day whenever you want.'],
  ],
  acm: [
    ['parkour', BEST, 'It gives Basim the climbing that many players missed, and it is still updated.'],
    ['replacer', 'A new hero', 'Basim without a beard, or somebody else from the game.'],
    ['combat', 'Best fights', 'Kick, jump over an enemy and strike back after a block.'],
    ['ezio', 'Best looking', 'Ezio with the hood he wore in Revelations.'],
    ['quiet', 'Best for stealth', 'Quicker, quieter kills, also while you run.'],
  ],
  aco: [
    ['tweaks', BEST, 'If the grinding made you stop, this brings you back.'],
    ['reshade', 'Best looking', 'Deeper shadows and calmer colors that cost few frames.'],
    ['finishers', 'Best fights', 'The big finishing moves, also in the middle of a fight.'],
    ['ikaros', 'Best small change', 'A white, black or orange eagle on your arm.'],
    ['hd', 'Hidden gem', 'About 7,800 pictures of the game at twice the size.'],
  ],
  acs: [
    ['fix', BEST, 'One download, and the small annoyances are gone.'],
    ['intro', 'Easiest start', 'It only skips the logos. For when you don’t want the rest.'],
    ['colors', 'Best looking', 'Naoe in white and red, like the first Assassins.'],
    ['season', 'Saves the most time', 'Fast travel without the scene of the new season.'],
    ['music', 'Hidden gem', 'Old Japanese music in every fight, from the game itself.'],
  ],
  acv: [
    ['outfits', BEST, 'Build your own Eivor, piece by piece. Made for the game as it is now.'],
    ['logos', 'Easiest start', 'Straight to the menu, without logos and warnings.'],
    ['face', 'Best looking', 'Hair, beards and colors that no barber has.'],
    ['weapons', 'Most to try', 'Your best weapon with the look of any other one.'],
    ['dlss', 'Sharpest picture', 'DLSS for NVIDIA RTX cards. The game itself has none.'],
  ],
  got: [
    ['hud', BEST, 'One key, and only the island is left. In this game that is worth a mod.'],
    ['fast', 'Easiest start', 'Two steps to put in, and the logos are gone.'],
    ['sarugami', 'Best looking', 'The Sarugami Armor in white, black or gold.'],
    ['cutscenes', 'Sharpest scenes', 'The story videos in 4K, 2K or 1080p.'],
    ['gotfix', 'Best for wide screens', 'No black bars, and a wider view when you want it.'],
  ],
  hfw: [
    ['menu', BEST, 'Take the changes you like and leave the rest.'],
    ['wing', 'Most fun', 'The Shieldwing carries you up as well, not only down.'],
    ['visuals', 'Best looking', 'Ready looks you change in the game and see at once.'],
    ['talanah', 'A new hero', 'Play the whole game as Talanah.'],
    ['space', 'Saves the most time', 'You set how much you can carry.'],
  ],
  hzd: [
    ['wing', BEST, 'Jump off Meridian and glide. The first game never let you do that.'],
    ['hair', 'Best looking', 'A long list of new hair colors for Aloy.'],
    ['menu', 'Does the most', 'Bigger bags, longer days and loot by itself, in one file.'],
    ['coils', 'Saves the most time', 'Every coil you find has three effects.'],
    ['rain', 'Best small change', 'Fine, clear rain, so you see much more in the dark.'],
  ],
  mgv: [
    ['ih', BEST, 'It turns the empty free roam into a living one. No other mod here does as much.'],
    ['sideops', 'Most to play', '50 new Side Ops, more than eight hours of them.'],
    ['notimers', 'Saves the most time', 'Research and platforms are done at once.'],
    ['beyond', 'Best looking', 'Grass, rocks and shadows from much further away.'],
    ['spp', 'Best soldiers', 'Everybody you meet is S+ or S++, so units level up fast.'],
  ],
  mgd: [
    ['camera', BEST, 'You see more of the jungle, and the guard at the edge of it.'],
    ['deltafix', 'Best for wide screens', 'Fills the whole screen and takes the bars out of cutscenes.'],
    ['tranq', 'Best aim', 'Darts fly straight, so you aim at the head and hit it.'],
    ['mullet', 'Best looking', 'The longer hair Snake had in 2004.'],
    ['kojima', 'Most fun', 'Snake with the face of Hideo Kojima.'],
  ],
  hk: [
    ['hkmp', BEST, 'Hallownest was made for one. This lets your friends in.'],
    ['knight', 'Best looking', 'New looks for the Knight and for the enemies too.'],
    ['rando', 'Different every time', 'Every item is somewhere else, and you can always finish.'],
    ['palecourt', 'Best bosses', 'The five great knights, with new charms and music.'],
    ['benchwarp', 'Saves the most time', 'Go to any bench from the pause menu.'],
  ],
  ss: [
    ['ssmp', BEST, 'Pharloom with your friends. Invite them through Steam and go.'],
    ['architect', 'Most to try', 'Build rooms inside the game and play what others made.'],
    ['kimera', 'A new world', 'A whole new kingdom under a curse of sand.'],
    ['knight', 'Most fun', 'Play as the little Knight, and switch with one key.'],
    ['qol', 'Saves the most time', 'Faster menus, lifts and bellways, and scenes you can skip.'],
  ],
};

/** One line under the name of each group. */
export const KIND_LINES: Record<string, string> = {
  'Needed first': 'They do little on their own. A mod says so when it needs one.', 'Start here': 'It puts the other mods in for you.',
  'With friends': 'The same world, together.', Online: 'Other people, on servers that players run.', 'New game': 'So much is new that you start from zero.', Random: 'Nothing is where you left it.', 'New run': 'A reason to start again.', 'New places': 'Rooms and kingdoms the game never had.', 'New ways to play': 'For when the story is done.', Bosses: 'For those who beat all the others.', Zombies: 'Los Santos after the end.', 'More to do': 'New jobs, new doors and smarter police.', World: 'More life outside the villages.', 'City life': 'The right people and cars on every street.', 'The sea': 'Other ships, other weather and a crew that helps.',
  Easier: 'Less pain, less walking.', 'Less work': 'Less picking up, less crafting, more playing.', 'Less waiting': 'Mother Base keeps up while you play.', 'Easier aiming': 'You see more and hit more.', 'Quality of life': 'Small things you miss once you had them.', Smoother: 'Start faster and stutter less.', Fixes: 'What the game should have done by itself.', Practice: 'Try the hard part again and again.',
  Looks: 'The same game, prettier.', Look: 'Light, rain, hair and the camera.', Picture: 'Light, color and what is on your screen.', Screen: 'What you see, and from where.', 'Look and sound': 'Clearer colors, a clearer Focus and a quieter Aloy.', Photos: 'For a clean picture.', 'Armor colors': 'The same armor in a new color.', Outfits: 'New hoods and new robes.',
  Edward: 'What he wears, who he is and how he fights.', Eivor: 'Hair, cloak, armor and weapons.', Aloy: 'Her hair, her outfits, or somebody else.', 'Your hero': 'What you wear, and the eagle over you.', 'Naoe and Yasuke': 'Old colors for new heroes.',
  Movement: 'How you run, jump, climb and ride.', Fights: 'More to see and more to do in a fight.', 'Fights and stealth': 'Harder guards and quieter kills.', Play: 'How it feels in your hands.', Tools: 'One menu for everything.', Fun: 'No goal, just a good time.', Cheats: 'For a second run, when nothing has to be fair.', 'Tweaks and cheats': 'Switches for nearly everything.',
};

type Told = { id: string; kind: string; rated?: string; version?: string };
/** The kinds that only help other mods: they stand last, and "Most popular" leaves them out. */
export const HELPERS = ['Needed first', 'Start here'];
/** What a mod's page counts: "4.6 of 5, 9.6 million downloads" gives 9600000 and "9.6 million downloads". Downloads before likes. */
export const players = (rated = '') => {
  const m = rated.match(/([\d.,]+)( million)? (downloads)/) ?? rated.match(/([\d.,]+)( million)? (likes|endorsements)/);
  return m ? { n: parseFloat(m[1].replace(/,/g, '')) * (m[2] ? 1e6 : 1), text: `${m[1]}${m[2] ?? ''} ${m[3] === 'endorsements' ? 'likes' : m[3]}` } : { n: 0, text: '' };
};
/** The id of the mod that most players use. A helper counts only when it is one of the picks (FusionFix is a mod of its own). */
export const mostPopular = (mods: readonly Told[], picks: readonly ModPick[]) =>
  mods.filter(m => !HELPERS.includes(m.kind) || picks.some(p => p[0] === m.id)).reduce((a, m) => (players(m.rated).n > players(a.rated).n ? m : a)).id;
/** "3.0.4, October 2026" gives "Oct 2026". */
export const updated = (version = '') => version.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (20\d\d)/)?.slice(1).join(' ');
