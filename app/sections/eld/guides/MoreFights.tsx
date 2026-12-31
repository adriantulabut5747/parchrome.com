// Nine more of the big fights on the Bosses page, told like the first eleven.
import { At, BossGuide, Hush, L, P, Pts, TABLES } from './bits';

export const Rennala = () => (
  <BossGuide slug="rennala" boss="b14000800" level="Level 50 to 60, weapon +4 to +6"
    intro="The first half is a puzzle, the second half is a duel."
    lead={<p><b>In short:</b> hit the students that glow gold, once each, until her bubble breaks. In the second half stay close to her and roll to the side of the big spells. Leave your own magic out of it, because she shrugs it off.</p>}
    ready={<Pts>
      <P i={18500}><b>Protect yourself from magic.</b> The Spelldrake Talisman cuts nearly everything she does. A <At pin="b31010800">Runebear in Earthbore Cave</At> drops the first one.</P>
      <P i={12051}><b>Bring a blade, not a staff.</b> Slash and pierce damage work best. If you cast, use Rock Sling, which hits like a stone and not like magic.</P>
      <P i={104}><b>Keep a spirit for the second half.</b> The Lone Wolf Ashes make her stumble again and again.</P>
      <P i="lift"><b>Rest at <At pin="g71401">Debate Parlor</At></b> and use the lift from there. The way back is short.</P>
    </Pts>}
    first={[
      ['Students crawl on the floor, and a few glow gold', 'Hit a glowing one once. The glow moves to another student. Run to that one next.'],
      ['Books, chairs and fire fly at you', 'Keep running. The students are weak and slow, so don’t stop to clear the others.'],
      ['Her bubble breaks and she falls', 'Hit her with everything until she floats up again. Then look for the next glow.'],
    ]}
    second={['Her first bar is empty, the room becomes a lake, and she starts with a huge beam.', [
      ['A long blue beam', 'Run or roll to the side, and get closer while she is busy with it.'],
      ['A big moon floats slowly to you', 'It follows you, so running straight back doesn’t help. Roll to the side when it is right in front of you.'],
      ['Small blades of light hang over her', 'They fly one after the other. Roll sideways, then hit her.'],
      ['A dragon, wolves, a troll or a knight appears', 'They are ghosts and fade after a moment. Get out of their way and don’t fight them.'],
    ]]}
    hit={<p>Right after each spell, at arm’s length. She staggers easily, and heavy or jumping attacks open her for a big free hit.</p>}
    stuck={<ul><li>Stay close. From far away you only see the dangerous spells.</li><li>Keep a little stamina for the roll, even when she looks open.</li><li>Explore the rest of Liurnia first. She waits.</li></ul>}
    prize={<><p>Her Great Rune, 40,000 runes and a Remembrance, for the Carian Regal Scepter or her Full Moon spell.</p><p>She stays in the library. Give her a <L at="tools/what-for?q=Larval%20Tear">Larval Tear</L> and you can spend all your levels again.</p></>}
    sources={[['Game8: Rennala', 'https://game8.co/games/Elden-Ring/archives/369062'], ['Push Square: Rennala', 'https://www.pushsquare.com/guides/elden-ring-how-to-beat-rennala-queen-of-the-full-moon'], ['Windows Central: Rennala', 'https://www.windowscentral.com/elden-ring-how-beat-rennala'], ['Switchblade Gaming: the students', 'https://www.switchbladegaming.com/elden-ring/rennala-boss-guide/'], TABLES]} />
);

