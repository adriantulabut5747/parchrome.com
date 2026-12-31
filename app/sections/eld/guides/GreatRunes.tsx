// Great Runes: how to switch one on, all seven with the boss and the tower, and where Rune Arcs come from.
import { Page, Section, Steps } from '~/sections/aaa';
import { BOSSES } from '../bossList';
import { ELD } from '../data';
import { photoOf } from '../fightPics';
import { Item, pin, PinRows } from '../pinRows';
import { L } from './bits';

const SOURCES = [['RPG Site: Great Runes', 'https://www.rpgsite.net/feature/12451-elden-ring-great-runes-rune-arc-how-to-equip-a-great-rune-to-power-up'], ['PC Gamer: Great Runes and arcs', 'https://www.pcgamer.com/how-to-use-elden-ring-great-rune-arc'], ['PC Gamer: the Isolated Divine Tower', 'https://www.pcgamer.com/elden-ring-isolated-divine-tower'], ['Elden Ring Wiki: Great Runes', 'https://eldenring.wiki.gg/wiki/Great_Runes'], ['Push Square: New Game Plus', 'https://pushsquare.com/guides/elden-ring-new-gameplus-what-carries-over-and-how-to-start-new-gameplus']] as const;
/** The rune's pin, its boss, his fight on the Bosses page, and the way up. */
const RUNES = [
  ['rgodrick-s-great-rune', 'b10000800', 'godrick', 'Best while your level is low', ['Beat Godrick in Stormveil Castle.', 'Leave the castle at the back and walk to the long bridge.', 'Take the portal on the bridge. It throws you to the tower.']],
  ['rradahn-s-great-rune', 'b1252380800', 'radahn', 'Good for every build', ['Beat Starscourge Radahn at the festival.', 'Ride to the tower in the north of Caelid.', 'Climb it on the outside, over the roots and ledges.']],
  ['rmorgott-s-great-rune', 'b11000800', 'morgott', 'The best one for most people', ['Beat Morgott in the capital.', 'Follow the way to the Grand Lift of Rold. The tower stands beside it.', 'Ride the lift to the top.']],
  ['rrykard-s-great-rune', 'b16000800', 'rykard', 'For long walks through many enemies', ['Beat Rykard under Volcano Manor.', 'Go into the Sealed Tunnel, by the dry moat west of the capital. Hit the wall on your left to get in.', 'The way through the tunnel ends at the tower.']],
  ['rmohg-s-great-rune', 'b12050800', 'mohg', 'Only when you call others', ['Beat Mohg in Mohgwyn Palace.', 'Go to the same tower as for Morgott’s rune.']],
  ['rmalenia-s-great-rune', 'b15000800', 'malenia', 'For fast weapons that hit right back', ['Beat Malenia at the roots of the Haligtree.', 'Go to the ruined tower on the west side of the Weeping Peninsula. The chest at the top throws you to a roof in the capital.', 'Sneak left past the sleeping golem and take the portal.']],
  ['rgreat-rune-of-the-unborn', 'b14000800', 'rennala', 'It works by itself, without an arc', ['Beat Rennala in the academy.', 'Talk to her afterwards. For one Larval Tear she lets you spend all your levels again.']],
] as const;
const LIST = RUNES.map(([id, boss, fight, best, steps]) => ({ id, name: pin(id).name, sub: best, what: pin(id).gets, steps, photo: photoOf(BOSSES.find(b => b.id === boss)!), more: <p className="eld-more"><L at={'tools/bosses#' + fight}>How to beat the boss</L></p> }));

export const GreatRunes = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Great Runes" art="/aaa/elden-ring/photos/grace-menu.webp" noButtons intro="You carry a big power and may not even have switched it on. All seven, what they give, and the tower that lights each one." sources={SOURCES}>
    <Section id="how" title="Switch one on" sub="It works until you die.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Beat a boss who has one', 'You get the rune, but it sleeps.'],
        ['Carry it to its Divine Tower', 'Go to the top and touch the two big fingers.'],
        ['Put it on', 'Rest at any grace and pick Great Runes. You can wear one.'],
        ['Use a Rune Arc', 'It is in your bag. A small mark beside your health bar shows that the rune is on.'],
      ]} /></div>
    </Section>
    <Section id="all" title="All seven" sub="The red mark on each map is where you have to go. Any two of the first six open the way into the capital."><PinRows list={LIST} what="runes" tick="Lit" /></Section>
    <Section id="arcs" title="Where to get Rune Arcs" sub="Keep them for a boss you have already learned, on the try you mean to win. Without a Great Rune on, an arc only gives you a little more health.">
      <ul className="eld-cards">
        <li className="aa-box"><Item i={1} name="Help other players">Beat a boss in someone else’s world and you often get one. <L at="guides/co-op">How to join</L></Item></li>
        <li className="aa-box"><Item i="animal" name="Rats">The ones in Stormveil and in the graves drop them now and then.</Item></li>
        <li className="aa-box"><Item i="bell" name="Shops">A few merchants sell some for 4,000 runes each.</Item></li>
        <li className="aa-box"><Item i={584} name="The ground">Many just lie there. Read what you pick up.</Item></li>
      </ul>
      <p className="aa-note eld-foot">In a new journey the Great Runes are gone and you win them again. The arcs stay. <L at="tools/endings#last">What else you keep</L></p>
    </Section>
  </Page>
);
