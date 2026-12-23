// The two hub pages: /minecraft/tools/ (every web tool, with the news from Mojang) and
// /minecraft/java/ (one card per Java page). Both are a banner over a grid of cards.
import { Hero, TOOL_ART } from "../Hero";
import { u } from "../core";
import { MojangNews } from "./News";

interface Card { href?: string; icon: string; name: string; desc: string; soon?: boolean }

export const TOOLS: Card[] = [
  { href: '/minecraft/tools/anvil', icon: '/minecrafticons/items/enchanted_book.png', name: 'Anvil Optimizer', desc: 'The cheapest order to put your books on, shown as a merge tree.' },
  { href: '/minecraft/tools/armor', icon: '/minecrafticons/items/leather_chestplate.png', name: 'Armor Colour', desc: 'Leather armor in any colour, seen in 3D, with the closest dye recipe.' },
  { href: '/minecraft/tools/banner', icon: '/minecrafticons/items/banner_icon.png', name: 'Banner Editor', desc: 'Design a banner or shield with up to 16 patterns. Get the command, the loom steps or a PNG.' },
  { href: '/minecraft/tools/beacon', icon: '/minecrafticons/blocks/beacon.png', name: 'Beacon Colour', desc: 'The stained glass stack that turns a beacon beam closest to any colour.' },
  { href: '/minecraft/tools/book', icon: '/minecrafticons/items/written_book.png', name: 'Book', desc: 'Written books with pages, colours and links, previewed on the real book.' },
  { href: '/minecraft/tools/color-codes', icon: '/minecrafticons/dyes/red_dye.png', name: 'Colour Codes', desc: "Every colour and format code in the game's font, with a converter." },
  { href: '/minecraft/java/commands', icon: '/minecrafticons/commandblock.gif', name: 'Commands', desc: 'Ready-made commands for god gear, mobs, effects and the world.' },
  { href: '/minecraft/tools/coordinates', icon: '/minecrafticons/items/compass_00.png', name: 'Coordinates', desc: 'Overworld to Nether and back, plus chunks, distance and slime chunks from your seed.' },
  { href: '/minecraft/tools/enchanted-item', icon: '/minecrafticons/items/enchanted_book.png', name: 'Enchant Generator', desc: 'Any item with any enchantment up to level 255, as one /give command.' },
  { href: '/minecraft/tools/firework', icon: '/minecrafticons/items/firework_rocket.png', name: 'Fireworks Generator', desc: 'Pick colours, shape and flight, watch it launch, then copy the rocket.' },
  { href: '/minecraft/tools/mob', icon: '/minecrafticons/eggs/zombie.png', name: 'Mob Generator', desc: "Any mob with custom stats, gear, effects and riders. Shows the game's defaults." },
  { href: '/minecraft/tools/motd', icon: '/minecrafticons/gui/unknown_server.png', name: 'MOTD', desc: "Your server list message in the game's font, with gradients and a server icon maker." },
  { href: '/minecraft/tools/circle', icon: '/minecrafticons/items/map.png', name: 'Pixel Circle', desc: 'Circles, ellipses, spheres and domes block by block, with counts for every layer.' },
  { href: '/minecraft/tools/potion', icon: '/minecrafticons/items/potion.png', name: 'Potion Generator', desc: 'Custom potions, splash potions and tipped arrows with any effect, or /effect for Java and Bedrock.' },
  { href: '/minecraft/tools/repair', icon: '/minecrafticons/items/diamond_pickaxe.png', name: 'Repair Calculator', desc: 'Grindstone, anvil, materials or Mending, compared with their costs.' },
  { href: '/minecraft/tools/seed-map', icon: '/minecrafticons/items/filled_map.png', name: 'Seed Map', desc: 'Biomes, villages, strongholds and every structure for any Java seed.' },
  { href: '/minecraft/tools/sign', icon: '/minecrafticons/items/oak_sign.png', name: 'Sign', desc: 'Signs and hanging signs with dye colours, glow ink and click commands.' },
  { href: '/minecraft/tools/skin-editor', icon: '/minecrafticons/items/brush.png', name: 'Skin Editor', desc: "Paint a skin with a live 3D preview. Start from any player's skin." },
  { href: '/minecraft/tools/skin-lookup', icon: '/minecrafticons/items/armor_stand.png', name: 'Skin Lookup', desc: "See any Java player's skin in 3D, save the file, or get their head." },
  { href: '/minecraft/tools/tellraw', icon: '/minecrafticons/items/name_tag.png', name: 'Tellraw', desc: 'Chat, titles and the action bar with clicks and hover text, previewed in game.' },
  { icon: '/minecrafticons/items/spyglass.png', name: 'Target Selector', desc: 'Build @a and @e selectors with type, distance and name filters.', soon: true },
];

