// The lobby's fixed lists: the popular tools, the top 10 worlds, the banner's worlds and the three rows of packs.

/** Popular tools, two to a row as /coc/'s tools section (Dec 22 2026): [address, one short line]. The name and
 *  icon come from the tools hub (an icon here replaces the hub's); the hub's own lines run to two rows, these keep to one. */
export const TOP_TOOLS: [string, string, string?][] = ([
  ['seed-map', 'Every village and stronghold on any Java seed.'],
  ['mob', 'Any mob with custom stats, gear and riders.'],
  ['enchanted-item', 'Any enchantment up to level 255, in one /give.'],
  ['skin-lookup', 'See any Java player’s skin in 3D, or get their head.'],
  ['banner', 'Up to 16 patterns, with the loom steps.'],
  ['firework', 'Pick the colours and shape, watch it launch.'],
  ['potion', 'Potions and tipped arrows with any effect.'],
  ['anvil', 'The cheapest order to put your books on.', '/minecrafticons/items/anvil.png'], // the hub's book is the Enchant Generator's too
  ['armor', 'Leather armor in any colour, with the dye recipe.'],
  ['coordinates', 'Overworld to Nether and back, plus slime chunks.'],
] as [string, string, string?][]).map(([p, line, icon]) => ['/minecraft/tools/' + p, line, icon]);

/** name and meta are the list's two lines ("1. Parkour Spiral", "Hielke, Version: 26.2"); ext opens a new tab. */
export interface World { href: string; ext: boolean; img: string; desc: string; by: string; ver: string; players: string; tag: string; tagi: string; name: string; meta: string }
export const WORLDS: World[] = [
  {"href": "https://hielkemaps.com/maps/parkour-spiral", "ext": true, "img": "/minecrafticons/worlds/parkour-spiral.webp", "desc": "The ultimate spiral parkour challenge", "by": "Hielke", "ver": "26.2", "players": "1+", "tag": "Parkour", "tagi": "/minecrafticons/items/feather.png", "name": "1. Parkour Spiral", "meta": "Hielke, Version: 26.2"},
  {"href": "/minecraft/java/worlds", "ext": false, "img": "/minecrafticons/hardcoreparcore-compresso.jpg", "desc": "3000 Days Hardcore World by ACP", "by": "Parcore", "ver": "", "players": "", "tag": "", "tagi": "", "name": "2. Parcorp Village", "meta": "by Parcore"},
  {"href": "https://hermitcraft.com/", "ext": true, "img": "/minecrafticons/worlds/hermitcraft.webp", "desc": "A server full of massive creations", "by": "the Hermits", "ver": "", "players": "", "tag": "City", "tagi": "/minecrafticons/items/bricks.png", "name": "3. Hermitcraft", "meta": "by the Hermits"},
  {"href": "https://www.curseforge.com/minecraft/worlds/oneblock", "ext": true, "img": "/minecrafticons/worlds/oneblock-skyblock.webp", "desc": "Start with one block (Tiny Takeover)", "by": "Crepi", "ver": "26.3", "players": "1+", "tag": "", "tagi": "", "name": "4. One Block Skyblock", "meta": "Crepi, Version: 26.3"},
  {"href": "https://www.planetminecraft.com/project/mosslorn-1000x1000-custom-abandoned-city-map-with-loot-lore-and-hundreds-of-secrets-to-find/", "ext": true, "img": "/minecrafticons/mosslorn-compresso.webp", "desc": "Explore a ruined city full of secrets", "by": "Milkshake___", "ver": "1.20.1+", "players": "", "tag": "City", "tagi": "/minecrafticons/items/bricks.png", "name": "5. [Mosslorn] Overgrown City", "meta": "Milkshake___, Version: 1.20.1+"},
  {"href": "https://www.planetminecraft.com/project/gotham-city-by-flowzzy/", "ext": true, "img": "/minecrafticons/gothamcity.webp", "desc": "Gotham City inspired by Arkham games", "by": "Flowzzy", "ver": "", "players": "", "tag": "City", "tagi": "/minecrafticons/items/bricks.png", "name": "6. Gotham City", "meta": "by Flowzzy"},
  {"href": "https://www.mediafire.com/file/5uik0uao8c69t8a/Korea+University+Campus+in+Seoul,+South+Korea.rar/file", "ext": true, "img": "/minecrafticons/koreaimage.webp", "desc": "Explore a detailed campus built among rolling hills", "by": "KURAFT", "ver": "", "players": "", "tag": "Recreation", "tagi": "/minecrafticons/items/painting.png", "name": "7. Korea University Campus", "meta": "by KURAFT"},
  {"href": "https://www.planetminecraft.com/project/atheria-v2-0/", "ext": true, "img": "/minecrafticons/atheria.jpg", "desc": "Explore a growing city full of landmarks", "by": "Tazluh", "ver": "", "players": "", "tag": "City", "tagi": "/minecrafticons/items/bricks.png", "name": "8. Atheria (v2.06)", "meta": "by Tazluh"},
  {"href": "https://www.planetminecraft.com/project/stonehill-castle-4407920/", "ext": true, "img": "/minecrafticons/stonehill.jpg", "desc": "A royal fortress full of secrets", "by": "FALL Studios", "ver": "1.15", "players": "", "tag": "Castle", "tagi": "/minecrafticons/items/shield.png", "name": "9. Stonehill Castle", "meta": "FALL Studios, Version: 1.15"},
  {"href": "https://www.planetminecraft.com/project/nova-celes-city-the-futuristic-town-cit-du-swagg-download/", "ext": true, "img": "/minecrafticons/worlds/nova-celes.webp", "desc": "A futuristic city in eight themed districts", "by": "QuanticsBuild", "ver": "", "players": "", "tag": "City", "tagi": "/minecrafticons/items/bricks.png", "name": "10. Nova Celes City", "meta": "by QuanticsBuild"},
];

