// /minecraft/tools/: every web tool under what it is for. The A to Z list is in the side menu. (/minecraft/java/ is java/Hub.tsx.)
import { TOOL_ART } from '../Hero';
import { u } from '../core';
import { JavaPage } from '../java/JavaPage';

interface Tool { href: string; icon: string; name: string; desc: string }

const GROUPS: { name: string; tools: Tool[] }[] = [
  { name: 'Make a command', tools: [
    { href: '/minecraft/tools/enchanted-item', icon: '/minecrafticons/items/enchanted_book.png', name: 'Enchant Generator', desc: 'Any item, any enchantment up to level 255' },
    { href: '/minecraft/tools/potion', icon: '/minecrafticons/items/potion.png', name: 'Potion Generator', desc: 'Potions and tipped arrows with any effect' },
    { href: '/minecraft/tools/mob', icon: '/minecrafticons/eggs/zombie.png', name: 'Mob Generator', desc: 'Any mob with your own stats, gear and riders' },
    { href: '/minecraft/tools/firework', icon: '/minecrafticons/items/firework_rocket.png', name: 'Firework Generator', desc: 'Pick the colours and shape, watch it launch' },
    { href: '/minecraft/tools/banner', icon: '/minecrafticons/items/banner_icon.png', name: 'Banner Editor', desc: 'Banners and shields with up to 16 patterns' },
    { href: '/minecraft/tools/armor', icon: '/minecrafticons/items/leather_chestplate.png', name: 'Armor Colour', desc: 'Leather in any colour, with the dye recipe' },
    { href: '/minecraft/tools/book', icon: '/minecrafticons/items/written_book.png', name: 'Book', desc: 'Written books with colours and links' },
    { href: '/minecraft/tools/sign', icon: '/minecrafticons/items/oak_sign.png', name: 'Sign', desc: 'Dye colours, glow ink and click commands' },
    { href: '/minecraft/tools/tellraw', icon: '/minecrafticons/items/name_tag.png', name: 'Tellraw', desc: 'Chat and titles with clicks and hover text' },
    { href: '/minecraft/tools/selector', icon: '/minecrafticons/items/target.png', name: 'Target Selector', desc: 'Build the @e part of any command' },
    { href: '/minecraft/java/commands', icon: '/minecrafticons/commandblock.gif', name: 'Commands', desc: 'Ready-made ones to copy' },
  ] },
  { name: 'Look it up', tools: [
    { href: '/minecraft/tools/recipes', icon: '/minecrafticons/items/knowledge_book.png', name: 'Crafting Recipes', desc: 'How every item is made, and what it makes' },
    { href: '/minecraft/tools/villager', icon: '/minecrafticons/eggs/villager.png', name: 'Villager Trades', desc: 'What each villager buys and sells, by level' },
    { href: '/minecraft/tools/ores', icon: '/minecrafticons/items/diamond.png', name: 'Ore Finder', desc: 'The best height to dig for every ore' },
    { href: '/minecraft/tools/xp', icon: '/minecrafticons/items/experience_bottle.png', name: 'XP Calculator', desc: 'Points between levels, and how to get them' },
  ] },
  { name: 'Plan and build', tools: [
    { href: '/minecraft/tools/seed-map', icon: '/minecrafticons/items/filled_map.png', name: 'Seed Map', desc: 'Biomes and structures for any Java seed' },
    { href: '/minecraft/tools/coordinates', icon: '/minecrafticons/items/compass_00.png', name: 'Coordinates', desc: 'Overworld to Nether, plus slime chunks' },
    { href: '/minecraft/tools/circle', icon: '/minecrafticons/items/map.png', name: 'Pixel Circle', desc: 'Circles, spheres and domes, block by block' },
    { href: '/minecraft/tools/beacon', icon: '/minecrafticons/blocks/beacon.png', name: 'Beacon Colour', desc: 'The glass that comes closest to your colour' },
    { href: '/minecraft/tools/anvil', icon: '/minecrafticons/items/enchanted_book.png', name: 'Anvil Optimizer', desc: 'The cheapest order to put your books on' },
    { href: '/minecraft/tools/repair', icon: '/minecrafticons/items/diamond_pickaxe.png', name: 'Repair Calculator', desc: 'Every way to repair your gear, by cost' },
  ] },
  { name: 'Skins and servers', tools: [
    { href: '/minecraft/tools/skin-editor', icon: '/minecrafticons/items/brush.png', name: 'Skin Editor', desc: 'Paint a skin with a live 3D preview' },
    { href: '/minecraft/tools/skin-lookup', icon: '/minecrafticons/items/armor_stand.png', name: 'Skin Lookup', desc: 'Any Java player’s skin in 3D, or their head' },
    { href: '/minecraft/tools/motd', icon: '/minecrafticons/gui/unknown_server.png', name: 'MOTD', desc: 'Your server’s message, colours and icon' },
    { href: '/minecraft/tools/color-codes', icon: '/minecrafticons/dyes/red_dye.png', name: 'Colour Codes', desc: 'Every colour code, with a converter' },
  ] },
];

export const TOOLS = GROUPS.flatMap(g => g.tools);

const ARROW = <svg className="mr-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export function ToolsHub() {
  return (
    <JavaPage title="Minecraft web tools" icon="/minecrafticons/nav-groups/tools.png" art={TOOL_ART} line="Free, with nothing to install. Made for Java Edition.">
      {GROUPS.map(g => (
        <section key={g.name} className="mr-tools">
          <h2>{g.name}</h2>
          <ul>
            {g.tools.map(t => (
              <li key={t.href}>
                <a href={u(t.href)}><img src={u(t.icon)} alt="" width="32" height="32" /><span><b>{t.name}</b><small>{t.desc}</small></span>{ARROW}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </JavaPage>
  );
}
