// Valhalla's lists: what to get early, stuck puzzles, animals and bosses, the Order, and the expansions.
import { Key, Section, Spoiler, Tips } from '~/sections/aaa';
import { AcPage } from '../core';
import { Finder, type Thing } from '../Finder';
import { WITCHES } from './hunts';
import { ORDER } from './order';

const day = '2026-12-28', PP = 'https://www.powerpyx.com/assassins-creed-valhalla-', yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, v = (id: string, by: string, title: string, at = 0) => ({ id, at, title, by });
const B = 'Build first', S = 'Skills', Y = 'Abilities';
export const FIRST: Thing[] = ([
  ['bureau', 'Hidden Ones Bureau', B, 'Ravensthorpe', 26, 'Opens the hunt for the Order. Hytham pays for their medallions with strong abilities.'],
  ['smith', 'Blacksmith', B, 'Ravensthorpe', 40, 'Improves your gear and lets any piece look like another one.'],
  ['stables', 'Teach your horse to swim', B, 'Any stable', 135, 'No more getting off at every river. Buy stamina too.'],
  ['trade', 'Trading Post', B, 'Ravensthorpe', 50, 'A trader at home. After Glowecestrescire he sells very strong weapons.'],
  ['barracks', 'Barracks, then the Armory', B, 'Ravensthorpe', 101, 'The barracks open river raids. With what you bring back you build the armory, which saves your sets so you can switch in one go.'],
  ['seer', 'Seer’s Hut', B, 'Settlement level 3', 78, 'The way to Asgard, and later to the Isle of Skye.'],
  ['slots', 'More adrenaline slots', S, 'First of all', 212, 'Each slot is one more ability in a fight. With all four you can also take Gungnir.'],
  ['brush', 'Brush with Death', S, 'Raven', 240, 'Dodge at the last moment and time slows down.'],
  ['idun', 'Idun’s Heart', S, 'One point', 276, 'Gives back the health of the last hit, even after a deep fall.'],
  ['fight', 'Fight Ready', S, 'One point', 258, 'You start every fight with one adrenaline slot full.'],
  ['shot', 'Cunning Shot', S, 'One point', 288, 'Charged shots with a hunter bow give adrenaline back. You need the charged shot first.'],
  ['one', 'One weapon, empty left hand', S, 'Three skills', 309, 'Take Single-Hand Defense, Single-Hand Versatility and Riposte. The first hit you take does nothing, and every hit after a parry is critical.'],
  ['harpoon', 'Harpoon Impalement', Y, 'Ledecestrescire', 371, 'The strongest one against a single enemy, the witches included. Its second level is in a church in Essexe.'],
  ['powder', 'Incendiary Powder Trap', Y, 'Walden monastery, Grantebridgescire', 517, 'Your key to every weak wall and floor. You never have to look for an oil jar again.'],
  ['nornir', 'Focus of the Nornir', Y, 'Offchurch, Ledecestrescire', 463, 'Time slows down while you shoot. The second level is in Bolingbroc Castle, Lincolnscire.'],
  ['thorn', 'Thorn of Slumber', Y, 'Norway', 485, 'Puts anyone who is not a boss to sleep. Look for a watchtower in Rygjafylke and shoot through its floor.'],
  ['fire', 'Fire Strike', Y, 'Hytham, six medallions', 402, 'Your weapon burns for 20 seconds.'],
] as const).map(([id, name, group, sub, at, what]) => ({ id: 'first-' + id, name, group, sub, what, at: v('Atm03ARH6KU', 'JorRaptor', name, at) }));
export const Early = () => (
  <AcPage game="valhalla" checked={day} title="Get these early" art={1} at="50% 45%" noButtons noSpoilers intro="What to build, learn and find first, so the next hundred hours are easier. Every line has the exact second of a video."
    sources={[['JorRaptor, what I wish I knew', yt('Atm03ARH6KU')], ['PowerPyx, all abilities', PP + 'all-ability-locations/'], ['PowerPyx, trophy guide', PP + 'trophy-guide-roadmap/'], ['Legacy Gaming, tips', yt('xoq4985klaY')]]}>
    <Section id="first" title="In this order"><Finder list={FIRST} what="things to get" tick="Got it" by="Kind" /></Section>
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

const G = { story: 'Stuck in the story', stones: 'Standing stones', shroom: 'Mushrooms', altar: 'Altars', cairn: 'Cairns', map: 'Treasure maps' };
const st = (at: number, title: string) => v('4fnYPAderLo', 'Gaming with Abyss', title, at), ca = (at: number, title: string) => v('UH5VBJ66cGA', 'Gaming with Abyss', title, at), tm = (at: number, title: string) => v('HJ9Dde3pSeE', 'AndyReloads', title, at);
const row = (key: string, group: string, l: readonly (readonly [name: string, sub: string, what: string, at?: Thing['at']])[]): Thing[] => l.map(([name, sub, what, at], i) => ({ id: `puz-${key}-${i + 1}`, name, group, sub, what, at }));
export const PUZZLES: Thing[] = [
  { id: 'puz-well', name: 'Unseal the well', group: G.story, sub: 'Asgard, Well-Traveled', k: 'light beam laser mirror urd', at: v('5jvBTloxP0w', 'PowerPyx', 'Unseal the well'), what: 'Send light to both mirrors beside the well. One beam goes straight, the other zigzags around the room.', steps: ['Turn the first orb so its beam hits the mirror on the ceiling. It splits in two.', 'Climb down to the well and push the movable orb beside the mirror plate.', 'Climb back up and aim one beam at that orb. It lights the first mirror.', 'Aim the other beam at the last orb, at the back of the room.', 'Point that orb at the second mirror.', 'The green fog is gone. After the scene, dive to the bottom to get out.'] },
  { id: 'puz-root', name: 'The root of a mountain', group: G.story, sub: 'Asgard, Taking Root', k: 'seed ivaldi gleipnir', what: 'Burn the stone seed, then throw it into the pond.', steps: ['Climb the viewpoint in the south-west, the highest mountain, and jump into the haystack.', 'The seed lies in front of it. Throw a torch at the hay so the seed burns.', 'Carry the seed to the edge and throw it down into the pond.', 'Jump after it. The root has grown there.'] },
  { id: 'puz-cat', name: 'The cat’s footfall', group: G.story, sub: 'Asgard, A Feline’s Footfall', k: 'feline ivaldi gleipnir', what: 'Follow the cat statue. Each time you touch it, it moves on.', steps: ['Go to the viewpoint in the middle of Asgard and dive into the pond.', 'Climb the wall in front of you to the first cat.', 'Follow it over the pillars, along the zipline and back onto the pillars.', 'The ninth one sits on a jumping point. Leap into the hay and pick up the footfall.'] },
  { id: 'puz-wake', name: 'Leave Asgard', group: G.story, sub: 'Asgard and Jotunheim', k: 'exit return england wake up', what: 'Finish the first quest there. Then a grey eye in the north-west of the map wakes you up.' },
  { id: 'puz-aegir', name: 'What did you do last night?', group: G.story, sub: 'Jotunheim, Aegir’s Daughters', k: 'boar drunk mystery', what: 'Look at three things near the house: the boar, the boat and the cart.', steps: ['The boar is on the road in front of the house.', 'The broken boat lies on top of the big mead cauldron.', 'The barrels are on the roof across from it.'], warn: ['Nothing happens at the boar?', 'Go back and kill it.'] },
  { id: 'puz-offchurch', name: 'The locked door in Offchurch', group: G.story, sub: 'Ledecestrescire, Tilting the Balance', k: 'crypt key', at: v('qulx0r4Fwlk', 'I.Eat.Games.', 'The door in Offchurch', 28), what: 'It only opens during the main quest Tilting the Balance. The key is on the man in the crypt.', steps: ['Start the quest first. Come earlier and the door stays shut.', 'Go down into the crypt and follow the quest.', 'Kill the skirmisher and take the key off him.'], facts: [['Behind it', 'The axe Sepulcher']] },
  { id: 'puz-sigurd', name: 'Find Sigurd', group: G.story, sub: 'Oxenefordscire, Brewing Rebellion', k: 'buckingham alehouse', what: 'He is in the fisher’s hut by the river, 80 meters south-west of the alehouse of Buckingham.' },
  { id: 'puz-soma', name: 'Find Soma in the swamp', group: G.story, sub: 'Grantebridgescire', k: 'great scattered army longship', what: 'Follow the bodies. They lead you to her camp.', steps: ['Go to the green marker and kill the enemies around the prisoners.', 'Free the one who wants to talk. Soma fled east, he says.', 'Use Odin’s Sight and go from one body to the next.'] },
  { id: 'puz-gorm', name: 'Find Gorm', group: G.story, sub: 'Vinland, Hunter of Beasts', k: 'narfljot', what: 'Narfljot Camp, the one furthest west. The game gives you no marker on purpose.' },
  ...row('stone', G.stones, [
    ['Ledecestrescire', 'Standing stones', 'The video shows the exact spot.', st(5, 'Ledecestrescire')], ['Grantebridgescire', 'Standing stones', 'Climb the tree just outside the circle.', st(87, 'Grantebridgescire')], ['East Anglia', 'Seahenge', 'Stand due west of the stones and look due east.', st(129, 'Seahenge')],
    ['Eurvicscire', 'Standing stones', 'Break the ice south of the stones and stand in the hole.', st(196, 'Eurvicscire')], ['Snotinghamscire, the cliff', 'Standing stones', 'Break the ice walls at the foot of the cliff, go into the cave and turn around halfway.', st(232, 'Snotinghamscire, the cliff')], ['Snotinghamscire, Aescforda Stones', 'In the middle of the region', 'Break the ice that blocks the view, then stand on the floating ice to the left.', st(271, 'Aescforda Stones')],
    ['Sciropescire', 'Standing stones', 'From the top of the cliff above the stones.', st(328, 'Sciropescire')], ['Glowecestrescire, east', 'Standing stones', 'Go south of the stones and look back to the middle.', st(396, 'Glowecestrescire, east')], ['Glowecestrescire, the river', 'In the south-east corner', 'From the empty boat. Row slowly until it fits.', st(436, 'Glowecestrescire, the river')],
    ['Stonehenge', 'Hamtunscire', 'Look to the north-west, where the stones seem to make a circle.', st(565, 'Stonehenge')], ['Aveberre Megaliths', 'West Hamtunscire', 'On the second tall pillar out from the middle.', st(610, 'Aveberre Megaliths')], ['Cent', 'Standing stones', 'Crouch if it nearly fits.', st(665, 'Cent')], ['Vinland', 'Standing stones', 'Move the platforms first, starting from the middle.', st(710, 'Vinland')], ['Isle of Skye', 'Fairy Glen', 'Move the platform and climb on it.', v('QK4bEDG1Z4A', 'Lord Fenton Gaming', 'Fairy Glen', 381)]]),
  ...row('mush', G.shroom, [
    ['Rygjafylke', 'Three gates', 'Thor with the hammer, then the woman, then the last gate with a statue.', v('6w05kq5oCvc', 'CompletionCore Gaming', 'Rygjafylke')], ['Ledecestrescire', 'Five gates', 'Always the gate the seal looks at. It turns to the next one each time.'], ['Grantebridgescire', 'Three fires', 'Light the three braziers that stand in front of gates.', v('F6SPUAIpFDA', 'villevn', 'Grantebridgescire')],
    ['East Anglia', 'Three gates', 'Right, right again past the two shields, then the middle one with the pale blue flowers.'], ['Oxenefordscire', 'Five gates', 'Count the crosses beside each gate and go from one to five.', v('OReAdLqPRio', 'CompletionCore Gaming', 'Oxenefordscire')], ['Sciropescire', 'Blue and red flames', 'Blue for the flames inside a ring of stones, red for the others.'],
    ['Cent', 'Four gates', 'Fish, corpses, antlers, birds.', v('ZP7__uJumLc', 'CompletionCore Gaming', 'Cent')], ['Essexe', 'Six flames', 'Facing the gate, from left to right: blue, red, red, blue, blue, red.'], ['Glowecestrescire', 'Six braziers and a boat', 'Look at the banner on the statue at the back. Shoot every brazier whose statue has the same sign, and the one at the back too.'],
    ['Hordafylke', 'A fight', 'Four strong enemies at once. Come back above power 300.', v('0xA6F9FQ5xM', 'toxytocin', 'Hordafylke')], ['Lincolnscire', 'A fight', 'Kill the bears.'], ['Suthsexe', 'A fight', 'Kill them all.'], ['Eurvicscire', 'A fight', 'Kill them all.'], ['Snotinghamscire', 'A fight', 'One giant, on the frozen lake.'], ['Hamtunscire', 'A fight', 'Two archers, then the boar, then the giant. Two daggers keep him from hitting back.']]),
  ...row('altar', G.altar, [
    ['Ledecestrescire', 'Offering altar', '3 hare’s feet. The hares are all around you.'], ['Grantebridgescire', 'Offering altar', '10 small bullheads. The river by Ravensthorpe is full of them.'], ['East Anglia', 'Offering altar', '200 silver.'], ['Sciropescire', 'Offering altar', '5 small brown trout, from the rivers of the region.'], ['Essexe', 'Offering altar', '50 iron ore.'], ['Suthsexe', 'Offering altar', '50 leather.'], ['Eurvicscire', 'Offering altar', '5 fabric.'], ['Glowecestrescire', 'Offering altar', '10 small bullheads.'], ['Snotinghamscire', 'Mam Tor Stone', '3 titanium.'], ['Asgard', 'Offering altar', 'All 30 of Ymir’s Tear Stones.'], ['Jotunheim', 'Offering altar', 'Ymir’s Blood Stones from all over Jotunheim.'], ['Dublin', 'Ireland', '50 delicacies. The trade posts Athlone and Ardmel make them.'], ['Meath', 'Ireland', '5 big sturgeons.'], ['Connacht', 'Ireland', 'Deer hoofs. The deer are in the meadow to the south-west.'], ['Ulster', 'Ireland', '25 luxuries, from chests and trade posts.']]),
  ...row('cairn', G.cairn, ([['Hordafylke', 'By Torgharren Rock', 5], ['East Anglia', '', 85], ['Ledecestrescire', '', 149], ['Eurvicscire', '', 232], ['Snotinghamscire', 'Above the waterfall west of Hemthorpe', 402], ['Sciropescire', '', 472], ['Glowecestrescire, first', '', 586], ['Glowecestrescire, second', '', 688], ['Heald Tor', 'Hamtunscire', 824], ['Suthsexe', '', 1048], ['Vinland', '', 1151], ['Asgard', '', 1272], ['Jotunheim', '', 1337]] as const).map(([name, sub, at]) => [name, sub || 'Cairn', 'Flat, wide stones at the bottom, the tall one last. The video shows a stack that holds.', ca(at, name)] as const)),
  ...row('map', G.map, ([['Rygjafylke', '', 36], ['Ledecestrescire', 'Under the ground, just south of the mark', 83], ['Grantebridgescire', 'In the hand of the statue on the tower', 141], ['East Anglia', '', 209], ['Oxenefordscire', '', 282], ['Lunden', 'In a well. Shoot its lid open', 344], ['Sciropescire', '', 394], ['Cent', '', 451], ['Lincolnscire', '', 502], ['Suthsexe, Crawelie', '', 560], ['Suthsexe, the abbey', '', 612], ['Suthsexe, the witch’s house', '', 656], ['Suthsexe, the tree shop', 'The password is Raven. Buy everything the girl has', 715], ['Essexe', '', 775], ['Eurvicscire', '', 845], ['Jorvik', '', 900], ['Glowecestrescire', '', 963], ['Snotinghamscire', '', 1010], ['Wincestre, the bishop', '', 1059], ['Wincestre, the seminary', 'Go in through the glass, halfway up the church', 1113], ['Hamtunscire', 'Fearnhamme: shoot the pulley and drop through the floor', 1169]] as const).map(([name, sub, at]) => [name, sub || 'Treasure map', 'The video shows where the map is, then the place it means.', tm(at, name)] as const)),
];
export const Puzzles = () => (
  <AcPage game="valhalla" checked={day} title="Stuck puzzles" art={8} at="50% 50%" noButtons noSpoilers intro="The answer first, then the steps: the well of Asgard, every standing stone and mushroom, what each altar wants, and all 21 treasure maps."
    sources={[['PowerPyx, unseal the well', PP + 'how-to-unseal-the-well-asgard-well-traveled/'], ['PowerPyx, Taking Root', PP + 'taking-root-walkthrough/'], ['PowerPyx, standing stones', PP + 'all-standing-stones-locations/'], ['PowerPyx, mushrooms', PP + 'all-fly-agaric-locations/'], ['PowerPyx, altars', PP + 'all-offering-altar-locations/'], ['PowerPyx, cairns', PP + 'all-cairn-locations/'], ['Gaming with Abyss, standing stones', yt('4fnYPAderLo')], ['Gaming with Abyss, cairns', yt('UH5VBJ66cGA')], ['AndyReloads, treasure maps', yt('HJ9Dde3pSeE')]]}>
    <Section id="all" title="Where are you stuck?"><Finder list={PUZZLES} what="answers: well, seal, crosses" tick="Solved" by="Kind" /></Section>
  </AcPage>
);

const gr = (at: number, title: string) => v('-vnLKUqltkQ', 'GamesRadar', title, at), ar = (at: number, title: string) => v('WrlrHUVJdv4', 'AndyReloads', title, at), sb = (at: number, title: string) => v('G45cMCp7oec', 'Silverbakk', title, at);
const AN = 'Legendary animals', DR = 'Lost Drengr', WI = 'Daughters of Lerion';
export const BEASTS: Thing[] = ([
  ['elk', 'Elk of Bloody Peaks', AN, 'Rygjafylke', gr(81, 'Elk of Bloody Peaks'), 'Shoot the weak spot on its side, just above the legs. It falls and you can stun it.'],
  ['shuck', 'Black Shuck', AN, 'East Anglia', gr(94, 'Black Shuck'), 'Very fast. Quick attacks and parries.'],
  ['corpse', 'The Corpse Feeders', AN, 'Oxenefordscire', gr(110, 'The Corpse Feeders'), 'Three wolves. Kill one after the other, it gets easier each time.'],
  ['beast', 'Beast of the Hills', AN, 'Sciropescire', gr(194, 'Beast of the Hills'), 'A giant bear in a cave. The way in is at the Uriconium Ruins, 120 meters east of the mark.'],
  ['gemad', 'Gemad-Wulf', AN, 'Lincolnscire', gr(139, 'Gemad-Wulf'), 'It calls other wolves. Kill those first.'],
  ['sow', 'Aelfred’s Battle-Sow', AN, 'Suthsexe', gr(163, 'Aelfred’s Battle-Sow'), 'She brings helpers. Clear them away if they get in your way.'],
  ['swine', 'The Blood Swine', AN, 'Eurvicscire', gr(230, 'The Blood Swine'), 'Dodge the charge to the side and hit back.'],
  ['bear', 'Bear of the Blue Waters', AN, 'Hordafylke', ar(214, 'Bear of the Blue Waters'), 'Too far north at the start of the game. Come back after the story.', 310],
  ['lynx', 'Wildcats of the Weald', AN, 'Hamtunscire', gr(212, 'Wildcats of the Weald'), 'Two lynxes, north-east of Werham.', undefined, 'elder young lynx dark'],
  ['moose', 'O Yan Do’ Ne', AN, 'Vinland', ar(276, 'O Yan Do’ Ne'), 'A moose. Your bare fists are enough.'],
  ['stein', 'Steinnbjorn', AN, 'Jotunheim', gr(258, 'Steinnbjorn'), 'The strongest enemy of the main game. Stay right beside him. You don’t need him for Master Hunter.', 400],
  ['stout', 'Black Stout', AN, 'Connacht, Wrath of the Druids', undefined, 'A huge boar. Dodge the charge, then hit the weak points on its legs while it rests.', 453],
  ['erik', 'Erik Loyalskull', DR, 'Rygjafylke', sb(81, 'Erik Loyalskull'), 'Take all the rations you can carry. Parry, hit twice, step back. The stun takes half his health.', 50],
  ['fish', 'Thor the Fishmonger', DR, 'East Anglia', sb(106, 'Thor the Fishmonger'), 'Dodge the red signs, parry the yellow ones.', 100],
  ['nokk', 'Nokkfylla Shine-Eye', DR, 'Eurvicscire, on the wall north of Jorvik', sb(141, 'Nokkfylla Shine-Eye'), 'Light and heavy hits don’t stop him. Kick him over with Kick of Tyr, then stomp.', 280],
  ['goda', 'Godafrid Fairrobes', DR, 'Eurvicscire', sb(194, 'Godafrid Fairrobes'), 'He keeps changing weapons and throws a lot. Parry when he comes with the hammer and shield.', 310],
  ['skeg', 'Skegjold Frenzy-Seeker', DR, 'Snotinghamscire, north-west of Sherwood', sb(248, 'Skegjold Frenzy-Seeker'), 'Drink from the big pot beside her first. She heals all the time, so poison or fire works best, and don’t let her rest.', 310],
  ['orwig', 'Orwig Neverdeath', DR, 'Hordafylke', sb(308, 'Orwig Neverdeath'), 'Push him off the cliff. That is the whole fight.', 370],
  ['down', 'The one on Downpatrick Head', DR, 'Connacht, Wrath of the Druids', v('JblWLWNeKVE', 'PowerPyx', 'Dublin Champion set'), 'Easy if you know the others. He has the Dublin Champion breeches.', 449],
  ['ulster', 'The one on the Ulster coast', DR, 'Ulster, Wrath of the Druids', v('JblWLWNeKVE', 'PowerPyx', 'Dublin Champion set'), 'In the north-east corner. He has the Dublin Champion armor.'],
] as const).map(([id, name, group, sub, at, what, power, k]) => ({ id: 'boss-' + id, name, group, sub, at: at as Thing['at'], what, k, facts: power ? [['Power', String(power)]] as const : undefined } as Thing)).concat(WITCHES.map(w => ({ id: w.id, name: w.name.replace('Beat ', ''), group: WI, sub: w.where, at: { id: w.at![0], at: w.at![1], by: w.at![2], title: w.name }, what: w.how, facts: [['Power', String(w.power)], ['Drops', 'A piece of Thor’s armor and a dagger for the helmet']] as const })));
export const Beasts = () => (
  <AcPage game="valhalla" checked={day} title="Boss fights" art={2} at="50% 45%" noButtons noSpoilers intro="Every legendary animal, Lost Drengr and witch: where they are, how strong, what works, and the fight on video."
    sources={[['PowerPyx, legendary animals', PP + 'all-alpha-animals-locations/'], ['PowerPyx, Lost Drengr', PP + 'all-lost-drengr-locations/'], ['PowerPyx, Daughters of Lerion', PP + 'all-daughters-of-lerion-locations/'], ['GamesRadar, legendary animals', yt('-vnLKUqltkQ')], ['AndyReloads, legendary animals', yt('WrlrHUVJdv4')], ['Silverbakk, all Lost Drengr', yt('G45cMCp7oec')]]}>
    <Section id="all" title="Who is next?" sub="Ten animals count for Master Hunter: all but Steinnbjorn and Black Stout."><Finder list={BEASTS} what="animals and bosses" tick="Beaten" by="Kind" /></Section>
    <Section id="tips" title="If one is too strong"><Tips tips={[['Lower the difficulty', 'You can do that in the middle of the game and turn it back after the fight. You lose nothing.'], ['Harpoon Impalement', 'Hits a single enemy harder than any other ability.'], ['Shoot from far away', 'With the Huntsman set you do more damage from 20 meters. Animals have to run to you first.'], ['Poison and two daggers', 'The best mix against the witches.']]} /></Section>
  </AcPage>
);

const TARGETS: Thing[] = ORDER.map(o => ({ id: o.id, name: o.name, group: o.group, sub: o.where, at: o.at, what: o.what, steps: o.steps, k: o.auto ? 'story' : 'clue', more: o.real ? <Spoiler what={o.id === 'ord-father' ? 'Who it is' : 'The real name'}>{o.real}</Spoiler> : undefined }));
export const TheOrder = () => (
  <AcPage game="valhalla" checked={day} title="The Order" art={3} at="50% 40%" noButtons intro="All 45: where they are, every clue in order, and the kill on video. Only code names are shown. The real ones stay hidden until you ask."
    sources={[['PowerPyx, the whole Order', PP + 'all-order-of-the-ancients-locations/'], ['PowerPyx, the video', yt('_eLnSQq4KRM')], ['PowerPyx, Children of Danu', PP + 'all-children-of-danu-locations/']]}>
    <Section id="all" title="Who is left?" sub="13 die in the story by themselves. You can go straight to most of the others without their clues."><Finder list={TARGETS} what="targets" video={{ id: '_eLnSQq4KRM', by: 'PowerPyx' }} tick="Killed" by="Branch" /></Section>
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
export const EXTRAS: Thing[] = [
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
  <AcPage game="valhalla" checked={day} title="Expansions" art={2} at="50% 60%" noButtons noSpoilers intro="How to start each expansion, everything on the Isle of Skye, and the small things everyone looks up."
    sources={[['Hold to Reset, the Isle of Skye', 'https://holdtoreset.com/how-to-start-assassins-creed-valhalla-a-fated-encounter'], ['GameSpot, the crossover', 'https://gamespot.com/articles/how-to-start-assassins-creed-valhalla-crossover-stories/1100-6499164/'], ['Twinfinite, Wrath of the Druids', 'https://twinfinite.net/guides/assassins-creed-valhalla-wrath-druids-dlc-start/'], ['GamesRadar, The Siege of Paris', 'https://www.gamesradar.com/siege-of-paris-how-to-start-assassin-s-creed-valhalla'], ['Sportskeeda, Dawn of Ragnarök', 'https://www.sportskeeda.com/esports/how-start-assassin-s-creed-valhalla-dawn-ragnarok'], ['Gamesfuze, The Forgotten Saga', 'https://gamesfuze.com/guides/assassins-creed-valhalla-how-to-unlock-the-forgotten-saga/'], ['PowerPyx, Isle of Skye', PP + 'isle-of-skye-mysteries-walkthrough/'], ['Lord Fenton Gaming, all of Skye', yt('QK4bEDG1Z4A')]]}>
    <Section id="all" title="What do you need?"><Finder list={EXTRAS} what="extras" by="Kind" /></Section>
  </AcPage>
);
