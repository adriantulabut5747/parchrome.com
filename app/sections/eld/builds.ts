// Classes and builds. Numbers for the classes are the game's own, checked in two guides. The stats of a build are ours: what its weapons ask for, then the points where each stat stops paying (Maxroll, Pro Game Guides).
export const EIGHT = ['Vigor', 'Mind', 'Endurance', 'Strength', 'Dexterity', 'Intelligence', 'Faith', 'Arcane'] as const;
export interface Class { id: string; name: string; level: number; v: readonly number[]; gear: readonly string[]; who: string; pack?: true }
const c = (id: string, name: string, level: number, v: readonly number[], gear: readonly string[], who: string, pack?: true): Class => ({ id, name, level, v, gear, who, pack });
export const CLASSES: readonly Class[] = [
  c('vagabond', 'Vagabond', 9, [15, 10, 11, 14, 13, 9, 9, 7], ['Longsword', 'Halberd', 'Heater Shield'], 'Your first game with a sword and a shield. It has the most health at the start and good armor.'),
  c('samurai', 'Samurai', 9, [12, 11, 13, 12, 15, 9, 8, 8], ['Uchigatana', 'Longbow', 'Red Thorn Roundshield'], 'Your first game if you want speed. The katana makes enemies bleed and is good to the very end, and the bow pulls one enemy at a time.'),
  c('confessor', 'Confessor', 10, [10, 13, 10, 12, 12, 9, 14, 9], ['Broadsword', 'Finger Seal', 'Blue Crest Heater Shield', 'Urgent Heal', 'Assassin’s Approach'], 'A knight who heals. The best start for faith if you also want a sword and a shield.'),
  c('hero', 'Hero', 7, [14, 9, 12, 16, 9, 7, 8, 11], ['Battle Axe', 'Large Leather Shield'], 'Big weapons. It has the most Strength, so you swing a colossal sword sooner than anyone.'),
  c('warrior', 'Warrior', 8, [11, 12, 11, 10, 16, 10, 8, 9], ['Scimitar', 'Riveted Wooden Shield'], 'A blade in each hand. It starts with two scimitars and has the most Dexterity. Two weapons also need twice the smithing stones.'),
  c('astrologer', 'Astrologer', 6, [9, 15, 9, 8, 12, 16, 7, 9], ['Astrologer’s Staff', 'Short Sword', 'Scripture Wooden Shield', 'Glintstone Pebble', 'Glintstone Arc'], 'Magic from far away. Bosses fall fast, but two hits kill you, so put your first points in Vigor.'),
  c('prophet', 'Prophet', 7, [10, 14, 8, 11, 10, 7, 16, 10], ['Short Spear', 'Finger Seal', 'Rickety Shield', 'Heal', 'Catch Flame'], 'Prayers first, weapon second. It heals, and Catch Flame burns anything that comes close.'),
  c('bandit', 'Bandit', 5, [10, 11, 10, 9, 13, 9, 8, 14], ['Great Knife', 'Shortbow', 'Buckler'], 'Bleed, parries and stabs in the back. It has the most Arcane, which makes bleed build up faster.'),
  c('prisoner', 'Prisoner', 9, [11, 12, 11, 11, 14, 14, 6, 9], ['Estoc', 'Glintstone Staff', 'Rift Shield', 'Magic Glintblade'], 'A sword and magic at once. Its stats fit Moonveil and the other blades that ask for Dexterity and Intelligence.'),
  c('wretch', 'Wretch', 1, [10, 10, 10, 10, 10, 10, 10, 10], ['Club'], 'Your second game. No armor, a club, and ten in everything. Hard for the first hours, and it fits no build better than the others.'),
  c('heavy-knight', 'Heavy Knight', 10, [14, 8, 17, 15, 11, 7, 8, 9], ['Hefty Scimitar'], 'Full steel from the first minute. It has the most Endurance, so heavy armor slows it the least.', true),
  c('idus-knight', 'Idus Knight', 7, [10, 12, 11, 13, 15, 8, 11, 6], ['Idus Sword', 'Silver Grooved Shield'], 'A light blade with some faith. It has enough in five stats to try things before you choose.', true),
];

