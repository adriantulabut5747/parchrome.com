// The areas in the order most players can handle them. Levels were read in three lists (see SOURCES in Areas.tsx) and the
// boss, the grace and the counts come from the map's own pins. Words between {{ and }} give something away.
import RAW from './data/pins.json';

export interface Area {
  id: string; n: string; /** Level range. */ lv?: string; /** Weapon range. */ up?: string; /** Scadutree Blessing range. */ bless?: string;
  /** On the shortest way to the end. */ story?: 1; /** The first grace. */ g: string; /** One line for the closed row. */ line: string;
  /** How you get in. */ way: string; /** What to do while you're here. */ do: string; /** The boss that matters, by pin. */ boss?: string;
  /** The names its pins carry on the map. */ on: string[];
}
export const LANDS: Area[] = [
  { id: 'limgrave', n: 'Limgrave', lv: '1 to 20', up: '+0 to +2', story: 1, g: 'g76101', on: ['Limgrave', 'Stranded Graveyard'], line: 'Get your horse, your flasks and your first good weapon.',
    way: 'You start here.', do: 'Rest at a few graces outside until Melina gives you your horse. Take the Whetstone Knife under Gatefront, buy the Crafting Kit from Kalé, and ride around the golden knight on the road. He is much easier later.' },
  { id: 'stormhill', n: 'Stormhill', lv: '10 to 20', up: '+1 to +2', story: 1, g: 'g76102', on: ['Stormhill'], line: 'The windy hill in front of the castle, and your first real wall: Margit.',
    way: 'Ride north from Gatefront.', do: 'Talk to Roderika at the shack. If Margit is too much, leave him and do the Weeping Peninsula first. Patches sells a shackle that holds Margit down for a few seconds.', boss: 'b10000850' },
  { id: 'weeping', n: 'Weeping Peninsula', lv: '20 to 30', up: '+3', g: 'g76157', on: ['Weeping Peninsula'], line: 'Skip Margit for now and get strong here instead.',
    way: 'Go south and cross the Bridge of Sacrifice.', do: 'Three Sacred Tears lie here, close together. Castle Morne in the south has an easier boss who drops a very big sword.', boss: 'b1043300800' },
  { id: 'stormveil', n: 'Stormveil Castle', lv: '30 to 40', up: '+3 to +4', story: 1, g: 'g71002', on: ['Stormveil Castle'], line: 'Your first castle, and your first Great Rune.',
    way: 'Beat Margit. Or don’t: a path along the cliffs, east and north of the castle, goes all the way around to Liurnia.', do: 'Ask Gostoc for the hole beside the gate. It is slower and much safer. Get the Iron Whetblade while you are here.', boss: 'b10000800' },
  { id: 'liurnia', n: 'Liurnia of the Lakes', lv: '40 to 50', up: '+3 to +4', story: 1, g: 'g76200', on: ['Liurnia of the Lakes', 'Bellum Highway'], line: 'A wide lake with a school in the middle, and the start of Ranni’s quest.',
    way: 'Go out the back of Stormveil Castle, or take the path around it.', do: 'Pick up the academy key behind the sleeping dragon. Later, come back for Caria Manor in the northwest. It opens Ranni’s quest, the biggest one in the game.', boss: 'b1035500800' },
  { id: 'academy', n: 'Academy of Raya Lucaria', lv: '50 to 60', up: '+4 to +6', story: 1, g: 'g71402', on: ['Academy of Raya Lucaria'], line: 'The school of sorcery, and the usual second Great Rune.',
    way: 'Open the sealed gate with the Academy Glintstone Key.', do: 'After the last fight here you can change all your stats, for one Larval Tear each time.', boss: 'b14000800' },
  { id: 'siofra', n: 'Siofra River', lv: '50 to 60', up: '+8 to +12', g: 'g71222', on: ['Siofra River'], line: 'A night sky under the ground. Go down once just to see it.',
    way: 'Ride the lift down the well in the Mistwood, in the east of Limgrave.', do: 'Light the eight fires to meet a great stag. The rest of the river opens later, from Nokron.', boss: 'b12080800' },
  { id: 'ainsel', n: 'Ainsel River', lv: '50 to 60', up: '+4 to +6', g: 'g71211', on: ['Ainsel River'], line: 'Ants, tight tunnels and a big frozen soldier.',
    way: 'Ride the lift down the well in the east of Liurnia.', do: 'It is a short trip. The other half of this river belongs to Ranni’s quest.', boss: 'b12010800' },
  { id: 'caelid', n: 'Caelid', lv: '60 to 70', up: '+10 to +14', g: 'g76400', on: ['Caelid', 'Swamp of Aeonia'], line: 'Red, rotten and full of dogs. It opens Nokron and the expansion.',
    way: 'Follow the road east out of Limgrave, past Summonwater Village.', do: 'Come for Radahn. You fight him with a whole band of helpers, and beating him opens Nokron. You also need him for the expansion.', boss: 'b1252380800' },
  { id: 'altus', n: 'Altus Plateau', lv: '60 to 80', up: '+10 to +14', story: 1, g: 'g76303', on: ['Ruin-Strewn Precipice', 'Altus Plateau', 'Capital Outskirts'], line: 'Golden hills, and the walls of the capital.',
    way: 'Show both halves of the Dectus Medallion at the Grand Lift. Without them, climb the Ruin-Strewn Precipice at the north end of Liurnia and beat the dragon at the top.', do: 'More Golden Seeds grow here than anywhere else. Get two Great Runes before you ride up to the city gate.', boss: 'b1045520800' },
  { id: 'nokron', n: 'Nokron, Eternal City', lv: '70 to 80', up: '+15 to +20', g: 'g71271', on: ['Nokron, Eternal City'], line: 'A lost city, a copy of you, and the blade Ranni wants.',
    way: 'Beat Radahn. A star falls in the south of the Mistwood, near Fort Haight, and you climb down the hole it makes.', do: 'The Mimic Tear copies whatever you carry as you walk in. Take your gear off first, and put it back on when the fight starts. Its ashes lie further on, and they are among the best helpers in the game.', boss: 'b12020850' },
  { id: 'deeproot', n: 'Deeproot Depths', lv: '70 to 90', up: '+15 to +20', g: 'g71231', on: ['Deeproot Depths'], line: 'The roots of the Erdtree, and Fia’s ending.',
    way: 'Beat the Valiant Gargoyles in Nokron and lie down in the coffin behind them. A hidden wall deep under Leyndell leads here too.', do: 'Come with Fia’s quest under way. It ends down here.', boss: 'b12030850' },
  { id: 'rot', n: 'Nokstella and the Lake of Rot', lv: '80 to 100', up: '+15 to +20', g: 'g71214', on: ['Ainsel River Main', 'Lake of Rot', 'Moonlight Altar'], line: 'The last long stretch of Ranni’s quest.',
    way: 'Bring Ranni the blade from Nokron, then take the portal in Renna’s Rise.', do: 'Bring something against Scarlet Rot. Plates rise out of the lake when you step on the right spots, so you don’t have to wade.', boss: 'b12040800' },
  { id: 'gelmir', n: 'Mt. Gelmir and Volcano Manor', lv: '80 to 100', up: '+15 to +20', g: 'g76354', on: ['Mt. Gelmir', 'Volcano Manor'], line: 'A mountain of lava with a very polite murder club inside.',
    way: 'Go west from Altus and climb the ladders, or let Rya take you straight to the manor.', do: 'Finish the manor’s letters before you beat its lord. Pick up the spear outside his room. It is made for that fight.', boss: 'b16000800' },
  { id: 'leyndell', n: 'Leyndell, Royal Capital', lv: '90 to 110', up: '+15 to +20', story: 1, g: 'g71102', on: ['Leyndell, Royal Capital'], line: 'The golden city, and the middle of the story.',
    way: 'Two Great Runes open the way, past the knight who guards the gate.', do: 'See everything here before you finish Crumbling Farum Azula. {{The city burns afterwards, and some of it is gone for good.}}', boss: 'b11000800' },
  { id: 'shunning', n: 'Subterranean Shunning-Grounds', lv: '90 to 110', up: '+15 to +20', g: 'g73501', on: ['Subterranean Shunning-Grounds'], line: 'The sewers under the capital. Easy to miss, and worth it.',
    way: 'Climb down the well in the streets of Leyndell.', do: 'The Dung Eater’s quest passes through. {{Don’t touch the door at the very bottom without reading the endings page first.}}', boss: 'b35000800' },
  { id: 'dragonbarrow', n: 'Greyoll’s Dragonbarrow', lv: '90 to 110', up: '+15 to +20', g: 'g76454', on: ['Greyoll’s Dragonbarrow'], line: 'Dragons everywhere, and the best runes you can get early.',
    way: 'Ride up from the north of Caelid, or take the portal behind the Third Church of Marika in Limgrave. That one works from the first hour.', do: 'Bring Deathroot to the beast in the Bestial Sanctum. The enemies in front of it are worth about 1,000 runes each.', boss: 'b1051430800' },
  { id: 'mountaintops', n: 'Mountaintops of the Giants', lv: '100 to 120', up: '+20 to +24', story: 1, g: 'g76501', on: ['Forbidden Lands', 'Mountaintops of the Giants', 'Flame Peak'], line: 'Snow, ghosts, and enemies that suddenly hit twice as hard.',
    way: 'Beat Morgott, take the Rold Medallion from Melina, and ride the Grand Lift of Rold.', do: 'Have at least 40 Vigor before you come. Get the left half of the secret medallion from Castle Sol before you go on to the Fire Giant.', boss: 'b1052520800' },
  { id: 'snowfield', n: 'Consecrated Snowfield', lv: '100 to 120', up: '+20 to +24', g: 'g76652', on: ['Consecrated Snowfield'], line: 'A white-out on the way to the Haligtree and to Mohg.',
    way: 'Show both halves of the Haligtree Secret Medallion at the Grand Lift of Rold.', do: 'Solve the four figures in Ordina to open the Haligtree. The blood-red portal in the west goes to Mohgwyn Palace.' },
  { id: 'mohgwyn', n: 'Mohgwyn Palace', lv: '110 to 140', up: '+20 to +24', g: 'g71251', on: ['Mohgwyn Palace'], line: 'A palace of blood, and the door to the expansion.',
    way: 'Finish Varré’s quest for a medal that takes you there, or find the portal in the west of the Consecrated Snowfield.', do: 'The ledge by its first graces is the best place in the game for runes. Beat Mohg and the way to the Land of Shadow is right behind him.', boss: 'b12050800' },
  { id: 'haligtree', n: 'Miquella’s Haligtree', lv: '120 to 150', up: '+20 to +25', g: 'g71506', on: ['Miquella’s Haligtree', 'Elphael, Brace of the Haligtree'], line: 'The hardest place in the base game. You can finish without it.',
    way: 'Solve the puzzle in Ordina and walk through the portal.', do: 'Malenia waits at the roots. She heals with every hit, so blocking doesn’t help.', boss: 'b15000800' },
  { id: 'farum', n: 'Crumbling Farum Azula', lv: '120 to 150', up: '+25', story: 1, g: 'g71303', on: ['Crumbling Farum Azula'], line: 'Ruins in the sky, full of beastmen and dragons.',
    way: 'Beat the Fire Giant and talk to Melina at the great forge. {{She burns the Erdtree, and you wake up here.}}', do: 'Finish your business in Leyndell first. {{Beating Maliketh turns the city to ash.}} Lie down in the gap among the ruins to reach a hidden dragon.', boss: 'b13000800' },
  { id: 'ashen', n: 'Leyndell, Ashen Capital', lv: '120 to 150', up: '+25', story: 1, g: 'g71123', on: ['Leyndell, Ashen Capital'], line: 'The end of the road.',
    way: 'You come here on your own after the fight in Farum Azula.', do: 'Read the endings page before the last fight. What you did in the quests decides which ending you may choose.', boss: 'b11050800' },
];
export const SHADOW: Area[] = [
  { id: 'gravesite', n: 'Gravesite Plain', bless: '1 to 3', story: 1, g: 'g76800', on: ['Gravesite Plain'], line: 'Your first Scadutree Fragments, and a man made of fire you should run from.',
    way: 'Touch the arm that hangs out of the cocoon, behind Mohg.', do: 'Find fragments before you fight anyone big. Your level hardly counts here, and your blessing does.' },
  { id: 'belurat', n: 'Belurat, Tower Settlement', bless: '3 to 6', g: 'g72001', on: ['Belurat, Tower Settlement'], line: 'A dead city around a tower, with a dancing lion on top.',
    way: 'Ride northwest across Gravesite Plain. The front door is open.', do: 'A good first dungeon. Clear it for the fragments and spirit ashes before you go to Castle Ensis.', boss: 'b20000800' },
  { id: 'ensis', n: 'Castle Ensis', bless: '6 to 8', story: 1, g: 'g76821', on: ['Castle Ensis'], line: 'The gate to the rest of the map.',
    way: 'Follow the road northeast across Gravesite Plain.', do: 'Rellana guards the way out. You can go around her: the poison swamp east of Pillar Path Cross has a sealed spring that throws you up into the next area.', boss: 'b2048440800' },
  { id: 'altus', n: 'Scadu Altus', bless: '8 to 10', story: 1, g: 'g76900', on: ['Scadu Altus'], line: 'The middle of the map, with the most fragments of all.',
    way: 'Go out the back of Castle Ensis.', do: 'Talk to everyone at the crosses first. Riding up to Shadow Keep changes things for some of them.' },
  { id: 'cerulean', n: 'Cerulean Coast and the Stone Coffin', bless: '11 to 12', g: 'g76832', on: ['Cerulean Coast', 'Stone Coffin Fissure', 'Charo’s Hidden Grave'], line: 'A blue shore, and a very deep hole at the end of it.',
    way: 'Go through the Dragon’s Pit, then south from the lake with the drakes, past the huge stone dragon.', do: 'Thiollier’s quest comes through here. Jump down the hole at the south tip of the coast. The coffins break your fall.', boss: 'b22000800' },
  { id: 'keep', n: 'Shadow Keep', bless: '10 to 12', story: 1, g: 'g72102', on: ['Shadow Keep', 'Shadow Keep, Church District', 'Specimen Storehouse'], line: 'A huge castle in the middle, with a way out to almost everywhere.',
    way: 'Ride north through the camp in Scadu Altus to the front door.', do: 'Pull the lever in the flooded church on the east side to drain it. That opens the way down to the Scadutree. {{Messmer waits at the top of the tower.}}', boss: 'b21010800' },
  { id: 'jagged', n: 'Jagged Peak', bless: '12 to 14', g: 'g76850', on: ['Foot of the Jagged Peak', 'Jagged Peak'], line: 'A mountain with one angry dragon at the top.',
    way: 'Go through the Dragon’s Pit in the south of Gravesite Plain and beat the dragon-man at the bottom.', do: 'Do Igon’s quest on the way up, and he helps you against the dragon at the top.', boss: 'b2054390800' },
  { id: 'rauh', n: 'Ancient Ruins of Rauh', bless: '13 to 16', story: 1, g: 'g76940', on: ['Ancient Ruins of Rauh', 'Rauh Base'], line: 'Green ruins high above everything, and the tree that blocks the end.',
    way: 'Ride the lift down in the first floor of the Specimen Storehouse, and cross the long bridge in the west.', do: 'Finish the other characters’ quests before you burn the Sealing Tree behind the last fight here. {{Most of them end right there.}}', boss: 'b2044450800' },
  { id: 'woods', n: 'Abyssal Woods', bless: '14 or more', g: 'g76860', on: ['Abyssal Woods', 'Midra’s Manse'], line: 'No horse, no fighting back. You hide.',
    way: 'Climb down the ladders behind the burning boats in Shadow Keep, hit the wall beside the painting, and ride the coffin. Then follow the waterfalls down to the Darklight Catacombs and beat Jori.', do: 'Crouch from bush to bush. The things with the burning heads can’t be hurt until you parry them.', boss: 'b28000800' },
  { id: 'scaduview', n: 'Scaduview and the Hinterland', bless: '15 or more', g: 'g76931', on: ['Scaduview'], line: 'Behind the keep: a boar rider, a fingerprint field and a quiet village.',
    way: 'From the top of the Specimen Storehouse, ride the lift down to the back gate.', do: 'Six fragments lie back here. Use the gesture O Mother in front of Marika’s statue to open the Hinterland.', boss: 'b2049480800' },
  { id: 'enir', n: 'Enir-Ilim', bless: '17 to 20', story: 1, g: 'g72012', on: ['Enir-Ilim'], line: 'The tower at the end.',
    way: '{{Beat Messmer for his Kindling,}} then burn the Sealing Tree in Rauh.', do: 'Come with as many fragments as you can find. The last fight is the hardest one in the expansion.', boss: 'b20010800' },
];
/** How many of each thing an area has, read off the map's own pins. */
type Pin = { id: string; kind: string; name: string; also?: string };
const norm = (s = '') => s.replace(/'/g, '’');
export const HAVE = [['seed', 'Golden Seeds'], ['tear', 'Sacred Tears'], ['frag', 'Scadutree Fragments'], ['ash', 'Revered Spirit Ashes'], ['grace', 'Sites of Grace']] as const;
export const inArea = (a: Area) => HAVE.flatMap(([kind, name]) => { const ids = (RAW as Pin[]).filter(p => p.kind === kind && a.on.includes(norm(p.also))).map(p => p.id); return ids.length ? [{ kind, name, ids }] : []; });
export const pinName = (id?: string) => id && norm((RAW as Pin[]).find(p => p.id === id)?.name).replace(/: .*/, '').replace(/ \(.*/, '');

/** Places to farm before you're strong, best first for each part of the game. */
export const RUNES: { n: string; pin: string; when: string; get: string; how: string }[] = [
  { n: 'The rolling ball at Lenne’s Rise', pin: 'g76455', when: 'From the first hour', get: 'About 1,700 to 1,950 a run, twenty seconds each', how: 'Take the portal behind the Third Church of Marika, run past the big knight at the Bestial Sanctum, and ride south to the Lenne’s Rise grace. Ride up the road until a huge ball rolls at you, step aside so it falls off the cliff, and rest. Its runes are yours.' },
  { n: 'Trolls in Limgrave and Stormhill', pin: 'g76118', when: 'From level 10', get: 'About 1,000 each', how: 'Stay on your horse, circle the legs and hit them until the troll falls, then stab the head. Rest at Warmaster’s Shack and start again.' },
  { n: 'The small robed men at the Bestial Sanctum', pin: 'g76454', when: 'From level 20', get: 'About 1,000 each', how: 'A handful of them walk around in front of the building. Crouch, come up behind one and stab it, then rest and do it again. Stay away from the big knight at the door.' },
  { n: 'The ledge at Mohgwyn Palace', pin: 'g71251', when: 'From level 50, with Varré’s medal', get: 'About 2,000 each, or 11,000 for the bird', how: 'The pale men on the slope sit still, so one wide skill clears a dozen of them. If you can’t do that yet, shoot the giant bird across the gap from the ledge by the grace. It runs at you and falls off the cliff.' },
];

/** What each stone does, normal weapons first and somber ones after. */
export const STONES = [['1', '+3', '+1'], ['2', '+6', '+2'], ['3', '+9', '+3'], ['4', '+12', '+4'], ['5', '+15', '+5'], ['6', '+18', '+6'], ['7', '+21', '+7'], ['8', '+24', '+8'], ['9', '', '+9'], ['Ancient Dragon', '+25', '+10']] as const;
const pins = (test: (p: Pin) => boolean) => (RAW as (Pin & { how: string; gets?: string })[]).filter(test);
export const BELLS = [['Normal weapons', 'ksmith-'], ['Somber weapons', 'ksomber-'], ['Spirit ashes', 'kglove-'], ['Special spirit ashes', 'kghost-']].map(([name, at]) => ({ name, list: pins(p => p.id.startsWith(at)) }));
export const WHET = ['kwhetstone', 'kiron-whetblade', 'kglint-whetblade', 'khot-whetblade', 'ksacred-whetblade', 'kblack-whetblade'].map(id => pins(p => p.id === id)[0]);
export const GREAT = pins(p => p.kind === 'rune');

/** Boss areas that hold more than one stop of the route. */
const WIDE: Record<string, string[]> = {
  'Siofra River': ['Siofra River', 'Nokron, Eternal City'], 'Ainsel River': ['Ainsel River', 'Lake of Rot'], 'Gravesite Plain': ['Gravesite Plain', 'Belurat, Tower Settlement', 'Castle Ensis'], 'Scadu Altus': ['Scadu Altus', 'Shadow Keep'],
};
const span = (list: (string | undefined)[]) => {
  const parts = list.filter((x): x is string => !!x), from = parts[0]?.split(' ')[0], last = parts.at(-1)?.split(' to ').at(-1);
  return parts.length < 2 ? parts[0] : `${from} to ${last}`;
};
/** The level that suits an area of the boss list, in the numbers the route uses. */
export function levelOf(name: string) {
  const names = WIDE[name] ?? [name.replace(/'/g, '’')], hit = [...LANDS, ...SHADOW].filter(a => a.on.some(x => names.includes(x)));
  const lv = span(hit.map(a => a.lv)), up = span(hit.map(a => a.up)), bless = span(hit.map(a => a.bless));
  return lv ? `Level ${lv}, weapon ${up}` : bless && `Scadutree Blessing ${bless}`;
}