const JAVA: Card[] = [
  { href: '/minecraft/java/worlds', icon: '/minecrafticons/vanillaworlds.png', name: 'Worlds', desc: 'Survival worlds and custom builds.' },
  { href: '/minecraft/java/seeds', icon: '/minecrafticons/seeds.png', name: 'Seeds', desc: 'Good seeds, worth starting on.' },
  { href: '/minecraft/java/resource-packs', icon: '/minecrafticons/mc-resourcepacks-icon.png', name: 'Resource Packs', desc: 'Packs that change how it looks.' },
  { href: '/minecraft/java/mods', icon: '/minecrafticons/commandblock-minecart.gif', name: 'Mod Packs', desc: 'Mods and launchers, tested to run.' },
  { href: '/minecraft/java/shaders', icon: '/minecrafticons/lantern.gif', name: 'Shaders', desc: 'From performance friendly to photoreal.' },
  { href: '/minecraft/java/commands', icon: '/minecrafticons/commandblock.gif', name: 'Commands', desc: 'Commands that just work in game.' },
  { href: '/minecraft/java/data-packs', icon: '/minecrafticons/books.png', name: 'Data Packs', desc: 'New worlds and tweaks, no mods needed.' },
];

const ARROW = <svg className="tc-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

/** One card: a link, or a greyed "Soon" box for a tool still being made. */
function HubCard({ c }: { c: Card }) {
  const icon = <span className="tc-icon"><img src={u(c.icon)} alt="" /></span>;
  if (c.soon) return (
    <div className="tc-card mct-soon" aria-disabled="true">
      {icon}{" "}
      <span className="tc-text">
        <span className="tc-name">{c.name}<em>Soon</em></span>
        <span className="tc-desc">{c.desc}</span>
      </span>
    </div>
  );
  return (
    <a className="tc-card" href={u(c.href!)}>
      {icon}{" "}
      <span className="tc-text">
        <span className="tc-name">{c.name}</span>
        <span className="tc-desc">{c.desc}</span>
      </span>{" "}
      {ARROW}
    </a>
  );
}

function Grid({ id, label, titleId, title, em, sub, cards }: { id: string; label: string; titleId: string; title: string; em: string; sub: string; cards: Card[] }) {
  return (
    <div className="mch-ch mch-ch--surface mct-hub" id={"ch-" + id} role="region" aria-label={label}>
      <div className="mch-frame">
        <section className="mch-sec" id={"mc-" + id} aria-labelledby={titleId}>
          <header className="mch-sec-head">
            <div className="mch-sec-text">
              <h3 className="mch-sec-title" id={titleId}>{title}{" "}<em>{em}</em></h3>
              <p className="mch-sec-sub">{sub}</p>
            </div>
          </header>
          <div className="tc-grid tc-grid--grey mct-grid">
            {cards.map(c => <HubCard key={c.name} c={c} />).flatMap((el, i) => (i ? [" ", el] : [el]))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function ToolsHub() {
  return (
    <div className="coc-content">
      <div className="mch">
        <Hero title="Minecraft web tools" icon="/minecrafticons/nav-groups/tools.png" art={TOOL_ART}>Make commands, plan builds, edit skins and map seeds.</Hero>
        <Grid id="tools" label="Web tools" titleId="mc-tools-t" title="Parchrome" em="tools." cards={TOOLS}
          sub="Generators and calculators for Java Edition. They run in your browser with nothing to install, and the commands they make work in chat or a command block." />
        <MojangNews count={4} />
      </div>
    </div>
  );
}

export function JavaHub() {
  return (
    <div className="coc-content">
      <div className="mch">
        <Hero title="Minecraft Java Edition" icon="/minecrafticons/nav-groups/resources.png" tabs="Java sections">Something new to play, or a new look for the world you have.</Hero>
        <Grid id="java" label="Java pages" titleId="mc-java-t" title="Every Java" em="page." cards={JAVA}
          sub="Hand-picked Java Edition worlds, seeds, packs, mods and commands, each on its own page." />
      </div>
    </div>
  );
}
