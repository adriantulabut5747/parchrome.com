// What is it for: tap a thing from your bag and see who wants it, what it does and whether to keep it.
import { ItemFor, Key, Page, type Item } from '~/sections/aaa';
import { Sec } from './bits';
import { withBase } from '~/shell/paths';
import { at } from './pic';
import './eld.css';
import { CHECKED, ELD } from './data';
import LIST from './data/whatfor.json';

const SOURCES = [
  ['The game’s own item texts', 'https://store.steampowered.com/app/1245620/ELDEN_RING/'], ['Elden Ring Wiki', 'https://eldenring.wiki.gg/'], ['RPG Site: Great Runes and Rune Arcs', 'https://www.rpgsite.net/feature/12451-elden-ring-great-runes-rune-arc-how-to-equip-a-great-rune-to-power-up'],
  ['RPG Site: every remembrance and its rewards', 'https://www.rpgsite.net/feature/12459-elden-ring-remembrance-all-remembrances-what-boss-weapons-they-unlock-and-how-to-clone-them'], ['Game8: Scadutree Fragments', 'https://game8.co/games/Elden-Ring/archives/458513'], ['Elden Ring Wiki: Baldachin’s Blessing', 'https://eldenring.wiki.gg/wiki/Baldachin%27s_Blessing'],
  ['PowerPyx: Memory of Grace', 'https://www.powerpyx.com/elden-ring-memory-of-grace-location/'], ['Fextralife: Ritual Pot', 'https://eldenring.wiki.fextralife.com/Ritual+pot'],
] as const;
type Raw = Omit<Item, 'img'> & { i?: number | string };
const ITEMS: Item[] = (LIST as Raw[]).map(({ i, ...x }) => ({ ...x, img: i ? withBase(at(i)) : undefined }));
export const WhatFor = () => (
  <Page game={ELD} className="eld-page" checked={CHECKED} title="What is it for" art="/aaa/elden-ring/photos/godrick.webp" intro="Something strange in your bag? Pick it here and see who wants it, what it does and whether to keep it." sources={SOURCES} noButtons noSpoilers>
    <Sec id="items" ico="what-for" title="Pick what you found" sub="Tap it to see who wants it and what you get.">
      <ItemFor items={ITEMS} what="things" />
      <div className="eld-gap"><Key href="/elden-ring/tools/items" end="go">Every weapon, talisman and spell</Key></div>
    </Sec>
  </Page>
);
