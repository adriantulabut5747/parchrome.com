// The lobby's fixed lists: the popular tools, the top 10 worlds, the banner's worlds and the three lists of packs.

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

/** The top 10, best first: who made each one and the site it is on are always shown (Adrian, Dec 23 2026). */
export interface World { name: string; by: string; site: string; ver?: string; desc: string; img: string; href: string }
export const WORLDS: World[] = [
  { name: 'Parkour Spiral', by: 'Hielke', site: 'Hielke Maps', ver: '26.2', desc: 'The ultimate spiral parkour challenge', img: '/minecrafticons/worlds/parkour-spiral.webp', href: 'https://hielkemaps.com/maps/parkour-spiral' },
  { name: 'Parcorp Village', by: 'Parcore', site: 'Parchrome', desc: '3000 Days Hardcore World by ACP', img: '/minecrafticons/hardcoreparcore-compresso.jpg', href: '/minecraft/java/hcpc' },
  { name: 'Hermitcraft', by: 'the Hermits', site: 'Hermitcraft', desc: 'A server full of massive creations', img: '/minecrafticons/worlds/hermitcraft.webp', href: 'https://hermitcraft.com/' },
  { name: 'One Block Skyblock', by: 'Crepi', site: 'CurseForge', ver: '26.3', desc: 'Start with one block (Tiny Takeover)', img: '/minecrafticons/worlds/oneblock-skyblock.webp', href: 'https://www.curseforge.com/minecraft/worlds/oneblock' },
  { name: '[Mosslorn] Overgrown City', by: 'Milkshake___', site: 'Planet Minecraft', ver: '1.20.1+', desc: 'Explore a ruined city full of secrets', img: '/minecrafticons/mosslorn-compresso.webp', href: 'https://www.planetminecraft.com/project/mosslorn-1000x1000-custom-abandoned-city-map-with-loot-lore-and-hundreds-of-secrets-to-find/' },
  { name: 'Gotham City', by: 'Flowzzy', site: 'Planet Minecraft', desc: 'Gotham City inspired by Arkham games', img: '/minecrafticons/gothamcity.webp', href: 'https://www.planetminecraft.com/project/gotham-city-by-flowzzy/' },
  { name: 'Korea University Campus', by: 'KURAFT', site: 'MediaFire', desc: 'Explore a detailed campus built among rolling hills', img: '/minecrafticons/koreaimage.webp', href: 'https://www.mediafire.com/file/5uik0uao8c69t8a/Korea+University+Campus+in+Seoul,+South+Korea.rar/file' },
  { name: 'Atheria V2', by: 'Tazluh', site: 'Planet Minecraft', desc: 'Explore a growing city full of landmarks', img: '/minecrafticons/atheria.jpg', href: 'https://www.planetminecraft.com/project/atheria-v2-0/' },
  { name: 'Stonehill Castle', by: 'FALL Studios', site: 'Planet Minecraft', ver: '1.15', desc: 'A royal fortress full of secrets', img: '/minecrafticons/stonehill.jpg', href: 'https://www.planetminecraft.com/project/stonehill-castle-4407920/' },
  { name: 'Nova Celes City', by: 'QuanticsBuild', site: 'Planet Minecraft', desc: 'A futuristic city in eight themed districts', img: '/minecrafticons/worlds/nova-celes.webp', href: 'https://www.planetminecraft.com/project/nova-celes-city-the-futuristic-town-cit-du-swagg-download/' },
];

/** The banner's world window. SLIDES take turns in the big picture (Adrian, Dec 22 2026: Eldham Castle, Nova Celes,
 *  Atheria V2); PICKS are the three thumbnails under it, each opening its own world. All six are on
 *  Planet Minecraft. */
export interface Pick { name: string; by: string; img: string; href: string }
export const SLIDES: Pick[] = [
  { name: 'Eldham Castle', by: 'QuanticsBuild', img: '/minecrafticons/worlds/eldham-castle.webp', href: 'https://www.planetminecraft.com/project/eldham-castle-gamepass-challenge-2021-download/' },
  { name: 'Nova Celes City', by: 'QuanticsBuild', img: '/minecrafticons/worlds/nova-celes.webp', href: 'https://www.planetminecraft.com/project/nova-celes-city-the-futuristic-town-cit-du-swagg-download/' },
  { name: 'Atheria V2', by: 'Tazluh', img: '/minecrafticons/atheria.jpg', href: 'https://www.planetminecraft.com/project/atheria-v2-0/' },
];
export const PICKS: Pick[] = [
  { name: 'Imperium Athenaeum', by: 'Korean Trash', img: '/minecrafticons/worlds/imperium-athenaeum.webp', href: 'https://www.planetminecraft.com/project/the-imperium-athenaeum/' },
  { name: 'Custom End City', by: 'EdCroix', img: '/minecrafticons/worlds/custom-end-city.webp', href: 'https://www.planetminecraft.com/project/the-custom-end-city/' },
  { name: 'Beast Fortress', by: 'TheGimmicky', img: '/minecrafticons/worlds/beast-fortress.webp', href: 'https://www.planetminecraft.com/project/beast-fortress/' },
];

