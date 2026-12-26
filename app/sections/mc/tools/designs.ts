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

/** Rockets: name, a few words, then its stars as shape, dyes (or #hex), fade, trail, twinkle. Up to six stars, so paper and two
 *  gunpowder still fit beside them in a crafting table. */
export type FireworkStar = [shape: string, colors: string, fade?: string, trail?: boolean, twinkle?: boolean];
export type Rocket = [name: string, say: string, ...stars: FireworkStar[]];
export const FIREWORKS: { id: string; title: string; say: string; list: Rocket[] }[] = [
  { id: 'fw-ready', title: 'Ready fireworks', say: 'Pick one to launch it and change its colours.', list: [
    ['New Year', 'Gold that turns white', ['large_ball', 'yellow orange', 'white', true, true]],
    ['Phoenix', 'Wings of fire, a gold heart', ['burst', 'red orange', 'yellow', true], ['small_ball', 'yellow white', 'orange', true]],
    ['Galaxy', 'Purple and blue, full of stars', ['large_ball', 'purple blue magenta', 'light_blue', false, true], ['burst', 'white', '', false, true]],
    ['Blue star', 'Holds its shape', ['star', 'light_blue cyan', 'white', true]],
    ['Supernova', 'A white heart in a purple shell', ['large_ball', 'purple light_blue', 'magenta', true], ['small_ball', 'white yellow', '', false, true]],
    ['Fire and ice', 'Red outside, ice blue inside', ['large_ball', 'red orange', 'yellow', true], ['small_ball', 'light_blue white', 'cyan']],
    ['Royal', 'Purple and gold', ['large_ball', 'purple magenta', 'yellow', true], ['small_ball', 'yellow orange', '', false, true]],
    ['Rainbow', 'Every colour, in three layers', ['large_ball', 'red orange'], ['star', 'yellow lime', '', true], ['small_ball', 'light_blue purple']],
    ['Gold star', 'A star inside a red ball', ['large_ball', 'red', 'orange'], ['star', 'yellow', 'white', true]],
    ['Cotton candy', 'Pink and light blue', ['large_ball', 'pink light_blue', '', false, true]],
    ['Magic star', 'Purple, with sparkles', ['star', 'magenta purple', 'white', true, true], ['burst', 'white pink', '', false, true]],
    ['Grand finale', 'Everything together', ['large_ball', 'white', 'red', true, true], ['burst', 'red magenta', 'orange', true], ['star', 'yellow', 'white']],
  ] },
  { id: 'fw-big', title: 'Big finales', say: 'Four to six stars in one rocket, for the end of a show.', list: [
    ['Midnight', 'A white star in gold and blue', ['large_ball', 'yellow orange', '', true, true], ['burst', 'light_blue', 'cyan', true], ['star', 'white', '', false, true], ['small_ball', 'light_blue blue', 'cyan']],
    ['Rainbow storm', 'Six stars, six colours', ['large_ball', 'red', '', true], ['large_ball', 'orange'], ['star', 'yellow', '', true], ['burst', 'lime', '', true], ['small_ball', 'light_blue'], ['small_ball', 'purple magenta', '', false, true]],
    ['Dragon fight', 'Purple light from the End', ['large_ball', 'purple magenta', 'black', true], ['burst', 'magenta', 'purple', true], ['star', 'white', 'pink'], ['small_ball', 'purple magenta', '', false, true]],
    ['Golden rain', 'Gold from edge to heart', ['large_ball', 'yellow', 'orange', true, true], ['burst', 'yellow orange', 'brown', true], ['burst', 'white yellow', '', false, true], ['small_ball', 'white', 'yellow', true]],
    ['Volcano', 'Lava, sparks and smoke', ['burst', 'red orange', 'gray', true], ['burst', 'orange yellow', 'red', true], ['large_ball', 'gray red', 'black'], ['small_ball', 'yellow white', 'orange', false, true]],
    ['Frozen sky', 'A white star in ice blue', ['large_ball', 'light_blue', 'blue', true], ['star', 'white', '', false, true], ['burst', 'cyan light_blue', '', false, true], ['small_ball', 'light_blue cyan', 'blue']],
    ['Creeper party', 'Its face in the middle of it all', ['creeper', 'lime', 'green'], ['large_ball', 'yellow orange', 'red', false, true], ['large_ball', 'magenta light_blue', '', true], ['burst', 'white', 'pink', false, true]],
    ['Red against blue', 'Change them to your teams', ['large_ball', 'red', 'orange', true], ['large_ball', 'light_blue blue', 'cyan', true], ['star', 'white'], ['small_ball', 'red light_blue', 'white', false, true]],
  ] },
  { id: 'fw-real', title: 'From real firework shows', say: 'The shells you see at big shows, made with the shapes in the game.', list: [
    ['Peony', 'A round ball with no tails', ['large_ball', 'red pink']],
    ['Chrysanthemum', 'A ball with long tails', ['large_ball', 'orange yellow', 'red', true]],
    ['Dahlia', 'Fewer, clearer sparks', ['small_ball', 'magenta purple', 'pink']],
    ['Pistil', 'A small ball inside a big one', ['large_ball', 'light_blue blue'], ['small_ball', 'yellow white']],
    ['Willow', 'Long golden trails', ['burst', 'yellow', 'orange brown', true]],
    ['Kamuro', 'A gold crown that glitters', ['large_ball', 'yellow orange', 'brown', true, true]],
    ['Brocade', 'Bright gold that turns silver', ['large_ball', 'yellow', 'light_gray white', true, true]],
    ['Palm', 'Gold leaves with green tips', ['burst', 'yellow orange', 'lime', true], ['burst', 'lime green', '', true]],
    ['Spider', 'Thin white legs', ['burst', 'white', '', true]],
    ['Horsetail', 'Silver, like a waterfall', ['burst', 'light_blue white', 'light_gray', true, true]],
    ['Strobe', 'White sparks that blink', ['large_ball', 'white', '', false, true]],
    ['Crossette', 'Crossing lines and a crackle', ['burst', 'lime white', '', true, true], ['star', 'red white', '', true, true]],
  ] },
  { id: 'fw-sky', title: 'Sky and nature', say: 'Flowers, weather and things in space.', list: [
    ['Cherry blossom', 'Soft pink and white', ['large_ball', 'pink white', 'magenta', false, true]],
    ['Sunset', 'Orange that sinks into purple', ['large_ball', 'orange yellow', 'purple magenta', true]],
    ['Northern lights', 'Green that turns purple', ['burst', 'lime cyan', 'purple', true], ['large_ball', 'lime light_blue', 'magenta']],
    ['Ocean wave', 'Blue with white foam', ['large_ball', 'blue cyan light_blue', 'white'], ['burst', 'white light_blue', '', false, true]],
    ['Snowfall', 'White flakes, big and small', ['burst', 'white light_gray', '', false, true], ['small_ball', 'white light_blue', '', false, true]],
    ['Lightning', 'A yellow bolt, a white flash', ['burst', 'yellow', 'orange', true, true], ['small_ball', 'white', 'yellow', true]],
    ['Sunflower', 'Yellow petals, an orange heart', ['large_ball', 'yellow', 'orange', true], ['small_ball', 'brown orange', 'brown']],
    ['Rose', 'Red petals, green leaves', ['small_ball', 'red pink', 'red', true], ['burst', 'green lime', 'green']],
    ['Autumn leaves', 'Red, orange and brown', ['burst', 'red orange yellow', 'brown']],
    ['Lavender', 'Purple that goes pale', ['large_ball', 'purple pink', 'light_gray', true]],
    ['Dandelion', 'A ball of white fluff', ['large_ball', 'white light_gray', '', true]],
    ['Shooting star', 'White with a long tail', ['star', 'white yellow', 'light_blue', true, true]],
    ['Black hole', 'A bright heart that goes dark', ['large_ball', 'purple blue', 'black', true], ['small_ball', 'orange yellow', 'red', true]],
    ['Comet', 'Ice blue tails', ['burst', 'light_blue cyan', 'white', true]],
    ['Fireflies', 'Small green lights that blink', ['small_ball', 'lime yellow', 'green', false, true]],
    ['Coral reef', 'Pink and orange in blue water', ['large_ball', 'cyan light_blue'], ['small_ball', 'pink orange', 'magenta', true]],
  ] },
  { id: 'fw-game', title: 'From the game', say: 'Mobs, blocks and items as fireworks.', list: [
    ['Creeper', 'Its face in lime green', ['creeper', 'lime green', 'black']],
    ['Charged creeper', 'With its electric shell', ['creeper', 'lime green', 'white'], ['large_ball', 'light_blue white', '', false, true]],
    ['Dragon breath', 'Purple clouds that go dark', ['burst', 'purple magenta', 'black', true]],
    ['Nether portal', 'Purple with obsidian edges', ['large_ball', 'gray purple', 'black'], ['small_ball', 'purple magenta', '', false, true]],
    ['Blaze', 'Yellow fire and smoke', ['burst', 'yellow orange', 'gray', true, true]],
    ['Soul fire', 'Blue flames', ['burst', 'light_blue cyan', 'blue', true, true]],
    ['TNT', 'A white flash, then smoke', ['large_ball', 'red', 'gray', true], ['small_ball', 'white', 'light_gray', false, true]],
    ['Redstone', 'Red dust that flickers', ['large_ball', 'red', 'black', false, true]],
    ['Diamond', 'Light blue that shines white', ['large_ball', 'light_blue cyan', 'white', true, true]],
    ['Emerald', 'Bright green with a shine', ['small_ball', 'lime', 'white', true, true]],
    ['Slime', 'A small one inside a big one', ['large_ball', 'lime'], ['small_ball', 'green lime']],
    ['Warden', 'Dark, with a blue glow', ['large_ball', 'cyan blue', 'black', false, true], ['small_ball', 'cyan light_blue', 'white']],
    ['Nether star', 'White with a yellow glow', ['star', 'white', 'light_blue', true], ['small_ball', 'yellow white', '', false, true]],
    ['Totem of Undying', 'The green and yellow that saves you', ['burst', 'lime yellow', 'green', true, true]],
    ['Ender pearl', 'Teal in a purple mist', ['small_ball', 'cyan green', 'light_blue'], ['burst', 'magenta purple', '', false, true]],
    ['Enchanted apple', 'Gold with a purple shine', ['large_ball', 'yellow', 'orange'], ['small_ball', 'magenta purple', '', true, true]],
  ] },
  { id: 'fw-days', title: 'Holidays and parties', say: 'One for each big day.', list: [
    ['Christmas', 'Green with red inside', ['large_ball', 'green lime', 'white'], ['small_ball', 'red', 'yellow', false, true]],
    ['Christmas lights', 'Four colours that blink', ['large_ball', 'red lime yellow light_blue', '', false, true]],
    ['Halloween', 'Orange face, purple smoke', ['creeper', 'orange', 'black'], ['burst', 'purple', 'black', true]],
    ["Valentine's Day", 'Red and pink', ['large_ball', 'red pink', 'white'], ['small_ball', 'pink white', '', false, true]],
    ['Easter', 'Light spring colours', ['large_ball', 'pink yellow light_blue lime', '', true]],
    ['Fourth of July', 'Red, white and blue', ['large_ball', 'red', 'white', true], ['star', 'white'], ['small_ball', 'blue light_blue', '', false, true]],
    ['Lunar New Year', 'Red and gold', ['large_ball', 'red', 'yellow', true, true], ['small_ball', 'yellow orange', '', true]],
    ['Diwali', 'Gold lamps and pink powder', ['burst', 'yellow orange', 'magenta', true, true], ['small_ball', 'orange pink', '', false, true]],
    ["St. Patrick's Day", 'A gold star in green', ['large_ball', 'lime green', 'yellow', true], ['star', 'yellow orange']],
    ['Hanukkah', 'Blue and white', ['large_ball', 'blue light_blue', 'white', false, true]],
    ['Birthday', 'Confetti and candles', ['burst', 'pink yellow light_blue lime', '', false, true], ['small_ball', 'white yellow', 'orange', true]],
    ['Wedding', 'White and gold', ['large_ball', 'white', 'yellow', false, true], ['small_ball', 'yellow white', '', true]],
  ] },
  { id: 'fw-bright', title: 'Brighter than dye', say: 'Stronger colours than any dye gives. These only come from the command, not from a crafting table.', list: [
    ['Pure gold', 'Rich gold that turns pale', ['large_ball', '#ffd700 #ffb300', '#fff6c8', true, true]],
    ['Neon pink', 'Hot pink that turns white', ['large_ball', '#ff1493 #ff5ec4', '#ffffff', true]],
    ['Electric blue', 'Blue sparks everywhere', ['burst', '#00bfff #0066ff', '#e0f7ff', true, true]],
    ['Toxic', 'Acid green', ['large_ball', '#39ff14 #b6ff00', '#0a5c00', false, true]],
    ['Vaporwave', 'Pink that turns cyan', ['large_ball', '#ff2fd0 #ff71ce', '#01cdfe', true], ['small_ball', '#fffb96']],
    ['Lava', 'Red hot, then it cools', ['burst', '#ff3c00 #ff8a00', '#5a0c00', true], ['small_ball', '#ffe600', '#ff3c00', false, true]],
    ['True rainbow', 'All seven colours', ['large_ball', '#ff0000 #ff7f00 #ffff00 #00ff00 #00cfff #3f5cff #b400ff', '', true]],
    ['Aurora', 'Mint green and violet', ['burst', '#00ffa3 #00ffd5', '#7a00ff', true], ['large_ball', '#35ff6b', '#00b3ff']],
    ['Ice crystal', 'A frozen star', ['star', '#c8f4ff #ffffff', '#5fd0ff', true, true], ['burst', '#8fe3ff', '#ffffff', false, true]],
    ['Ruby', 'Deep red that glitters', ['large_ball', '#e0002d #ff2b4f', '#ffc2cc', false, true]],
    ['Sunrise', 'Coral that turns gold', ['large_ball', '#ff5f6d #ff8a5c', '#ffd36e', true]],
    ['Amethyst', 'Violet that turns pink', ['large_ball', '#8a00ff #c800ff', '#ff9cf5', true, true]],
  ] },
];
