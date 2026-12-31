// Shadows, everything to find: legendary gear, castles, kofun, Kuji-kiri, kata and the five animals. The seconds are those of the
// video of each kind (VIDEO). Facts by Game8 and PowerPyx, checked against each other; prices and places in our own words.
import type { Row } from '../Rows';

export const VIDEO = {
  chest: { id: 'tQriCTZt3-c', by: 'GosuNoob' }, castle: { id: 'O0f-NJMLIvM', by: 'Assassin’s Creed Series' }, kofun: { id: 'FhwmNKdmRJc', by: 'PowerPyx' },
  kuji: { id: '032PL9AjNGk', by: 'PowerPyx' }, kata: { id: 'z1zdJgfh5xQ', by: 'CJR Gaming' }, animal: { id: 'vT3Ii_kYyqs', by: 'PowerPyx' },
} as const;
export type Kind = keyof typeof VIDEO;
export const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Name, region, second in the video, and for a few the number of Samurai Daisho. Every castle holds one legendary. */
const castles: [string, string, number, number?][] = [
  ['Amagasaki Castle', 'Izumi Settsu', 0, 5], ['Katano Castle', 'Izumi Settsu', 351], ['Osaka Castle', 'Izumi Settsu', 461, 3], ['Takatsuki Castle', 'Izumi Settsu', 784, 3],
  ['Yamazaki Castle', 'Yamashiro', 1124, 5], ['Shoryuji Castle', 'Yamashiro', 1546, 3], ['Nijo Palace', 'Yamashiro', 1756, 2], ['Hanazono Castle', 'Yamashiro', 1980],
  ['Sakamoto Castle', 'Omi', 2171], ['Omizo Castle', 'Omi', 2493], ['Nagahama Castle', 'Omi', 2799], ['Kashiwabara Fortress', 'Omi', 3177], ['Azuchi Castle', 'Omi', 3250],
  ['Mibuno Castle', 'Iga', 3535, 2], ['Kunimiyama Fort', 'Iga', 3646], ['Hijiyama Fort', 'Iga', 3707], ['Kashiwara Fort', 'Iga', 3925],
  ['Hiraiyama Fort', 'Harima', 3972], ['Miki Castle', 'Harima', 4073], ['Miyanoue Fort', 'Harima', 4466], ['Takagi Otsuka Fort', 'Harima', 4574], ['Kanki Castle', 'Harima', 4621], ['Himeji Castle', 'Harima', 4760, 5], ['Inariyama Garrison', 'Harima', 5099],
  ['Koriyama Castle', 'Yamato', 5181], ['Uda Matsuyama Castle', 'Yamato', 5398, 4],
  ['Kanegasaki Castle', 'Wakasa', 5761, 4], ['Tsuruga Castle', 'Wakasa', 5907, 2], ['Genbao Fort', 'Wakasa', 6015, 2], ['Nochiseyama Castle', 'Wakasa', 6099],
  ['Miyazu Castle', 'Tamba', 6218], ['Fukuchiyama Castle', 'Tamba', 6374], ['Takeda Castle', 'Tamba', 6612], ['Yakami Fort', 'Tamba', 6813], ['Kameyama Castle', 'Tamba', 6873],
  ['Tsuchibashi Fort', 'Kii', 7047, 2], ['Saika Castle', 'Kii', 7150], ['Akagi Fort', 'Kii', 7274, 2],
];
export const CASTLES = castles.map(([name, region, at, daisho]) => ({ id: 'cas-' + slug(name), name, region, at, daisho }));

