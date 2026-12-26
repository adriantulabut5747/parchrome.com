import { Hush } from '~/sections/aaa';
import { At, EldGuide, L, P, Pts, Way } from './bits';

export const DlcStart = () => (
  <EldGuide slug="dlc-start" next={['blessings', 'messmer', 'missables']}
    intro="The expansion has no button in the menu. You touch a hand in the main game, and two bosses stand before it."
    lead={<p><b>In short:</b> beat Starscourge Radahn and Mohg, Lord of Blood. Then touch the arm that hangs out of the cocoon in Mohg’s room. Come at level 120 to 150, and pick up fragments before you fight anyone big.</p>}
    parts={[
      { id: 'open', icon: 3824, title: 'How to get in', body: <><ol>
        <li>Own Shadow of the Erdtree. The Tarnished Edition has it inside.</li>
        <li>Beat <L at="guides/radahn">Starscourge Radahn</L> in Caelid.</li>
        <li>Beat <At pin="b12050800">Mohg, Lord of Blood</At> in <L at="guides/hidden-places#mohgwyn">Mohgwyn Palace</L>.</li>
        <li>Walk up to the cocoon behind him and touch the arm. You land at the <At pin="g76800">Gravesite Plain</At>.</li>
      </ol><p>You can go back to the main game any time, from the map.</p></> },
      { id: 'mohg', icon: 168, title: 'Get past Mohg', body: <Pts>
        <P i={427}><b>His curse:</b> at half health he drains you three times, and no roll helps. Put the Purifying Crystal Tear in your Physick and drink it just before. It takes the damage away. You get it from Eleonora, who invades you at the Second Church of Marika in Altus.</P>
        <P i={598}><b>His chain:</b> Mohg’s Shackle holds him to the ground, twice, and only before half health. It lies at the bottom of the big room full of pipes in the <At pin="g73501">sewers under the capital</At>, with two giant crayfish next to it.</P>
        <P i={68}><b>His blood:</b> he bleeds too, and scarlet rot works on him.</P>
        <P i={18510}><b>His fire:</b> it stays on the ground. Fight with your back to clean floor.</P>
      </Pts> },
      { id: 'fast', icon: 18110, title: 'A new character, as fast as it goes', body: <ol>
        <li>Beat <L at="guides/godrick">Godrick</L>. You need one Great Rune, and Enia in Roundtable Hold will talk to you.</li>
        <li>Reach a grace on the Altus Plateau. That opens the festival at Redmane Castle.</li>
        <li>Beat Radahn. Call every helper in the arena.</li>
        <li>Do <L at="tools/quests#varre">Varré’s quest</L>. His medal takes you into Mohgwyn Palace from anywhere.</li>
        <li>Pick up <L at="guides/farming">runes on the ledge</L> there until you are strong enough for Mohg.</li>
      </ol> },
      { id: 'pack', icon: 'tools', title: 'Before you touch the arm', body: <Pts>
        <P i={18000}><b>Health first:</b> 45 Vigor at least, 60 is better.</P>
        <P i={384}><b>Your flask:</b> +12, with 14 charges. <L at="guides/flasks">Where the rest is</L>.</P>
        <P i={2008}><b>One weapon at the top:</b> +25 or +10. You will find plenty of stones for the new ones.</P>
        <P i={3864}><b>A Larval Tear or two:</b> the expansion has great new weapons, and you may want new levels for them.</P>
        <P i={554}><b>New items on top:</b> in System, Display, turn on the mark for new items and the tab for recent ones.</P>
      </Pts> },
      { id: 'first', icon: 'fragment', title: 'Your first two hours in there', body: <><Way n="dlc-first" name="The first stops" pin="f2046427700" /><ol>
        <li>Pick up fragments. <At pin="f2046427700">Three-Path Cross</At>, <At pin="f2045427700">Main Gate Cross</At> and the <At pin="f2048417700">Church of Consolation</At> give four, and you can ride to all of them. <L at="guides/blessings#easy">The next easy ones</L>.</li>
        <li>Ride past the giant basket of fire. You can kill it, but not today.</li>
        <li>Talk to the people at the crosses: Freyja and a masked man at <At pin="g76802">Three-Path Cross</At>, Ansbach and Moore at <At pin="g76803">Main Gate Cross</At>. Moore is also a shop.</li>
        <li>Clear <At pin="g72001">Belurat</At>, the tower in the northwest. It is the best first dungeon, and its boss drops a great prize.</li>
        <li>Then Castle Ensis in the northeast, and the rest of the map opens.</li>
      </ol></> },
      { id: 'order', icon: 'areas', title: 'A good order for the whole expansion', body: <><p>Gravesite Plain, Belurat, Castle Ensis, Scadu Altus, the Cerulean Coast, Shadow Keep, Jagged Peak, the Ancient Ruins of Rauh, the Abyssal Woods, and Enir-Ilim last. The <L at="tools/areas#shadow">Areas page</L> has the way into each one, and how many blessings to have.</p><p>A road that ends at a cliff is not the end. Look down: many places here lie under other places. <Hush>Half the map hides under the half you see.</Hush></p></> },
    ]}
    sources={[['Windows Central: Mohg', 'https://www.windowscentral.com/elden-ring-how-beat-mohg-lord-blood'], ['Elden Ring Wiki: Mohg’s Shackle', 'https://eldenring.wiki.gg/wiki/Mohg%27s_Shackle'], ['PC Gamer: how to start it', 'https://pcgamer.com/games/rpg/elden-ring-how-to-start-shadow-of-the-erdtree-dlc'], ['Push Square: how to start it', 'https://pushsquare.com/guides/elden-ring-how-to-start-shadow-of-the-erdtree-dlc'], ['GamesRadar: tips', 'https://gamesradar.com/games/action-rpg/shadow-of-the-erdtree-tips'], ['PC Gamer: tips', 'https://www.pcgamer.com/elden-ring-shadow-of-the-erdtree-tips'], ['PlayStation Blog: five tips', 'https://blog.playstation.com/2024/06/20/elden-ring-shadow-of-the-erdtree-5-spoiler-free-tips/'], ['VideoGamer: the order', 'https://www.videogamer.com/guides/elden-ring-shadow-of-the-erdtree-progression-rout']]} />
);
