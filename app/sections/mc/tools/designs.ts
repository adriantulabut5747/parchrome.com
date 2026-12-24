// What the tools open with one click: text, colours and sizes made in advance, and the best enchantments for each item.
// Words only, so tests/mc-tools.mjs can check that every line fits where the game shows it.
import { part, type Comp } from '../text';

/** The best books for one item, in the order most people want them. `type` = its id in items.ts. */
export interface GearSet { name: string; type: string; say: string; ench: [string, number][] }
export const SETS: GearSet[] = [
  { name: 'Sword', type: 'sword', say: 'For fights and mob drops', ench: [['sharpness', 5], ['looting', 3], ['sweeping_edge', 3], ['fire_aspect', 2], ['knockback', 2], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Fortune pickaxe', type: 'pickaxe', say: 'More diamonds from each ore', ench: [['efficiency', 5], ['fortune', 3], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Silk Touch pickaxe', type: 'pickaxe', say: 'Takes the block itself', ench: [['efficiency', 5], ['silk_touch', 1], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Axe', type: 'axe', say: 'Chops, and hits harder than a sword', ench: [['efficiency', 5], ['sharpness', 5], ['silk_touch', 1], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Shovel', type: 'shovel', say: 'For big digs', ench: [['efficiency', 5], ['silk_touch', 1], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Hoe', type: 'hoe', say: 'For crops and leaves', ench: [['efficiency', 5], ['fortune', 3], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Helmet', type: 'helmet', say: 'Safe, on land and underwater', ench: [['protection', 4], ['respiration', 3], ['aqua_affinity', 1], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Chestplate', type: 'chestplate', say: 'The most armor in one piece', ench: [['protection', 4], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Leggings', type: 'leggings', say: 'Quick while you sneak', ench: [['protection', 4], ['swift_sneak', 3], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Boots', type: 'boots', say: 'For falls and rivers', ench: [['protection', 4], ['feather_falling', 4], ['depth_strider', 3], ['soul_speed', 3], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Bow', type: 'bow', say: 'One arrow is enough', ench: [['power', 5], ['infinity', 1], ['flame', 1], ['punch', 2], ['unbreaking', 3]] },
  { name: 'Crossbow', type: 'crossbow', say: 'Three arrows a shot', ench: [['quick_charge', 3], ['multishot', 1], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Trident to throw', type: 'trident', say: 'Comes back, calls lightning', ench: [['loyalty', 3], ['channeling', 1], ['impaling', 5], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Trident to fly', type: 'trident', say: 'Carries you in rain and water', ench: [['riptide', 3], ['impaling', 5], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Mace', type: 'mace', say: 'For one huge hit from above', ench: [['density', 5], ['wind_burst', 3], ['fire_aspect', 2], ['unbreaking', 3], ['mending', 1]] },
  { name: 'Spear', type: 'spear', say: 'For charging in', ench: [['sharpness', 5], ['lunge', 3], ['looting', 3], ['fire_aspect', 2], ['unbreaking', 3], ['mending', 1]] },
];

// [name, what it does]. The numbers were read from the game's own files (data/minecraft/enchantment, 26.4)
export const ENCH_LIST: [group: string, icon: string, list: [id: string, does: string, note?: string][]][] = [
  ['Sword, axe and spear', 'diamond_sword', [
    ['sharpness', 'More damage to everything: 1 at level I, then half a point a level, so 3 at level V.'],
    ['smite', 'More damage to undead mobs like zombies and skeletons, 2.5 a level.'],
    ['bane_of_arthropods', 'More damage to spiders, bees and silverfish, 2.5 a level, and slows them.'],
    ['looting', 'Mobs drop more, up to one extra of each thing a level.'],
    ['fire_aspect', 'Sets what you hit on fire, for 4 seconds a level. Meat drops cooked.'],
    ['knockback', 'Pushes what you hit further away.'],
    ['sweeping_edge', 'A sweep hurts the mobs around your target more. Swords only.'],
    ['lunge', 'A jab with a spear throws you forward. It costs food.'],
  ]],
  ['Pickaxe, axe, shovel and hoe', 'diamond_pickaxe', [
    ['efficiency', 'Breaks blocks faster.'],
    ['fortune', 'More from ores and crops. At level III a diamond ore gives 2.2 diamonds on average.'],
    ['silk_touch', 'You get the block itself: ore, glass, ice, a spider web.'],
  ]],
  ['Any armor', 'diamond_chestplate', [
    ['protection', 'Less damage from nearly everything, 4% a level on each piece.'],
    ['fire_protection', 'Less damage from fire and lava, 8% a level, and you burn for less time.'],
    ['blast_protection', 'Less damage from explosions, 8% a level, and they push you less.'],
    ['projectile_protection', 'Less damage from arrows and other shots, 8% a level.'],
    ['thorns', 'A 15% chance a level to hurt whoever hits you. It wears the armor faster.'],
  ]],
  ['Helmet and leggings', 'diamond_helmet', [
    ['respiration', '15 more seconds underwater a level.'],
    ['aqua_affinity', 'You dig underwater as fast as on land.'],
    ['swift_sneak', 'You sneak faster, 15% a level.', 'only from chests in an ancient city'],
  ]],
  ['Boots', 'diamond_boots', [
    ['feather_falling', 'Less damage from a fall, 12% a level.'],
    ['depth_strider', 'You walk faster in water. At level III it is as fast as on land.'],
    ['frost_walker', 'Water turns to ice under your feet, and magma blocks don’t burn you.', 'from chests, fishing and trades'],
    ['soul_speed', 'You run faster on soul sand and soul soil. It wears the boots.', 'from piglins and bastion chests'],
  ]],
  ['Bow and crossbow', 'bow', [
    ['power', 'Arrows hurt more: 50% at level I, 150% at level V.'],
    ['punch', 'Arrows push what they hit away.'],
    ['flame', 'Arrows set what they hit on fire.'],
    ['infinity', 'You never run out while you carry one plain arrow.'],
    ['quick_charge', 'A crossbow loads a quarter of a second faster a level.'],
    ['multishot', 'A crossbow shoots three arrows and uses one.'],
    ['piercing', 'An arrow goes through one more mob a level, and through shields.'],
  ]],
  ['Trident', 'trident', [
    ['loyalty', 'It flies back to you after a throw.'],
    ['riptide', 'It carries you along when you throw it in water or rain.'],
    ['channeling', 'It calls lightning onto what it hits in a thunderstorm.'],
    ['impaling', 'More damage to sea animals, 2.5 a level.'],
  ]],
  ['Mace', 'mace', [
    ['density', 'More damage for each block you fall, half a point a level.'],
    ['breach', 'Armor protects your target less, 15% a level.'],
    ['wind_burst', 'A hit from above throws you back up, higher with each level.', 'only from ominous vaults'],
  ]],
  ['Fishing rod', 'fishing_rod', [
    ['luck_of_the_sea', 'More treasure and less junk.'],
    ['lure', 'Fish bite 5 seconds sooner a level.'],
  ]],
  ['Anything that wears out', 'experience_bottle', [
    ['unbreaking', 'Lasts longer. A tool with level III lasts about four times as long.'],
    ['mending', 'XP repairs the item, 2 durability a point.', 'from chests, fishing and trades'],
    ['vanishing_curse', 'The item is gone when you die.', 'a curse'],
    ['binding_curse', 'You can’t take it off until you die or it breaks.', 'a curse'],
  ]],
];

export const OUTFITS: [string, number][] = [
  ['Forest', 0x2f5d34], ['Moss', 0x7c8a3c], ['Sand', 0xd9b679], ['Sunset', 0xe8743b], ['Crimson', 0x9b1c2a], ['Rose', 0xe58aa8],
  ['Royal', 0x5b2a86], ['Midnight', 0x1f2547], ['Ocean', 0x1f6f8b], ['Ice', 0xa8dcf0], ['Bone', 0xefe9dc], ['Slate', 0x4d5560],
];

// [name, what it is, shape, across, length, line or inside]
export const ROUND: [string, string, 'circle' | 'ellipse' | 'sphere' | 'dome', number, number, string][] = [
  ['Well', 'Circle, 5 across', 'circle', 5, 5, 'thin'], ['Watchtower', 'Circle, 11 across', 'circle', 11, 11, 'thin'],
  ['Castle keep', 'Circle, 25 across', 'circle', 25, 25, 'thick'], ['Arena', 'Ellipse, 37 by 25', 'ellipse', 37, 25, 'thick'],
  ['Igloo', 'Dome, 9 across', 'dome', 9, 9, 'thin'], ['Greenhouse', 'Dome, 21 across', 'dome', 21, 21, 'thin'],
  ['Hot air balloon', 'Sphere, 15 across', 'sphere', 15, 15, 'thin'], ['Planet', 'Sphere, 31 across', 'sphere', 31, 31, 'thin'],
];

export interface SignText { name: string; wood: string; hanging?: boolean; color: string; glow?: boolean; lines: string[]; bold?: number }
export const SIGNS: SignText[] = [
  { name: 'Shop', wood: 'spruce', color: 'white', glow: true, lines: ['Diamonds', '1 for', '4 emeralds', 'Pay in the box'], bold: 0 },
  { name: 'Danger', wood: 'dark_oak', color: 'red', glow: true, lines: ['DANGER', 'Creepers', 'past this', 'fence'], bold: 0 },
  { name: 'Station', wood: 'birch', color: 'blue', lines: ['Platform 1', 'to Spawn', '', 'Mind the lava'], bold: 0 },
  { name: 'Storage', wood: 'oak', color: 'black', lines: ['ORES', 'iron, gold,', 'copper, redstone', 'Keep it tidy'], bold: 0 },
  { name: 'Home', wood: 'cherry', color: 'black', lines: ['Alex’s house', '', 'Wipe your', 'boots'], bold: 0 },
  { name: 'Nether hub', wood: 'crimson', color: 'orange', glow: true, lines: ['NETHER HUB', 'Village: left', 'Fortress: right', ''], bold: 0 },
  { name: 'Gravestone', wood: 'pale_oak', color: 'gray', lines: ['Here lies', 'Steve', 'He dug', 'straight down'], bold: 1 },
  { name: 'Secret', wood: 'warped', color: 'light_blue', glow: true, lines: ['', 'Do not press', 'the button', ''] },
];

const c = (text: string, color = '', extra: Partial<Comp> = {}) => part(text, { color, ...extra });
const B = { bold: true };

export interface BookText { name: string; title: string; author: string; pages: Comp[][] }
export const BOOKS: BookText[] = [
  { name: 'Server rules', title: 'Server Rules', author: 'The Staff', pages: [
    [c('Server Rules\n\n', 'dark_red', B), c('1. ', 'dark_blue', B), c('Be kind in chat\n'), c('2. ', 'dark_blue', B), c('No stealing\n'), c('3. ', 'dark_blue', B), c('No cheats or x-ray\n'), c('4. ', 'dark_blue', B), c('Ask before you build near someone\n\n'), c('What happens if I break one?', 'dark_aqua', { underlined: true, click: { action: 'change_page', value: '2' }, hover: 'Turns to page 2' })],
    [c('Warnings\n\n', 'dark_red', B), c('First time: ', 'dark_blue'), c('a warning\n'), c('Second time: ', 'dark_blue'), c('a day off\n'), c('Third time: ', 'dark_blue'), c('a ban\n\n'), c('Back to the rules', 'dark_aqua', { underlined: true, click: { action: 'change_page', value: '1' }, hover: 'Turns to page 1' })],
  ] },
  { name: 'Adventure map', title: 'The Lost Mine', author: 'An Old Miner', pages: [
    [c('The Lost Mine\n\n', 'dark_purple', B), c('You wake up in the dark. Water drips somewhere below you.\n\nYour pickaxe is gone.\n\n'), c('Go down', 'dark_green', { underlined: true, click: { action: 'run_command', value: '/trigger path set 1' }, hover: 'Follow the water' }), c('\n'), c('Go up', 'dark_green', { underlined: true, click: { action: 'run_command', value: '/trigger path set 2' }, hover: 'Follow the draft' })],
    [c('Your quest\n\n', 'dark_purple', B), c('Find three '), c('redstone lamps', 'red', B), c(' and light them all.\n\nThen the door to the '), c('old hall', 'gold', B), c(' opens.')],
  ] },
  { name: 'Shop prices', title: 'Price List', author: 'The Shop', pages: [
    [c('Price List\n\n', 'dark_green', B), c('Diamond  '), c('4 emeralds\n', 'dark_green'), c('Elytra  '), c('64 emeralds\n', 'dark_green'), c('Mending  '), c('20 emeralds\n', 'dark_green'), c('Beacon  '), c('90 emeralds\n\n', 'dark_green'), c('We also buy sand, sugar cane and gunpowder.\n\n'), c('Visit the shop', 'dark_aqua', { underlined: true, click: { action: 'run_command', value: '/warp shop' }, hover: 'Takes you there' })],
  ] },
  { name: 'Letter', title: 'To My Neighbour', author: 'Alex', pages: [
    [c('Dear neighbour,\n\n', '', { italic: true }), c('Your wolf ate my chickens again. I am not angry, but I would like '), c('twelve eggs', 'dark_red'), c(' by Friday.\n\nThe door is open. Please mind the pressure plate.\n\n'), c('Alex', 'dark_blue', { italic: true })],
  ] },
  { name: 'Diary', title: 'Day 100', author: 'Steve', pages: [
    [c('Day 1\n', 'gold', B), c('Punched a tree. Slept in a hole.\n\n'), c('Day 12\n', 'gold', B), c('Found iron. Lost it in lava.\n\n'), c('Day 100\n', 'gold', B), c('Tomorrow I go to the '), c('End', 'dark_purple', B), c('.')],
  ] },
  { name: 'Quest reward', title: 'Well Done', author: 'The King', pages: [
    [c('Well done!\n\n', 'gold', B), c('You have beaten the '), c('Ender Dragon', 'dark_purple', B), c('.\n\nThe kingdom owes you a feast and a chest of gold.\n\n'), c('Take your reward', 'dark_green', { underlined: true, bold: true, click: { action: 'run_command', value: '/trigger reward' }, hover: 'One time only' })],
  ] },
];

export interface MotdText { name: string; say: string; icon: string; parts: Comp[] }
export const MOTDS: MotdText[] = [
  { name: 'Survival with friends', say: 'Two calm lines', icon: 'campfire', parts: [c('The Campfire ', 'gold', B), c('- ', 'dark_gray'), c('Survival\n', 'yellow'), c('Small, calm and open to everyone', 'gray')] },
  { name: 'SkyBlock', say: 'A name in two colours', icon: 'grass_block', parts: [c('SKY', 'aqua', B), c('ISLES ', 'white', B), c('[SkyBlock]\n', 'dark_aqua'), c('New islands ', 'white'), c('and ', 'gray'), c('double XP ', 'green'), c('this week', 'gray')] },
  { name: 'Christmas', say: 'For an event with an end', icon: 'snow_block', parts: [c('* ', 'white'), c('WINTER ', 'red', B), c('EVENT ', 'green', B), c('*\n', 'white'), c('A gift every day ', 'white'), c('until the 31st', 'red')] },
  { name: 'Minigames', say: 'A list of what you can play', icon: 'firework_rocket', parts: [c('ARCADE ', 'light_purple', B), c('| ', 'dark_gray'), c('12 minigames\n', 'white'), c('BedWars ', 'red'), c('/ ', 'dark_gray'), c('Parkour ', 'yellow'), c('/ ', 'dark_gray'), c('TNT Run ', 'green'), c('/ ', 'dark_gray'), c('Duels', 'aqua')] },
  { name: 'Hardcore', say: 'Says the rule at once', icon: 'wither_skeleton_skull', parts: [c('ONE LIFE ', 'dark_red', B), c('Hardcore\n', 'gray'), c('Season 4 ', 'red'), c('is on. ', 'gray'), c('Die once, you’re out', 'white')] },
  { name: 'Fantasy', say: 'Slanted gold, like a book title', icon: 'enchanted_book', parts: [c('Kingdoms of Eldra\n', 'gold', { bold: true, italic: true }), c('Quests, ', 'dark_purple'), c('guilds ', 'blue'), c('and ', 'gray'), c('a dragon to slay', 'dark_red')] },
  { name: 'Creative', say: 'Every letter its own colour', icon: 'painting', parts: [c('C', 'red', B), c('A', 'gold', B), c('N', 'yellow', B), c('V', 'green', B), c('A', 'aqua', B), c('S ', 'light_purple', B), c('- free building plots\n', 'white'), c('Type ', 'gray'), c('/plot auto ', 'aqua'), c('and start', 'gray')] },
  { name: 'Closed for repairs', say: 'When nobody can join for a while', icon: 'barrier', parts: [c('We are fixing things\n', 'yellow', B), c('Back at ', 'gray'), c('8 PM ', 'white', B), c('- news on our Discord', 'gray')] },
];

export interface Message { name: string; mode: 'chat' | 'title' | 'subtitle' | 'actionbar'; to: string; parts: Comp[] }
export const MESSAGES: Message[] = [
  { name: 'Discord invite', mode: 'chat', to: '@a', parts: [c('[Discord] ', 'blue', B), c('Talk with us: ', 'gray'), c('click to join', 'aqua', { underlined: true, click: { action: 'open_url', value: 'https://discord.gg/' }, hover: 'Opens the invite' })] },
  { name: 'Teleport offer', mode: 'chat', to: '@a', parts: [c('The shop is open! ', 'yellow'), c('[Take me there]', 'green', { bold: true, click: { action: 'run_command', value: '/trigger shop' }, hover: 'Teleports you to the shop' })] },
  { name: 'Restart warning', mode: 'chat', to: '@a', parts: [c('[Server] ', 'red', B), c('Restarting in ', 'gray'), c('5 minutes', 'white', B), c('. Get somewhere safe.', 'gray')] },
  { name: 'Item bought', mode: 'chat', to: '@p', parts: [c('+ ', 'green', B), c('Diamond Sword ', 'aqua', { hover: 'Sharpness V' }), c('for ', 'gray'), c('30 emeralds', 'green')] },
  { name: 'Boss fight', mode: 'title', to: '@a', parts: [c('The Warden wakes', 'dark_aqua', B)] },
  { name: 'New area', mode: 'subtitle', to: '@p', parts: [c('Now entering ', 'gray'), c('Old Harbour', 'gold')] },
  { name: 'Coins', mode: 'actionbar', to: '@a', parts: [c('Coins: ', 'gray'), c('{score:coins}', 'yellow', B)] },
  { name: 'You win', mode: 'title', to: '@p', parts: [c('VICTORY', 'gold', B)] },
];

// from data/minecraft/recipe/brewing (26.4) and the game's potion list: [name, effect, what it starts from ('' = an Awkward
// Potion), what goes in, what it does, seconds, with Redstone, with Glowstone (level, seconds)]
export const BREWS: [name: string, id: string, from: string, item: string, does: string, sec: number, long?: number, strong?: [number, number]][] = [
  ['Swiftness', 'speed', '', 'Sugar', 'You walk and run faster.', 180, 480, [2, 90]],
  ['Strength', 'strength', '', 'Blaze Powder', 'You hit harder, 3 damage more.', 180, 480, [2, 90]],
  ['Healing', 'instant_health', '', 'Glistering Melon Slice', 'Two hearts back at once.', 0, 0, [2, 0]],
  ['Regeneration', 'regeneration', '', 'Ghast Tear', 'Hearts come back over time.', 45, 90, [2, 22.5]],
  ['Fire Resistance', 'fire_resistance', '', 'Magma Cream', 'Fire and lava can’t hurt you.', 180, 480],
  ['Water Breathing', 'water_breathing', '', 'Pufferfish', 'You don’t need air underwater.', 180, 480],
  ['Night Vision', 'night_vision', '', 'Golden Carrot', 'You see in the dark and underwater.', 180, 480],
  ['Invisibility', 'invisibility', 'Night Vision', 'Fermented Spider Eye', 'Mobs hardly see you. Armor still shows.', 180, 480],
  ['Leaping', 'jump_boost', '', 'Rabbit Foot', 'You jump higher and fall softer.', 180, 480, [2, 90]],
  ['Slow Falling', 'slow_falling', '', 'Phantom Membrane', 'You float down and take no fall damage.', 90, 240],
  ['Turtle Master', 'resistance', '', 'Turtle Helmet', 'Very hard to hurt, and very slow.', 20, 40, [2, 20]],
  ['Poison', 'poison', '', 'Spider Eye', 'Takes hearts away, but never the last one.', 45, 90, [2, 21.6]],
  ['Harming', 'instant_damage', 'Healing', 'Fermented Spider Eye', 'Three hearts of damage. It heals the undead.', 0, 0, [2, 0]],
  ['Slowness', 'slowness', 'Swiftness', 'Fermented Spider Eye', 'Slows down whoever it hits.', 90, 240, [4, 20]],
  ['Weakness', 'weakness', 'a Water Bottle', 'Fermented Spider Eye', 'Weaker hits. It starts the cure of a zombie villager.', 90, 240],
  ['Freezing', 'freezing', '', 'Ice Ball', 'Freezes like powder snow does.', 45, 90],
  ['Wind Charging', 'wind_charged', '', 'Breeze Rod', 'Bursts into wind when the mob dies.', 180],
  ['Weaving', 'weaving', '', 'Cobweb', 'Leaves cobwebs when the mob dies.', 180],
  ['Oozing', 'oozing', '', 'Slime Block', 'Two slimes come out when the mob dies.', 180],
  ['Infestation', 'infested', '', 'Stone', 'Silverfish may come out when the mob is hurt.', 180],
];

// what stands in a world: [name, its item, where, what's worth going for]
export const PLACES: [string, string, string, string][] = [
  ['Village', 'bell', 'Plains, desert, savanna, taiga and snow', 'Trades, beds and free food. The job blocks are yours to take.'],
  ['Stronghold', 'ender_eye', 'Underground, 128 in a world', 'The portal to the End. Throw Eyes of Ender to find it.'],
  ['Ancient city', 'echo_shard', 'Deep dark, near Y −51', 'Swift Sneak and Echo Shards. Sneak, or the Warden comes.'],
  ['Trial chambers', 'trial_key', 'Deep underground, in tuff and copper', 'The Heavy Core for a mace, behind an ominous vault.'],
  ['Woodland mansion', 'totem_of_undying', 'Dark forest, often very far', 'Totems of Undying, from the evokers inside.'],
  ['Ocean monument', 'prismarine_shard', 'Deep ocean', 'Sponges and eight blocks of gold. Bring Water Breathing.'],
  ['Pillager outpost', 'crossbow', 'Where villages are, and in mountains', 'An Ominous Bottle for a raid, and caged allays.'],
  ['Desert pyramid', 'chiseled_sandstone', 'Desert', 'Four chests under the floor. Don’t step on the plate, it is TNT.'],
  ['Jungle temple', 'mossy_cobblestone', 'Jungle', 'Two chests, one behind three levers.'],
  ['Trail ruins', 'brush', 'Taiga, jungle and old birch forest', 'Brush the gravel for sherds, armor trims and the disc Relic.'],
  ['Shipwreck', 'oak_boat', 'Oceans and beaches', 'A map to buried treasure in one of its chests.'],
  ['Buried treasure', 'heart_of_the_sea', 'Beaches', 'Always a Heart of the Sea, for a conduit.'],
  ['Ocean ruins', 'suspicious_gravel', 'Oceans', 'Sniffer eggs in the suspicious sand of warm ones.'],
  ['Igloo', 'snow_block', 'Snowy plains, taiga and slopes', 'Half have a cellar under the carpet, with a villager to cure.'],
  ['Swamp hut', 'cauldron', 'Swamp', 'A witch and a black cat. Only witches spawn there, good for a farm.'],
  ['Ruined portal', 'crying_obsidian', 'Everywhere, the Nether too', 'Gold gear and obsidian to finish the portal.'],
  ['Nether fortress', 'nether_brick', 'Nether', 'Blaze Rods, Nether Wart and Wither Skeleton Skulls.'],
  ['Bastion remnant', 'gilded_blackstone', 'Nether, but not in basalt deltas', 'The netherite upgrade, ancient debris and gold. Wear gold.'],
  ['End city', 'shulker_shell', 'Outer End islands', 'Shulkers, and an Elytra if a ship floats beside it.'],
];