export const Rykard = () => (
  <BossGuide slug="rykard" boss="b16000800" level="Level 80 to 100, weapon +15 to +20"
    intro="The weapon for this fight lies on the floor of the room."
    lead={<p><b>In short:</b> pick up the Serpent-Hunter next to the entrance, hold it with two hands and use its skill. Its long blade of light reaches the boss from outside the lava. Save your flasks for the second half.</p>}
    ready={<Pts>
      <P i={10643}><b>Take the Serpent-Hunter.</b> It is a spear on a body just inside the room. Its skill grows a long blade of light, and only against this boss. Upgrade it a few levels with <L at="tools/areas#stones">somber stones</L> and come back.</P>
      <P i={18510}><b>Protect yourself from fire.</b> The Flamedrake Talisman helps in both halves.</P>
      <P i={408}><b>More blue flasks than usual.</b> The skill is your main attack, and it costs FP each time.</P>
      <P i={117}><b>Call a spirit that lasts.</b> While it holds the snake’s eye, you can charge the skill in peace.</P>
    </Pts>}
    first={[
      ['The head pulls back and lunges at you', 'A bite. Roll to the side. If it catches you, it hurts a lot.'],
      ['The head comes down and the whole body turns, with lava everywhere', 'Get far away and wait until it stops.'],
      ['Green spit', 'It leaves pools of poison. Fight somewhere else for a while.'],
      ['The head digs into the ground', 'Run to the side. It throws up everything in front of it.'],
    ]}
    second={['The snake falls, and a face with a sword gets up. You get a moment here to hit it for free.', [
      ['The sword goes up and burning skulls gather', 'The most dangerous attack. Hit the boss with the spear’s skill to stop it, or run along the wall and don’t stand still until the last skull is gone.'],
      ['The sword goes up again, full of fire', 'One very heavy slam. Roll to the side.'],
      ['A cut from above, then a sweep, then a stab', 'Keep rolling to the same side.'],
      ['A jump', 'Lava sprays out where it lands. Stay back, then come in.'],
    ]]}
    hit={<p>The skill again and again whenever the boss isn’t in the middle of an attack. A few in a row make it stumble, and then you walk up and get a big free hit.</p>}
    stuck={<ul><li>Stay off the lava. It takes more health than the bites.</li><li>Upgrade the spear. Each level of it counts here.</li><li>Frost builds up fast, so a frost weapon is a good second choice.</li></ul>}
    prize={<><p>His Great Rune, 130,000 runes and a Remembrance, for the Blasphemous Blade or the Rykard’s Rancor spell. The blade gives back health with every enemy you kill.</p><p>People leave Volcano Manor after this fight. Finish <L at="tools/quests">their quests</L> first.</p></>}
    sources={[['GameSpot: Rykard', 'https://www.gamespot.com/articles/elden-ring-boss-battle-guide-how-to-beat-rykard-lord-of-blasphemy/1100-6501562/'], ['DualShockers: Rykard', 'https://www.dualshockers.com/elden-ring-rykard-boss-fight-guide/'], ['TheGamer: Rykard', 'https://www.thegamer.com/elden-ring-rykard-lord-of-blasphemy-boss-fight-guide/'], ['Gamer Guides: Serpent-Hunter', 'https://gamerguides.com/elden-ring/database/weapons/great-spears/serpent-hunter'], TABLES]} />
);

