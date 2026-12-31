// The Tarnished Pack: every weapon, armor set and look for Torrent with its picture, its price and its place on the map.
import { Page, Section } from '~/sections/aaa';
import { ELD } from '../data';
import { Item, PinRows, type Want } from '../pinRows';
import { At, L } from './bits';

const SOURCES = [['Bandai Namco: the new classes, weapons and looks for Torrent', 'https://en.bandainamcoent.eu/elden-ring/news/how-get-new-elden-ring-classes-weapons-and-torrent-skin-customizations'], ['RPG Site: price and contents of the Tarnished Pack', 'https://www.rpgsite.net/news/20828-elden-ring-tarnished-pack-dlc-price-contents-release'], ['allthings.how: where everything is', 'https://allthings.how/elden-ring-tarnished-pack-where-to-find-every-new-weapon-armor-set-and-torrent-skin/'], ['Game Rant: item locations', 'https://gamerant.com/elden-ring-tarnished-pack-item-locations/'], ['Nintendo Life: weapons, armor and invaders', 'https://www.nintendolife.com/guides/elden-ring-tarnished-edition-weapons-armor-npc-invasions-steed-attire-content'], ['PC Gamer: the looks for Torrent', 'https://www.pcgamer.com/games/rpg/elden-ring-tarnished-edition-torrent-skins-cosmetics/'], ['Elden Ring Wiki: Tarnished Pack', 'https://eldenring.wiki.gg/wiki/Tarnished_Pack'], ['Fextralife: Tarnished Pack', 'https://eldenring.wiki.fextralife.com/Tarnished_Pack']] as const;
const BUY = 'Buy with runes', FIND = 'Pick up', WIN = 'Win from an invader', HORSE = 'Looks for Torrent';
const LINES = { [BUY]: 'You don’t have to beat anyone for these.', [FIND]: 'They lie out in the world, in old saves too.', [WIN]: 'Two people attack you. Beat them and the gear is yours.', [HORSE]: 'Once you own your first one, every grace has a new line that changes your horse.' };
const LIST: readonly Want[] = [
  { id: 'iw-reverse-bladed-sword', pin: 'n11100700', i: 12403, group: BUY, name: 'Reverse-Bladed Sword', tag: '1,000 runes', sub: 'Twin Maiden Husks, Roundtable Hold', note: 'Needs 9 Strength, 11 Dexterity', what: 'A Backhand Blade. For sale from your first visit to the Hold.' },
  { id: 'iw-hefty-scimitar', pin: 'n1045360700', i: 12400, group: BUY, name: 'Hefty Scimitar', tag: '2,400 runes', sub: 'Merchant in East Limgrave', note: 'Needs 13 Strength, 11 Dexterity', what: 'A Curved Greatsword. The merchant sits by a campfire on the road south of the Mistwood.' },
  { id: 'iar-steel-set', pin: 'n1041320700', i: 'classes', group: BUY, name: 'Steel Set', tag: '4,500 runes', sub: 'Isolated Merchant, Weeping Peninsula', note: '77 poise, 43.8 weight', what: 'The heaviest of the four sets. His shack stands on the west cliff of the peninsula.' },
  { id: 'iar-silver-grooved-set', pin: 'n1036490705', i: 15705, group: BUY, name: 'Silver Grooved Set', tag: '4,500 runes', sub: 'Merchant by Bellum Church, Liurnia', note: '33 poise, 16.9 weight', what: 'He sits under a stone arch just north of the church.' },
  { id: 'iw-silver-grooved-shield', pin: 'n1036490705', i: 12407, group: BUY, name: 'Silver Grooved Shield', tag: '2,000 runes', sub: 'The same merchant', note: 'Needs 9 Strength, 12 Dexterity', what: 'A light Medium Shield. It hangs next to the set.' },
  { id: 'iw-idus-sword', i: 12406, group: FIND, name: 'Idus Sword', sub: 'Lake of Liurnia', note: 'Needs 10 Strength, 15 Dexterity', what: 'A Light Greatsword. On a body in the water by a tree, a short ride northwest of the Liurnia Lake Shore grace.' },
  { id: 'iw-reed-great-katana', i: 12405, group: FIND, name: 'Reed Great Katana', sub: 'Dragonbarrow, north of Fort Faroth', note: 'Needs 11 Strength, 16 Dexterity', what: 'A Great Katana that makes enemies bleed. It lies on a body on top of a tall mound. Double jump up with Torrent.' },
  { id: 'iw-ritual-thrusting-shield', i: 12404, group: FIND, name: 'Ritual Thrusting Shield', sub: 'Caelid Colosseum', note: 'Needs 13 Strength, 12 Dexterity', what: 'Inside, on the left. You reach the colosseum from the Deep Siofra Well, past the Great Jar.' },
  { id: 'iar-leontiels-set', i: 15709, group: WIN, name: 'Leontiel’s Set and Greatsword', sub: 'Knight Leontiel, Caelid', note: 'The sword needs 13 Strength, 26 Dexterity', what: 'The knight guards the way to the War-Dead Catacombs.', steps: ['Beat Radahn.', 'Ride north from his arena, toward the War-Dead Catacombs.', 'The knight invades you. You get both when he falls.'] },
  { id: 'iw-golden-order-flail', pin: 'g71107', i: 12402, group: WIN, name: 'Golden Order Flail and Broken Gold Mask', sub: 'The Noble Broken Mask, Leyndell', note: 'The flail needs 9 Strength, 16 Dexterity, 26 Faith', what: 'The mask brings its gold tattoos.', steps: ['Get the incantation Law of Regression. It needs 37 Intelligence, and items that add Intelligence count.', 'Cast it in front of the big statue of Radagon in the capital.', 'The Noble Broken Mask invades you.'], warn: ['You can miss this one', 'Once the capital has burned, the fight is gone. Guides also say that nobody comes if this character cast the spell there before you had the pack. Then it waits for your next journey.'] },
  { id: 'ktorrent-gold', i: 3900, group: HORSE, name: 'Tree Sentinel', sub: 'Stormveil Castle', what: 'Gold armor. Beat Godrick, then take the door on the right of his throne room. It is in a chest.' },
  { id: 'ktorrent-silver', i: 3901, group: HORSE, name: 'Carian Silver', sub: 'Ranni’s Rise, Liurnia', what: 'Silver armor. In a chest behind the desk on the ground floor. Beat Loretta in Caria Manor to get there.' },
  { id: 'ktorrent-night', i: 3902, group: HORSE, name: 'Funereal Night', sub: 'Outside the capital', what: 'Black armor. On the ground by the big swords at the cliff, southeast of the Hermit Merchant’s Shack grace.' },
];
export const TarnishedPack = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Tarnished Pack" art="/aaa/elden-ring/photos/gravebirds.webp" noButtons noSpoilers intro="The small paid pack of August 2026: two classes, four armor sets, eight weapons and shields, and three looks for Torrent. Here is where each one lies." sources={SOURCES}>
    <Section id="what" title="Before you buy it">
      <ul className="eld-cards">
        <li className="aa-box"><Item i={162} name="$4.99 or €4.99">On PC, PlayStation and Xbox since August 28, 2026. On Switch 2 it is already in the Tarnished Edition.</Item></li>
        <li className="aa-box"><Item i="save-check" name="Your old save works">Nothing pops up in your bag. The new things wait in shops and out in the world.</Item></li>
        <li className="aa-box"><Item i="fix" name="Nothing there?">The pack needs version 1.17 of the game or newer. That update is free, so get it first.</Item></li>
        <li className="aa-box"><Item i="dlc-start" name="It isn’t the big expansion">Shadow of the Erdtree is sold on its own. <L at="guides/blessings#open">How to start that one</L></Item></li>
      </ul>
    </Section>
    <Section id="list" title="Everything in it" sub="What you tick here is ticked in the checklist too."><PinRows list={LIST} what="things, by name or place" tick="Owned" lines={LINES} /></Section>
    <Section id="classes" title="Two new classes" sub="All of their gear is in the list above, so an old character misses nothing.">
      <ul className="eld-cards is-two">
        <li className="aa-box"><Item i={12400} name="Heavy Knight, level 10">Starts in the Steel Set with the Hefty Scimitar. <L at="tools/classes">Its stats</L></Item></li>
        <li className="aa-box"><Item i={12406} name="Idus Knight, level 7">Starts in the Silver Grooved Set with the Idus Sword and the Silver Grooved Shield. <L at="tools/classes">Its stats</L></Item></li>
      </ul>
    </Section>
  </Page>
);
