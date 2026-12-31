// Every armor set told in full: its picture, what it does on level 1, on level 4 and in New Game+, and the way to it. Read off the
// game's own gear screens (level 4) and checked with Samurai Gamers and the fan wiki (level 1). New Game+ is from the fan wiki alone.
export interface Step { pic: string; alt: string; name: string; where: string; how: string }
export interface Set {
  id: string; name: string; /** On its picture: what it is for. */ what: string; iki?: boolean; does: string;
  /** What it does, level 1, level 4 and New Game+. One value: it can't be upgraded. */ stats: readonly (readonly [name: string, ...level: string[]])[];
  /** Its tick. A set from a Mythic Tale shares the tale's tick. */ tick: string; /** Its Mythic Tale, told in full on its own page. */ tale?: string; note?: string; steps: readonly Step[];
}
/** Each set of four levels costs the same: II, III and IV added up. */
export const COST = '1,500 supplies, 60 linen, 30 leather and 6 silk';

export const SETS: readonly Set[] = [
  { id: 'traveler', name: 'Traveler’s Attire', what: 'Finds collectibles', tick: 'armor-traveler', does: 'Not for fighting. Wear it while you explore: the wind leads you to artifacts and your controller shakes when one is close.',
    stats: [['More fog cleared as you travel', '10%', '30%', '60%'], ['Controller shakes near an artifact', 'Yes', 'Within 60 m', 'Within 60 m'], ['Wind leads to artifacts', 'Yes', 'Yes', 'Yes']],
    steps: [{ pic: 'komatsu', alt: 'Jin walks through the rain at Komatsu Forge', name: 'Talk to any merchant', where: 'Izuhara, right after the opening', how: 'The first merchant you speak to gives it to you for free. Komatsu Forge is one of the first towns with one.' }] },
  { id: 'samurai', name: 'Samurai Clan Armor', what: 'Takes hits', tick: 'armor-samurai', does: 'The one to wear when you still get hit a lot. You take less damage, and every hit you take fills your Resolve.',
    stats: [['Less damage', 'Moderate', 'Major', 'Major'], ['More health', 'Moderate', 'Massive', 'Colossal'], ['Resolve when you are hit', '15%', '30%', '45%']],
    steps: [{ pic: 'masako', alt: 'Lady Masako at night in her blue armor', name: 'The Tale of Lady Masako', where: 'Story, Act 1: the Adachi Estate, then the Golden Temple', how: 'Follow Masako to the Golden Temple. After you talk to Sogen, speak to the armorer there. He gives it to you for free.' }] },
  { id: 'ronin', name: 'Ronin Attire', what: 'Sneak and sword', tick: 'armor-ronin', does: 'The best early set if you like to sneak. Enemies need longer to see you, and your sword hits harder when they do.',
    stats: [['Enemies notice you slower', '10%', '20%', '30%'], ['Sword damage', '+15%', '+30%', 'Massive'], ['After you crouch out of tall grass', 'Much slower to see you', 'Significantly slower', 'Significantly slower']],
    steps: [{ pic: 'ryuzo-beach', alt: 'Ryuzo and Jin on the hill above the Straw Hat camp', name: 'Blood on the Grass', where: 'Story, Act 1: the Kishi Grassland', how: 'Ride with Ryuzo to the Straw Hat camp and follow him up the hill. The set is in the chest there.' }] },
  { id: 'tadayori', name: 'Tadayori’s Armor', what: 'For the bow', tick: 'mythic-the-legend-of-tadayori', tale: 'mythic-the-legend-of-tadayori', does: 'Turns the bow into your main weapon. You draw faster, slow motion lasts longer, and each headshot gives some of it back.',
    stats: [['Faster draw and reload', '15%', '30%', '45%'], ['Longer slow motion', '1 second', '2 seconds', '3 seconds'], ['Slow motion back for a headshot', '25%', '50%', '50%']],
    steps: [{ pic: 'tadayori-tale', alt: 'Jin and the musician Yamato in Azamo', name: 'Hear the tale from Yamato', where: 'Azamo, Izuhara. Mythic Tale, from Act 1', how: 'It opens after the first tales of Lady Masako, Ryuzo and Sensei Ishikawa.' }, { pic: 'violet-field', alt: 'Kaede waits in a field of violet flowers', name: 'Follow the violet flowers', where: 'Violet Crown, Tadayori’s Rest, then the memorial above Azamo Bay', how: 'Beat Kaede among the flowers. The armor lies behind the statue at the memorial.' }] },
  { id: 'gosaku', name: 'Gosaku’s Armor', what: 'Breaks guards, heals', tick: 'mythic-the-unbreakable-gosaku', tale: 'mythic-the-unbreakable-gosaku', does: 'For long sword fights. Guards break sooner, and killing an enemy whose guard is broken heals you.',
    stats: [['More health', 'Moderate', 'Massive', 'Colossal'], ['More stagger damage', 'Moderate', 'Major', 'Massive'], ['Health for killing a staggered enemy', '10%', '20%', '20%']],
    steps: [{ pic: 'gosaku-tale', alt: 'The musician plays by a fire in Akashima Village', name: 'Hear the tale in Akashima Village', where: 'Toyotama. Mythic Tale, from Act 2', how: 'Then free the six farmsteads marked on your map. Each one gives you a key.' }] },
  { id: 'kensei', name: 'Kensei Armor', what: 'For ghost weapons', tick: 'mythic-the-six-blades-of-kojiro', tale: 'mythic-the-six-blades-of-kojiro', does: 'Throw a kunai first, then swing. An enemy hit by a ghost weapon hits you softer and takes more damage.',
    stats: [['More Resolve', '15%', '30%', 'Massive'], ['Ghost weapon damage', '+15%', '+30%', '+40%'], ['An enemy hit by one deals less and takes more', '25%', '50%', '50%']],
    steps: [{ pic: 'kojiro-tale', alt: 'The musician by candlelight in Umugi Cove', name: 'Hear the tale at Umugi Cove', where: 'Toyotama. Mythic Tale, from Act 2', how: 'Win the five straw hat duels on your map, then beat Kojiro at Omi Monastery. Kojiro is one of the hardest duels in the game.' }] },
  { id: 'sakai', name: 'Sakai Clan Armor', what: 'For Standoffs', tick: 'armor-sakai', does: 'Your father’s armor. Walk up to a group and start a Standoff: you kill more of them in a row, and the rest may run.',
    stats: [['Sword damage', 'Moderate', 'Major', 'Massive'], ['More health', 'Moderate', 'Massive', 'Colossal'], ['More kills in a Standoff', '+1', '+2', '+2'], ['Enemies run after a Standoff', '10%', '25%', '25%']],
    steps: [{ pic: 'sakai-mask', alt: 'The black mask of the Sakai Clan Armor', name: 'Ghosts from the Past', where: 'Story, Act 2: the Sakai Estate in Omi Village', how: 'Pay your respects at your father’s grave, go back to the house and put his armor on. The mask comes with it.' }] },
  { id: 'ghost', name: 'Ghost Armor', what: 'For sneaking', tick: 'armor-ghost', does: 'The best set for clearing a camp unseen. Ghost Stance needs fewer kills, and a kill can scare the man next to you away.',
    stats: [['Enemies notice you slower', '25%', '40%', '50%'], ['Fewer kills for Ghost Stance', '1', '2', '2'], ['A kill scares someone near you', '15%', '30%', '40%']],
    steps: [{ pic: 'castle-shimura', alt: 'Yuna and Jin look through a gate at night', name: 'From the Darkness', where: 'Story, the end of Act 2: Castle Shimura', how: 'You can’t miss it. The story gives you the armor and the Ghost Mask.' }] },
  { id: 'mongol', name: 'Mongol Commander’s Armor', what: 'A disguise', tick: 'armor-mongol', does: 'Mongols take you for one of theirs as long as you don’t fight. It can only be upgraded in New Game+.',
    stats: [['More health', 'Major', 'Major', 'Massive'], ['Less damage', 'Major', 'Major', 'Massive'], ['Mongols notice you slower', 'Massively', 'Massively', 'Massively']],
    steps: [{ pic: 'khan-tale', alt: 'Snow in the courtyard of Jogaku Temple', name: 'Fit for the Khan', where: 'Jogaku Temple, Kamiagata. Side tale, Act 3, after Honor and Ash', how: 'Talk to the apprentice armorer. Beat General Bartu and General Dogshin, free the prisoners at Morimae Brewery and Kawachi Whaling Village, then bring back the four pieces.' }] },
  { id: 'fundoshi', name: 'Fundoshi', what: 'Silent running', tick: 'armor-fundoshi', does: 'A joke with a real use: run and sprint up behind anyone and they won’t hear a step.',
    stats: [['Running and sprinting', 'Silent', 'Silent', 'Silent'], ['Enemies notice you slower', 'No', 'No', '40%']],
    steps: [{ pic: 'hot-spring', alt: 'Jin steps into a hot spring under red maples', name: 'Rest at all 18 hot springs', where: 'All over Tsushima. Iki’s springs don’t count', how: 'Each one also gives you a little more health. They are all on our map.' }] },
  { id: 'hero', name: 'Hero of Tsushima', what: 'A bonus set', tick: 'armor-hero', does: 'Strong at the start, because it begins on level 1 with what others get later. It comes with the bigger editions, not from a tale.', note: 'It came with the Digital Deluxe and Collector’s Editions.',
    stats: [['More health', 'Major', 'Major', 'Massive'], ['Less damage', 'Moderate', 'Moderate', 'Major']], steps: [] },
  { id: 'sarugami', name: 'Sarugami Armor', what: 'For perfect parries', iki: true, tick: 'mythic-the-legend-of-black-hand-riku', tale: 'mythic-the-legend-of-black-hand-riku', does: 'High risk. A normal parry no longer works, but a perfect one turns into a string of hits and fills your Resolve.',
    stats: [['Hits after a perfect parry', '2', '3', '3'], ['A perfect dodge', 'Hurts enemies near you', 'Blinds them too', 'Blinds them too'], ['More Resolve', 'Moderate', 'Massive', 'Colossal'], ['More time to parry and dodge', 'Moderate', 'Major', 'Massive']],
    steps: [{ pic: 'minato', alt: 'Jin talks to Minato on Mount Takenotsuji', name: 'Find Minato', where: 'Mount Takenotsuji, Iki. After the tale A Raider’s Return', how: 'Kashira starts the tale at the raiders’ hideout. Free Minato from the Mongols and rest at her fire until night.' },
      { pic: 'glowing-sea', alt: 'Jin on horseback above glowing blue water at night', name: 'Drop into the glowing water', where: 'Below Thunderhead Cliffs, Iki’s northeast coast', how: 'Swim into the cave and light the braziers with fire arrows as you go.' },
      { pic: 'riku-cave', alt: 'The Duel in the Pit of Darkness begins in a glowing pool', name: 'Beat Black Hand Riku', where: 'The end of the cave', how: 'You get the armor and its helmet. His old crew wait outside to take it from you.' }] },
  { id: 'horse', name: 'Sakai Horse Armor', what: 'For your horse', iki: true, tick: 'mythic-the-legacy-of-kazumasa-sakai', tale: 'mythic-the-legacy-of-kazumasa-sakai', does: 'For your horse, not for you. Hold the sprint to charge: it even kills brutes in one hit.',
    stats: [['Charge damage', '+50%'], ['Chance of 3 Resolve from a charge', '10%'], ['You are harder to knock off', 'Yes']], note: 'It has no levels. New colors come from the Sakai banners on Iki: one for every six you find, from Tsubaki.',
    steps: [{ pic: 'kazumasa-camp', alt: 'Two villagers watch Jin by the fire at the Sheltered Campsite', name: 'Listen at the Sheltered Campsite', where: 'Iki’s east shore. After the tale A Raider’s Return', how: 'They throw you out. Sneak back in to hear where the armor sank.' },
      { pic: 'wreck-first', alt: 'Jin looks up at the first shipwreck in Zasho Bay', name: 'Climb over the wrecks', where: 'Zasho Bay, right below the camp', how: 'Start at the wreck all the way on the left and go up its back with the grapple.' },
      { pic: 'wreck-armor', alt: 'The horse armor stands inside the last wreck', name: 'Take the armor', where: 'Inside the last wreck', how: 'Put it on your horse and ride straight through the Mongols waiting outside.' }] },
];

