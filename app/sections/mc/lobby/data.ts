// The lobby's fixed lists: the things to craft, the top 10 worlds, the banner's worlds and the three lists of packs.

/** The crafting table: well-known things to make, five to a row. Their recipes come from data/mc/recipes.json. */
export const MAKE = 'crafting_table shield bow anvil enchanting_table bookshelf brewing_stand beacon ender_chest hopper piston observer dispenser golden_apple cake spyglass lodestone conduit lantern campfire'.split(' ');

/** Commands that give an animal show it (drawn with the Mob Generator); the others show their item. */
export const ANIMALS: Record<string, string> = { 'Super Fast Horse': 'horse', 'Immortal Wolf': 'wolf' };

/** What you get from each article, for its cover. The picture, without words on it, is art/<its id>.webp; one without shows its own. */
export const COVERS: Record<string, string> = {
  'first-hardcore-world': 'Six steps, from the first night to full iron',
  '3x3-piston-door': 'Every block, turned in 3D, or load it ready-made',
};

/** The top 10, best first: who made each one and the site it is on are always shown (Adrian, Dec 23 2026). */
export interface World { name: string; by: string; site: string; ver?: string; desc: string; img: string; href: string }
export const WORLDS: World[] = [
  { name: 'Parkour Spiral', by: 'Hielke', site: 'Hielke Maps', ver: '26.2', desc: 'The ultimate spiral parkour challenge', img: 'parkour-spiral', href: 'https://hielkemaps.com/maps/parkour-spiral' },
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

/** The three lists of packs, six each, the first one big: [name, who made it, site, its screenshot in art/, link]. */
export type Pack = [name: string, by: string, site: string, img: string, href: string];
export const PACKS: { name: string; all: string; list: Pack[] }[] = [
  { name: 'Resource packs', all: '/minecraft/java/resource-packs', list: [
    ['Fresh Animations', 'FreshLX', 'CurseForge', 'fresh-animations', 'https://www.curseforge.com/minecraft/texture-packs/fresh-animations'],
    ['Vanilla Tweaks', '', 'Vanilla Tweaks', 'vanilla-tweaks', 'https://vanillatweaks.net/picker/resource-packs/'],
    ['Better Leaves', 'Motschen', 'Modrinth', 'better-leaves', 'https://modrinth.com/resourcepack/better-leaves'],
    ['Fresh Moves', 'Ithan', 'CurseForge', 'fresh-moves', 'https://www.curseforge.com/minecraft/texture-packs/fresh-moves'],
    ['ModernArch', 'Designio', 'Planet Minecraft', 'modernarch', 'https://www.planetminecraft.com/texture-pack/modernarch-realism-1-13-1-14-512x512/'],
    ['Low on Fire', 'Haikis', 'CurseForge', 'low-on-fire', 'https://www.curseforge.com/minecraft/texture-packs/low-on-fire'],
  ] },
  { name: 'Shaders', all: '/minecraft/java/shaders', list: [
    ['BSL Shaders', 'CaptTatsu', 'Modrinth', 'bsl', 'https://modrinth.com/shader/bsl-shaders'],
    ['Complementary Reimagined', 'EminGT', 'Modrinth', 'complementary', 'https://modrinth.com/shader/complementary-reimagined'],
    ['Photon Shaders', 'sixthsurge', 'Modrinth', 'photon', 'https://modrinth.com/shader/photon-shader'],
    ['Bliss Shaders', 'Xonk', 'Modrinth', 'bliss', 'https://modrinth.com/shader/bliss-shader'],
    ['Solas Shader', 'Septonious', 'Modrinth', 'solas', 'https://modrinth.com/shader/solas-shader'],
    ['Nostalgia Shaders', 'RRe36', 'Modrinth', 'nostalgia', 'https://modrinth.com/shader/nostalgia-shader'],
  ] },
  { name: 'Modpacks', all: '/minecraft/java/mods', list: [
    ['Better MC', 'LunaPixelStudios', 'CurseForge', 'better-mc', 'https://www.curseforge.com/minecraft/modpacks/better-mc-forge-bmc4'],
    ['Homestead: Cozy', 'Toekimi', 'CurseForge', 'homestead', 'https://www.curseforge.com/minecraft/modpacks/homestead-cozy'],
    ['Create: Ultimate Selection 2', 'TheWizard', 'CurseForge', 'create', 'https://www.curseforge.com/minecraft/modpacks/create-ultimate-selection-2'],
    ['Otherworld: DnD', 'SHXRKIE', 'CurseForge', 'otherworld', 'https://www.curseforge.com/minecraft/modpacks/otherworld-dnd'],
    ['Beyond Depth', 'Blueversal', 'CurseForge', 'beyond-depth', 'https://www.curseforge.com/minecraft/modpacks/beyond-depth'],
    ['Dungeon Heroes', 'Daedelus_dev', 'CurseForge', 'dungeon-heroes', 'https://www.curseforge.com/minecraft/modpacks/dungeon-heroes'],
  ] },
];