export const Morgott = () => (
  <BossGuide slug="morgott" boss="b11000800" level="Level 90 to 110, weapon +15 to +20"
    intro="You know him already. This time he brings more weapons."
    lead={<p><b>In short:</b> he fights like Margit, only faster. Wait for the last hit of a string, answer once, and step away. At half health he stops to scream, and that is your best moment.</p>}
    ready={<Pts>
      <P i="grace"><b>Call Melina.</b> Her gold sign lies in front of the fog. She holds him while you hit him from behind.</P>
      <P i={597}><b>Margit’s Shackle works on him too.</b> Up to twice, in the first half. <At pin="n31000701">Patches</At> sells it.</P>
      <P i={18530}><b>Protect yourself from holy damage.</b> The Haligdrake Talisman helps against every golden weapon he makes.</P>
      <P i={68}><b>Bleed works on him,</b> and so do fire and magic.</P>
    </Pts>}
    first={[
      ['A long string with the golden sword', 'Give him room until it ends. Then hit once or twice.'],
      ['He hops back and throws daggers', 'Roll through them. Don’t drink here.'],
      ['He leaps with a huge hammer', 'Late, not early. Roll as he comes down, then hit him.'],
      ['A spear of light, and then a charge', 'Roll to the side. He rests a moment before the charge, and that is time for one hit.'],
      ['You are behind him', 'His tail sweeps round. One hit, then move.'],
    ]}
    second={['At half health he kneels, screams and covers the floor in light.', [
      ['The scream', 'Hit him two or three times, then run. The ground around him bursts.'],
      ['Yellow marks on the floor and swords fall from the sky', 'Leave the marked ground and keep moving.'],
      ['His own sword turns red', 'Fire and blood in one hit, with a blast after it. Run away from it.'],
    ]]}
    hit={<p>After the hammer, after the last hit of a string, and in the scream at half health. Heavy attacks break his stance, and Melina gives you the time for them.</p>}
    stuck={<ul><li>Put your next levels into Vigor. It gives you one more mistake.</li><li>A caster stands at the back while Melina or a spirit holds him, and casts while he calls the swords.</li><li>The capital has seeds and runes you may have run past.</li></ul>}
    prize={<p>His Great Rune, 120,000 runes and a Remembrance, for his Cursed Sword or the Regal Omen Bairn. The way to the snow is open now. <L at="guides/great-runes">Where to light the rune</L>.</p>}
    sources={[['Gamepressure: Morgott', 'https://www.gamepressure.com/elden-ring/morgott-the-omen-king/zaf857'], ['Prima Games: Morgott', 'https://primagames.com/gaming/elden-ring-how-to-beat-morgott-the-omen-king'], ['Game8: Morgott', 'https://game8.co/games/Elden-Ring/archives/369782'], ['GamesRadar: Morgott', 'https://gamesradar.com/elden-ring-morgott-boss-fight-omen-king'], TABLES]} />
);

export const Mohg = () => (
  <BossGuide slug="mohg" boss="b12050800" level="Level 110 to 140, weapon +20 to +24"
    intro="The door to the expansion. One item takes the worst out of it."
    lead={<p><b>In short:</b> at half health he counts to three and drinks your blood. The Purifying Crystal Tear in your Physick takes that damage away. Drink it in the first half, shortly before he gets there.</p>}
    ready={<Pts>
      <P i={427}><b>Get the Purifying Crystal Tear.</b> You win it from Eleonora, who invades you at <At pin="oc-purifying-crystal-tear">the Second Church of Marika</At> in Altus.</P>
      <P i={598}><b>Get Mohg’s Shackle.</b> It holds him to the ground, twice, in the first half only. It lies in the big room full of pipes in the <At pin="g73501">sewers under the capital</At>, next to a giant crayfish.</P>
      <P i={68}><b>He bleeds easily.</b> Rot, poison and frost work as well. Fire does almost nothing.</P>
      <P i={117}><b>A strong spirit.</b> The Mimic Tear or Black Knife Tiche keeps him busy while you heal.</P>
    </Pts>}
    first={[
      ['Slow, wide swings with the trident', 'Roll into them and come out on his side. He is slow, so one or two hits fit in.'],
      ['Blood flies from his hand', 'It burns on the floor. Roll through it once and fight where the floor is clean.'],
      ['A red ring closes around you, and he counts', 'Each count is one of three. Nothing happens yet. You pay at half health.'],
    ]}
    second={['Around half health he counts for the last time: three heavy drains, and he heals himself. The tear stops your damage, not his healing. Then he grows wings.', [
      ['The three drains', 'With the tear, stay close and hit him all the way through. Without it, drink a red flask after each one.'],
      ['He flies up and throws blood', 'Roll once for the flames, and once more when he dives.'],
      ['He charges with fire behind the trident', 'Go to the side. The line he leaves keeps burning.'],
      ['Every swing now leaves fire', 'Pull him to a clean corner of the room and don’t chase.'],
    ]]}
    hit={<p>After each wide swing and after the dive. The three drains are the longest opening of the whole fight, if you drank the tear.</p>}
    stuck={<ul><li>The Physick lasts only a few minutes. Watch his health and drink it at about 60%.</li><li>Heavy jump attacks break his stance while the shackle holds him.</li><li>Close to his palace is the <L at="tools/areas#runes">best place for runes</L>. Ten levels are quick there.</li></ul>}
    prize={<p>His Great Rune, 420,000 runes and a Remembrance, for Mohgwyn’s Sacred Spear or the Bloodboon spell. If Radahn is dead too, touch the arm behind him and <L at="guides/blessings#open">the expansion opens</L>.</p>}
    sources={[['Maxroll: Mohg', 'https://maxroll.gg/elden-ring/guides/how-to-defeat-mohg-lord-of-blood'], ['Windows Central: Mohg', 'https://www.windowscentral.com/elden-ring-how-beat-mohg-lord-blood'], ['GameSkinny: Mohg', 'https://www.gameskinny.com/tips/elden-ring-boss-guide-how-to-beat-mohg/'], ['Elden Ring Wiki: Mohg’s Shackle', 'https://eldenring.wiki.gg/wiki/Mohg%27s_Shackle'], TABLES]} />
);

