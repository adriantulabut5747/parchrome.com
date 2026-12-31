// The twelve pieces and sets of Legendary Gear told in full, step by step. A step that gives a piece has that piece's own tick (sg-*), the ones on the way have their own.
import type { Hunt, Leg } from '../Trail';

const BG = 'Backseat Guides', KA = 'yLyBnBNRO4I', TA = 'gYwKt6mXgtE', KU = 'uVqkrMBx18c', LO = '8IQxu8B-nCY', ST = 'aCwu0W__Or0', DW = '1cNHD9g9030', MA = '2j0gF1C-TLI', CA = 'O0f-NJMLIvM', CH = 'tQriCTZt3-c';
const castle = (s: number) => [CA, s, 'Assassin’s Creed Series'] as const, student = (s: number) => [ST, s, 'InGame - Torvalld'] as const;
/** What a step shows: one or two pictures of public/aaa/ac/shadows/g/, and what you have after it. `big` is a thing, not a photo. */
export interface Step extends Leg { pics: readonly [file: string, alt: string][]; gets?: string; icon?: string }
export interface Piece extends Hunt { legs: readonly Step[]; /** The piece, or the two of a set. */ show: readonly [file: string, name: string][]; does: readonly string[]; use: string; facts: readonly (readonly [string, string])[] }
export const TOP = 'On top', REST = 'More';
const pic = (f: string) => `/aaa/ac/shadows/g/${f}.webp`;
const p = (id: string, name: string, group: string, gives: string, when: string, file: string, rest: Omit<Piece, 'id' | 'name' | 'group' | 'gives' | 'when' | 'pic'>): Piece => ({ id, name, group, gives, when, pic: pic(file), ...rest });
const DAISHO = 'Watch each Samurai Daisho until you know the way they walk, then take them one by one.';