export const TYPES = { Katana: 'Naoe', Tanto: 'Naoe', Kusarigama: 'Naoe', 'Light armor': 'Naoe', Headgear: 'Naoe', Trinket: 'Naoe', 'Long katana': 'Yasuke', Naginata: 'Yasuke', Kanabo: 'Yasuke', Teppo: 'Yasuke', Bow: 'Yasuke', Armor: 'Yasuke', Helmet: 'Yasuke', Amulet: 'Yasuke' } as const;
export type Type = keyof typeof TYPES;
/** The quest gear on video: the videos of each kind (Backseat Guides, NN GAMING SHORTS), and the second of each piece in it. */
const QUEST_CLIPS: Record<string, readonly [id: string, by: string, at: Record<string, number>]> = {
  Katana: ['yLyBnBNRO4I', 'Backseat Guides', { 'Violet Night': 159, 'Steel Blossom': 248, Snakebite: 272, 'Dragon’s Edge': 287 }], Tanto: ['gYwKt6mXgtE', 'Backseat Guides', { 'Shinobi’s Fury': 35, 'Call of the Void': 153, 'Warrior’s Garden': 318 }],
  Kusarigama: ['uVqkrMBx18c', 'Backseat Guides', { 'Ocean’s Grip': 154, 'Death Whisperer': 285, 'Winds of War': 299 }], 'Long katana': ['8IQxu8B-nCY', 'Backseat Guides', { 'Crimson’s Edge': 177, 'Flowing Peace': 208, 'Whisper of Muramasa': 227, 'Myth Slayer': 319 }],
  Naginata: ['MSRfroUqQ8g', 'Backseat Guides', { 'Shade of Blight': 65, 'Celestial Blade': 114, 'Sage’s Reach': 191, 'Vengeful Foe': 218, 'Lustrous Pearl': 258 }], Kanabo: ['wda7LqrIGIA', 'Backseat Guides', { 'Woe’s Fog': 123, 'Boulder Fall': 174, 'Phantom Fist': 253, 'Daybreak’s Fury': 308 }],
  Teppo: ['ksITi4gKnx8', 'Backseat Guides', { 'Repeating Fate': 204, 'Wave of Wasps': 252, 'Dark Burst': 320 }], Bow: ['4QatXPgsHFg', 'Backseat Guides', { 'Dragon’s Wrath': 75, 'Falcon’s Eye': 149, 'A Thousand Cuts': 245, 'Blood Rain': 296, 'Last Breath': 337 }],
  Trinket: ['KhFwMHqzlqs', 'NN GAMING SHORTS', { 'Flight of the Ubagabi': 517, 'Dragonfly’s Cunning': 553, 'Soaring Tatsu': 570, 'Fujin’s Tempest': 590 }], Amulet: ['LvaC21muCDU', 'NN GAMING SHORTS', { 'Fujin’s Tempest, amulet': 166, 'Kitsune’s Trickery': 206, 'Rat Tail Finisher': 363, Heartseeker: 393, 'Howl of the Dragon': 418, 'Warrior’s Respite': 418 }],
  'Light armor': ['2j0gF1C-TLI', 'Sixburn Gaming', { 'Master Assassin Gear': 36 }], Headgear: ['2j0gF1C-TLI', 'Sixburn Gaming', { 'Master Assassin Hood': 36 }],
};
/** The video of a piece, from its second. */
export const clipOf = (g: Gear) => { const [id, by, at] = QUEST_CLIPS[g.type] ?? []; return id && at![g.name] != null ? { id, by: by!, at: at![g.name], title: g.name } : g.at == null || g.kind === 'quest' ? undefined : { ...VIDEO[g.kind], at: g.at, title: g.kind === 'chest' ? g.name : g.from }; };
/** The level enemies start at in a region. Izumi Settsu is where you begin. */
export const LEVEL: Record<string, number> = { Yamashiro: 10, Omi: 18, Iga: 23, Harima: 23, Yamato: 29, Wakasa: 29, Tamba: 35, Kii: 35 };
export interface Gear { id: string; name: string; type: Type; hero: 'Naoe' | 'Yasuke'; perk: string; region: string; from: string; kind: 'castle' | 'chest' | 'kofun' | 'quest'; at?: number }
/** Name, type, what it does, where: a castle's name, a kofun's ("kofun:"), a chest in the open with its second ("place|region|second") or a quest ("quest:how|region"). */
const gear: [string, Type, string, string][] = [
  ['Bloodshade', 'Katana', 'Bleed and other build-ups never fade on an enemy.', 'On the second floor of the big ship off Osaka that looks like a floating castle. Swim or take a boat.|Izumi Settsu|279'],
  ['Masked Death', 'Katana', 'A charged posture attack stays charged when you dodge.', 'In the empty camp of Shimagahara Valley, Otogi Pass.|Iga|1028'],
  ['Iga’s Flame', 'Katana', 'Every full adrenaline chunk makes your build-up 2% stronger.', 'Near the Mount Nukai viewpoint.|Yamato|1527'],
  ['Yami no Kage', 'Katana', 'A deflect hurts the attacker for all of your damage.', 'Hiraiyama Fort'],
  ['Dragon’s Edge', 'Katana', 'Your dodge attacks hit everyone around you.', 'quest:The main quest Topple the Traitor|Yamashiro'],
  ['Steel Blossom', 'Katana', 'A posture attack is charged at once after you vault.', 'quest:The Fool, in the main quests|Yamashiro'],
  ['Violet Night', 'Katana', 'A deflect poisons the attacker.', 'quest:Yuki Onna of the Yokai, in Kawachi Kaza-ana Cave. She is surely there in winter|Omi'],
  ['Snakebite', 'Katana', 'A posture attack is charged at once after you use a tool.', 'quest:The Fox, in the main quest The Performer|Wakasa'],
  ['Igan Sunset', 'Tanto', 'Time slows down on an Escape Strike.', 'In the shack of Tozuku’s Lair, in the Katano Foothills. A few guards.|Izumi Settsu|121'],
  ['Yukimitsu’s Revenge', 'Tanto', 'Enemies with an affliction are vulnerable.', 'kofun:Ancient Tomb of Nanjo'],
  ['Scarlet Fate', 'Tanto', 'Your attacks hit with more impact.', 'kofun:Chasuriyama Kofun'],
  ['Artist’s Tear', 'Tanto', 'Every hit in a row adds 6% damage.', 'Takagi Otsuka Fort'],
  ['Masamune’s Thorn', 'Tanto', 'Double Assassinate takes 2 more health segments.', 'Nochiseyama Castle'],
  ['Shinobi’s Fury', 'Tanto', 'A weak point attack makes the enemy vulnerable a second time.', 'quest:The Golden Teppo, in the main quests of Act 1|Izumi Settsu'],
  ['Call of the Void', 'Tanto', '30% more damage to enemies you have tagged.', 'quest:The Godai of Void, of the Godai Shinobi|Omi'],
  ['Warrior’s Garden', 'Tanto', 'Shadow Piercer takes 2 health segments.', 'quest:Masatoshi Nakahara, of The Betrayers|'],
  ['Demon Tooth', 'Kusarigama', 'Rush Assassinate takes 2 more health segments.', 'Beside the waterfall at Arima Onsen.|Harima|1220'],
  ['Deathbloom', 'Kusarigama', 'Switching between light and heavy attacks hits with more impact.', 'On the cliff behind Sarumaru Shrine, Little Leaf Glade.|Yamashiro|661'],
  ['Featherstorm', 'Kusarigama', 'Hit several enemies and a posture attack is charged at once.', 'Behind the ruined tower north of Kashiwabara Fortress.|Omi|815'],
  ['Stone Heart', 'Kusarigama', 'The last hit of a combo spreads poison.', 'kofun:Veiled Tumulus'],
  ['Bloodletter', 'Kusarigama', 'Enemies you entangle start to bleed.', 'Kashiwara Fort'],
  ['Death Whisperer', 'Kusarigama', 'Enemies you throw into each other take 200% more damage.', 'quest:The Wounded, in the main quests of Act 1|Izumi Settsu'],
  ['Winds of War', 'Kusarigama', 'Posture attacks on dazed enemies break their armor.', 'quest:The Wise, in the main quests|'],
  ['Ocean’s Grip', 'Kusarigama', 'More damage from far away.', 'quest:Lopo Cruz, of The Pirate Alliance|Wakasa'],

  ['Yurei-Walker Robes', 'Light armor', 'Enemies hear you less.', 'Shoryuji Castle'],
  ['Tools Master Gear', 'Light armor', 'An assassination also throws a kunai at the closest enemy.', 'Katano Castle'],
  ['Peasant Clothes', 'Light armor', 'Every hit has a 3% chance to take a health segment.', 'Osaka Castle'],
  ['Swift Shinobi Robes', 'Light armor', 'Air Assassinate takes 2 more health segments.', 'Hijiyama Fort'],
  ['Mamushi Snake Robes', 'Light armor', 'Bodies let out poison when someone looks at them.', 'Nagahama Castle'],
  ['Legendary Onna-musha Kosode', 'Light armor', 'Slide into enemies to knock them down.', 'Uda Matsuyama Castle'],
  ['Hidden Servant Kosode', 'Light armor', '25% more adrenaline in restricted zones.', 'Kameyama Castle'],
  ['Last Dance of the Onryo Robe', 'Light armor', 'Once, death leaves you untouchable for 8 seconds instead.', 'On the Grave of the Three Emperors.|Wakasa|1954'],
  ['Noh Masterstroke Costume', 'Light armor', 'Killing an enemy with an affliction spreads 25% of it.', 'In the camp of Iimori Cave. You get there over the rocks and trees.|Kii|2237'],
  ['Master Assassin Gear', 'Light armor', 'Assassinations take 2 more health segments.', 'quest:Out of the Shadows, once all three personal stories are done|'],
  ['Master Assassin Hood', 'Headgear', 'Ground attacks take 2 health segments.', 'quest:Out of the Shadows, once all three personal stories are done|'],
  ['Yurei-Walker Hood', 'Headgear', 'Assassinations from the shadows take 2 more health segments.', 'Yamazaki Castle'],
  ['Tools Master Mask', 'Headgear', 'Shuriken no longer break on hard things.', 'Amagasaki Castle'],
  ['Peasant Hat', 'Headgear', 'You start a fight with a full adrenaline chunk.', 'Takatsuki Castle'],
  ['Swift Shinobi Hood', 'Headgear', 'Time slows down when someone sees you.', 'Kunimiyama Fort'],
  ['Mamushi Snake Hood', 'Headgear', 'Allies are ready again 33% sooner.', 'Omizo Castle'],
  ['Legendary Onna-musha Headband', 'Headgear', 'Sprint at enemies to vault over them.', 'Koriyama Castle'],
  ['Hidden Servant Hat', 'Headgear', 'Twice the adrenaline from assassinations.', 'Takeda Castle'],
  ['Last Dance of the Onryo Mask', 'Headgear', 'After an ability your next hit heals 5%.', 'Inside Yaobikuni Cave.|Wakasa|1887'],
  ['Noh Masterstroke Mask', 'Headgear', 'Building up an affliction gives a fifth of an adrenaline chunk.', 'Under the Mount Koya viewpoint. Cut through the bamboo.|Kii|2093'],
  ['Amaterasu’s Blessing', 'Trinket', '10% more damage for every ability slot you leave empty.', 'kofun:Old Kofun'],
  ['Masakado’s Vengeance', 'Trinket', 'More damage for every mastery point you have not spent.', 'kofun:Ishibutai Kofun'],
  ['Oni’s Fury', 'Trinket', '15% more damage for every piece you wear that is not legendary.', 'In Teratsutsuki Den, Kawachi Heights.|Izumi Settsu|181'],
  ['Otakemaru’s Battlecry', 'Trinket', '1% more health for every point in the Shinobi tree.', 'In the cellar of Koriyama Camp.|Izumi Settsu|223'],
  ['Tatsu’s Triumph', 'Trinket', '2% more tool damage for every point in the Tools tree.', 'Between the rocks of Ogura Peak. The path to the viewpoint leads there.|Yamashiro|582'],
  ['Graceful Crane', 'Trinket', '150% better stats without a weapon.', 'On top of the waterfall east of Koga, close to the Mikami viewpoint.|Omi|758'],
  ['Fluttering Moth', 'Trinket', '15% better stats with only a kusarigama.', 'In Four Devils Lair, Nabari Wilds. Guarded.|Iga|1078'],
  ['Omukade’s Feast', 'Trinket', '15% better stats with only a tanto.', 'In a small cave by the river, south of Hidden River. Break the crate in front of it.|Yamato|1620'],
  ['Okubi’s Laughter', 'Trinket', '1% more damage to vulnerable enemies for every point in the Assassin tree.', 'In the south of Yoshino, east of a jizo statue. A few guards.|Yamato|1727'],
  ['Oni’s Bite', 'Trinket', '2% more critical damage for every point in the Katana tree.', 'In Torike Cave. Go through the small gap in the wall across from it.|Kii|2332'],
  ['Minogame’s Protection', 'Trinket', '50% more damage for every armor piece you leave empty.', 'Mibuno Castle'],
  ['Dragonfly’s Cunning', 'Trinket', 'Better stats with only a katana.', 'quest:The Hoarder, of The Corrupt Daikan|Omi'],
  ['Flight of the Ubagabi', 'Trinket', 'More adrenaline for every point in the Kusarigama tree.', 'quest:The Laughing Man, of The Kabukimono|Harima'],
  ['Soaring Tatsu', 'Trinket', '1% more armor piercing for every point in the Tanto tree.', 'quest:All of the Godai Shinobi|Omi'],
  ['Fujin’s Tempest', 'Trinket', 'More damage for every province on alert.', 'quest:The whole Iron Hand Guild|Izumi Settsu'],

  ['Claw of the Tides', 'Long katana', 'A posture attack that hits charges the next one at once.', 'In the open in Uchinakao Burrows, east of Sotomo Gate.|Wakasa|1822'],
  ['Loyal Traveler', 'Long katana', 'Sheathed attacks make enemies vulnerable.', 'West of Kamikura Shrine, over the cliffs.|Kii|2148'],
  ['Turquoise Zephyr', 'Long katana', 'A parry pushes back everyone near you.', 'Under the broken bridge in Eagle’s Nest, close to a Kuji-kiri.|Yamashiro|519'],
  ['Lethal Lotus Petal', 'Long katana', 'Poison has a 50% chance to kill enemies under 2 health segments.', 'Miyanoue Fort'],
  ['Crimson’s Edge', 'Long katana', 'Bleed kills weak enemies at once.', 'quest:The last of Nobutsuna’s Students|Omi'],
  ['Flowing Peace', 'Long katana', 'Breaking armor also takes a health segment.', 'quest:Tsuchi-Gumo, the last of the Hunters of Kyonyo|Kii'],
  ['Myth Slayer', 'Long katana', 'The last hit of a combo makes enemies vulnerable.', 'quest:The Mourner, in the main quests|Omi'],
  ['Whisper of Muramasa', 'Long katana', 'Enemies you throw into each other take 200% more damage.', 'quest:All of the Kurai Eikyou|Yamato'],
  ['Lengthened Horizon', 'Naginata', 'Press light attack as you hit and a posture attack is charged at once.', 'Behind the small altar on Amanohashidate, out in the open.|Tamba|2576'],
  ['Riddle of Steel', 'Naginata', 'Sprint attacks hit with more impact.', 'kofun:Shimosato Kofun'],
  ['Time-Honored Crescent', 'Naginata', 'Every 8 seconds your first hit makes the enemy vulnerable.', 'Kashiwabara Fortress'],
  ['Celestial Blade', 'Naginata', 'Blocking parries by itself.', 'quest:Yuki no Kata, of Nobutsuna’s Students|Harima'],
  ['Lustrous Pearl', 'Naginata', 'The last hit of a combo knocks enemies down.', 'quest:The Clifftop Yamabushi, of the Yamabushi Imposters|Kii'],
  ['Sage’s Reach', 'Naginata', 'Every block makes your next hit 10% stronger.', 'quest:The Naginata, in the main quests|Omi'],
  ['Shade of Blight', 'Naginata', 'Setting off an affliction gives a full adrenaline chunk.', 'quest:The Messenger, of the Kurai Eikyou|Yamato'],
  ['Vengeful Foe', 'Naginata', 'Parries make your build-up stronger.', 'quest:The side quest The Tournament|Yamato'],
  ['Rage of Red Mist', 'Kanabo', 'Breaking armor gives a full adrenaline chunk.', 'In the Grave of Buried Hopes, behind the temple in the south-east of Genbu Highlands.|Yamashiro|457'],
  ['Venom Pillar', 'Kanabo', 'Switching between light and heavy attacks charges a posture attack at once.', 'Behind a rock in Kajimiya Cemetery, Mount Hiei.|Omi|896'],
  ['Tale Smasher', 'Kanabo', 'The last hit of a combo hits everyone around you.', 'Saika Castle'],
  ['Tremor Strike', 'Kanabo', 'Devastation knocks enemies out.', 'Yakami Fort'],
  ['Boulder Fall', 'Kanabo', 'Nothing can interrupt your attacks.', 'quest:The Katsuragi Agent, of the Kurai Eikyou|Yamato'],
  ['Daybreak’s Fury', 'Kanabo', 'Armor that breaks hurts everyone near it.', 'quest:The Ox, in the main quests|Harima'],
  ['Phantom Fist', 'Kanabo', 'Posture attacks charge faster.', 'quest:Hozoin In’ei, of Nobutsuna’s Students|Yamato'],
  ['Woe’s Fog', 'Kanabo', 'Blocking builds up its affliction.', 'quest:The Silver Trader, of the Silver Smugglers|Wakasa'],
  ['Cascading Fear', 'Teppo', 'A headshot kills anyone below 25% health.', 'On the cliff behind Namikiri Fudoson Shrine, Genbu Highlands.|Yamashiro|383'],
  ['Patient Harbinger', 'Teppo', 'Loads two bullets instead of one.', 'Behind the big tree, Kamikoga’s Ippon Sugi.|Omi|953'],
  ['Hero’s Message', 'Teppo', 'Bullets jump to enemies nearby.', 'Right under the Hikidan-jo Ruins viewpoint, north-east of Lake Suigetsu.|Wakasa|1760'],
  ['Death’s Bloom', 'Teppo', 'Reloads much faster.', 'kofun:Takagi Kofun'],
  ['Dynasty Ender', 'Teppo', 'Your shots make no noise.', 'Genbao Fort'],
  ['Dark Burst', 'Teppo', 'Every shot fires several bullets.', 'quest:Asari Nobutane, of Nobutsuna’s Students|Kii'],
  ['Repeating Fate', 'Teppo', '5% more damage for every meter of distance.', 'quest:The Akiyama Agent, of the Kurai Eikyou|Yamato'],
  ['Wave of Wasps', 'Teppo', 'Explosive Surprise reaches further.', 'quest:The Teppo Expert, of Genzaburo’s Soldiers|Harima'],
  ['Blush of the Earth', 'Bow', 'Clear Mind lasts 5 seconds longer.', 'kofun:Makino Kurumazuka Kofun'],
  ['Heartspiller', 'Bow', 'Charged arrows are always posture shots.', 'kofun:Azuchi Hyotanyama Kofun'],
  ['Funeral Pyre', 'Bow', 'Retreating Shot pushes enemies back.', 'Inariyama Garrison'],
  ['Dragon’s Wrath', 'Bow', 'Arrows are charged at once.', 'quest:The Tsutsui Agent, of the Kurai Eikyou|Yamato'],
  ['Falcon’s Eye', 'Bow', 'Posture shots fire several arrows.', 'quest:All nine clan crests, brought to Kyoto|Yamashiro'],
  ['Blood Rain', 'Bow', 'Bodies may have arrows on them.', 'quest:Nagano Saemon, of Nobutsuna’s Students|Wakasa'],
  ['Last Breath', 'Bow', 'A headshot with special ammo sets off its affliction at once.', 'quest:Requiem for Rokkaku, after The Naginata|Omi'],
  ['A Thousand Cuts', 'Bow', 'A shot in the leg knocks enemies down.', 'quest:Akumu, of the Winter Raiders|Kii'],

  ['Protector’s Armor', 'Armor', 'You can parry unblockable attacks.', 'Nijo Palace'],
  ['Defense Master Clothing', 'Armor', 'After a parry your next hit heals 10%.', 'Himeji Castle'],
  ['Samurai Daimyo Armor of Legend', 'Armor', '75% more damage, but only a quarter of your health.', 'Kanki Castle'],
  ['Ship Captain’s Gear', 'Armor', 'Half of all arrows and bullets do nothing.', 'Sakamoto Castle'],
  ['Master Archer Outfit', 'Armor', '200% more damage with bow and teppo while nobody fights you.', 'Tsuruga Castle'],
  ['Outfit of the Legendary Ronin', 'Armor', '50% more damage in the fight after a Brutal Assassination.', 'Miyazu Castle'],
  ['Armor of the Legendary Samurai', 'Armor', 'You heal slowly after 10 seconds, but rations heal half.', 'Akagi Fort'],
  ['Elegant Samurai Outfit', 'Armor', '20% more posture damage for every full adrenaline chunk.', 'kofun:Megalithic Vault'],
  ['Extravagant Kabukimono Outfit', 'Armor', 'A weak point attack gives a full adrenaline chunk.', 'On the small rocky island north of Yura Fishing Village. Climb the rocks.|Tamba|2651'],
  ['Destroyer Samurai Armor', 'Armor', 'Enemy attacks push you around less.', 'quest:Fighting for the Cause, of the Templars|Kii'],
  ['Protector’s Helmet', 'Helmet', 'A parry hurts the attacker for half of your damage.', 'Hanazono Castle'],
  ['Defense Master Headwrap', 'Helmet', 'Time slows down after a good dodge.', 'Miki Castle'],
  ['Ship Captain’s Mask', 'Helmet', 'Parry arrows and bullets back at the shooter.', 'Azuchi Castle'],
  ['Master Archer Headband', 'Helmet', 'Every 8 seconds a headshot slows down time.', 'Kanegasaki Castle'],
  ['Kasa of the Legendary Ronin', 'Helmet', 'Brutal Assassination takes 2 more health segments.', 'Fukuchiyama Castle'],
  ['Helmet of the Legendary Samurai', 'Helmet', 'Healing gives 15% more critical chance for 5 seconds.', 'Tsuchibashi Fort'],
  ['Samurai Daimyo Helmet of Legend', 'Helmet', 'Once in every fight, Samurai Stand saves you from death.', 'Behind the small altar on the cliff at Nagusano Falls, on the left.|Harima|1383'],
  ['Elegant Samurai Hat', 'Helmet', 'Every enemy in the fight makes you take 5% less damage.', 'In Yama Camp, south-east of Takatori.|Yamato|1463'],
  ['Extravagant Kabukimono Headgear', 'Helmet', 'A parry hits the weak point by itself.', 'At Narutaki Falls, right where the water comes down.|Tamba|2424'],
  ['Destroyer Samurai Helmet', 'Helmet', 'Every 10% of health you miss adds 10% damage.', 'quest:Fighting for the Cause, of the Templars|Kii'],
  ['Fujin’s Tempest, amulet', 'Amulet', '10% more damage for every province on alert.', 'In Koromodako Cave on the Shattered Coast. It opens once The Pirate Alliance is done. Dive to get in.|Wakasa'],
  ['Headhunter', 'Amulet', '15% better stats with only a long katana.', 'In the hidden cave at Blackstone Cascades, through the crack behind the waterfall.|Harima|1272'],
  ['Armor Eater', 'Amulet', '15% better stats with a bow or teppo.', 'By the lake behind Aokura Shrine.|Tamba|2499'],
  ['Scale of the Koi', 'Amulet', '1% more armor piercing for every point in the Kanabo tree.', 'Near the kata in the east of Onyu Pass.|Wakasa|2029'],
  ['Heartseeker', 'Amulet', '15% better stats with only a kanabo.', 'quest:Marume Nagayoshi, of Nobutsuna’s Students|Omi'],
  ['Rat Tail Finisher', 'Amulet', 'More adrenaline for every point in the Naginata tree.', 'quest:Yagyu Munetoshi, of Nobutsuna’s Students|Yamato'],
  ['Kitsune’s Trickery', 'Amulet', '1% more health for every point in the Samurai tree.', 'quest:All of The Twisted Tree|Yamashiro'],
  ['Howl of the Dragon', 'Amulet', 'More critical damage for every point in the Long Katana tree.', 'quest:A Promise, of the Templars|Tamba'],
  ['Warrior’s Respite', 'Amulet', 'More headshot damage for every point in the Teppo tree.', 'quest:My Name is Yasuke, of the Templars|'],
];