export const HoarahLoux = () => (
  <BossGuide slug="hoarah-loux" boss="b11050800" level="Level 120 to 150, weapon +24 or better"
    intro="First an axe that shakes the floor, then two bare hands."
    lead={<p><b>In short:</b> jump. Nearly every shake of the floor is easier to jump over than to roll through, and you can hit him on the way down. In the second half forget your shield and watch his hands.</p>}
    ready={<Pts>
      <P i={12051}><b>Magic, fire and slash damage</b> hurt him most. Holy does little.</P>
      <P i={117}><b>Call a spirit at once.</b> He fights alone, and he turns to whoever hits him last.</P>
      <P i={162}><b>Go for Vigor.</b> The grabs of the second half take a huge part of your health.</P>
    </Pts>}
    first={[
      ['He lifts a foot', 'A stomp with a wave. Jump when the foot comes down, and hit him as you land.'],
      ['The axe hits the floor and a crack runs toward you', 'Step to the side. The crack bursts a moment later.'],
      ['Two or three stomps in a row', 'One jump for each. Don’t stop after the first.'],
      ['Wide swings with the axe', 'Roll into him and stay at his back leg.'],
    ]}
    second={['Below half of his health he throws the axe away and fights with his hands.', [
      ['A roar, then a leap', 'Stay away while he roars, because the roar throws you down. Roll as he lands.'],
      ['His right hand goes back', 'A grab. Roll to the side, late. Sometimes he runs and leaps first, and then it comes faster.'],
      ['Both fists go into the ground', 'Jump the wave. Then the floor breaks open in several places, so keep moving.'],
      ['Near the end he shouts with one leg up', 'Two hits on the ground follow. Jump both.'],
    ]]}
    hit={<p>In the air. Jump the stomp and come down with a heavy attack. In the second half hit once after each missed grab, then back out.</p>}
    stuck={<ul><li>Practice only the jump for a few tries. It wins the first half alone.</li><li>Stand behind him. Most grabs reach forward.</li><li>He falls down after a few heavy jump attacks. Then walk up for the big hit.</li></ul>}
    prize={<p>300,000 runes and a Remembrance, for the Axe of Godfrey or his Earthshaker. The last door is behind him. Read <L at="tools/endings">the endings</L> before you go through it.</p>}
    sources={[['Game8: Hoarah Loux', 'https://game8.co/games/Elden-Ring/archives/370955'], ['DualShockers: Godfrey', 'https://www.dualshockers.com/elden-ring-how-to-beat-godfrey-the-first-elden-lord-hoarah-loux/'], ['Game Rant: Godfrey', 'https://gamerant.com/elden-ring-how-to-beat-godfrey-first-elden-lord-hoarah-loux-guide/'], ['Prima Games: Godfrey', 'https://primagames.com/gaming/elden-ring-how-to-beat-godfrey-hoarah-loux'], TABLES]} />
);