/** The banner's world window. SLIDES take turns in the big picture (Adrian, Dec 22 2026: Eldham Castle, Nova Celes,
 *  Atheria V2); PICKS are the three thumbnails under it, each opening its own world. */
export interface Pick { name: string; by: string; line: string; img: string; href: string }
export const SLIDES: Pick[] = [
  { name: 'Eldham Castle', by: 'QuanticsBuild', line: 'A castle to explore', img: '/minecrafticons/worlds/eldham-castle.webp', href: 'https://www.planetminecraft.com/project/eldham-castle-gamepass-challenge-2021-download/' },
  { name: 'Nova Celes', by: 'QuanticsBuild', line: 'A city of eight districts', img: '/minecrafticons/worlds/nova-celes.webp', href: 'https://www.planetminecraft.com/project/nova-celes-city-the-futuristic-town-cit-du-swagg-download/' },
  { name: 'Atheria V2', by: 'Tazluh', line: 'A growing city full of landmarks', img: '/minecrafticons/atheria.jpg', href: 'https://www.planetminecraft.com/project/atheria-v2-0/' },
];
export const PICKS: Pick[] = [
  { name: 'Imperium Athenaeum', by: 'Korean Trash', line: 'A citadel in the peaks', img: '/minecrafticons/worlds/imperium-athenaeum.webp', href: 'https://www.planetminecraft.com/project/the-imperium-athenaeum/' },
  { name: 'Custom End City', by: 'EdCroix', line: 'Strange islands in the End', img: '/minecrafticons/worlds/custom-end-city.webp', href: 'https://www.planetminecraft.com/project/the-custom-end-city/' },
  { name: 'Beast Fortress', by: 'TheGimmicky', line: 'Built for a MrBeast video', img: '/minecrafticons/worlds/beast-fortress.webp', href: 'https://www.planetminecraft.com/project/beast-fortress/' },
];

