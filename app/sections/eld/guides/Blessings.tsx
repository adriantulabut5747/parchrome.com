// Scadutree Blessings: your level from your ticks, how to get into the expansion, what each area asks for, and every fragment and spirit ash with its map.
import { withBase } from '~/shell/paths';
import { Page, Section, Steps, useTicks } from '~/sections/aaa';
import { SHADOW } from '../areaList';
import { mapPin, Pic } from '../bits';
import { blessing } from '../count';
import { ELD } from '../data';
import { Item, kindOf, PinRows, worth } from '../pinRows';
import { At, L } from './bits';

const SOURCES = [['PC Gamer: how to start the expansion', 'https://pcgamer.com/games/rpg/elden-ring-how-to-start-shadow-of-the-erdtree-dlc'], ['Windows Central: Mohg', 'https://www.windowscentral.com/elden-ring-how-beat-mohg-lord-blood'], ['Elden Ring Wiki: Mohg’s Shackle', 'https://eldenring.wiki.gg/wiki/Mohg%27s_Shackle'], ['Game8: Scadutree Blessing', 'https://game8.co/games/Elden-Ring/archives/458513'], ['Prima Games: levels for each boss', 'https://primagames.com/gaming/all-elden-ring-shadow-of-the-erdtree-recommended-level-guide-bosses-and-locations'], ['GamesRadar: tips', 'https://gamesradar.com/games/action-rpg/shadow-of-the-erdtree-tips'], ['PC Gamer: tips', 'https://www.pcgamer.com/elden-ring-shadow-of-the-erdtree-tips']] as const;
const rows = (kind: string, two: string) => kindOf(kind).map(p => ({ id: p.id, name: p.name.replace(/^[^:]+: /, ''), sub: p.also, what: p.how, note: worth(p) > 1 && two, n: worth(p) }));
const FRAGS = rows('frag', 'Two fragments'), ASHES = rows('ash', 'Two ashes');
function Now() {
  const t = useTicks(), sum = (l: typeof FRAGS) => l.reduce((n, p) => n + (t.has(p.id) ? p.n : 0), 0), have = sum(FRAGS), ash = sum(ASHES), [level, more] = blessing(have);
  return (
    <div className="aa-box eld-tally">
      <div><Pic i={3816} size={56} /><p><b>Blessing {level} of 20</b><span>{have} of 50 fragments. {more ? `${more} more for the next level` : 'You have them all'}</span><i aria-hidden="true"><u style={{ transform: `scaleX(${level / 20})` }} /></i></p></div>
      <div><Pic i={3817} size={56} /><p><b>{ash} of 25 spirit ashes</b><span>For your spirits and your horse, up to level 10</span><i aria-hidden="true"><u style={{ transform: `scaleX(${ash / 25})` }} /></i></p></div>
    </div>
  );
}
export const Blessings = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="DLC blessings" art="/aaa/elden-ring/photos/castle.webp" noButtons intro="In the Land of Shadow your level hardly counts. Your blessing does. Tick the fragments you have and see how far they take you." sources={SOURCES}>
    <Section id="mine" title="Where you are now" sub="Counted from your ticks below, on the map, or from the save check. To use fragments, rest at a grace in the Land of Shadow and pick Shadow Realm Blessing.">
      <Now />
      <p className="aa-note eld-foot">Level 1 costs one fragment, levels 2 to 9 cost two each, and the rest three each. There are exactly 50, so level 20 takes every single one. Back in the main game the blessing does nothing.</p>
    </Section>
    <Section id="areas" title="How many for each area" sub="In the order most players go. You can win with fewer, it just hurts more. Stuck on a boss? Look here first.">
      <ol className="eld-lands">{SHADOW.map(a => <li key={a.id} className="aa-box"><a href={withBase(mapPin(a.g))}><img src={withBase(`/aaa/elden-ring/g/${a.g}.webp`)} alt="" loading="lazy" decoding="async" /><b>{a.n}</b><strong>{a.bless}</strong></a></li>)}</ol>
    </Section>
    <Section id="open" title="How to get into the expansion" sub="You need Shadow of the Erdtree and two bosses. You don’t have to finish the game first.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Beat Starscourge Radahn', <>He waits in Redmane Castle, in Caelid. <L at="tools/bosses#radahn">How to beat him</L></>],
        ['Get to Mohgwyn Palace', <>Quickest with <L at="tools/quests#varre">Varré’s quest</L>. <L at="tools/puzzles#mohgwyn">The other way</L> is a portal in the Consecrated Snowfield.</>],
        ['Beat Mohg, Lord of Blood', <>Bring the Purifying Crystal Tear against his curse. <L at="tools/bosses#mohg">How to beat him</L></>],
        ['Touch the arm', <>It hangs out of the cocoon behind him. You wake up in the <At pin="g76800">Gravesite Plain</At>, and you can go back to the main game whenever you like.</>],
      ]} /></div>
    </Section>
    <Section id="find" title="Where fragments hide">
      <ul className="eld-cards">
        <li className="aa-box"><Item i="fragment" name="At golden crosses">Twelve of the crosses have one right next to them. See a new cross? Ride there first.</Item></li>
        <li className="aa-box"><Item i="stake" name="At statues without a head">In churches, and in the middle of big camps.</Item></li>
        <li className="aa-box"><Item i="pot" name="On shiny shadows with a pot">Five of them carry one on their head. They run away, so hit fast.</Item></li>
        <li className="aa-box"><Item i="animal" name="In hippos">Four that sleep in ponds, and the golden one at the gate of Shadow Keep, who gives two.</Item></li>
        <li className="aa-box"><Item i="erdtree" name="Five side by side">In front of the <At pin="f2049497500">Scadutree Chalice</At>, behind Shadow Keep.</Item></li>
        <li className="aa-box"><Item i="church" name="The easy start">The crosses and churches of Gravesite Plain and Scadu Altus. Ten fragments there need no boss, and that is already level 5.</Item></li>
      </ul>
    </Section>
    <Section id="fragments" title="All 50 Scadutree Fragments" sub="On 46 places, because four of them give two."><PinRows list={FRAGS} what="places, by name or area" tick="Found" /></Section>
    <Section id="spirit" title="All 25 Revered Spirit Ashes" sub="They make your spirits and Torrent stronger, in the Land of Shadow only. If you don’t call spirits, your horse still thanks you."><PinRows list={ASHES} what="places, by name or area" tick="Found" /></Section>
  </Page>
);