export const EldenBeast = () => (
  <BossGuide slug="elden-beast" boss="b19000800" level="Level 120 to 150, weapon +24 or better"
    intro="Two bosses, one after the other, with no rest between them."
    lead={<p><b>In short:</b> leave holy damage at home, it does almost nothing to either of them. Save your flasks for the second one. When that one swims away, call your horse and ride after it.</p>}
    ready={<Pts>
      <P i={18532}><b>Wear holy protection.</b> The Haligdrake Talisman counts more here than in any other fight. The best one of the main game lies in <At pin="it-haligdrake-talisman-2">Mohg’s palace</At>.</P>
      <P i={408}><b>Win the first one cheaply.</b> Go in again if it cost you more than a third of your flasks.</P>
      <P i="pot"><b>Fire, or a big blunt weapon.</b> Fire works on {<Hush>Radagon</Hush>}. Bleed and frost work on the first one and do nothing to the second.</P>
      <P i={117}><b>Call your spirit at the start.</b> If it lives, it comes along into the second fight.</P>
    </Pts>}
    first={[
      ['One slow swing of the hammer', 'Roll into it and hit once.'],
      ['Three slams, one after the other, each with a blast', 'Roll or jump each one on its own. Get in close after the second.'],
      ['A spear of light in the hand', 'Roll to the side as it leaves the hand.'],
      ['Below half health the boss vanishes and comes back next to you', 'Wait for the light on the arm. Count to two, then roll into the attack.'],
    ]}
    second={[<>The floor turns into water, and <Hush>the Elden Beast</Hush> comes up with a full bar.</>, [
      ['A small star rises and showers you with light', 'Sprint in a big curve and don’t stop until it is gone. Rolling runs out before the star does.'],
      ['A golden ring closes around you', 'Jump the first, roll the second, jump the third.'],
      ['It breathes along the floor', 'Run to the side and toward it. Under the belly you are safe.'],
      ['It swims away', 'Call Torrent. You can ride in this half since update 1.12.'],
      ['The sword goes up', 'Get behind it. The sword can’t reach you there.'],
    ]]}
    hit={<p>From behind and at the side, two or three hits each time it stops to cast. The breath is the longest opening.</p>}
    stuck={<ul><li>Give yourself a goal of ten flasks for the second half.</li><li>Stronger armor helps, because there are many small hits.</li><li>Nothing new opens after this, so finish what you still want to do in the world. You can do it later too, as long as you don’t start a new journey.</li></ul>}
    prize={<p>The Elden Remembrance, for Marika’s Hammer or the Sacred Relic Sword. Then you choose <L at="tools/endings">your ending</L> at the statue.</p>}
    sources={[['EIP Gaming: the last boss', 'https://eip.gg/elden-ring/guides/how-to-beat-radagon-and-elden-beast/'], ['Dexerto: the last boss', 'https://www.dexerto.com/elden-ring/elden-ring-radagon-guide-how-to-beat-the-elden-beast-1775869/'], ['Prima Games: the last boss', 'https://primagames.com/gaming/elden-ring-how-to-beat-radagon-and-the-elden-beast'], ['Bandai Namco: update 1.12', 'https://www.bandainamcoent.com/news/elden-ring-patch-notes-version-1-12'], ['TechRadar: your horse in the last fight', 'https://www.techradar.com/gaming/consoles-pc/elden-rings-dlc-patch-lets-you-summon-torrent-for-the-final-boss-fight'], TABLES]} />
);