export interface Kofun { id: string; name: string; region: string; sub: string; hero: 'Naoe' | 'Yasuke'; at: number; steps: readonly string[] }
const k = (name: string, region: string, sub: string, hero: 'Naoe' | 'Yasuke', at: number, steps: string[]): Kofun => ({ id: 'kof-' + slug(name), name, region, sub, hero, at, steps });
export const KOFUN: readonly Kofun[] = [
  k('Old Kofun', 'Izumi Settsu', 'Izumi Coast', 'Naoe', 0, ['Squeeze through the gap at the entrance, then crawl under the stone beside the chest.', 'Swing over the first gap. Take the narrow gap on your right.', 'Dive through the flooded cave and come up on the other side.', 'Swing twice more, the last time from one hook to the next. The chest is there.']),
  k('Makino Kurumazuka Kofun', 'Izumi Settsu', 'Yawata Plains', 'Yasuke', 134, ['Carry a barrel in from outside, put it at the rocks and shoot it.', 'In the room with the chest push the block back. Pull the next one towards you.', 'Blow up the wall to the room you came from. Take a second barrel to the top of the stairs and shoot it from the block.', 'Swim across, break the crates and take the barrel behind them.', 'Put it over the small gap beside the weak wall, shoot it and follow the path on the left.']),
  k('Ancient Tomb of Nanjo', 'Yamashiro', 'Eagle’s Nest', 'Naoe', 480, ['Go down the steps, through the gap, and jump into the water.', 'Wherever there are two ways, take the one with horse statues above it. A wrong turn brings you back.', 'Cross the water over the pillars. The taller one on the right makes it easier.', 'Jump down, crawl under the caves, and climb the ridges on the wall.', 'Follow the horses once more to the chest.']),
  k('Azuchi Hyotanyama Kofun', 'Omi', 'Suzuka Foothills', 'Yasuke', 754, ['Kill the bandit and sprint through the door.', 'At the broken bridge turn right and slide down.', 'Pull the block all the way to your right, climb it and jump over.', 'Push the wide block to the far right corner, towards the chest, and climb on.', 'Beat the bandits. At the next gap drop down and move the block to the opposite corner, under the opening.', 'Take a barrel from there and blow the last wall open.']),
  k('Megalithic Vault', 'Yamato', 'Koriyama', 'Yasuke', 974, ['Push the block back and shoot the barrel on your left.', 'Drop into the water and follow the cave to the room with the coffin. Go left.', 'Pull the right block back. Pull the next one through the opening to the wall with the light on it, and climb it.', 'In the second room pull the narrow block out, then the wide one behind it, all the way.', 'Now push the narrow block through to the wall and climb out.']),
  k('Ishibutai Kofun', 'Yamato', 'Asuka Rocks Basin', 'Naoe', 1270, ['Go through the gap, crawl under the stone in front of the chest and slide down.', 'Jump along the pillars and beams, and swing from the edge of the platform.', 'Hook on to the platform in the middle, then hook again to the other side.', 'Where the floor slopes, slide a little and throw the hook while you slide.', 'If you fall, the ridges on the walls bring you back up.']),
  k('Shimosato Kofun', 'Kii', 'Kumano Sanzan', 'Yasuke', 1479, ['Move the block at the entrance to the right.', 'Dive into the pool and swim through the corridor. You come up at a weak wall.', 'The barrel is in the hall on its left. Blow the wall open and dive again.', 'At the end of the only hall, shoot the barrel through the opening.', 'Go back, turn left at the next weak wall and pull both blocks out. That opens the way to the barrels.']),
  k('Takagi Kofun', 'Harima', 'Kanki Burned Fields', 'Yasuke', 1791, ['It lies inside Takagi Otsuka Fort. You only have to clear its entrance. Come at level 20 or higher.', 'Take a barrel to the weak wall and shoot it.', 'Beat the group at the end of the halls and cut the bamboo wall.', 'Climb the ledge near the small chest, drop down and crawl on. The video shows the rest.']),
  k('Chasuriyama Kofun', 'Tamba', 'Chasuriyama', 'Naoe', 2157, ['Go through the gap and leap off the edge. Water catches you at the bottom.', 'Follow the cave, crawl under the stone and swing over the water.', 'Climb around the corner on the rough part of the wall and swing once more.', 'Walk over the rope, run down the corridor and squeeze through the gap by the small chest.', 'Swing from pillar to pillar. At the box in the middle go left and climb to the top.']),
  k('Veiled Tumulus', 'Wakasa', 'Mount Uchinakao', 'Naoe', 2357, ['Come at level 29 or higher. Three bandits wait inside: kill the first one quietly, the other two with the barrel beside them.', 'At each weak wall throw a kunai at the barrel you see through the opening.', 'Slide down into the water, swim out and take the two bandits at the end of the hall.', 'Climb up and blow the last wall. Beat the three bandits, one of them in heavy armor, and open the chest.']),
];
export const GEAR: readonly Gear[] = gear.map(([name, type, perk, from]) => {
  const base = { id: 'sg-' + slug(name), name, type, hero: TYPES[type], perk } as const, castle = CASTLES.find(c => c.name === from), kof = from.startsWith('kofun:') ? KOFUN.find(x => x.name === from.slice(6)) : undefined;
  if (castle) return { ...base, region: castle.region, from: castle.name, kind: 'castle', at: castle.at };
  if (kof) return { ...base, region: kof.region, from: kof.name, kind: 'kofun', at: kof.at };
  const [text, region, at] = from.replace('quest:', '').split('|');
  return { ...base, region, from: text, kind: from.startsWith('quest:') ? 'quest' : 'chest', at: at ? +at : undefined };
});