export interface Pick { n: string; kind: 'weapon' | 'ash' | 'talisman' | 'spell'; why: string }
export interface Stage { id: 'early' | 'middle' | 'late'; name: string; v: readonly number[]; plan: string; picks: readonly Pick[] }
export interface Build { id: string; name: string; pic: string; line: string; how: string; start: string; cap: string; stages: readonly [Stage, Stage, Stage] }
const p = (kind: Pick['kind']) => (n: string, why: string): Pick => ({ kind, n, why });
const W = p('weapon'), A = p('ash'), T = p('talisman'), S = p('spell');
const early = (v: readonly number[], plan: string, ...picks: Pick[]): Stage => ({ id: 'early', name: 'Early', v, plan, picks });
const middle = (v: readonly number[], plan: string, ...picks: Pick[]): Stage => ({ id: 'middle', name: 'Middle', v, plan, picks });
const late = (v: readonly number[], plan: string, ...picks: Pick[]): Stage => ({ id: 'late', name: 'Late', v, plan, picks });

export const BUILDS: readonly Build[] = [
  { id: 'strength', name: 'Strength', pic: 'Greatsword', line: 'One big weapon, few big hits.', start: 'hero',
    how: 'Jump, hit, roll away. Heavy hits and jump attacks knock an enemy off its feet, and then you get a free one.',
    cap: 'Hold the weapon in both hands. 54 Strength then counts as 81, so every point after 54 gives little until you want the biggest hammers.',
    stages: [
      early([25, 9, 18, 30, 12, 7, 8, 11], 'Limgrave to Stormveil. Put 25 in Vigor before you go to Margit.',
        W('Lordsworn’s Greatsword', 'Ten minutes into the game, and fine until Stormveil is done.'), W('Greatsword', 'The big one. It asks for 31 Strength, but with two hands 21 is enough.'), W('Brick Hammer', 'Stone and armor crack under it. Good against the miners and the gargoyles.'),
        A('Lion’s Claw', 'A flip that lands with the whole blade. It breaks a boss’s stance in two or three.'), T('Green Turtle Talisman', 'Big swings eat stamina. This brings it back.'), T('Axe Talisman', 'You charge most hits anyway.')),
      middle([40, 12, 25, 54, 12, 7, 8, 11], 'Liurnia, Caelid and Altus. Give the weapon the Heavy affinity.',
        W('Great Stars', 'It bleeds them and gives you back some health with each hit.'), W('Greatsword', 'Long reach, and light for its size. Keep it and upgrade it.'),
        A('Royal Knight’s Resolve', 'Your next hit is worth far more. Use it before the fog, then jump in.'), A('War Cry', 'More damage for a while, and a new charged attack.'),
        T('Claw Talisman', 'For the jump attack you now do all the time.'), T('Great-Jar’s Arsenal', 'Heavy weapon and heavy armor, and you still roll.'), T('Axe Talisman', 'Stays in until you find something better.')),
      late([60, 15, 30, 80, 12, 7, 8, 11], 'From the Mountaintops on. Now the biggest weapons open up.',
        W('Giant-Crusher', 'The hardest single hit you can carry. It asks for 60 Strength, or 40 with two hands.'), W('Star Fist', 'One on each hand. Quick, they bleed, and they break stances. Take one before the capital burns.'),
        A('Hoarah Loux’s Earthshaker', 'Clears a room and floors most bosses.'), T('Shard of Alexander', 'For every Ash of War you use.'), T('Claw Talisman', 'Jump attacks stay your best hit.'), T('Dragoncrest Greatshield Talisman', 'You will trade hits. This makes it a good trade.'), T('Two-Handed Sword Talisman', 'From the Land of Shadow. Always on for you.')),
    ] },
  { id: 'dexterity', name: 'Dexterity', pic: 'Nagakiba', line: 'Fast blades, many small hits.', start: 'samurai',
    how: 'Stay close, hit two or three times, roll through the next swing. You win by never stopping for long.',
    cap: 'Keen weapons gain well up to 50, slower to 80, and hardly at all after that.',
    stages: [
      early([25, 11, 15, 12, 25, 9, 8, 8], 'Limgrave to Stormveil. The katana Samurai start with is enough.',
        W('Uchigatana', 'Samurai start with it. Everyone else finds one in the catacombs on Stormhill.'), W('Bloodhound’s Fang', 'A heavy curved sword that bleeds, from a knight in a stone circle in Limgrave. Hold it in both hands.'), W('Twinblade', 'Many quick hits. Good with anything that has to build up.'),
        T('Green Turtle Talisman', 'Stamina is what stops you, so bring it back faster.'), T('Claw Talisman', 'Katanas have a quick jump attack too.')),
      middle([40, 14, 20, 18, 50, 9, 8, 8], 'Liurnia, Caelid and Altus. Give the weapon the Keen affinity.',
        W('Nagakiba', 'The longest katana. Yura gives it to you.'), W('Godskin Peeler', 'A twinblade with long reach and a skill that spins you through a crowd.'), W('Guardian’s Swordspear', 'With Keen on it, one of the best weapons for pure Dexterity.'),
        A('Sword Dance', 'Two leaping cuts for little FP.'), A('Double Slash', 'Quick, cheap, and both cuts count for bleed.'), T('Winged Sword Insignia', 'You hit in a row all day. Each one hits harder.'), T('Radagon’s Scarseal', 'Three points in four stats while you are short of them. You take a little more damage.')),
      late([60, 18, 25, 18, 80, 9, 8, 8], 'From the Mountaintops on.',
        W('Hand of Malenia', 'Her own katana and her Waterfowl Dance. Needs 48 Dexterity.'), W('Bolt of Gransax', 'Throws lightning across the arena. Take it before the capital burns.'), W('Backhand Blade', 'From the Land of Shadow. Quick on its own, and quicker with one in each hand.'),
        A('Blind Spot', 'Steps round the enemy and cuts from the side. Comes with the Backhand Blade.'), T('Rotten Winged Sword Insignia', 'If you helped Millicent.'), T('Millicent’s Prosthesis', 'If you fought her. It adds 5 Dexterity.'), T('Shard of Alexander', 'For the skills.'), T('Dragoncrest Greatshield Talisman', 'You wear light armor, so this counts more.')),
    ] },
  { id: 'bleed', name: 'Bleed', pic: 'Rivers of Blood', line: 'Fill the bar, watch it burst.', start: 'samurai',
    how: 'Every hit fills a bar. When it is full, a big part of the enemy’s health is gone at once, however strong it is. Stone, ghosts and skeletons do not bleed.',
    cap: 'Arcane makes the bar fill faster up to 45, a little more to 60. Go past that only for damage.',
    stages: [
      early([25, 11, 15, 12, 18, 9, 8, 20], 'Limgrave to Stormveil. Speak to Yura under the ruins by the lake, then go up the river.',
        W('Reduvia', 'A dagger that throws a blade of blood. It is ready at 13 Dexterity and 13 Arcane.'), W('Uchigatana', 'Longer, and it bleeds on its own.'), W('Morning Star', 'If you like a hammer. It bleeds and cracks stone.'),
        A('Bloody Slash', 'A long red cut for a little of your health. On any blade you like.'), T('Erdtree’s Favor', 'A bit of everything until you find the red ones.')),
      middle([40, 14, 20, 12, 30, 9, 8, 40], 'Liurnia, Caelid and Altus. Give the weapon the Blood affinity.',
        W('Eleonora’s Poleblade', 'A twinblade that lands a storm of hits. The bar is full in seconds.'), W('Nagakiba', 'With Blood on it and a second katana in your left hand.'),
        A('Seppuku', 'Stab yourself, and the blade bleeds faster and hits harder for a while.'), A('Bloodhound’s Step', 'A dash you can’t be hit in. It keeps you close.'), T('Lord of Blood’s Exultation', 'The one talisman this build is made for.'), T('Winged Sword Insignia', 'Many hits in a row is all you do.')),
      late([60, 15, 25, 16, 45, 9, 8, 55], 'From the Mountaintops on. You meet Okina on the way to the Fire Giant.',
        W('Rivers of Blood', 'Its skill is a storm of cuts that reaches further than the blade. Most things die before it ends.'), W('Mohgwyn’s Sacred Spear', 'Mohg’s own. Three bursts of blood all around you. Hold it in both hands.'),
        T('Lord of Blood’s Exultation', 'Never take it off.'), T('Shard of Alexander', 'Both weapons live off their skill.'), T('Rotten Winged Sword Insignia', 'Or Millicent’s Prosthesis.'), T('Dragoncrest Greatshield Talisman', 'You stand close and pay with blood.')),
    ] },
  { id: 'magic', name: 'Magic', pic: 'Carian Regal Scepter', line: 'Kill it before it reaches you.', start: 'astrologer',
    how: 'Keep your distance, cast after its swing and not before, and keep a sword for the moment it gets close. Ride to Caelid early: the best first staff and spell lie there on the ground.',
    cap: 'Intelligence pays all the way to 80. Put 20 in Vigor first or you will die to anything.',
    stages: [
      early([20, 20, 9, 10, 12, 32, 7, 9], 'Limgrave, and one quick ride to Caelid. Sellen, under the Waypoint Ruins, is your first teacher.',
        W('Meteorite Staff', 'You can’t upgrade it, and for a long time you don’t need to.'), W('Carian Knight’s Sword', 'A magic sword for when they get close.'),
        S('Rock Sling', 'Three rocks that break stances. They are physical, so magic-proof bosses fall to it too.'), S('Glintstone Pebble', 'Cheap and quick. You use it to the end.'), S('Carian Slicer', 'A blade of light for almost no FP.'), T('Radagon Icon', 'Every spell comes out faster. In the academy.'), T('Graven-School Talisman', 'Every sorcery hits harder. Also in the academy.')),
      middle([35, 25, 12, 12, 18, 60, 7, 9], 'Liurnia, Caelid and Altus. Follow Ranni.',
        W('Academy Glintstone Staff', 'Help Thops and it is yours. The best plain staff for a long time.'), W('Moonveil', 'A katana that throws a wave of magic. It is why this build has 18 Dexterity.'), W('Dark Moon Greatsword', 'Ranni’s gift. Charged swings throw moonlight. Hold it in both hands.'),
        S('Night Comet', 'Bosses don’t see it coming, so they don’t dodge.'), S('Loretta’s Greatbow', 'One heavy arrow from very far.'), S('Adula’s Moonblade', 'Cuts close, flies far, and freezes.'), T('Magic Scorpion Charm', 'A big boost. Physical hits hurt you more, so don’t get hit.'), T('Radagon Icon', 'Stays in.')),
      late([55, 32, 18, 12, 18, 80, 7, 9], 'From the Mountaintops on.',
        W('Carian Regal Scepter', 'The best staff for most spells once you have 60 Intelligence.'), W('Lusat’s Glintstone Staff', 'The hardest hits, but spells cost half as much again.'), W('Azur’s Glintstone Staff', 'The fastest casts, but spells cost more.'),
        S('Ranni’s Dark Moon', 'Freezes, and for a while magic hits the enemy harder.'), S('Comet Azur', 'One long beam. Stand still, hold it down.'), S('Terra Magica', 'A circle on the floor. Cast from inside it and you hit much harder.'), S('Stars of Ruin', 'Twelve stars that follow.'), T('Graven-Mass Talisman', 'The better one of its kind.'), T('Godfrey Icon', 'For the spells you charge.')),
    ] },
  { id: 'faith', name: 'Faith', pic: 'Blasphemous Blade', line: 'Fire, lightning, and you heal yourself.', start: 'confessor',
    how: 'Bless yourself, then fight like a knight with a good weapon in one hand and prayers in the other. You have an answer to every weakness.',
    cap: 'Faith pays all the way to 80 for prayers. For a faith weapon 50 to 60 is enough.',
    stages: [
      early([20, 18, 10, 16, 16, 9, 25, 9], 'Limgrave and the Weeping Peninsula. Brother Corhyn at Roundtable Hold sells the first prayers.',
        W('Winged Scythe', 'In a chest on the Weeping Peninsula, from the first hour. Its skill leaps in with wings of light.'), W('Finger Seal', 'You start with it, and it is fine for a long time.'),
        A('Sacred Blade', 'Throws a wave of light and leaves the weapon holy.'), S('Catch Flame', 'The best thing you can do at arm’s length.'), S('Flame, Grant Me Strength', 'Physical and fire hits get stronger. It lies behind Fort Gael.'), S('Heal', 'Saves your flasks.')),
      middle([40, 22, 15, 22, 16, 9, 45, 9], 'Liurnia, Caelid and Altus. Then the Volcano Manor, for the best faith weapon.',
        W('Blasphemous Blade', 'Its skill throws fire far and heals you with every enemy it hits. From Rykard’s remembrance.'), W('Godslayer’s Seal', 'Makes the black flame prayers stronger.'), W('Halo Scythe', 'Throws rings of light. A rare drop from the knights in the Altus plateau.'),
        S('Black Flame', 'Keeps burning a share of its health, so it is best on big bosses.'), S('Golden Vow', 'You and your friends hit harder and take less.'), S('Lightning Spear', 'For anything that stands in water.'), T('Fire Scorpion Charm', 'For the Blasphemous Blade.'), T('Radagon Icon', 'Prayers come out faster too.')),
      late([55, 25, 20, 22, 16, 9, 75, 9], 'From the Mountaintops on.',
        W('Erdtree Seal', 'The strongest seal once Faith is high. In the prison town under the Volcano Manor.'), W('Blasphemous Blade', 'Nothing replaces it. Bring it to +10.'), W('Gravel Stone Seal', 'For lightning instead of the Erdtree. Take it before the capital burns.'),
        S('Giantsflame Take Thee', 'A ball of fire that breaks stances.'), S('Ancient Dragons’ Lightning Strike', 'Lightning all around you.'), S('Black Blade', 'Maliketh’s own cut. It lowers the enemy’s highest health.'), T('Flock’s Canvas Talisman', 'If you cast.'), T('Shard of Alexander', 'If you use the sword’s skill.'), T('Ritual Sword Talisman', 'The Blade heals you to full again and again, so this stays on.')),
    ] },
  { id: 'dragon', name: 'Dragon', pic: 'Dragon Communion Seal', line: 'Eat hearts. Breathe fire.', start: 'prophet',
    how: 'Kill dragons, trade their hearts at the altar, and become one for a moment. Breath takes long to start, so let a spirit hold the enemy.',
    cap: 'The dragon seal grows with Arcane, all the way to 80. Of Faith you need only what each prayer asks for, 28 at the most.',
    stages: [
      early([25, 18, 8, 11, 13, 7, 23, 15], 'Limgrave, then the Church of Dragon Communion on its island to the west. Kill Agheel in the lake for your first heart.',
        W('Dragon Communion Seal', 'It grows with Arcane as well as Faith. Behind the first locked door in the game.'), W('Reduvia', 'Uses the same Arcane. Keep it in your other hand.'),
        S('Dragonfire', 'Your first breath, for one heart.'), S('Rotten Breath', 'Kills slowly while you ride around. It makes many bosses easy.'), S('Dragonclaw', 'Fast enough to use in a fight. It breaks stances.')),
      middle([40, 22, 12, 12, 18, 7, 28, 40], 'Liurnia, Caelid and Altus. The big hearts open at the Cathedral in Caelid.',
        W('Regalia of Eochaid', 'A sword that throws a spinning blade, and it wants Arcane too.'), W('Ripple Blade', 'An axe that grows with Arcane alone. Pidia sells it.'),
        S('Agheel’s Flame', 'The strong fire breath.'), S('Ekzykes’s Decay', 'The strong rot breath.'), S('Dragonmaw', 'One bite. Slow, and it floors big enemies.'), T('Roar Medallion', 'Breath counts as a roar. Made for you.'), T('Faithful’s Canvas Talisman', 'Until you find the better one.')),
      late([50, 28, 15, 12, 18, 7, 28, 80], 'From the Mountaintops on, and the Land of Shadow.',
        W('Dragon Communion Seal', 'Bring it to +10.'), W('Ripple Blade', 'Still the best match for your stats.'),
        S('Theodorix’s Magma', 'Lava that stays on the floor. Best on something big that stands still.'), S('Greyoll’s Roar', 'The enemy hits softer and takes more.'), S('Bayle’s Tyranny', 'From the hardest dragon of the Land of Shadow. Needs 49 Arcane and no Faith.'), S('Ghostflame Breath', 'Also from the Land of Shadow.'),
        T('Flock’s Canvas Talisman', 'The better canvas.'), T('Roar Medallion', 'Stays in.'), T('Fire Scorpion Charm', 'For the fire and the lava.'), T('Radagon Icon', 'Breath starts sooner.')),
    ] },
];

/** What a stat does and where it stops paying. */
export const CAPS = [
  ['Vigor', 'Your health', '40 is good for the whole game, 60 is where it ends. The first thing to raise in every build.'],
  ['Mind', 'Your FP', 'Pays well to 50 or so. Only casters need more than 20.'],
  ['Endurance', 'Stamina and what you can carry', 'Stamina pays to 50. Raise it when your roll gets slow.'],
  ['Strength', 'Heavy weapons', 'Pays well to 50 or 60, slower to 80. With two hands you have half as much again.'],
  ['Dexterity', 'Fast weapons', 'Pays well to 50 or 60, slower to 80. Spells come out a little faster too.'],
  ['Intelligence', 'Sorceries', 'For spells to 80. For a magic sword 50 is enough.'],
  ['Faith', 'Incantations', 'For prayers to 80. For a holy or burning weapon 50 is enough.'],
  ['Arcane', 'Bleed, poison, dragon prayers, luck', 'Bleed fills faster to 45, a little more to 60. Enemies drop more too.'],
] as const;

/** The level a class is at once it has these stats: a point it has too many of is a level lost. */
export const levelFor = (k: Class, v: readonly number[]) => k.level + v.reduce((n, x, i) => n + Math.max(0, x - k.v[i]), 0);
