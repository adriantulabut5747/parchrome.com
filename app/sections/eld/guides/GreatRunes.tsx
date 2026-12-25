import type { ReactNode } from 'react';
import { At, EldGuide, L, P, Pts, Way } from './bits';

const RUNES: readonly (readonly [string, string, ReactNode, ReactNode])[] = [
  ['Godrick', 'rgodrick-s-great-rune', <>+5 to every stat. The best one while your level is low.</>, <>Limgrave. Take the bridge behind Stormveil and the portal on it.</>],
  ['Radahn', 'rradahn-s-great-rune', <>15% more health, FP and stamina.</>, <>Caelid. You climb the outside of the tower.</>],
  ['Morgott', 'rmorgott-s-great-rune', <>25% more health. The best one for most people.</>, <>East Altus, on the way to the Grand Lift of Rold.</>],
  ['Rykard', 'rrykard-s-great-rune', <>Health back for every enemy you kill.</>, <>West Altus, through the Sealed Tunnel under the capital’s outer wall.</>],
  ['Mohg', 'rmohg-s-great-rune', <>A blessing for spirits and helpers you call.</>, <>The same tower as Morgott’s.</>],
  ['Malenia', 'rmalenia-s-great-rune', <>Win back lost health by hitting right after. Red flasks heal less.</>, <>The Isolated Divine Tower. A chest at the top of a ruined tower on the west side of the Weeping Peninsula throws you to a roof in the capital. Sneak left past the sleeping golem there, and take the portal.</>],
];
export const GreatRunes = () => (
  <EldGuide slug="great-runes" next={['levels', 'godrick', 'new-game-plus']} calm
    intro="You carry a big power and may not even have switched it on."
    lead={<p><b>In short:</b> beat a lord, light the rune at the top of a tower, put it on at a grace, then use a Rune Arc. It works until you die.</p>}
    parts={[
      { id: 'how', icon: 'tower', title: 'Switch it on, in four steps', body: <ol>
        <li>Beat a boss who has one. You get the rune, but it sleeps.</li>
        <li>Carry it to its Divine Tower, ride to the top and touch the two big fingers.</li>
        <li>Rest at any grace and pick Great Runes. You can wear one.</li>
        <li>Use a Rune Arc from your bag. A small mark beside your health bar shows that it is on.</li>
      </ol> },
      { id: 'all', icon: 3078, title: 'What each one gives', body: <><Way n="towers" name="The Divine Towers" pin="rgodrick-s-great-rune" tall /><table><thead><tr><th scope="col">Rune</th><th scope="col">While it is on</th><th scope="col">Its tower</th></tr></thead><tbody>{RUNES.map(([n, pin, what, where]) => <tr key={n}><td><At pin={pin}>{n}</At></td><td>{what}</td><td>{where}</td></tr>)}</tbody></table><p>There is a seventh. <At pin="rgreat-rune-of-the-unborn">Rennala’s</At> needs no tower and no arc: with it she can reset your levels for a Larval Tear. The puzzles in the towers are on the <L at="tools/puzzles">puzzles page</L>.</p></> },
      { id: 'arcs', icon: 'arc', title: 'Where to get Rune Arcs', body: <Pts>
        <P i={5}><b>Help other players.</b> Beat a boss in someone else’s world and you often get one. <L at="guides/co-op">How to join</L>.</P>
        <P i="animal"><b>Rats.</b> The ones in Stormveil and in the graves drop them now and then.</P>
        <P i="bell"><b>Shops.</b> A few merchants sell some for 4,000 runes each.</P>
        <P i="arc"><b>The ground.</b> Many just lie there. Read what you pick up.</P>
      </Pts> },
      { id: 'when', icon: 'skull', title: 'When to use one', body: <p>Not for exploring. Keep them for the boss you have already learned, on the try you mean to win. Without a Great Rune on, an arc only gives you a little more health, so check first.</p> },
      { id: 'ng', icon: 821, title: 'They don’t come with you', body: <p>In New Game Plus the Great Runes are gone, and you win them again. The arcs stay. <L at="guides/new-game-plus">What else you keep</L>.</p> },
    ]}
    sources={[['RPG Site: Great Runes', 'https://www.rpgsite.net/feature/12451-elden-ring-great-runes-rune-arc-how-to-equip-a-great-rune-to-power-up'], ['PC Gamer: Great Runes and arcs', 'https://www.pcgamer.com/how-to-use-elden-ring-great-rune-arc'], ['PC Gamer: the Isolated Divine Tower', 'https://www.pcgamer.com/elden-ring-isolated-divine-tower'], ['Elden Ring Wiki: Great Runes', 'https://eldenring.wiki.gg/wiki/Great_Runes'], ['Push Square: New Game Plus', 'https://pushsquare.com/guides/elden-ring-new-gameplus-what-carries-over-and-how-to-start-new-gameplus']]} />
);