export const DancingLion = () => (
  <BossGuide slug="dancing-lion" boss="b20000800" level="Scadutree Blessing 3 to 6"
    intro="Most players’ first wall in the expansion. It is loud, but it has a rhythm."
    lead={<p><b>In short:</b> stay in the middle of the room, next to its head or side. When it goes up into the air, get ready, because it comes down with lightning, wind or frost, and that tells you what the next minute looks like.</p>}
    ready={<Pts>
      <P i="fragment"><b>Find a few fragments first.</b> Blessing 3 is a fair start, and more is better. <L at="guides/blessings">Where they are</L>.</P>
      <P i={5}><b>Freyja helps.</b> Talk to her at the Three-Path Cross, and you can call her for this fight. She takes hits well and draws its eye.</P>
      <P i="pot"><b>Fire and pierce damage</b> hurt it most. Bleed and scarlet rot build up fast.</P>
      <P i={45}><b>Thawfrost Boluses</b> bring your frost bar down.</P>
    </Pts>}
    first={[
      ['It rears up over you', 'It bites and holds you, and that can kill in one go. Roll away early.'],
      ['A long string of bites and turns', 'Roll toward it and to the side. Behind the head is the calm spot.'],
      ['It breathes smoke', 'Walk around to the side and hit.'],
      ['It jumps high into the air', 'Wait, then roll as it lands. A blast follows.'],
    ]}
    second={['From about half health on it changes with every jump. The color around it says which one you get, and near the end the three come quickly one after the other.', [
      ['Lightning', 'Sparks run over the floor and strike a moment later. Keep some distance and don’t stand on them.'],
      ['Wind', 'It pushes you around and spins. Stay further out and wait for the spin to end.'],
      ['Frost', 'White mist around it. Stay close at its side, jump the waves on the ground, and eat a Thawfrost Bolus when the bar fills.'],
    ]]}
    hit={<p>After a long string and after each landing. Heavy and jumping attacks break its stance, and then you hit the head for big damage.</p>}
    stuck={<ul><li>Lost it? Take the lock off and look for the tail. The camera is half the fight.</li><li>Stay away from the walls. In a corner you can’t roll.</li><li>You can leave this one. The way on goes through Castle Ensis.</li></ul>}
    prize={<p>90,000 runes, a Remembrance, for the Enraged Divine Beast or the Divine Beast Frost Stomp, and the lion’s head to wear. The grandmother in Belurat has something to say about that head.</p>}
    sources={[['GamesRadar: Dancing Lion', 'https://www.gamesradar.com/games/action/shadow-of-the-erdtree-divine-beast-dancing-lion/'], ['EIP Gaming: Dancing Lion', 'https://eip.gg/elden-ring/guides/divine-beast-dancing-lion-boss-guide/'], ['TheGamer: Dancing Lion', 'https://www.thegamer.com/elden-ring-shadow-of-the-erdtree-divine-beast-dancing-lion-boss-guide/'], ['Gamepressure: Dancing Lion', 'https://www.gamepressure.com/elden-ring/divine-beast-dancing-lion/z11148c'], TABLES]} />
);

export const Rellana = () => (
  <BossGuide slug="rellana" boss="b2048440800" level="Scadutree Blessing 6 to 8"
    intro="She has no pauses in the middle of her strings, only at the end of them."
    lead={<p><b>In short:</b> let her finish. Her strings are long, and the opening comes after the last hit. When two moons rise in the second half, jump three times, once for each wave.</p>}
    ready={<Pts>
      <P i={18500}><b>Protect yourself from magic and fire.</b> She uses both, so a balanced armor is better than one strong talisman.</P>
      <P i={6074}><b>Bring lightning or a spear.</b> Lightning and pierce damage work best, and rot, poison and sleep build up fast.</P>
      <P i={5}><b>Leda and Dryleaf Dane can join you.</b> Their gold signs lie in front of the fog.</P>
      <P i="areas"><b>You can walk around her.</b> The road along the Ellac river leads past the castle.</P>
    </Pts>}
    first={[
      ['Quick cuts with both swords', 'Roll into her and to the left. Wait for the end of the string.'],
      ['She draws a big circle with the sword in front of her chest', 'Small blades of light appear, and she follows them in. Dodge the blades, then her.'],
      ['A blue wave flies from a sideways cut', 'Roll toward her, through it. For a cut from above, roll to the side.'],
      ['Fire on the second sword', 'The reach grows. Take one more step back before you drink.'],
    ]}
    second={['At about half health she crosses her swords. From now on one burns with fire and one with magic.', [
      ['She floats up and two moons appear', 'Three waves: the first moon, the second moon, and her own landing. Jump each one. The last comes later than you think.'],
      ['Fire turns around her', 'Get out, watch the floor, and come back when she stops turning.'],
      ['A huge blue sword', 'First straight down, then sideways through the whole room. Roll to the side, then through.'],
    ]]}
    hit={<p>After the last cut of a string, and right after the three waves. Take one heavy hit, not three light ones. Two good parries open her up, if you dare.</p>}
    stuck={<ul><li>Close in the first half, a few steps back in the second.</li><li>Practice the three jumps with a full bar and nothing else in mind.</li><li>Two more blessing levels change this fight more than ten normal ones.</li></ul>}
    prize={<p>240,000 runes and a Remembrance, for Rellana’s Twin Blades or Rellana’s Twin Moons. The blades are <L at="tools/legendary-weapons#iw-rellanas-twin-blades">one of the best weapons</L> of the expansion.</p>}
    sources={[['PCGamesN: Rellana', 'https://www.pcgamesn.com/elden-ring/rellana-fight'], ['Sportskeeda: Rellana', 'https://www.sportskeeda.com/esports/elden-ring-shadow-erdtree-boss-guide-how-defeat-rellana-twin-moon-knight'], ['Windows Central: Rellana', 'https://www.windowscentral.com/gaming/elden-ring-dlc-how-to-beat-rellana-twin-moon-knight-in-shadow-of-the-erdtree'], ['Destructoid: Rellana', 'https://www.destructoid.com/how-to-beat-rellana-twin-moon-knight-in-elden-ring-shadow-of-the-erdtree/'], TABLES]} />
);