/** Kuji-kiri are Naoe's, kata are Yasuke's. */
export const KUJI = ([['Eboshigata Hachiman Shrine', 'Kawachi Heights', 'Izumi Settsu', 0], ['Sacred Bridge', 'Kawachi Heights', 'Izumi Settsu', 28], ['Katano Foothills', 'Katano Foothills', 'Izumi Settsu', 43], ['League Hideout', 'Lost Hills', 'Izumi Settsu', 59], ['Windy Shores', 'Nakayama Peak', 'Izumi Settsu', 79], ['The Cliffs of Thought', 'Eagle’s Nest', 'Yamashiro', 97], ['Kuramadera Temple', 'Genbu Highlands', 'Yamashiro', 111], ['Ginkakuji Garden', 'Hills of Meeting', 'Yamashiro', 127], ['Himega Falls', 'Takashima Shores', 'Omi', 145], ['Omi Trail', 'Mount Hiei', 'Omi', 163], ['Fujibayashi Homestead', 'Mibuno Vale', 'Iga', 391], ['Cliffside Buddha', 'Nabari Wilds', 'Iga', 486], ['Harima’s Peak', 'Mount Kasagata', 'Harima', 506], ['Mount Sen', 'Mount Kasagata', 'Harima', 526], ['Soni Highlands', 'Uda Matsuyama', 'Yamato', 546], ['Nyoirinji Footpath', 'Yoshino', 'Yamato', 560], ['Kumano Nachi Waterfall', 'Kumano Sanzan', 'Kii', 576], ['Shores of Kii', 'Sazae Oni Shores', 'Kii', 594], ['Annoji Temple', 'Kameyama', 'Tamba', 613], ['Sukyoji Bell', 'Miyazu Bay', 'Tamba', 628], ['Kajii Monzeki Temple', 'Onyu Pass', 'Wakasa', 642], ['Pond of the Heron', 'Obama', 'Wakasa', 657]] as const).map(([name, sub, region, at]) => ({ id: 'kuji-' + slug(name), name, sub, region, at }));
export const KATA = ([['Osaka', 'Izumi Settsu', 448], ['Yawata Plains', 'Izumi Settsu', 563], ['Arashiyama', 'Yamashiro', 1664], ['Ogura Pond', 'Yamashiro', 1779], ['Goshiki Outlands', 'Omi', 1056], ['Lake Biwa', 'Omi', 945], ['Hijiyama', 'Iga', 211], ['Nabari Wilds', 'Iga', 304], ['The Warfields', 'Harima', 0], ['Kakogawa Estuary', 'Harima', 110], ['Asuka Rocks Basin', 'Yamato', 1910], ['Yoshino', 'Yamato', 2039], ['Onyu Pass', 'Wakasa', 1540], ['Sotomo Gate', 'Wakasa', 1437], ['Kinokawa Valley', 'Kii', 667], ['Kumano Sanzan', 'Kii', 797], ['Takeda', 'Tamba', 1302], ['The Silver Lands', 'Tamba', 1147]] as const).map(([sub, region, at]) => ({ id: 'kata-' + slug(sub), name: `Kata in ${sub}`, sub, region, at }));

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'] as const;
export type Season = (typeof SEASONS)[number];
/** What waits for a season or an hour. No season: any will do. */
export interface Event { id: string; name: string; kind: 'Legendary animal' | 'Yokai' | 'Winter Raider'; hero: 'Naoe' | 'Yasuke'; seasons: readonly Season[]; time?: 'Day' | 'Night'; where: string; region: string; what: string; at?: number }
const e = (id: string, name: string, kind: Event['kind'], hero: Event['hero'], seasons: Season[], time: Event['time'], where: string, region: string, what: string, at?: number): Event => ({ id, name, kind, hero, seasons, time, where, region, what, at });
export const EVENTS: readonly Event[] = [
  e('ani-macaque', 'Legendary Macaque', 'Legendary animal', 'Naoe', [], 'Night', 'Sarumaru Shrine, Little Leaf Glade', 'Yamashiro', 'The only one that comes in every season.', 0),
  e('ani-deer', 'Legendary Deer', 'Legendary animal', 'Naoe', ['Spring'], 'Night', 'Yoshino', 'Yamato', 'Sneak up slowly and hold the aim button to paint it.', 247),
  e('ani-tanuki', 'Legendary Tanuki', 'Legendary animal', 'Naoe', ['Summer'], 'Day', 'Shigaraki Hamlet, The Shimmering Fields', 'Omi', 'Sneak up slowly and hold the aim button to paint it.', 326),
  e('ani-fox', 'Legendary Silver Fox', 'Legendary animal', 'Naoe', ['Autumn'], 'Night', 'Kamimisu Inari Shrine, Nakahechi Route', 'Kii', 'Sneak up slowly and hold the aim button to paint it.', 88),
  e('ani-heron', 'Legendary Grey Heron', 'Legendary animal', 'Naoe', ['Winter'], 'Day', 'Lake Suigetsu', 'Wakasa', 'Sneak up slowly and hold the aim button to paint it.', 173),
  e('yok-suika', 'Suika no Bakemono', 'Yokai', 'Yasuke', ['Summer', 'Autumn'], undefined, 'Suika Lands, Yawata Plains', 'Izumi Settsu', 'It waits between the melons.'),
  e('yok-yuki', 'Yuki Onna', 'Yokai', 'Naoe', ['Winter'], undefined, 'Kawachi Kaza-ana Cave, north of Suzuka Foothills', 'Omi', 'She drops the katana Violet Night. In other seasons she may not be there.'),
  e('yok-kappa', 'Kappa', 'Yokai', 'Naoe', [], 'Night', 'The stream west of Haunted Tatarigami Village', 'Yamashiro', 'Any season, but only at night.'),
  e('yok-oshiroi', 'Oshiroi Baba', 'Yokai', 'Yasuke', [], 'Night', 'West of Omiwa Shrine', 'Yamato', 'Any season, but only at night.'),
  e('raid-sobei', 'Sobei', 'Winter Raider', 'Yasuke', ['Winter'], undefined, 'A small house in the middle of Gobo', 'Kii', 'In winter each raider is alone.'),
  e('raid-akumu', 'Akumu', 'Winter Raider', 'Yasuke', ['Winter'], undefined, 'The camp north-east of Takahara Village', 'Kii', 'Drops the bow A Thousand Cuts.'),
  e('raid-hayate', 'Hayate', 'Winter Raider', 'Naoe', ['Winter'], undefined, 'East of Iseji Trails', 'Kii', 'In winter each raider is alone.'),
  e('raid-yasha', 'Yasha', 'Winter Raider', 'Yasuke', ['Winter'], undefined, 'The Elder’s House in Kawakami', 'Yamato', 'In winter each raider is alone.'),
  e('raid-jinbei', 'Jinbei', 'Winter Raider', 'Naoe', ['Winter'], undefined, 'Sandanbeki Cave', 'Kii', 'Shows up once the other four are gone.'),
];
/** Hours of play until a season starts: a season is two halves of 90 minutes. `done` is how full the circle on the map is, 0 to 1. */
export const SEASON_HOURS = 3;
export const hoursTo = (now: Season, done: number, goal: readonly Season[]) => (!goal.length || goal.includes(now) ? 0 : Math.min(...goal.map(g => ((SEASONS.indexOf(g) - SEASONS.indexOf(now) + 4) % 4 - done) * SEASON_HOURS)));

/** Every legendary piece as a row: what it does, its level and where it is. Legendary Gear shows them all, Builds the ones of a set. */
const ARMS = ['Katana', 'Tanto', 'Kusarigama', 'Long katana', 'Naginata', 'Kanabo', 'Teppo', 'Bow'];
export const LEGENDARY: Row[] = (['Naoe', 'Yasuke'] as const).flatMap(hero => (['weapons', 'armor'] as const).flatMap(part => GEAR.filter(g => g.hero === hero && (part === 'weapons') === ARMS.includes(g.type)).map((g): Row => {
  const n = g.kind === 'castle' ? CASTLES.find(x => x.name === g.from)?.daisho : 0, lv = LEVEL[g.region];
  return {
    id: g.id, name: g.name, group: `${hero}, ${part}`, tag: lv ? `Level ${lv} region` : undefined, sub: `${g.type}${g.region && `, ${g.region}`}`, what: g.perk, k: g.kind, at: clipOf(g),
    facts: [['Where', g.kind === 'castle' ? `${g.from}. Kill ${n ? `all ${n}` : 'every'} Samurai Daisho and the big chest in the main tower opens` : g.kind === 'kofun' ? `The chest at the end of ${g.from}` : g.from]],
  };
})));
