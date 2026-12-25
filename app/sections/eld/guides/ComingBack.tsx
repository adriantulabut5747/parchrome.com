import { Controls, Spoiler, VideoAt } from '~/sections/aaa';
import { At, EldGuide, L, P, Pts } from './bits';

export const ComingBack = () => (
  <EldGuide slug="coming-back" buttons next={['missables', 'hidden-mechanics', 'dlc-start']}
    intro="Left your Tarnished at a grace a year ago? Here is what happened, what every button does, and how to find your way again."
    lead={<p><b>In short:</b> open only the parts of the story you played, get your hands back on easy enemies, then rest at a grace and follow the golden light. Your buttons switch at the top of the page.</p>}
    parts={[
      { id: 'story', icon: 'guides', title: 'The story so far', body: <>
        <h3>How it began</h3><p>Queen Marika ruled the Lands Between from the great golden tree. One night, killers with stolen death on their knives murdered her son Godwyn. Marika broke the Elden Ring and vanished. Her children each took a piece, a Great Rune, and fought a war that nobody won. So the Tarnished, thrown out of the land long ago, were called back. You are one of them. Collect the Great Runes, mend the Ring, and become Elden Lord.</p>
        <Spoiler what="From Limgrave to the capital"><h3>From Limgrave to the capital</h3><p>Melina offers you a deal: she turns runes into strength, and you take her to the foot of the tree. Two Great Runes open the capital. You can take them from Godrick in Stormveil, Rennala in the academy, Radahn in Caelid or Rykard in Volcano Manor. In the capital, the last king Morgott guards the throne. You beat him, but thorns close the way into the tree.</p></Spoiler>
        <Spoiler what="From the mountaintops to the end"><h3>From the mountaintops to the end</h3><p>The thorns must burn. You climb the mountaintops, beat the Fire Giant, and at his forge Melina gives herself to the flame. You wake up in Crumbling Farum Azula, a ruin that hangs in the air. Maliketh guards the Rune of Death there, and once he falls, death is back in the world and the capital lies under ash. Gideon and Godfrey, the first Elden Lord, stand in your way. Inside the tree you find Marika, who is also Radagon, and then the Elden Beast. What you do after that is <L at="tools/endings">your ending</L>.</p></Spoiler>
        <Spoiler what="Shadow of the Erdtree"><h3>Shadow of the Erdtree</h3><p>Miquella left his body to reach a land that Marika had hidden. His followers go after him, and you go with them. Messmer, another child of Marika, has been burning the people there on her order. Close to his keep Miquella’s charm breaks, and his followers start to choose sides. Miquella has thrown away everything that made him kind so that he can become a god, with Radahn as his lord. You stop them both at the top of Enir-Ilim.</p></Spoiler>
        <h3>In four minutes, by the makers</h3><p>The official recap goes up to the start of the expansion, so it gives away a lot of the main game.</p>
        <Spoiler what="The official recap video"><VideoAt id="XOtFmJ1mE-I" title="Elden Ring: The Journey So Far" by="Bandai Namco" wide /></Spoiler>
      </> },
      { id: 'buttons', icon: 554, title: 'Your buttons again', body: <>
        <div className="eld-ctrl"><Controls rows={[
          ['Attack', 'R1', 'Left_Mouse'], ['Strong attack, hold to charge', 'R2', 'Shift+Left_Mouse'], ['Block', 'L1', 'Right_Mouse'], ['Skill of your weapon or shield', 'L2', 'Shift+Right_Mouse'],
          ['Roll, or hold to run', 'circle', 'Space'], ['Jump', 'cross', 'F'], ['Crouch', 'L3', 'X'], ['Lock on, or turn the camera', 'R3', 'Q'],
          ['Drink or use the item', 'square', 'R'], ['Next item', 'down', 'Down'], ['Next spell', 'up', 'Up'], ['Change your right hand', 'right', 'Right'], ['Change your left hand', 'left', 'Left'],
          ['Talk, open, pick up', 'triangle', 'E'], ['Hold your right weapon in both hands', 'triangle+R1', 'E+Left_Mouse'], ['Hold your left weapon in both hands', 'triangle+L1', 'E+Right_Mouse'], ['Use a pouch slot', 'triangle+up', 'E+Up'],
          ['Map', 'touchpad', 'G'], ['Menu', 'options', 'Esc'], ['Get off your horse', 'L3', 'X'],
        ]} /></div>
        <p>These are the buttons the game starts with. If you changed them, look in System, Button Settings.</p>
      </> },
      { id: 'hands', icon: 'weapon', title: 'Get your hands back', body: <ol>
        <li><b>Go somewhere easy.</b> Travel to <At pin="g76111">Gatefront</At> and clear the camp. Those soldiers are slow, and they teach you to roll again.</li>
        <li><b>Roll late.</b> You remember it as fast. It isn’t. Wait until the weapon comes down.</li>
        <li><b>Jump and hit hard.</b> A jump with a strong attack knocks most small enemies over.</li>
        <li><b>Beat one boss you know.</b> A small cave with a boss you skipped is perfect.</li>
        <li><b>Still bad?</b> A <L at="tools/what-for?q=Larval%20Tear">Larval Tear</L> gives all your levels back at Rennala, so you can build something you like today.</li>
      </ol> },
      { id: 'pick-up', icon: 'grace', title: 'Where to pick up', body: <Pts>
        <P i="grace"><b>Rest at any grace.</b> The golden light that points away from it shows the main road.</P>
        <P i="save-check"><b>Read your own save.</b> The <L at="tools/save-check">save check</L> shows the bosses, seeds and quests you have done. It works on a PC, and the file stays there.</P>
        <P i="quests"><b>Find people again.</b> The <L at="tools/quests">Quests page</L> has every step with its place. Tick what you remember.</P>
        <P i="tarnished-pack"><b>See what is new.</b> A small paid pack came out in August 2026, and its weapons, armor and looks for Torrent work in old saves. <L at="guides/tarnished-pack">Where each one lies</L>.</P>
        <P i="missables"><b>Before a big step,</b> look at <L at="guides/missables">what you can miss</L>.</P>
      </Pts> },
    ]}
    sources={[['PC Gamer: the story', 'https://www.pcgamer.com/elden-ring-story-lore-explained'], ['Windows Central: the story', 'https://windowscentral.com/elden-ring-lore-overview'], ['GameSpot: becoming Elden Lord', 'https://www.gamespot.com/articles/what-happens-in-elden-ring-the-games-story-part-12-becoming-elden-lord/1100-6504759/'], ['Kotaku: the story of the expansion', 'https://kotaku.com/elden-ring-shadow-of-the-erdtree-s-story-explained-1851566799'], ['Dexerto: Miquella’s plan', 'https://dexerto.com/elden-ring/elden-ring-shadow-of-the-erdtree-ending-explained-miquellas-plan-revealed-2803240'], ['Shacknews: controls', 'https://shacknews.com/article/128968/elden-ring-controls-and-pc-keybindings'], ['VULKK: controls', 'https://vulkk.com/2022/02/26/elden-ring-pc-and-console-controls-guide-and-lists/'], ['Game8: controls', 'https://game8.co/games/Elden-Ring/archives/351883']]} />
);
