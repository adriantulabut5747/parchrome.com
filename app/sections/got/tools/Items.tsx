// What is this item for: every material in the bag, what spends it and where to get more.
import { ItemFor, Section } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { ART, GotPage, HOME, sources } from '../core';
import SRC from '../data/sources.json';

const UP = `${HOME}/tools/upgrades`;
/** Our own drawings of each material, in public/aaa/ghost-of-tsushima/icons. */
const icon = (name: string) => withBase(`/aaa/ghost-of-tsushima/icons/${name.toLowerCase().replace(/ /g, '-')}.svg`);
const ITEMS = [
  { name: 'Supplies', kind: 'Money', use: 'Pays for everything: every upgrade, dye and arrow.', from: 'Houses, camps and every enemy you loot. The Charm of Inari adds to all of it.', href: UP, link: 'Upgrade costs' },
  { name: 'Iron', kind: 'Swords', use: 'Katana and tanto upgrades.', from: 'Mongol outposts, both as the reward for freeing one and in their loot.', href: UP, link: 'Upgrade costs' },
  { name: 'Steel', kind: 'Swords', use: 'Katana upgrades from level III.', from: 'The tents in Mongol outposts and freed farms.', href: UP, link: 'Upgrade costs' },
  { name: 'Gold', kind: 'Swords', use: 'Katana upgrades from level IV.', from: 'Freeing Mongol strongholds.', href: UP, link: 'Upgrade costs' },
  { name: 'Bamboo', kind: 'Bows', use: 'Every bow upgrade.', from: 'Bamboo groves, like the ones around Yagata and Kashine.', href: UP, link: 'Upgrade costs' },
  { name: 'Yew wood', kind: 'Bows', use: 'Bow upgrades from level III.', from: 'Forest floors, and around Shinto shrines.', href: UP, link: 'Upgrade costs' },
  { name: 'Wax wood', kind: 'Bows', use: 'The two top levels of each bow.', from: 'Only Shinto shrine climbs.', href: `${HOME}/tools/shrines`, link: 'Shrine climbs' },
  { name: 'Linen', kind: 'Armor', use: 'Every armor upgrade.', from: 'Houses, farms and camps, and side tales.', href: UP, link: 'Upgrade costs' },
  { name: 'Leather', kind: 'Armor', use: 'Armor upgrades from level III.', from: 'Mongol tents and side tales.', href: UP, link: 'Upgrade costs' },
  { name: 'Silk', kind: 'Armor', use: 'The last armor levels.', from: "Character tales, like Ishikawa's and Lady Masako's.", href: UP, link: 'Upgrade costs' },
  { name: 'Predator hide', kind: 'Arrows', use: 'Trappers turn it into bigger quivers for your special arrows.', from: 'Bears, boars and Mongol guard dogs.' },
  { name: 'Flowers', kind: 'Looks', use: 'Dyes for your armor, from the dye merchants.', from: 'Fields of flowers. The Toyotama marshes east of Umugi have a lot.' },
  { name: 'Ghost Flowers', kind: 'New Game+', use: 'The money of Baku the Voiceless, who sells the New Game+ armor and charms.', from: 'New Game+ only.' },
  { name: 'Singing crickets', kind: 'Songs', use: 'Each one teaches a new song for your flute. Five of them play at Taka’s grave for a trophy.', from: 'Listen for chirping near grass and rocks; they jump away, so walk up slowly.', href: `${HOME}/map?kind=singing-cricket`, link: 'On the map' },
];

export function Items() {
  return (
    <GotPage title="What is this item for?" art={ART('katana')} intro="Tap anything in your bag to see what spends it and where to find more." sources={sources([...SRC.upgrades, ...SRC.charms])}>
      <Section id="items" title="Your materials" sub="There is no selling in this game: every material goes into an upgrade, a dye or a quiver.">
        <ItemFor items={ITEMS.map(x => ({ ...x, img: icon(x.name) }))} what="items" />
      </Section>
    </GotPage>
  );
}
