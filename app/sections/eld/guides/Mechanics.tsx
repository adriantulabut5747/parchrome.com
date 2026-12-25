import { Btn } from '~/sections/aaa';
import { At, EldGuide, L, P, Pts } from './bits';

export const Mechanics = () => (
  <EldGuide slug="hidden-mechanics" next={['common-mistakes', 'status-effects', 'levels']} buttons calm
    intro="Rules the game follows all the time and never explains."
    lead={<p><b>In short:</b> every enemy has a hidden stance bar. Empty it and you get a free hit from the front. Jump attacks, charged attacks and guard counters empty it fastest.</p>}
    parts={[
      { id: 'stance', icon: 10120, title: 'The hidden stance bar', body: <><p>Small enemies fall over after a few heavy hits. Bosses have 80 to 120 points, and the bar fills up again after a few seconds without a hit. So two heavy hits close together do more than four spread out.</p><Pts>
        <P i={10120}><b>A jump attack</b> with a heavy weapon takes a big piece: <Btn ps="cross R2" pc="F Shift+Left_Mouse" />.</P>
        <P i={10442}><b>A charged strong attack</b> does the same: hold <Btn ps="R2" pc="Shift+Left_Mouse" />.</P>
        <P i={12051}><b>A guard counter</b> is a strong attack right after you block.</P>
      </Pts><p>When you hear the break, walk up to the front and press attack once.</p></> },
      { id: 'weather', icon: 65, title: 'Rain and water', body: <ul>
        <li><b>Rain</b> makes fire about 10% weaker and lightning about 10% stronger.</li>
        <li><b>Standing in water</b> spreads lightning wider, for you and for them.</li>
        <li><b>At night</b> some bosses come out that you never meet by day. The black riders on the roads are the first ones.</li>
      </ul> },
      { id: 'sneak', icon: 84, title: 'They have not seen you yet', body: <ul>
        <li>An enemy that doesn’t know you are there takes more damage from anything, not only from a stab in the back.</li>
        <li>Bleed, frost and the others also build up 20% more from a sneak attack.</li>
        <li>Clearing a whole group gives you a flask charge back.</li>
      </ul> },
      { id: 'torrent', icon: 3900, title: 'Your horse', body: <ul>
        <li>For a moment while you get on, nothing can hurt you.</li>
        <li>Hold your weapon in both hands before you get on, and your swings from the saddle hit harder.</li>
        <li>He jumps twice. A spiritspring, the wind that turns around a stone ring, throws you up a cliff.</li>
        <li>When he dies, one flask charge brings him back.</li>
      </ul> },
      { id: 'small', icon: 'hidden-rules', title: 'Small things that help', body: <Pts>
        <P i={10126}><b>Two hands</b> count your Strength one and a half times. A sword that asks for 30 needs only 20 this way.</P>
        <P i="skull"><b>Big enemies hurt other enemies.</b> Let a troll swing at the soldiers around it.</P>
        <P i={7016}><b>Mash every button</b> when something grabs you. You get out sooner.</P>
        <P i={12000}><b>A parry that is a little late</b> still takes some of the damage away.</P>
        <P i={64}><b>The fire pillars in old graves</b> go down for a while when you hit them, also with an arrow.</P>
        <P i="bell"><b>A person you killed or lost</b> leaves a bell. Give it to the <At pin="n11100700">Twin Maiden Husks</At> and their shop goes on there.</P>
      </Pts> },
      { id: 'copy', icon: 176, title: 'One boss, two rewards', body: <p>A Remembrance trades for one of two things. But a big walking church, or a stone coffin in the expansion, makes a second one. There are <L at="tools/puzzles#zmausoleums">ten places that copy</L>.</p> },
    ]}
    sources={[['Game8: hidden mechanics', 'https://game8.co/games/Elden-Ring/archives/369587'], ['GamesRadar: secrets', 'https://www.gamesradar.com/elden-ring-secrets'], ['Elden Ring Wiki: stance', 'https://eldenring.wiki.gg/wiki/Stance'], ['Elden Ring Wiki: status effects', 'https://eldenring.wiki.gg/wiki/Status_Effects'], ['Bandai Namco: combat guide', 'https://www.bandainamcoent.com/pt_br/news/elden-ring-introduction-part-4-combat-guide'], ['Maxroll: attributes', 'https://maxroll.gg/elden-ring/guides/elden-ring-attributes-guide']]} />
);