/** [link, picture, name, line, favicon domain, site name] */
export type Mod = [string, string, string, string, string, string];
export const PACKS: Mod[] = [
  ["https://www.curseforge.com/minecraft/texture-packs/fresh-animations", "https://media.forgecdn.net/avatars/thumbnails/1402/911/256/256/638909354589974674.png", "Fresh Animations", "Make your game like the trailers!", "CurseForge.com", "CurseForge"],
  ["https://vanillatweaks.net/picker/resource-packs/", "/minecrafticons/vanillatweaks.jpg", "Vanilla Tweaks", "Pick-and-mix resource and data packs", "vanillatweaks.net", "Vanilla Tweaks"],
  ["https://modrinth.com/resourcepack/better-leaves", "https://cdn.modrinth.com/data/uvpymuxq/fe1a61998ae57dc6ad1a4bb028334c3c3925d22f_96.webp", "Motschen's Better Leaves", "Better Leaves adds additional layers", "modrinth.com", "Modrinth"],
  ["https://modrinth.com/resourcepack/x-ray", "https://cdn.modrinth.com/data/u6RWzf7M/4ae5ff97cec3ed2c62f07ce0a4984b7fbc78c2d9_96.webp", "X Ray | Spectator", "Best X ray texture Pack For Minecraft", "modrinth.com", "Modrinth"],
  ["https://www.curseforge.com/minecraft/texture-packs/fresh-moves", "https://media.forgecdn.net/avatars/thumbnails/985/357/256/256/638494820573552980.png", "Fresh Moves", "Gives fancy animations to the player entity.", "CurseForge.com", "CurseForge"],
  ["https://www.planetminecraft.com/texture-pack/modernarch-realism-1-13-1-14-512x512/", "/minecrafticons/compressed-modernarch.webp", "ModernArch", "Contains 3D models, 1024x resolution", "planetminecraft.com", "PMC"],
  ["https://www.planetminecraft.com/texture-pack/rename-items/", "/minecrafticons/renameitems.webp", "Rename Items", "Unlock custom textures by renaming items", "planetminecraft.com", "PMC"],
  ["https://www.curseforge.com/minecraft/texture-packs/stay-true", "https://media.forgecdn.net/avatars/thumbnails/274/491/256/256/637258639542653246.png", "Stay True", "Upgraded foliage, leaves and plants.", "CurseForge.com", "CurseForge"],
  ["https://www.planetminecraft.com/texture-pack/redstone-tweaks/", "/minecrafticons/redstonetweaks.webp", "Redstone Tweaks", "Visual upgrades for redstone builds", "planetminecraft.com", "PMC"],
  ["https://www.curseforge.com/minecraft/texture-packs/low-on-fire", "https://media.forgecdn.net/avatars/thumbnails/494/548/64/64/637806308919001110.png", "Low on Fire", "Low fire on your screen! Vanilla Friendly", "CurseForge.com", "CurseForge"],
];
export const SHADERS: Mod[] = [
  ["https://modrinth.com/shader/bsl-shaders", "https://cdn.modrinth.com/data/Q1vvjJYV/2a611a3cb434fb52fb81fa5dace13c5d8b67e55d_96.webp", "BSL Shaders", "Real-time lighting and stunning sky effects", "modrinth.com", "Modrinth"],
  ["https://minecraftshader.com/sildurs-vibrant-shaders/", "https://minecraftshader.com/wp-content/uploads/2021/11/sildurs-vibrant-shaders.jpg.webp", "Sildurs Vibrant Shaders", "Improved visuals with dynamic shadows", "minecraftshader.com", "MC Shaders"],
  ["https://modrinth.com/shader/complementary-reimagined", "https://cdn.modrinth.com/data/HVnmMxH1/79cb7c8123bbc54945305b2ebad6b8881efdf5f8_96.webp", "Complementary Shaders", "Preserving the elements of Minecraft", "Modrinth.com", "Modrinth"],
  ["https://modrinth.com/shader/nostalgia-shader", "https://cdn.modrinth.com/data/xEItlMn3/49ba53348dd4902ad2a3ae49cc643550ead201bc.png", "Nostalgia Shaders", "Classic shaders with a modern visual style", "Modrinth.com", "Modrinth"],
  ["https://modrinth.com/shader/mellow", "https://cdn.modrinth.com/data/BUxf36AP/b2cc2e9b97e5e0c4c7fcd89b7e295f29a29b9c6d_96.webp", "Mellow Shaders", "Shaderpack with a painterly aesthetic", "Modrinth.com", "Modrinth"],
  ["https://modrinth.com/shader/super-duper-vanilla", "https://cdn.modrinth.com/data/LMIZZNxZ/5d09a380b6da014dcbca683879cdfb4a94603cf8_96.webp", "Super Duper Vanilla", "Inspired by Super Duper Graphics style", "Modrinth.com", "Modrinth"],
  ["https://modrinth.com/shader/bliss-shader", "https://cdn.modrinth.com/data/ZvMtQlho/90145c971ea24387775108fc86c89bed9bd2c8f1_96.webp", "Bliss Shaders", "Fantasy-styled with heavy scene variation and customization", "modrinth.com", "Modrinth"],
  ["https://modrinth.com/shader/solas-shader", "https://cdn.modrinth.com/data/EpQFjzrQ/e3efc6ba7a63f9e1cf473a794d0224a6daf243c7_96.webp", "Solas Shader", "Colored lighting and vibrant fancy visuals", "modrinth.com", "Modrinth"],
  ["https://modrinth.com/shader/photon-shader", "https://cdn.modrinth.com/data/lLqFfGNs/39cb5f12e7dcc68d6cb666f225fcb2b801dd70fb_96.webp", "Photon Shaders", "Gameplay-focused, semi-realistic sky and lighting", "modrinth.com", "Modrinth"],
  ["https://modrinth.com/shader/vanilla-plus-shader", "https://cdn.modrinth.com/data/EPsIYDj1/ebc9166345b79c602c18df0dc9f7c4c68d28e998_96.webp", "Vanilla Plus Shader", "Modern visual overhaul that stays faithful to vanilla", "modrinth.com", "Modrinth"],
];
export const MODPACKS: Mod[] = [
  ["https://www.curseforge.com/minecraft/modpacks/better-mc-forge-bmc4", "https://media.forgecdn.net/avatars/thumbnails/1095/963/256/256/638641361377079410.png", "Better MC [FORGE] BMC4", "A kitchen-sink pack packed with quality-of-life mods and new biomes to explore", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/homestead-cozy", "https://media.forgecdn.net/avatars/thumbnails/1336/95/256/256/638868484880282584.png", "Homestead: Cozy", "A relaxing cottage-core survival pack focused on farming, décor, and peaceful progression", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/create-ultimate-selection-2", "https://media.forgecdn.net/avatars/thumbnails/1394/588/256/256/638904163435529465.png", "Create: Ultimate Selection 2", "Build sprawling factories and automate everything with the Create mod at its center", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/otherworld-dnd", "https://media.forgecdn.net/avatars/thumbnails/1604/132/256/256/639036063530941198.png", "Otherworld: DnD", "A D&D-inspired RPG modpack with spells, classes, dungeons, and legendary loot", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/beyond-depth", "https://media.forgecdn.net/avatars/1750/700/639114276202065882.webp", "Beyond Depth", "Dive into revamped cave systems with new ores, mobs, and underground biomes", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/better-oneblock", "https://media.forgecdn.net/avatars/thumbnails/1551/613/256/256/639007047544599113_animated.gif", "Better OneBlock", "The classic OneBlock skyblock experience reimagined with mod progression and custom phases", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/dungeon-heroes", "https://media.forgecdn.net/avatars/thumbnails/939/312/256/256/638419035171069148.png", "Dungeon Heroes", "Hero classes, skill trees, and boss dungeons in a full RPG overhaul of vanilla", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/zombiemania", "https://media.forgecdn.net/avatars/thumbnails/1854/104/256/256/639165491163621475_animated.gif", "ZombieMania", "Survive waves of undead hordes in a hardcore zombie apocalypse overhaul", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/restlesshorizons", "https://media.forgecdn.net/avatars/1794/859/639136983596579775.webp", "Restless Horizons", "Open-world exploration pack with new dimensions, structures, and epic bosses", "curseforge.com", "CurseForge"],
  ["https://www.curseforge.com/minecraft/modpacks/better-adventures-plus", "https://media.forgecdn.net/avatars/thumbnails/1606/687/256/256/639037309955176837.png", "Better Adventures+", "Enhances vanilla exploration with richer biomes, villages, and world structures", "curseforge.com", "CurseForge"],
];

