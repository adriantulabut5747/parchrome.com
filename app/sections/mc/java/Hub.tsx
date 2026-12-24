// /minecraft/java/: the resource pages, each with its own picture.
import { u } from '../core';
import { JavaPage } from './JavaPage';
import { Pic } from './parts';

const PAGES: [page: string, name: string, desc: string, icon: string, img: string][] = [
  ['worlds', 'Worlds', 'Maps to download and play', '/minecrafticons/vanillaworlds.png', '/minecrafticons/castle.jpg'],
  ['seeds', 'Seeds', 'Good places to start a world', '/minecrafticons/seeds.png', '/minecrafticons/javaseeds/s6a-compresso.jpg'],
  ['shaders', 'Shaders', 'Real light, shadows and water', '/minecrafticons/lantern.gif', '/minecrafticons/shadersbanner.jpg'],
  ['resource-packs', 'Resource Packs', 'A new look for every block', '/minecrafticons/mc-resourcepacks-icon.png', '/minecrafticons/warden.jfif'],
  ['mods', 'Mod Packs', 'Sets of mods, ready to play', '/minecrafticons/commandblock-minecart.gif', '/minecrafticons/modpackbanner.jpg'],
  ['data-packs', 'Data Packs', 'New land and bosses, no mods', '/minecrafticons/books.png', '/minecrafticons/minecarftearth.jpg'],
  ['commands', 'Commands', 'Copy, paste, press Enter', '/minecrafticons/commandblock.gif', '/minecrafticons/commands.jpeg'],
];

export function JavaHub() {
  return (
    <JavaPage title="Resources" icon="/minecrafticons/nav-groups/resources.png" art="/minecrafticons/mc-java-banner.jpg" line="Something new to play, or a new look for the world you have.">
      <div className="mr-hub">
        {PAGES.map(([page, name, desc, icon, img]) => (
          <a key={page} className="mr-card" href={u('/minecraft/java/' + page)}>
            <span className="mr-pic"><Pic src={u(img)} /></span>
            <span className="mr-body"><img src={u(icon)} alt="" /><span><h2 className="mr-name">{name}</h2><small>{desc}</small></span></span>
          </a>
        ))}
      </div>
    </JavaPage>
  );
}
