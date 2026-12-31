// Level Calculator: the sums first (runes, weight), then where to stop each stat, a plan, and where the runes come from.
import { withBase } from '~/shell/paths';
import { Page, Section, Steps } from '~/sections/aaa';
import { srcOf } from '~/sections/ac/Rows';
import { BOSSES } from '../bossList';
import { ELD } from '../data';
import { photoOf } from '../fightPics';
import { RuneCount, Weight } from '../Mine';
import { Item, Runs } from '../pinRows';
import { At, L } from './bits';

const SOURCES = [['PC Gamer: rune farms', 'https://www.pcgamer.com/uk/elden-ring-rune-farm-guide/'], ['Push Square: where to farm runes', 'https://www.pushsquare.com/guides/elden-ring-best-locations-to-farm-runes-to-level-up-fast'], ['Game8: rune farms', 'https://game8.co/games/Elden-Ring/archives/352143'], ['Windows Central: 10 things to know', 'https://www.windowscentral.com/10-things-every-elden-ring-player-should-know'], ['Push Square: Mohgwyn Palace', 'https://www.pushsquare.com/guides/elden-ring-how-to-reach-mohgwyn-palace'], ['Maxroll: attributes', 'https://maxroll.gg/elden-ring/guides/elden-ring-attributes-guide'], ['VideoGamer: soft caps', 'https://www.videogamer.com/guides/elden-ring-soft-caps'], ['Gamer Tag Mythras: status and health', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-status-effects-guide'], ['Prima Games: soft caps', 'https://primagames.com/gaming/soft-caps-for-each-stat-and-attribute-in-elden-ring'], ['Bandai Namco: advanced stats', 'https://www.bandainamcoent.com/news/elden-ring-introduction-part-2-advanced-stats'], ['Eldenpedia: runes for each level', 'https://eldenring.wiki.gg/wiki/Level'], ['Fextralife: runes for each level', 'https://eldenring.wiki.fextralife.com/Level'], ['Eldenpedia: equip load', 'https://eldenring.wiki.gg/wiki/Equipment_Load'], ['Fextralife: equip load', 'https://eldenring.wiki.fextralife.com/Equip+Load'], ['Game Rant: equip load', 'https://gamerant.com/elden-ring-equip-load-rolling-explained']] as const;
const STATS = [
  ['Vigor', 'Health', '40 is good, 60 is the end', 'From 40 to 41 you already get only half of what the level before gave you.', 18000],
  ['Mind', 'FP, for spells, skills and spirits', '15 to 25 for a fighter', '50 to 60 if you cast.', 384],
  ['Endurance', 'Stamina and how much you can carry', '15 to 30 for most people', 'More only for heavier armor. Stamina slows down at 50, carry weight at 60.', 'classes'],
  ['Strength', 'Big, slow weapons', '20, 60 and 80', 'Hold the weapon in both hands and it counts one and a half times.', 10120],
  ['Dexterity', 'Fast weapons, and quicker casting', '20, 60 and 80', 'After each of these a level gives less.', 10362],
  ['Intelligence', 'Sorceries, and weapons that hurt with magic', '50, then 80', 'For weapons, the first 20 count the most.', 10089],
  ['Faith', 'Incantations, and weapons that hurt with holy or fire', '50, then 80', 'For weapons, the first 20 count the most.', 10094],
  ['Arcane', 'Faster bleed, better drops, dragon and blood spells', '45 for a bleed weapon', 'Up to 80 for blood and dragon spells.', 10324],
] as const;
const PAY = [['Margit', 'b10000850', '12,000'], ['Godrick', 'b10000800', '20,000'], ['Rennala', 'b14000800', '40,000'], ['Starscourge Radahn', 'b1252380800', '70,000'], ['Morgott', 'b11000800', '120,000'], ['Fire Giant', 'b1052520800', '180,000'], ['Placidusax', 'b13000830', '280,000'], ['Mohg, Lord of Blood', 'b12050800', '420,000'], ['Malenia', 'b15000800', '480,000']] as const;
const boss = (id: string) => photoOf(BOSSES.find(b => b.id === id)!)?.[0] ?? id;

export const Levels = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Level calculator" art="/aaa/elden-ring/photos/rider.webp" noButtons noSpoilers intro="How many runes the next level costs, how heavy you can go, and where each stat stops paying." sources={SOURCES}>
    <Section id="runes" title="How many runes you need" sub="Put in where you are and where you want to be."><RuneCount />
      <p className="aa-note eld-foot">Die twice without picking them up and your runes are gone, so spend them before a boss. Short of runes? <L at="#farm">Where they come fastest</L></p></Section>
    <Section id="weight" title="How heavy you can go" sub="Stay under 70% of your limit and your roll stays good. Over it you roll slow and short, and falls hurt more."><Weight />
      <p className="aa-note eld-foot">The Equipment screen shows the weight of all you have on, weapons too, next to your limit. <L at="tools/items?kind=armor">Every armor set with its weight</L></p></Section>
    <Section id="stats" title="Where to stop each stat" sub="Every stat has a point where one more level gives you much less. Stop there and raise something else.">
      <ul className="eld-cards eld-stops">{STATS.map(([n, what, stop, why, i]) => <li key={n} className="aa-box"><Item i={i} name={n}><em>{what}</em><strong>{stop}</strong>{why}</Item></li>)}</ul></Section>
    <Section id="plan" title="A plan that always works" sub="Vigor first. At 15 you have about 520 health, at 40 about 1,450, and late bosses take big pieces of that with one hit.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Level 1 to 30', 'Vigor to 20 or 25, and exactly what your weapon asks for. Nothing else yet.'],
        ['Level 30 to 60', 'Vigor to 30, then your damage stat to 30 or 40.'],
        ['Level 60 to 100', 'Vigor to 40 before the capital. Then your damage stat to 50 or 60.'],
        ['Level 100 to 150', 'Vigor to 60, and your damage stat to 80. That is a finished build.'],
      ]} /></div>
      <p className="aa-note eld-foot">Upgrade your weapon before you farm. If its plus is lower than <L at="tools/areas#route">the area asks for</L>, find stones first: a stone in a tunnel costs you ten minutes, a level costs more every time.</p></Section>
    <Section id="farm" title="Where runes come fastest" sub="Early, the rolling ball. Later, the ledge at Mohgwyn Palace. Nothing else in the main game comes close."><Runs /></Section>
    <Section id="mohgwyn" title="Get to Mohgwyn early" sub="You don’t have to be strong to stand there. You only need the door.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Get one Great Rune', 'Godrick’s is the easiest.'],
        ['Do Varré’s quest', <>It has three short fights against other players. If you play offline, one fight at the Writheblood Ruins counts instead. <L at="tools/quests#varre">Step by step</L></>],
        ['Use the medal he gives you', 'From your bag, whenever you like. You stand in the palace.'],
      ]} /></div></Section>
    <Section id="more" title="More runes from every kill">
      <ul className="eld-cards">
        <li className="aa-box"><Item i={18120} name="Gold Scarab, 20% more">A talisman from the two Cleanrot Knights in the <At pin="g73120">Abandoned Cave</At> in Caelid. Wear it only while you farm.</Item></li>
        <li className="aa-box"><Item i={62} name="Gold-Pickled Fowl Foot, 30% more">Eat one before a big kill. You craft it with the right cookbook, and Patches sells a few.</Item></li>
        <li className="aa-box"><Item i={157} name="Both count for bosses">Eat the foot before the boss is down, not after.</Item></li>
      </ul></Section>
    <Section id="worth" title="What the big bosses pay" sub="Sometimes the next boss is the better farm. A Remembrance you don’t want gives runes too, but copy it first.">
      <ol className="eld-lands">{PAY.map(([n, id, r]) => <li key={id} className="aa-box"><a href={withBase('/elden-ring/tools/bosses#' + id)}><img src={withBase(srcOf('elden-ring', boss(id)))} alt="" loading="lazy" decoding="async" /><b>{n}</b><strong>{r}</strong></a></li>)}</ol></Section>
    <Section id="again" title="Change it all again" sub="After you beat Rennala, she resets your levels as often as you like.">
      <ul className="eld-cards is-two">
        <li className="aa-box"><Item i="larval" name="One Larval Tear each time"><L at="map?kind=larval">All 27 are on the map</L></Item></li>
        <li className="aa-box"><Item i={3864} name={<At pin="rgreat-rune-of-the-unborn">Raya Lucaria Grand Library</At>}>She waits there. Ready mixes are on <L at="tools/builds">Best Builds</L>.</Item></li>
      </ul></Section>
  </Page>
);
