// What is this item for: every material in the bag with its picture, what spends it, where to get more and what the trapper pays.
import type { ReactNode } from 'react';
import { Icon, Section, to } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { ART, GotPage, HOME, sources } from '../core';
import { MARKET } from '../data/costs';
import SRC from '../data/sources.json';
import { Rows, type Row } from '../Rows';

const UP = `${HOME}/tools/upgrades`;
/** Our own drawings of each material, in public/aaa/ghost-of-tsushima/icons. */
const slug = (name: string) => name.toLowerCase().replace(/ /g, '-');
const trade = (name: string): readonly (readonly [string, ReactNode])[] => { const m = MARKET.find(x => x[0] === name); return m ? [['Trapper', `${m[1] ? `Sells one for ${m[1]} supplies` : 'Doesn’t sell it'}. ${m[2] ? `Pays you ${m[2]} for one` : 'Doesn’t buy it'}`]] : []; };
const ITEMS = [
  { name: 'Supplies', kind: 'Money', use: 'You pay for everything with them: upgrades, dyes and arrows.', from: 'Houses, chests, tents, carts and every enemy you kill. Look at the gift altar in each camp too: it often holds 100.', href: `${HOME}/tools/shrines#shinto-shrine-izuhara-1`, link: 'The charm that gives you more' },
  { name: 'Iron', kind: 'Swords', use: 'Your katana and tanto.', from: 'Forges, Mongol camps, and as the reward for freeing them.', href: UP + '#katana', link: 'What each level costs' },
  { name: 'Steel', kind: 'Swords', use: 'Your katana from level III.', from: 'The tents in Mongol camps and freed farms.', href: UP + '#katana', link: 'What each level costs' },
  { name: 'Gold', kind: 'Swords', use: 'Your katana from level IV. You need 13 in all.', from: 'Freeing the big Mongol camps.', href: UP + '#katana', link: 'What each level costs' },
  { name: 'Bamboo', kind: 'Bows', use: 'Both bows, on every level.', from: 'Forests, best around Yagata and Kashine. You can pick it from your horse.', href: UP + '#half-bow', link: 'What each level costs' },
  { name: 'Yew wood', kind: 'Bows', use: 'Both bows from level III.', from: 'Low trees in forests, easy to miss, and around Shinto shrines.', href: UP + '#half-bow', link: 'What each level costs' },
  { name: 'Wax wood', kind: 'Bows', use: 'The last two levels of each bow. Both bows need 12.', from: 'At the top of every Shinto shrine climb.', href: `${HOME}/tools/shrines`, link: 'All 17 shrine climbs' },
  { name: 'Linen', kind: 'Armor', use: 'Every armor level. You soon have more than you need, so sell the rest.', from: 'Houses, sheds and camps, and side tales.', href: UP + '#armor', link: 'What each level costs' },
  { name: 'Leather', kind: 'Armor', use: 'Every armor from level III.', from: 'Mongol tents, camps and side tales.', href: UP + '#armor', link: 'What each level costs' },
  { name: 'Silk', kind: 'Armor', use: 'The last level of every armor. One set needs 6.', from: 'The tales of Ishikawa, Masako, Norio and Yuna.', href: `${HOME}/guides/tales-and-allies`, link: 'Every ally’s tales' },
  { name: 'Predator hide', kind: 'Everything else', use: 'The trapper makes your quiver and bags bigger for them.', from: 'Bears, boars and the Mongols’ dogs.', href: UP + '#trapper', link: 'How much more you carry' },
  { name: 'Flowers', kind: 'Everything else', use: 'New colors for your armor, at the dye merchants.', from: 'Wild flowers all over the island, most of them near water.', href: `${HOME}/map#shops`, link: 'Where the dye merchants are' },
  { name: 'Ghost Flowers', kind: 'Everything else', use: 'The money of Baku the Voiceless, who sells the New Game+ armor and charms.', from: 'New Game+ only: tales and places you do a second time.', href: `${HOME}/tools/armor#baku`, link: 'Baku’s whole shop' },
  { name: 'Singing crickets', kind: 'Everything else', use: 'Every few of them teach you a new song for your flute.', from: 'Listen for them in the grass at graveyards. Walk slowly, they jump away.', href: `${HOME}/map?kind=singing-cricket`, link: 'All of them on our map' },
];
const LIST: readonly Row[] = ITEMS.map(x => ({
  id: 'item-' + slug(x.name), group: x.kind, name: x.name, k: x.from, what: x.use, facts: [['Find it', x.from], ...trade(x.name)],
  more: <p className="got-links got-item"><img src={withBase(`/aaa/ghost-of-tsushima/icons/${slug(x.name)}.svg`)} alt="" />{x.href && <a {...to(x.href)}>{x.link}<Icon n="go" /></a>}</p>,
}));

export function Items() {
  return (
    <GotPage noButtons noSpoilers title="What is this item for?" art={ART('items')} checked="2026-12-30" intro="Every material in your bag: what it is for, where to find more, and what the trapper pays." sources={sources([...new Set([...SRC.upgrades, ...SRC.charms])])}>
      <Section id="items" title="Your materials" sub="Nothing in your bag is useless, and the trapper buys what you have too much of.">
        <Rows list={LIST} what="items" />
      </Section>
    </GotPage>
  );
}