export const PIECES: readonly Piece[] = [
  p('bloodshade', 'Bloodshade', TOP, 'Bleed and other build-ups never fade on an enemy.', 'From the first hours', 'i-bloodshade', {
    show: [['i-bloodshade', 'Bloodshade']], does: ['Every hit that builds up bleed or poison counts for good. You can hit, run, hide and come back, and the enemy still bleeds as soon as the bar is full.'],
    use: 'Put it on when a fight is lost or long. It is the heart of our Bleed and dodge build.',
    facts: [['Kind', 'Katana, for Naoe'], ['Where', 'A ship south of Amagasaki, west of Osaka'], ['On the way', 'One guard in the room with the chest']],
    legs: [
      { id: 'way-bloodshade-1', name: 'Get to the big ship', where: 'The sea west of Osaka, Izumi Settsu', how: 'It looks like a castle that floats. Take a boat, or swim.', at: [KA, 0, BG], pics: [['r-bloodshade', 'On the map of Izumi Settsu'], ['m-bloodshade', 'Map: the ship']] },
      { id: 'way-bloodshade-2', name: 'Climb up at the back', where: 'The back of the ship', how: 'The room you want is on the second floor. The arrows point at it.', pics: [['w-bloodshade', 'The back of the ship']] },
      { id: 'sg-bloodshade', name: 'Open the chest', where: 'Second floor of the ship', how: 'One guard walks here. Take them first, then open the chest.', pics: [['c-bloodshade', 'The room with the chest']], gets: 'You get Bloodshade', icon: 'i-bloodshade' },
    ],
  }),
  p('demon-tooth', 'Demon Tooth', TOP, 'Rush Assassinate takes 2 more health segments.', 'As soon as you can reach Harima', 'i-demon-tooth', {
    show: [['i-demon-tooth', 'Demon Tooth']], does: ['Rush Assassinate pulls you to a target from far away. With this chain it takes two health segments more, so guards that used to survive now fall.'],
    use: 'Add every Assassination Damage point of the Assassin tree. Our Rush from afar build is made around it.',
    facts: [['Kind', 'Kusarigama, for Naoe'], ['Where', 'Arima Onsen, Kakogawa Estuary, Harima'], ['On the way', 'No fight. Enemies in Harima are around level 23']],
    legs: [
      { id: 'way-demon-1', name: 'Ride to Arima Onsen', where: 'Kakogawa Estuary, Harima', how: 'You can go early. Harima is a level 23 region, so stay on the road and don’t fight.', at: [KU, 0, BG], pics: [['r-demon-tooth', 'On the map of Harima'], ['m-demon-tooth', 'Map: the chest']] },
      { id: 'sg-demon-tooth', name: 'Open the chest at the waterfall', where: 'North of the onsen', how: 'It stands right next to a waterfall.', pics: [['p-arima-onsen-1', 'Arima Onsen']], gets: 'You get Demon Tooth', icon: 'i-demon-tooth' },
    ],
  }),
  p('crimsons-edge', 'Crimson’s Edge', TOP, 'Bleed kills weak enemies at once.', 'As Yasuke, after the quest An Education', 'i-crimsons-edge', {
    show: [['i-crimsons-edge', 'Crimson’s Edge']], does: ['Once an enemy starts to bleed, the weaker ones drop dead at once. One full bleed is one kill.'],
    use: 'Put bleed on it at the forge and break armor first. Our Armor breaker build shows how.',
    facts: [['Kind', 'Long katana, for Yasuke'], ['Where', 'Seven duels, the last one in Suzuka Foothills, Omi'], ['Good to know', 'Each duel gives a legendary of its own. You both fight with the same kind of weapon']],
    legs: [
      { id: 'sg-heartseeker', name: 'Beat Marume Nagayoshi', where: 'Azuchi, Omi. Long katana', how: 'Talk to Nobutsuna in Azuchi first. That opens the duels.', at: student(32), pics: [['h-marume-nagayoshi-portrait', 'Marume Nagayoshi'], ['p-nobutsunas-house-1', 'Nobutsuna’s house']], gets: 'You get Heartseeker, an amulet', icon: 'i-heartseeker' },
      { id: 'sg-dark-burst', name: 'Beat Asari Nobutane', where: 'Negoroji, Kii. Teppo', how: 'Kii is a level 35 region. Leave this one for later if you are lower.', at: student(84), pics: [['h-asari-nobutane-2', 'Asari Nobutane'], ['p-negoro-ji-1', 'Negoroji']], gets: 'You get Dark Burst, a teppo', icon: 'i-dark-burst' },
      { id: 'sg-phantom-fist', name: 'Beat Hozoin In’ei', where: 'Asuka Rocks Basin, Yamato. Kanabo', at: student(154), pics: [['h-hozoin-inei-closeup-1', 'Hozoin In’ei']], gets: 'You get Phantom Fist, a kanabo', icon: 'i-phantom-fist' },
      { id: 'sg-blood-rain', name: 'Beat Nagano Saemon', where: 'Sotomo Gate, Wakasa. Bow', at: student(204), pics: [['h-nagano-saemon-1', 'Nagano Saemon']], gets: 'You get Blood Rain, a bow', icon: 'i-blood-rain' },
      { id: 'sg-rat-tail-finisher', name: 'Beat Yagyu Munetoshi', where: 'Nara Heartland, Yamato. Long katana', at: student(314), pics: [['h-yagyu-munetoshi-closeup-1', 'Yagyu Munetoshi']], gets: 'You get Rat Tail Finisher, an amulet', icon: 'i-rat-tail-finisher' },
      { id: 'sg-celestial-blade', name: 'Beat Yuki no Kata', where: 'Ishinohoden Shrine, Harima. Naginata', at: student(346), pics: [['h-yuki-no-kata-1', 'Yuki no Kata'], ['p-ishinohoden-shrine-1', 'Ishinohoden Shrine']], gets: 'You get Celestial Blade, a naginata', icon: 'i-celestial-blade' },
      { id: 'sg-crimsons-edge', name: 'Go back, then beat Sanada Masatoyo', where: 'The Sanada estate, Suzuka Foothills, Omi. Long katana', how: 'Return to Nobutsuna’s house after the six. That leads you to the last duel. The sword lies in the house after it.', at: student(404), pics: [['h-sanada-masatoyo-1', 'Sanada Masatoyo'], ['p-sanada-estate-1', 'The Sanada estate']], gets: 'You get Crimson’s Edge', icon: 'i-crimsons-edge' },
    ],
  }),
  p('igan-sunset', 'Igan Sunset', REST, 'Time slows down on an Escape Strike.', 'From the first hour', 'i-igan-sunset', {
    show: [['i-igan-sunset', 'Igan Sunset']], does: ['An Escape Strike throws the enemy back while you jump away. With this tanto the world then slows down, which is enough to vanish or to strike again.'],
    use: 'At the forge you can put the effect on another tanto, so it is worth taking even if you change later.',
    facts: [['Kind', 'Tanto, for Naoe'], ['Where', 'Tozuku’s Lair, north-east of Katano Castle, Izumi Settsu'], ['On the way', 'Three bandits']],
    legs: [
      { id: 'way-igan-1', name: 'Find the bandits’ camp', where: 'Tozuku’s Lair, Katano Foothills', at: [TA, 0, BG], pics: [['r-igan-sunset', 'On the map of Izumi Settsu'], ['m-igan-sunset', 'Map: the camp']] },
      { id: 'way-igan-2', name: 'Take out the three bandits', where: 'Around the fire', how: 'Wait in the grass until they stand apart. Any order works.', pics: [['w-igan-sunset', 'The largest building of the camp']] },
      { id: 'sg-igan-sunset', name: 'Open the chest', where: 'In the largest building, on the left under the window', pics: [['c-igan-sunset', 'The chest under the window']], gets: 'You get Igan Sunset', icon: 'i-igan-sunset' },
    ],
  }),
  p('yurei-walker', 'Yurei-Walker set', REST, 'Kills from the shadows take 2 more health segments.', 'As soon as you can reach Yamashiro', 'i-yurei-walker-hood', {
    show: [['i-yurei-walker-hood', 'Hood'], ['i-yurei-walker-robes', 'Robes']], does: ['Hood: an assassination from the shadows takes 2 more health segments. Thrown kunai count too.', 'Robes: enemies hear you less.'],
    use: 'The hood is the best headgear for a quiet Naoe. Work at night and put out the lights.',
    facts: [['Kind', 'Light armor, for Naoe'], ['Where', 'Two castles in Yamashiro'], ['On the way', 'Eight Samurai Daisho in all. Yamashiro is a level 10 region']],
    legs: [
      { id: 'sg-yurei-walker-hood', name: 'Yamazaki Castle', where: 'Yamashiro. Five Samurai Daisho', how: DAISHO, at: castle(1124), pics: [['p-yamazaki-castle-1', 'Yamazaki Castle']], gets: 'You get the hood', icon: 'i-yurei-walker-hood' },
      { id: 'sg-yurei-walker-robes', name: 'Shoryuji Castle', where: 'Yamashiro. Three Samurai Daisho', how: 'Then open the big chest in the main tower.', at: castle(1546), pics: [['p-shoryuji-castle-1', 'Shoryuji Castle']], gets: 'You get the robes', icon: 'i-yurei-walker-robes' },
    ],
  }),
  p('tools-master', 'Tools Master set', REST, 'Each kill throws a kunai at the next enemy.', 'From the first hours', 'i-tools-master-gear', {
    show: [['i-tools-master-mask', 'Mask'], ['i-tools-master-gear', 'Gear']], does: ['Gear: an assassination also throws a kunai at the closest enemy.', 'Mask: shuriken no longer break on hard things.'],
    use: 'Wear the gear with a strong kunai and one kill becomes two. Our Kunai headshots build uses it.',
    facts: [['Kind', 'Light armor, for Naoe'], ['Where', 'Two castles in Izumi Settsu'], ['On the way', 'Amagasaki has five Samurai Daisho']],
    legs: [
      { id: 'sg-tools-master-gear', name: 'Katano Castle', where: 'Izumi Settsu', how: DAISHO, at: castle(351), pics: [['p-katano-castle', 'Katano Castle']], gets: 'You get the gear', icon: 'i-tools-master-gear' },
      { id: 'sg-tools-master-mask', name: 'Amagasaki Castle', where: 'Izumi Settsu. Five Samurai Daisho', how: 'The bigger one of the two. Come when you have more knowledge ranks.', at: castle(0), pics: [['p-amagasaki-castle-1', 'Amagasaki Castle']], gets: 'You get the mask', icon: 'i-tools-master-mask' },
    ],
  }),
  p('master-assassin', 'Master Assassin set', REST, 'Assassinations take 2 more health segments.', 'After all three personal stories', 'i-master-assassin-gear', {
    show: [['i-master-assassin-hood', 'Hood'], ['i-master-assassin-gear', 'Gear']], does: ['Gear: assassinations take 2 more health segments.', 'Hood: ground attacks take 2 health segments.'],
    use: 'The gear works with every weapon, so you can wear it with any set of skills.',
    facts: [['Kind', 'Light armor, for Naoe'], ['Where', 'Your hideout, at the very end'], ['Good to know', 'You don’t search for it. The story gives it to you']],
    legs: [
      { id: 'way-master-1', name: 'Finish Naoe’s own story', where: 'Her personal quests', how: 'The last one is called Story of a Shinobi.', pics: [['p-secrets-of-the-blade-1', 'A quest of Naoe’s story']] },
      { id: 'way-master-2', name: 'Finish Yasuke’s own story', where: 'His personal quests', how: 'The last one is called Story of a Samurai.', pics: [['p-an-education-2', 'Yasuke']] },
      { id: 'way-master-3', name: 'Finish Junjiro’s story', where: 'You meet him in your hideout', how: 'The last one is called Story of a Young Boy.', pics: [['p-homestead-kakurega-1', 'The hideout']] },
      { id: 'sg-master-assassin-gear', name: 'Play Out of the Shadows', where: 'Your hideout', how: 'It opens by itself after the three stories. Talk to Tomiko, then to the others.', at: [MA, 36, 'Sixburn Gaming'], pics: [['p-tomikos-homestead', 'Around the homestead']], gets: 'You get the gear', icon: 'i-master-assassin-gear' },
      { id: 'sg-master-assassin-hood', name: 'Take the hood too', where: 'It comes with the gear', pics: [['i-master-assassin-hood', 'The hood']], gets: 'You get the hood', icon: 'i-master-assassin-hood' },
    ],
  }),
  p('myth-slayer', 'Myth Slayer', REST, 'The last hit of a combo makes enemies vulnerable.', 'In Act 2, in Omi', 'i-myth-slayer', {
    show: [['i-myth-slayer', 'Myth Slayer']], does: ['Finish a combo and the enemy is vulnerable. The next hit does much more damage, so your combos never stop paying.'],
    use: 'It works in every open fight and needs no other piece. Two of our Yasuke builds carry it.',
    facts: [['Kind', 'Long katana, for Yasuke'], ['Where', 'The quests of The Mourner, Omi'], ['Good to know', 'You get it whatever you decide at the end']],
    legs: [
      { id: 'way-myth-1', name: 'Play A Prayer for Omi', where: 'Omi, a level 18 region', how: 'It starts the search for The Mourner.', pics: [['p-a-prayer-for-omi-1', 'The quest A Prayer for Omi']] },
      { id: 'way-myth-2', name: 'Follow the two clues', where: 'The Price of Rice and Nagahama Black Powder', how: 'Any order. Both lead on to The Wheel Unmasked.', pics: [['p-nagahama-1', 'Nagahama']] },
      { id: 'sg-myth-slayer', name: 'Play The Wheel Unmasked', where: 'Hogonji Temple on Chikubushima, Omi', how: 'The sword comes with The Mourner.', at: [LO, 319, BG], pics: [['p-hogonji-temple', 'Hogonji Temple'], ['big-the-mourner-portrait', 'The Mourner']], gets: 'You get Myth Slayer', icon: 'i-myth-slayer' },
    ],
  }),
  p('dragons-wrath', 'Dragon’s Wrath', REST, 'Arrows are charged at once.', 'In Act 2, in Yamato', 'i-dragons-wrath', {
    show: [['i-dragons-wrath', 'Dragon’s Wrath']], does: ['No more holding the button: every arrow leaves with full force.'],
    use: 'Learn Silent Arrows and put on the Master Archer set below. That is our Silent bow build.',
    facts: [['Kind', 'Bow, for Yasuke'], ['Where', 'Koriyama Castle, Yamato'], ['On the way', 'Yamato is a level 29 region']],
    legs: [
      { id: 'way-dragon-1', name: 'Talk to Gokenin', where: 'Sumoujo in Katsuragi, Yamato', how: 'This opens the board of the Kurai Eikyou.', pics: [['p-sumoujo-1', 'Sumoujo']] },
      { id: 'sg-dragons-wrath', name: 'Kill the Tsutsui Agent', where: 'The Retainer’s Quarters of Koriyama Castle', how: 'Brown robe, a bow on the back. They stand on the north side of the castle.', at: [DW, 0, 'Avenge All Heroes'], pics: [['p-koriyama-castle-1', 'Koriyama Castle'], ['h-the-tsutsui-agent-1', 'The Tsutsui Agent']], gets: 'You get Dragon’s Wrath', icon: 'i-dragons-wrath' },
    ],
  }),
  p('samurai-daimyo', 'Samurai Daimyo set', REST, '75% more damage, a quarter of your health.', 'In Harima, from about level 23', 'i-samurai-daimyo-armor-of-legend', {
    show: [['i-samurai-daimyo-helmet-of-legend', 'Helmet'], ['i-samurai-daimyo-armor-of-legend', 'Armor']], does: ['Armor: 75% more damage, but only a quarter of your health.', 'Helmet: once in every fight, Samurai Stand saves you from death.'],
    use: 'Only for players who parry well. Learn Samurai Stand first, or the helmet does nothing.',
    facts: [['Kind', 'Armor, for Yasuke'], ['Where', 'Two places in Harima'], ['On the way', 'One castle, one chest without a fight']],
    legs: [
      { id: 'sg-samurai-daimyo-helmet-of-legend', name: 'The chest at Nagusano Falls', where: 'Mount Kasagata, Harima', how: 'Climb the cliff on the left of the waterfall. The chest is behind a small altar.', at: [CH, 1383, 'GosuNoob'], pics: [['m-samurai-daimyo-helmet-of-legend', 'Map: the chest'], ['p-nagusano-falls-1', 'Nagusano Falls']], gets: 'You get the helmet', icon: 'i-samurai-daimyo-helmet-of-legend' },
      { id: 'sg-samurai-daimyo-armor-of-legend', name: 'Kanki Castle', where: 'Harima', how: 'Kill every Samurai Daisho and the big chest in the main tower opens.', at: castle(4621), pics: [['p-kanki-castle-1', 'Kanki Castle']], gets: 'You get the armor', icon: 'i-samurai-daimyo-armor-of-legend' },
    ],
  }),
  p('protector', 'Protector’s set', REST, 'You can parry unblockable attacks.', 'As soon as Yasuke joins', 'i-protectors-armor', {
    show: [['i-protectors-helmet', 'Helmet'], ['i-protectors-armor', 'Armor']], does: ['Armor: you can parry the attacks that glow red.', 'Helmet: a parry hurts the attacker for half of your damage.'],
    use: 'The best effect for hard fights. Move it to any other armor at the forge.',
    facts: [['Kind', 'Armor, for Yasuke'], ['Where', 'Nijo Palace and Hanazono Castle, both near Kyoto'], ['On the way', 'Nijo has only two Samurai Daisho']],
    legs: [
      { id: 'sg-protectors-armor', name: 'Nijo Palace', where: 'Yamashiro. Two Samurai Daisho', how: 'The quicker one, and the better piece. Go here first.', at: castle(1756), pics: [['p-nijo-palace-1', 'Nijo Palace']], gets: 'You get the armor', icon: 'i-protectors-armor' },
      { id: 'sg-protectors-helmet', name: 'Hanazono Castle', where: 'Yamashiro', how: 'Kill every Samurai Daisho, then open the big chest.', at: castle(1980), pics: [['p-hanazono-castle-1', 'Hanazono Castle']], gets: 'You get the helmet', icon: 'i-protectors-helmet' },
    ],
  }),
  p('master-archer', 'Master Archer set', REST, '200% more bow and teppo damage while nobody fights you.', 'In Wakasa, from about level 29', 'i-master-archer-outfit', {
    show: [['i-master-archer-headband', 'Headband'], ['i-master-archer-outfit', 'Outfit']], does: ['Outfit: 200% more damage with bow and teppo while nobody fights you.', 'Headband: every 8 seconds a headshot slows down time.'],
    use: 'Shoot, move, shoot. As soon as they find you the bonus is gone.',
    facts: [['Kind', 'Armor, for Yasuke'], ['Where', 'Two castles in Wakasa'], ['On the way', 'Six Samurai Daisho in all']],
    legs: [
      { id: 'sg-master-archer-outfit', name: 'Tsuruga Castle', where: 'Wakasa. Two Samurai Daisho', how: DAISHO, at: castle(5907), pics: [['p-tsuruga-castle-1', 'Tsuruga Castle']], gets: 'You get the outfit', icon: 'i-master-archer-outfit' },
      { id: 'sg-master-archer-headband', name: 'Kanegasaki Castle', where: 'Wakasa. Four Samurai Daisho', how: 'Then open the big chest in the main tower.', at: castle(5761), pics: [['p-kanegasaki-castle-1', 'Kanegasaki Castle']], gets: 'You get the headband', icon: 'i-master-archer-headband' },
    ],
  }),
];
/** The seven gold weapons: the wiki's name and effect, and what Ubisoft asks for each. */
export const GOLD = [
  ['shinobis-gold', 'Shinobi’s Gold', 'Tanto', 'Paint all five legendary animals', 'Critical hits come far more often and cost 50 mon each'],
  ['golden-death', 'Golden Death', 'Kusarigama', 'Finish all Kuji-kiri', 'Abilities are ready again at once, for 150 mon'],
  ['golden-bo', 'Golden Bo', 'Bo, needs Claws of Awaji', 'Finish a Domain on challenge level 10', 'Abilities cost 1,000 mon, not adrenaline'],
  ['golden-reach', 'Golden Reach', 'Naginata', 'Finish all kata', 'Critical hits do 50% more damage and cost 50 mon each'],
  ['golden-daybreak', 'Golden Daybreak', 'Kanabo', 'Reach level 100', 'You pay 150 mon and keep the ration'],
  ['golden-message', 'Golden Message', 'Teppo', 'Reach hideout level 13', 'You pay 150 mon and keep the bullet'],
  ['golden-breath', 'Golden Breath', 'Bow', 'Finish all horse archery', 'You pay 150 mon and keep the arrow'],
] as const;