/** What Baku sells in New Game+ besides colors, hats and masks. */
export const BAKU: readonly { pic: string; alt: string; name: string; does: string; price: string }[] = [
  { pic: 'baku', alt: 'Baku the Voiceless in his four-faced mask, beside his boat', name: 'Find Baku', does: 'He lives on the island in Lake Izuhara. The short tale Echoes Between Worlds leads you there. He takes only Ghost Flowers.', price: 'New Game+ only' },
  { pic: 'ryuzo', alt: 'Ryuzo under his straw hat', name: 'Deadly Rival’s Attire', does: 'Ryuzo’s clothes: massive health, major sword damage and ghost weapons 30% stronger.', price: 'Ghost Flowers' },
  { pic: 'ishikawa-face', alt: 'Sensei Ishikawa in his black clothes', name: 'Archery Master’s Attire', does: 'Sensei Ishikawa’s clothes. Since patch 2.04 it is a look for Tadayori’s Armor, not a set of its own.', price: '15 Ghost Flowers' },
  { pic: 'fancy-fundoshi', alt: 'The Fancy Fundoshi in Baku’s shop', name: 'New colors for your sets', does: 'Most sets have one here that nobody else sells, even the fundoshi.', price: '15 Ghost Flowers, 20 for the Mongol armor' },
];