export const Gaius = () => (
  <BossGuide slug="gaius" boss="b2049480800" level="Scadutree Blessing 15 or more"
    intro="He charges the moment you walk in. Be ready before the fog."
    lead={<p><b>In short:</b> survive the first charge with a roll to the left, just before the boar reaches you. Then stay at his side, never in front and never right behind.</p>}
    ready={<Pts>
      <P i="fragment"><b>Fifteen blessing levels.</b> He is made for the end of the expansion, and nobody has to fight him.</P>
      <P i={12000}><b>A strong shield</b> takes a lot out of the first half. In the second a little comes through.</P>
      <P i={104}><b>Call your spirit after the first charge,</b> not before it. The charge would run it over.</P>
      <P i="animal"><b>You can ride here.</b> Torrent helps you get away, and heavy hits on foot help you win.</P>
    </Pts>}
    first={[
      ['He rides at you from far away', 'Wait. Roll to the left at the last moment. Too early and he turns into you.'],
      ['Swings and stabs with the lance', 'They are slow and easy to read. Stay at his side and roll in.'],
      ['The boar throws its head around', 'Less easy to read. Never stand in front of it.'],
      ['You are right behind him', 'The boar kicks. Step to the side, block or dodge it, and hit back.'],
      ['A bolt from the lance, or stones out of the ground', 'Roll sideways. They hurt through a shield.'],
    ]}
    second={['At about half health purple light covers him. The light itself hurts, so step back.', [
      ['He jumps and turns in the air', 'Wait about three seconds, then roll toward him.'],
      ['Purple balls', 'Each one beats three times. The field is big, so walk away from them.'],
      ['The charge again', 'The same roll to the left.'],
    ]]}
    hit={<p>When a string ends, and after a kick you dodged. Jumping heavy attacks break his stance fast, and then he is open for a big hit.</p>}
    stuck={<ul><li>Use five tries only for the first charge. Most deaths happen there.</li><li>Holy, strike and pierce damage hurt him most.</li><li>Leave him for later. The fragments he guards can wait.</li></ul>}
    prize={<p>230,000 runes and a Remembrance, for the Sword Lance or Blades of Stone. Behind him, at the <At pin="f2049497500">Scadutree Chalice</At>, five fragments lie side by side.</p>}
    sources={[['Gamepressure: Gaius', 'https://www.gamepressure.com/elden-ring/commander-gaius/z9114ba'], ['Windows Central: Gaius', 'https://www.windowscentral.com/gaming/elden-ring-dlc-how-to-beat-commander-gaius-in-shadow-of-the-erdtree'], ['GamesRadar: Gaius', 'https://www.gamesradar.com/games/action-rpg/shadow-of-the-erdtree-gaius-commander'], ['Exputer: Gaius', 'https://exputer.com/guides/elden-ring-shadow-of-the-erdtree-commander-gaius/'], TABLES]} />
);