/** The three lists of packs, six each: [name, who made it, site, picture, link]. */
export type Pack = [name: string, by: string, site: string, img: string, href: string];
export const PACKS: { name: string; all: string; list: Pack[] }[] = [
  { name: 'Resource packs', all: '/minecraft/java/resource-packs', list: [
    ['Fresh Animations', 'FreshLX', 'CurseForge', 'https://media.forgecdn.net/avatars/thumbnails/1402/911/256/256/638909354589974674.png', 'https://www.curseforge.com/minecraft/texture-packs/fresh-animations'],
    ['Vanilla Tweaks', '', 'Vanilla Tweaks', '/minecrafticons/vanillatweaks.jpg', 'https://vanillatweaks.net/picker/resource-packs/'],
    ['Better Leaves', 'Motschen', 'Modrinth', 'https://cdn.modrinth.com/data/uvpymuxq/fe1a61998ae57dc6ad1a4bb028334c3c3925d22f_96.webp', 'https://modrinth.com/resourcepack/better-leaves'],
    ['Fresh Moves', 'Ithan', 'CurseForge', 'https://media.forgecdn.net/avatars/thumbnails/985/357/256/256/638494820573552980.png', 'https://www.curseforge.com/minecraft/texture-packs/fresh-moves'],
    ['ModernArch', 'Designio', 'Planet Minecraft', '/minecrafticons/compressed-modernarch.webp', 'https://www.planetminecraft.com/texture-pack/modernarch-realism-1-13-1-14-512x512/'],
    ['Low on Fire', 'Haikis', 'CurseForge', 'https://media.forgecdn.net/avatars/thumbnails/494/548/64/64/637806308919001110.png', 'https://www.curseforge.com/minecraft/texture-packs/low-on-fire'],
  ] },
  { name: 'Shaders', all: '/minecraft/java/shaders', list: [
    ['BSL Shaders', 'CaptTatsu', 'Modrinth', 'https://cdn.modrinth.com/data/Q1vvjJYV/2a611a3cb434fb52fb81fa5dace13c5d8b67e55d_96.webp', 'https://modrinth.com/shader/bsl-shaders'],
    ['Complementary Reimagined', 'EminGT', 'Modrinth', 'https://cdn.modrinth.com/data/HVnmMxH1/79cb7c8123bbc54945305b2ebad6b8881efdf5f8_96.webp', 'https://modrinth.com/shader/complementary-reimagined'],
    ['Photon Shaders', 'sixthsurge', 'Modrinth', 'https://cdn.modrinth.com/data/lLqFfGNs/39cb5f12e7dcc68d6cb666f225fcb2b801dd70fb_96.webp', 'https://modrinth.com/shader/photon-shader'],
    ['Bliss Shaders', 'Xonk', 'Modrinth', 'https://cdn.modrinth.com/data/ZvMtQlho/90145c971ea24387775108fc86c89bed9bd2c8f1_96.webp', 'https://modrinth.com/shader/bliss-shader'],
    ['Solas Shader', 'Septonious', 'Modrinth', 'https://cdn.modrinth.com/data/EpQFjzrQ/e3efc6ba7a63f9e1cf473a794d0224a6daf243c7_96.webp', 'https://modrinth.com/shader/solas-shader'],
    ['Nostalgia Shaders', 'RRe36', 'Modrinth', 'https://cdn.modrinth.com/data/xEItlMn3/49ba53348dd4902ad2a3ae49cc643550ead201bc.png', 'https://modrinth.com/shader/nostalgia-shader'],
  ] },
  { name: 'Modpacks', all: '/minecraft/java/mods', list: [
    ['Better MC', 'LunaPixelStudios', 'CurseForge', 'https://media.forgecdn.net/avatars/thumbnails/1095/963/256/256/638641361377079410.png', 'https://www.curseforge.com/minecraft/modpacks/better-mc-forge-bmc4'],
    ['Homestead: Cozy', 'Toekimi', 'CurseForge', 'https://media.forgecdn.net/avatars/thumbnails/1336/95/256/256/638868484880282584.png', 'https://www.curseforge.com/minecraft/modpacks/homestead-cozy'],
    ['Create: Ultimate Selection 2', 'TheWizard', 'CurseForge', 'https://media.forgecdn.net/avatars/thumbnails/1394/588/256/256/638904163435529465.png', 'https://www.curseforge.com/minecraft/modpacks/create-ultimate-selection-2'],
    ['Otherworld: DnD', 'SHXRKIE', 'CurseForge', 'https://media.forgecdn.net/avatars/thumbnails/1604/132/256/256/639036063530941198.png', 'https://www.curseforge.com/minecraft/modpacks/otherworld-dnd'],
    ['Beyond Depth', 'Blueversal', 'CurseForge', 'https://media.forgecdn.net/avatars/1750/700/639114276202065882.webp', 'https://www.curseforge.com/minecraft/modpacks/beyond-depth'],
    ['Dungeon Heroes', 'Daedelus_dev', 'CurseForge', 'https://media.forgecdn.net/avatars/thumbnails/939/312/256/256/638419035171069148.png', 'https://www.curseforge.com/minecraft/modpacks/dungeon-heroes'],
  ] },
];
