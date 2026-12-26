import { At, EldGuide, L, P, Pts, Way } from './bits';

export const FirstHours = () => (
  <EldGuide slug="first-hours" next={['common-mistakes', 'margit', 'levels']} calm
    intro="One good way through the first area. No story spoilers, only places."
    lead={<p><b>In short:</b> get your horse, your flasks, a few smithing stones and one weapon you like. Then clear the south before you try the castle in the north.</p>}
    parts={[
      { id: 'hour-1', icon: 3900, title: 'Hour one: your horse', body: <><Way n="first-1" name="The first hour" pin="g76100" /><ol>
        <li>Before the door to the open world, jump down to the ghost sitting at the ledge. That short cave teaches you the controls, and everyone should do it.</li>
        <li>Outside, ignore the golden knight on the horse. He is far too strong for now, and easy later.</li>
        <li>At the <At pin="g76100">Church of Elleh</At>, buy the Crafting Kit from Kalé. The anvil there takes any weapon to +3.</li>
        <li>Follow the road north to <At pin="g76111">Gatefront</At>. Read the stone by the road for your first map. In the ruins, take the stairs down: the chest holds the <At pin="kwhetstone">Whetstone Knife</At>, which lets you change weapon skills.</li>
        <li>Rest there. After a few graces outside, Melina comes and gives you Torrent, your horse.</li>
        <li>Go back to the Church of Elleh at night and talk to the witch. She gives you the bell that calls spirits, and three wolves.</li>
      </ol></> },
      { id: 'hour-2', icon: 383, title: 'Hour two: flasks and stones', body: <><Way n="first-2" name="The second hour" pin="t1046387100" /><ol>
        <li>Ride east to the <At pin="t1046387100">Third Church of Marika</At>. It has the Flask of Wondrous Physick and your first Sacred Tear.</li>
        <li>Take the <At pin="s1041387100">Golden Seed</At> by the road between Gatefront and Stormhill Shack. Every seed gives you more to drink. <L at="guides/flasks">How flasks work</L>.</li>
        <li>Go into the <At pin="g73201">Limgrave Tunnels</At> for your first smithing stones, and hit your weapon on the anvil to +3.</li>
        <li>In <At pin="g73100">Murkwater Cave</At>, a man called Patches attacks you. When he begs, stop. He becomes a shop.</li>
      </ol></> },
      { id: 'hour-3', icon: 'church', title: 'Hours three and four: the south', body: <><Way n="first-3" name="Three Sacred Tears" pin="t1043357100" /><p>The <At pin="g76157">Weeping Peninsula</At> is the best place to grow. Its enemies are fair and three Sacred Tears lie close together:</p><ol>
        <li>The <At pin="t1043357100">Church of Pilgrimage</At> in the north.</li>
        <li>The <At pin="t1041337200">Fourth Church of Marika</At> in the west.</li>
        <li>The <At pin="t1044337100">Callu Baptismal Church</At> in the east.</li>
      </ol><p>At the bottom stands Castle Morne. Its boss is easier than the one in the north, and drops the Grafted Blade Greatsword.</p></> },
      { id: 'hour-5', icon: 'stormveil', title: 'Hour five: the castle', body: <><p>Come back to Stormhill at about level 25 with a +3 weapon. Talk to Roderika at <At pin="g76102">Stormhill Shack</At> on the way: she becomes very useful later.</p><p>Now try <L at="guides/margit">Margit</L>. If he still kills you in two hits, there is more to do in the south and east. This game never locks you into a fight.</p></> },
      { id: 'weapons', icon: 10282, title: 'Three strong weapons you can have early', body: <Pts>
        <P i={10320}><b>Uchigatana:</b> on a body in the <L at="tools/items?q=uchigatana">Deathtouched Catacombs</L>. A fast sword that makes enemies bleed.</P>
        <P i={10004}><b>Reduvia:</b> from <L at="tools/items?q=reduvia">Bloody Finger Nerijus</L>, who attacks on the river path at Murkwater. A dagger that throws blood.</P>
        <P i={10282}><b>Bloodhound’s Fang:</b> from <L at="tools/items?q=bloodhound%E2%80%99s%20fang">the hunter in the Forlorn Hound Evergaol</L>. A big curved sword that lasts to the end of the game. You need 18 Strength and 17 Dexterity.</P>
      </Pts> },
      { id: 'later', icon: 'missables', title: 'What can wait', body: <Pts>
        <P i="skull"><b>The east:</b> past the red sky everything kills you in one hit. Come back near level 60.</P>
        <P i="chest"><b>Chests you didn’t expect:</b> a few throw you to a far place. Walk out of that place and you can travel again.</P>
        <P i={162}><b>The perfect build:</b> put your first levels into Vigor and what your weapon asks for. You can change it all later.</P>
      </Pts> },
      { id: 'quick', icon: 'hidden-rules', title: 'Quick questions', body: <Pts>
        <P i="hold"><b>Can I pause?</b> There is no button for it, but there is a trick. Open Equipment, press the Help button (touchpad or View) and pick Menu Explanation. Everything stops while it is open, as long as you play alone. It takes a few presses, so do it before a fight and not in the middle of one.</P>
        <P i="tower"><b>Is there an easy mode?</b> No. Levels, a better weapon, spirits and a friend are the easy mode. Stuck on a boss? Go somewhere else and come back stronger.</P>
        <P i="church"><b>How long is it?</b> About 50 to 70 hours for the story, and 100 or more to see it all. The expansion adds about 20 to 30.</P>
        <P i="larval"><b>Can I change my levels later?</b> Yes, after you beat Rennala, for <L at="guides/levels#again">one Larval Tear each time</L>. The highest level there is: 713.</P>
        <P i="grace"><b>Can I change how I look?</b> Yes, for free and as often as you like. Once Melina takes you to Roundtable Hold, use the mirror in the room next to the blacksmith.</P>
        <P i="co-op"><b>Can I play with a friend on another machine?</b> Only inside one family: PlayStation with PlayStation, Xbox with Xbox, PC with PC. <L at="guides/co-op">How co-op works</L>.</P>
        <P i="save-check"><b>Can I take my save with me?</b> From PS4 to PS5, but not back. Between Xbox One and Xbox Series, both ways. You can have ten characters.</P>
      </Pts> },
    ]}
    sources={[['GameSpot: what to do first', 'https://gamespot.com/articles/what-to-do-first-in-elden-ring-best-route-weapons-and-important-map-locations/1100-6501034/'], ['Gamer Guides: the first things to do', 'https://www.gamerguides.com/elden-ring/guide/limgrave/getting-started/essential-things-to-do-first'], ['Gamer Tag Mythras: early route', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-early-game-route'], ['GameSpot: tips for beginners', 'https://gamespot.com/articles/elden-ring-tips-for-beginners-learning-the-ways-of-the-lands-between/1100-6500838/'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'], ['PC Gamer: the pause trick', 'https://www.pcgamer.com/uk/theres-an-easy-way-to-pause-elden-ring-without-mods/'], ['Destructoid: the pause trick', 'https://www.destructoid.com/elden-ring-how-to-pause-the-game-menu-trick-method/'], ['Shacknews: the pause trick', 'https://shacknews.com/article/129209/how-to-pause-elden-ring'], ['GamesRadar: how long it is', 'https://www.gamesradar.com/elden-ring-how-long-to-beat'], ['Sportskeeda: how long it is', 'https://www.sportskeeda.com/esports/how-long-does-it-take-to-beat-elden-ring'], ['VideoGamer: how long the expansion is', 'https://www.videogamer.com/guides/elden-ring-shadow-of-the-erdtree-how-long'], ['Windows Central: change your looks', 'https://www.windowscentral.com/elden-ring-how-change-your-characters-appearance'], ['Destructoid: change your looks', 'https://www.destructoid.com/elden-ring-how-to-change-character-look-mid-run/'], ['Windows Central: who plays with whom', 'https://windowscentral.com/does-elden-ring-have-crossplay'], ['Siliconera: moving your save', 'https://www.siliconera.com/elden-ring-cross-save-and-framerate-details-revealed/'], ['Dot Esports: how many characters', 'https://dotesports.com/general/news/can-you-have-multiple-save-slots-in-elden-ring'], ['Screen Rant: the highest level', 'https://screenrant.com/elden-ring-max-level-cap-guide'], ['Pure Xbox: no difficulty options', 'https://www.purexbox.com/news/2021/06/elden_ring_will_be_easier_than_other_souls_games_but_has_no_difficulty_options']]} />
);
