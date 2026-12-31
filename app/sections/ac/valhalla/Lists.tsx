// Valhalla's lists: what to get early, stuck puzzles, animals and bosses, the Order, and the expansions. All of them open, in the same rows (Rows.tsx).
import { withBase } from '~/shell/paths';
import { Key, Section, Spoiler, Tips, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import type { Thing } from '../Finder';
import { WITCHES } from './hunts';
import { ORDER } from './order';
import { picsOf, Rows, src, type Row } from './Rows';
import { LINES, PUZZLES } from './stuck';

const day = '2026-12-29', G8 = 'https://game8.co/games/Assassins-Creed-Valhalla/archives/', WIKI = ['Assassin’s Creed Wiki, pictures', 'https://assassinscreed.fandom.com/wiki/Assassin%27s_Creed:_Valhalla'] as [string, string], PP = 'https://www.powerpyx.com/assassins-creed-valhalla-', yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, v = (id: string, by: string, title: string, at = 0) => ({ id, at, title, by });
const B = 'Build first', S = 'Skills', Y = 'Abilities';
export const FIRST: Row[] = ([
  ['bureau', 'Hidden Ones Bureau', B, 'Ravensthorpe', 'Opens the hunt for the Order. Hytham trades their medallions for strong abilities.'],
  ['smith', 'Blacksmith', B, 'Ravensthorpe', 'Improves your gear and lets any piece look like another one.'],
  ['stables', 'Teach your horse to swim', B, 'Any stable', 'No more getting off at every river. Buy stamina too.'],
  ['trade', 'Trading post', B, 'Ravensthorpe', 'A trader at home. After Glowecestrescire he sells very strong weapons.'],
  ['barracks', 'Barracks, then the armory', B, 'Ravensthorpe', 'The barracks open river raids. With what you bring back you build the armory, which saves your sets so you can switch in one go.'],
  ['seer', 'Seer’s Hut', B, 'Ravensthorpe, settlement level 3', 'The way to Asgard, and later to the Isle of Skye.'],
  ['slots', 'More adrenaline slots', S, 'Take these first', 'Each slot is one more ability in a fight. With all four you can also take Gungnir.'],
  ['brush', 'Brush With Death', S, 'Raven side, the yellow part', 'Dodge at the last moment and everyone around you slows down. The best skill in the game for hard fights.'],
  ['fight', 'Fight Ready', S, 'Bear side, the red part', 'You start every fight with one adrenaline slot full.'],
  ['shot', 'Charged Shot, then Cunning Shot', S, 'Wolf side, the blue part', 'Hold a hunter bow and fire two full shots at once. Cunning Shot then gives you adrenaline back for them.'],
  ['idun', 'Idun’s Heart', S, 'One point', 'Gives back the health of the last hit, even after a deep fall.'],
  ['one', 'One weapon, empty left hand', S, 'Three skills', 'Take Single-Hand Defense, Single-Hand Versatility and Riposte. The first hit you take does nothing, and every hit after a parry is critical.'],
  ['harpoon', 'Harpoon Impalement', Y, 'Venonis, Ledecestrescire', 'The strongest one against a single enemy, the witches included.', ['Go in through the stairs under the ground, west of the Venonis viewpoint.', 'Break what blocks the way. The book is at the end.', 'Second level: the tower of Sancta Helena’s Church in Colcestre, Essexe.']],
  ['powder', 'Incendiary Powder Trap', Y, 'Walden, Grantebridgescire', 'Your key to every weak wall and floor. You never have to look for an oil jar again.', ['The book is in the church on the east side of Walden.', 'Break a window to get in, or take the key from the guard.', 'Second level: the tallest tower of Briggworth, in the north of Suthsexe.']],
  ['nornir', 'Focus of the Nornir', Y, 'Offchurch, Ledecestrescire', 'Time slows down while you shoot.', ['Go down into the ground through the church.', 'In the last room, squeeze through the gap on the right.', 'Second level: Bolingbroc Castle, in the east of Lincolnscire.']],
  ['thorn', 'Thorn of Slumber', Y, 'Gryttirsand, Rygjafylke', 'Puts anyone who is not a boss to sleep.', ['Climb to the second floor of the tower in the middle.', 'Shoot the wood over the ladder and climb down to the book.', 'Second level: Dover Fortress in Cent. The key is on top of the tower behind the building.']],
  ['fire', 'Fire Strike', Y, 'Hytham, for six medallions', 'Your weapon burns for 20 seconds.'],
] as const).map(([id, name, group, sub, what, steps]) => ({ id: 'first-' + id, name, group, sub, what, steps }));
export const Early = () => (
  <AcPage game="valhalla" checked={day} title="Get these early" art="get-these-early" at="50% 45%" noButtons noSpoilers intro="What to build, learn and find first, so the next hundred hours are easier."
    sources={[['Game8, every book of knowledge', G8 + '330023'], ['Game8, skills', G8 + '305852'], ['JorRaptor, what I wish I knew', yt('Atm03ARH6KU')], ['PowerPyx, all abilities', PP + 'all-ability-locations/'], ['PowerPyx, trophy guide', PP + 'trophy-guide-roadmap/'], ['Legacy Gaming, tips', yt('xoq4985klaY')], WIKI]}>
    <Section id="first" title="In this order"><Rows list={FIRST} what="things to get" tick="Got it" lines={{ [B]: 'Your village pays you back for the whole game, so spend your first supplies here.', [S]: 'Every skill point also makes you stronger, so nothing is wasted. You can take them all back for free.', [Y]: 'Each one is a book in the world. A second book makes the same ability stronger.' }} /></Section>
    <Section id="know" title="What the game doesn’t tell you"><Tips tips={[
      ['Save by hand in every region', 'Mysteries sometimes break. A save from before you started the region gets you out.'],
      ['A mystery won’t start?', 'Load an older save, travel to another map and back, or switch between the two Eivors.'],
      ['Nothing can be missed', 'Since patch 1.1.0 you can go back for everything after the story.'],
      ['Health doesn’t come back by itself', 'Eat berries and mushrooms, carry rations, or sleep in your bed.'],
      ['Red signs can’t be blocked', 'Dodge them. Everything else can be parried, with any weapon, no shield needed.'],
      ['Two daggers', 'Fast enough that most people can’t hit back. Good against Zealots.'],
      ['Keep your hood on', 'There is a switch for it in the gameplay settings.'],
      ['Find the place with your raven', 'If a quest says “locate area”, zoom in with the raven until you see a green ring.'],
    ]} /></Section>
  </AcPage>
);

export const Puzzles = () => (
  <AcPage game="valhalla" checked={day} title="Stuck puzzles" art="stuck-puzzles" at="50% 18%" noButtons noSpoilers intro="The answer first, then the steps, each with its map and a photo: the well of Asgard, every standing stone, mushroom, altar and cairn, and all 21 treasure maps."
    sources={[['Game8, standing stones, mushrooms, cairns and altars', G8 + '309418'], ['PC Gamer, treasure maps', 'https://www.pcgamer.com/ac-valhalla-treasure-hoard-map-locations'], ['PowerPyx, treasure maps', PP + 'all-treasure-hoard-map-locations-solutions/'], ['PowerPyx, unseal the well', PP + 'how-to-unseal-the-well-asgard-well-traveled/'], ['PowerPyx, Taking Root', PP + 'taking-root-walkthrough/'], ['PowerPyx, standing stones', PP + 'all-standing-stones-locations/'], ['PowerPyx, mushrooms', PP + 'all-fly-agaric-locations/'], ['PowerPyx, altars', PP + 'all-offering-altar-locations/'], ['PowerPyx, cairns', PP + 'all-cairn-locations/'], WIKI]}>
    <Section id="all" title="Where are you stuck?"><Rows list={PUZZLES} what="answers: well, seal, crosses" tick="Solved" lines={LINES} /></Section>
    <Section id="videos" title="If you’d rather watch it done"><div className="va-watch">
      <Watch clip={v('4fnYPAderLo', 'Gaming with Abyss', 'All standing stones', 5)}>Standing stones</Watch><Watch clip={v('UH5VBJ66cGA', 'Gaming with Abyss', 'All cairns', 5)}>Cairns</Watch><Watch clip={v('HJ9Dde3pSeE', 'AndyReloads', 'All treasure maps', 36)}>Treasure maps</Watch><Watch clip={v('5jvBTloxP0w', 'PowerPyx', 'Unseal the well')}>The well of Asgard</Watch><Watch clip={v('QK4bEDG1Z4A', 'Lord Fenton Gaming', 'Fairy Glen', 381)}>Fairy Glen</Watch>
    </div></Section>
  </AcPage>
);

const gr = (at: number, title: string) => v('-vnLKUqltkQ', 'GamesRadar', title, at), ar = (at: number, title: string) => v('WrlrHUVJdv4', 'AndyReloads', title, at), sb = (at: number, title: string) => v('G45cMCp7oec', 'Silverbakk', title, at);
const AN = 'Legendary animals', DR = 'Lost Drengr', WI = 'Daughters of Lerion';
export const BEASTS: Row[] = ([
  ['elk', 'Elk of Bloody Peaks', AN, 'Rygjafylke, on the mountain west of Fornburg, by the pond on top', gr(81, 'Elk of Bloody Peaks'), 'Shoot the weak spot on its side, just above the legs. It falls and you can stun it.'],
  ['shuck', 'Black Shuck', AN, 'East Anglia, in the temple across the river from Sutton Hoo', gr(94, 'Black Shuck'), 'Very fast. Quick attacks and parries.'],
  ['corpse', 'The Corpse Feeders', AN, 'Oxenefordscire, in the empty village north-east of Buckingham', gr(110, 'The Corpse Feeders'), 'Three wolves. Kill one after the other, it gets easier each time.'],
  ['beast', 'Beast of the Hills', AN, 'Sciropescire, under the Uriconium Ruins, south-west of Quatford', gr(194, 'Beast of the Hills'), 'A giant bear in a cave. The way in is at the ruins, 120 meters from the mark on the map.'],
  ['gemad', 'Gemad-Wulf', AN, 'Lincolnscire, in the ruins south of the river Humbre', gr(139, 'Gemad-Wulf'), 'It calls other wolves. Kill those first.'],
  ['sow', 'Aelfred’s Battle-Sow', AN, 'Suthsexe, south-west of Croindene, behind a low stone wall', gr(163, 'Aelfred’s Battle-Sow'), 'She brings helpers. Clear them away if they get in your way.'],
  ['swine', 'The Blood Swine', AN, 'Eurvicscire, in the marsh by the river', gr(230, 'The Blood Swine'), 'Dodge the charge to the side and hit back.'],
  ['bear', 'Bear of the Blue Waters', AN, 'Hordafylke, alone on the island in the middle', ar(214, 'Bear of the Blue Waters'), 'Too far north at the start of the game. Come back after the story.', 310],
  ['lynx', 'Wildcats of the Weald', AN, 'Hamtunscire, across the river south-west of Wincestre', gr(212, 'Wildcats of the Weald'), 'Two lynxes at once. Kill the weaker one first, then you only have to watch one.', undefined, 'elder young lynx dark werham'],
  ['moose', 'O Yan Do’ Ne', AN, 'Vinland, on the flat cliff where four rivers meet', ar(276, 'O Yan Do’ Ne'), 'A moose. Your bare fists are enough.'],
  ['stein', 'Steinnbjorn', AN, 'Jotunheim, just north of the Serpent’s Tree', gr(258, 'Steinnbjorn'), 'The strongest enemy of the main game. Stay right beside him. You don’t need him for Master Hunter.', 400],
  ['stout', 'Black Stout', AN, 'Connacht, in the camp south of Clogher. Wrath of the Druids', undefined, 'A huge boar. Dodge the charge, then hit the weak points on its legs while it rests.', 453],
  ['erik', 'Erik Loyalskull', DR, 'Rygjafylke, deep in Hildesvini’s Crag, north-east of Fornburg', sb(81, 'Erik Loyalskull'), 'Take all the rations you can carry. Parry, hit twice, step back. The stun takes half his health. When he throws axes, dodge until he is done.', 50],
  ['fish', 'Thor the Fishmonger', DR, 'East Anglia, at the fishing hut north-east of Northwic', sb(106, 'Thor the Fishmonger'), 'Two spears, so he reaches far. Parry his quick stabs one after the other and he loses his balance. Dodge the red signs.', 100],
  ['nokk', 'Nokkfylla Shine-Eye', DR, 'Eurvicscire, Brunton Turret, on the wall in the north', sb(141, 'Nokkfylla Shine-Eye'), 'Light and heavy hits don’t stop him. Kick him over with Kick of Tyr, then stomp. Focus of the Nornir gives you time for his weak spots.', 280],
  ['goda', 'Gotafrid Fairrobes', DR, 'Eurvicscire, in the villa east of the Petuaria Ruins', sb(194, 'Gotafrid Fairrobes'), 'He keeps changing weapons and throws a lot. Fight away from the weapon racks. Three parries in a row knock him down.', 310, 'godafrid'],
  ['skeg', 'Skegjold Frenzy-Seeker', DR, 'Snotinghamscire, the ruins of Thynghowe', sb(248, 'Skegjold Frenzy-Seeker'), 'Drink from the big pot beside her first. It fills your adrenaline during the fight. She heals all the time, so poison or fire works best, and don’t let her rest.', 310],
  ['orwig', 'Orwig Neverdeath', DR, 'Hordafylke, on the cliff north of Alrekstad', sb(308, 'Orwig Neverdeath'), 'Two heavy shields. Push him off the cliff with the harpoon or a kick. That is the whole fight.', 370],
  ['down', 'Hogne Sea-Tossed', DR, 'Connacht, on Downpatrick Head. Wrath of the Druids', v('JblWLWNeKVE', 'PowerPyx', 'Dublin Champion set'), 'Fast, and he always charges straight at you, so step to the side. You can knock him off the cliff. He has the Dublin Champion breeches.', 449],
  ['ulster', 'Blud the Giant', DR, 'Ulster, on the Giant’s Causeway in the north-east. Wrath of the Druids', v('JblWLWNeKVE', 'PowerPyx', 'Dublin Champion set'), 'Two huge weapons, but she is slow after every swing. Dodge to the side when she jumps, backwards when she sweeps. She has the Dublin Champion armor.'],
] as const).map(([id, name, group, sub, at, what, power, k]): Row => ({ id: 'boss-' + id, name, group, sub, at: at as Thing['at'], what, k, tag: power ? `Power ${power}` : undefined })).concat(WITCHES.map(w => ({ id: w.id, name: w.name.replace('Beat ', ''), group: WI, sub: w.where, at: { id: w.at![0], at: w.at![1], by: w.at![2], title: w.name }, what: w.how, tag: `Power ${w.power}`, facts: [['Drops', 'A piece of Thor’s armor and a dagger for the helmet']] as const })));
export const Beasts = () => (
  <AcPage game="valhalla" checked={day} title="Boss fights" art="animals-and-bosses" at="50% 45%" noButtons noSpoilers intro="Every legendary animal, Lost Drengr and witch: where they are, how strong, and what works."
    sources={[['Game8, legendary animals', G8 + '328669'], ['Game8, Lost Drengr', G8 + '309418'], ['PowerPyx, legendary animals', PP + 'all-alpha-animals-locations/'], ['PowerPyx, Lost Drengr', PP + 'all-lost-drengr-locations/'], ['PowerPyx, Daughters of Lerion', PP + 'all-daughters-of-lerion-locations/'], ['GamesRadar, legendary animals', yt('-vnLKUqltkQ')], ['AndyReloads, legendary animals', yt('WrlrHUVJdv4')], ['Silverbakk, all Lost Drengr', yt('G45cMCp7oec')], WIKI]}>
    <Section id="all" title="Who is next?" ><Rows list={BEASTS} what="animals and bosses" tick="Beaten" watch="Watch the fight" lines={{ [AN]: 'Ten of them count for Master Hunter: all but Steinnbjorn and Black Stout.', [DR]: 'Warriors who fought beside Ragnar and want to die in a good fight. Talk to them and it starts.', [WI]: 'The three witches. Each one has a piece of Thor’s armor.' }} /></Section>
    <Section id="tips" title="If one is too strong"><Tips tips={[['Lower the difficulty', 'You can do that in the middle of the game and turn it back after the fight. You lose nothing.'], ['Harpoon Impalement', 'Hits a single enemy harder than any other ability.'], ['Shoot from far away', 'With the Huntsman set you do more damage from 20 meters. Animals have to run to you first.'], ['Poison and two daggers', 'The best mix against the witches.']]} /></Section>
  </AcPage>
);

const TARGETS: Row[] = ORDER.map(o => { const who = picsOf('who-' + o.id.slice(4))[0]; return { id: o.id, name: o.name, tag: o.power ? `Power ${o.power}` : undefined, group: o.group, sub: o.where, at: o.at, what: o.what, steps: o.steps, k: o.auto ? 'story' : 'clue', more: o.real ? <Spoiler what={o.id === 'ord-father' ? 'Who it is' : 'The real name and face'}><p className="va-who">{who && <img src={withBase(src(who[0]))} alt="" />}<b>{o.real}</b></p></Spoiler> : undefined }; });
export const TheOrder = () => (
  <AcPage game="valhalla" checked={day} title="The Order" art="the-order" at="50% 33%" noButtons intro="All 45: where they are and every clue in order. Only code names are shown. The real ones stay hidden until you ask."
    sources={[['Game8, the whole Order', G8 + '315351'], ['PC Gamer, the Zealots', 'https://www.pcgamer.com/assassins-creed-ac-valhalla-zealots-locations-all'], ['PowerPyx, the whole Order', PP + 'all-order-of-the-ancients-locations/'], ['PowerPyx, the video', yt('_eLnSQq4KRM')], ['PowerPyx, Children of Danu', PP + 'all-children-of-danu-locations/'], WIKI]}>
    <Section id="all" title="Who is left?" sub="13 die in the story by themselves. You can go straight to most of the others without their clues."><Rows list={TARGETS} what="targets" video={{ id: '_eLnSQq4KRM', by: 'PowerPyx' }} tick="Killed" watch="Watch the kill" lines={{ Zealots: 'Fifteen riders in white helmets. The map shows where each one was seen, but they keep moving.' }} /></Section>
    <Section id="how" title="Make it easier"><Tips tips={[
      ['Zealots move, the others don’t', 'Wait on a main road and look at the map now and then. The white helmet shows when one is within a few hundred meters.'],
      ['Mark a Zealot that is too strong', 'Look at him once with Odin’s Sight. From then on the Order menu shows where he is.'],
      ['Let them come to you', 'Kill Leofrith at the end of the Ledecestrescire story and the Zealots hunt you.'],
      ['What you get', 'A medallion for each one. Hytham trades them for abilities, and for all 45 he gives you Thor’s Cloak.'],
      ['In Ireland there are ten more', 'The Children of Danu. Five die in the story of Wrath of the Druids.'],
    ]} /><div className="ac-gap"><Key href="/assassins-creed/valhalla/legendary-gear" end="go">Thor’s armor and Mjolnir, step by step</Key></div></Section>
  </AcPage>
);

const EX = 'Start an expansion', SK = 'Isle of Skye', EV = 'Everyday things', sk = (at: number, title: string) => v('QK4bEDG1Z4A', 'Lord Fenton Gaming', title, at);
export const EXTRAS: Row[] = [
  { id: 'ex-skye', name: 'Isle of Skye', group: EX, sub: 'Free, meet Kassandra', k: 'fated encounter odyssey crossover edyt', what: 'Talk to Edyt next to Valka’s hut in Ravensthorpe and say “Let’s go to Skye”.', steps: ['Get your settlement to level 4.', 'Build the Seer’s Hut and finish the quest A Wise Friend, so Valka has moved in.', 'Edyt stands in the north-west of the village.'] },
  { id: 'ex-druids', name: 'Wrath of the Druids', group: EX, sub: 'Ireland, paid', k: 'dublin azar', what: 'Go to Ravensthorpe. A horn sounds, a visitor has come by ship. Its enemies grow with you, so you can start whenever you like.' },
  { id: 'ex-paris', name: 'The Siege of Paris', group: EX, sub: 'Francia, paid', k: 'francia melun', what: 'Finish Ledecestrescire or Grantebridgescire, then go to Ravensthorpe and talk to the visitors. Power 200 is a good start.' },
  { id: 'ex-ragnarok', name: 'Dawn of Ragnarök', group: EX, sub: 'Svartalfheim, paid, not in the season pass', k: 'svartalfheim havi', what: 'A new quest shows up in Ravensthorpe: sleep under the tree. The main menu can also start it with a ready-made hero.' },
  { id: 'ex-saga', name: 'The Forgotten Saga', group: EX, sub: 'Niflheim, free', k: 'roguelite hel', what: 'Start the quest A Gift From the Otherworld in Ravensthorpe. You can play it again and again.' },
  { id: 'ex-river', name: 'River raids', group: EX, sub: 'Free', k: 'vagn foreign supplies armory', what: 'Build the barracks. What you bring home pays for the armory.' },
  { id: 'ex-stones', name: 'Fairy Glen', group: SK, sub: 'Standing stones', at: sk(381, 'Fairy Glen'), what: 'Move the platform, climb on it and line up the picture.' },
  { id: 'ex-drink', name: 'The Drink of the Picts', group: SK, sub: 'World event', k: 'barley wheat firefly', at: sk(446, 'The Drink of the Picts'), what: 'Two crushed barley, one wheat and one firefly. The fireflies are north of the man, behind a tree.', steps: ['Climb into the hut through the window and take the list.', 'Pick up what glows in Odin’s Sight.', 'Bring it back.'] },
  { id: 'ex-neist', name: 'Haunting of Neist Point', group: SK, sub: 'World event', at: sk(621, 'Haunting of Neist Point'), what: 'Climb the tower and talk to the man.' },
  { id: 'gear-skye-spear', name: 'Spear of Leonidas', group: SK, sub: 'Mythical', at: sk(768, 'Spear of Leonidas'), what: 'Kill Macbeth for the key. The chest is in the hut next to him.' },
  { id: 'gear-skye-sword', name: 'Hero’s Sword', group: SK, sub: 'Mythical', at: sk(1296, 'Hero’s Sword'), what: 'Two keys: an enemy at the north end of the camp has one, the other is in the red tent by the shore.' },
  { id: 'ex-comb', name: 'Bil’s comb', group: EV, sub: 'Norway, Comb of Champions', k: 'frozen pond', what: 'It lies at the bottom of the frozen pond. Look with Odin’s Sight, then dive in and out fast.' },
  { id: 'ex-mount', name: 'Change your horse', group: EV, sub: 'Any stable', k: 'mount wolf', what: 'Talk to the stable master in Ravensthorpe or in any town. The same menu trains it.' },
  { id: 'ex-hood', name: 'Keep the hood on in fights', group: EV, sub: 'Settings', k: 'hood option', what: 'Gameplay settings. It came with a late update and is off at first.' },
  { id: 'ex-look', name: 'Look like an old hero', group: EV, sub: 'Free outfits', k: 'transmog ezio altair legacy outfit', what: 'Get the old outfits in the rewards of Ubisoft Connect. Then change the look of your armor at the blacksmith: the numbers stay.' },
  { id: 'ex-day', name: 'Change the time of day', group: EV, sub: 'Meditate', k: 'night', what: 'Pick meditate on the item wheel. The Magister’s set works only at night.' },
  { id: 'ex-orlog', name: 'All 19 Orlog players', group: EV, sub: 'Achievement Orlog Champion', k: 'dice', what: 'Two in Norway, in Stavanger and Fornburg, and 17 in England. The map marks them.' },
];
export const Extras = () => (
  <AcPage game="valhalla" checked={day} title="Expansions" art="expansions-and-extras" at="50% 40%" noButtons noSpoilers intro="How to start each expansion, everything on the Isle of Skye, and the small things everyone looks up."
    sources={[['Hold to Reset, the Isle of Skye', 'https://holdtoreset.com/how-to-start-assassins-creed-valhalla-a-fated-encounter'], ['GameSpot, the crossover', 'https://gamespot.com/articles/how-to-start-assassins-creed-valhalla-crossover-stories/1100-6499164/'], ['Twinfinite, Wrath of the Druids', 'https://twinfinite.net/guides/assassins-creed-valhalla-wrath-druids-dlc-start/'], ['GamesRadar, The Siege of Paris', 'https://www.gamesradar.com/siege-of-paris-how-to-start-assassin-s-creed-valhalla'], ['Sportskeeda, Dawn of Ragnarök', 'https://www.sportskeeda.com/esports/how-start-assassin-s-creed-valhalla-dawn-ragnarok'], ['Gamesfuze, The Forgotten Saga', 'https://gamesfuze.com/guides/assassins-creed-valhalla-how-to-unlock-the-forgotten-saga/'], ['PowerPyx, Isle of Skye', PP + 'isle-of-skye-mysteries-walkthrough/'], ['Lord Fenton Gaming, all of Skye', yt('QK4bEDG1Z4A')], ['Game8, Comb of Champions', G8 + '306574'], WIKI]}>
    <Section id="all" title="What do you need?"><Rows list={EXTRAS} what="extras" /></Section>
  </AcPage>
);
