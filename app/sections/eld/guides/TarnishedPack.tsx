import { At, EldGuide, L, P, Pts } from './bits';

export const TarnishedPack = () => (
  <EldGuide slug="tarnished-pack" next={['blessings', 'missables', 'levels']} calm
    intro="The small paid pack of August 2026: what is in it, and where each thing lies."
    lead={<p><b>In short:</b> $4.99 for two classes, four armor sets, eight weapons and shields, and three looks for Torrent. It works in the save you already have. Only <L at="#invaders">one fight</L> can be missed: do it before the capital burns.</p>}
    parts={[
      { id: 'what', icon: 'chest', title: 'Before you buy it', body: <Pts>
        <P i="bell"><b>The price.</b> $4.99 or €4.99, on PC, PlayStation and Xbox since August 28, 2026. On Switch 2 it is already in the Tarnished Edition.</P>
        <P i="save-check"><b>No new game needed.</b> Nothing pops up in your bag. The new things wait in shops and out in the world, in old saves too.</P>
        <P i="fix"><b>Nothing there?</b> The pack needs version 1.17 of the game. That update is free, so get it first.</P>
        <P i="dlc-start"><b>It isn’t the big expansion.</b> Shadow of the Erdtree is sold on its own. <L at="guides/blessings#open">How to start that one</L>.</P>
      </Pts> },
      { id: 'buy', icon: 'bell', title: 'Buy these with runes', body: <><p>You don’t have to beat anyone for these, and the first one is for sale from your first visit to Roundtable Hold.</p><Pts>
        <P i={12403}><b>Reverse-Bladed Sword</b>, a Backhand Blade. 1,000 runes from the <At pin="n11100700">Twin Maiden Husks</At>. Needs 9 Strength and 11 Dexterity.</P>
        <P i={12400}><b>Hefty Scimitar</b>, a Curved Greatsword. 2,400 runes from the <At pin="n1045360700">merchant in East Limgrave</At>. Needs 13 Strength and 11 Dexterity.</P>
        <P i="classes"><b>Steel Set</b>, the heaviest of the four with 77 poise. 4,500 runes from the <At pin="n1041320700">Isolated Merchant</At> on the west cliff of the Weeping Peninsula.</P>
        <P i={15705}><b>Silver Grooved Set</b>, 4,500 runes, and next to it the <b>Silver Grooved Shield</b> for 2,000. Both from the <At pin="n1036490705">merchant by Bellum Church</At>, in the north of Liurnia. The shield needs 9 Strength and 12 Dexterity.</P>
      </Pts></> },
      { id: 'find', icon: 'weapon', title: 'Pick these up', body: <Pts>
        <P i={12406}><b>Idus Sword</b>, a Light Greatsword. On a body in the water by a tree, <At pin="iw-idus-sword">a short ride northwest</At> of the Liurnia Lake Shore grace. Needs 10 Strength and 15 Dexterity.</P>
        <P i={12405}><b>Reed Great Katana</b>, a Great Katana that makes enemies bleed. On a body on top of <At pin="iw-reed-great-katana">the tall mound north of Fort Faroth</At>, in Dragonbarrow. Double jump up with Torrent. Needs 11 Strength and 16 Dexterity.</P>
        <P i={12404}><b>Ritual Thrusting Shield</b>. Inside <At pin="iw-ritual-thrusting-shield">the Caelid Colosseum</At>, on the left. You reach it from the Deep Siofra Well, past the Great Jar. Needs 13 Strength and 12 Dexterity.</P>
      </Pts> },
      { id: 'invaders', icon: 'skull', title: 'Win these from two invaders', body: <Pts>
        <P i={15709}><b>Knight Leontiel</b> drops Leontiel’s Greatsword and Leontiel’s Set. Beat Radahn first. Then ride north from his arena, <At pin="iar-leontiels-set">toward the War-Dead Catacombs</At>, and the knight invades you. The sword needs 13 Strength and 26 Dexterity.</P>
        <P i={12402}><b>The Noble Broken Mask</b> drops the Golden Order Flail and the Broken Gold Mask with its gold tattoos. Cast Law of Regression in front of <At pin="e-golden-order-totality">the big statue of Radagon</At> in Leyndell. The spell needs 37 Intelligence, and items that add Intelligence count. The flail needs 9 Strength, 16 Dexterity and 26 Faith.</P>
        <P i="missables"><b>You can miss the second one.</b> Once the capital has burned, the fight is gone. Guides also say that nobody comes if this character cast the spell there before you had the pack. Then it waits for your next journey.</P>
      </Pts> },
      { id: 'torrent', icon: 3900, title: 'Three looks for Torrent', body: <><Pts>
        <P i={3900}><b>Tree Sentinel</b>, in gold. Beat Godrick, then take <At pin="ktorrent-gold">the door on the right of his throne room</At> in Stormveil Castle. It is in a chest.</P>
        <P i={3901}><b>Carian Silver</b>. In a chest behind the desk on the ground floor of <At pin="ktorrent-silver">Ranni’s Rise</At>. Beat Loretta in Caria Manor to get there.</P>
        <P i={3902}><b>Funereal Night</b>, in black. On the ground by <At pin="ktorrent-night">the big swords at the cliff</At>, southeast of the Hermit Merchant’s Shack grace, outside the capital.</P>
      </Pts><p>To put one on, rest at any grace. Once you own your first look, the grace has a new line that changes your horse.</p></> },
      { id: 'classes', icon: 'classes', title: 'Two new classes', body: <><Pts>
        <P i={12400}><b>Heavy Knight</b>, level 10. Starts in the Steel Set with the Hefty Scimitar.</P>
        <P i={12406}><b>Idus Knight</b>, level 7. Starts in the Silver Grooved Set with the Idus Sword and the Silver Grooved Shield.</P>
      </Pts><p>All of their gear is also in the lists above, so an old character misses nothing. Their stats stand next to the other ten on the <L at="tools/classes">Starting Classes page</L>.</p></> },
    ]}
    sources={[['Bandai Namco: the new classes, weapons and looks for Torrent', 'https://en.bandainamcoent.eu/elden-ring/news/how-get-new-elden-ring-classes-weapons-and-torrent-skin-customizations'], ['RPG Site: price and contents of the Tarnished Pack', 'https://www.rpgsite.net/news/20828-elden-ring-tarnished-pack-dlc-price-contents-release'], ['allthings.how: where everything is', 'https://allthings.how/elden-ring-tarnished-pack-where-to-find-every-new-weapon-armor-set-and-torrent-skin/'], ['Game Rant: item locations', 'https://gamerant.com/elden-ring-tarnished-pack-item-locations/'], ['Nintendo Life: weapons, armor and invaders', 'https://www.nintendolife.com/guides/elden-ring-tarnished-edition-weapons-armor-npc-invasions-steed-attire-content'], ['PC Gamer: the looks for Torrent', 'https://www.pcgamer.com/games/rpg/elden-ring-tarnished-edition-torrent-skins-cosmetics/'], ['Elden Ring Wiki: Tarnished Pack', 'https://eldenring.wiki.gg/wiki/Tarnished_Pack'], ['Fextralife: Tarnished Pack', 'https://eldenring.wiki.fextralife.com/Tarnished_Pack']]} />
);
