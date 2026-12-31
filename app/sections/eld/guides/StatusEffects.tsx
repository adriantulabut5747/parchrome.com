// Status effects: each one with its mark, what happens when the bar is full, the weapons that cause it, and the cure.
import { Page, Section } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { at, Hurt } from '../bits';
import { ELD } from '../data';
import { GEAR } from '../gear';
import { Item } from '../pinRows';
import { L } from './bits';

const SOURCES = [['Elden Ring Wiki: status effects', 'https://eldenring.wiki.gg/wiki/Status_Effects'], ['Fextralife: status effects', 'https://eldenring.wiki.fextralife.com/Status+Effect'], ['Gamer Tag Mythras: status effects', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-status-effects-guide'], ['Game8: status effects', 'https://game8.co/games/Elden-Ring/archives/351969']] as const;
/** Name, its mark, what a full bar does, when it is good, what slows it, the cure and its picture, weapons that cause it, and one more way. */
const ALL = [
  ['Blood loss', 'Bleed', 'A burst: 15% of all health, plus a bit. Bosses take less.', 'The best one against big health bars.', 'Robustness, from Endurance', 'Stanching Boluses', 44, ['Uchigatana', 'Morning Star', 'Reduvia', 'Bloodhound’s Fang', 'Rivers of Blood']],
  ['Frostbite', 'Frostbite', 'A burst of 10%, plus a bit. For 30 seconds everything hurts more and stamina comes back slower.', 'Great on everything. Fire ends it, and then you can do it again.', 'Robustness, from Endurance', 'Thawfrost Boluses', 45, ['Icerind Hatchet', 'Zamor Curved Sword', 'Frozen Needle', 'Death’s Poker', 'Dark Moon Greatsword']],
  ['Scarlet rot', 'Scarlet rot', 'Health runs down for 90 seconds, much faster than poison.', 'Hit a few times, then only stay alive. The one to be scared of when it is on you.', 'Immunity, from Vigor', 'Preserving Boluses', 47, ['Antspur Rapier', 'Scorpion’s Stinger', 'Rotten Crystal Sword', 'Rotten Greataxe']],
  ['Poison', 'Poison', 'Health runs down slowly.', 'Good early, weak later.', 'Immunity, from Vigor', 'Neutralizing Boluses', 43, ['Venomous Fang', 'Coil Shield', 'Serpentbone Blade']],
  ['Sleep', 'Sleep', 'Most enemies fall asleep, and your next hit is a big one. Strong ones only stumble.', 'Made for the Godskin Duo.', 'Focus, from Mind', 'Stimulating Boluses', 46, ['Sword of St. Trina', 'Velvet Sword of St. Trina', 'St. Trina’s Torch']],
  ['Madness', 'Madness', 'Takes 15% of health and some FP.', 'It works only on you and on people who fight like you.', 'Focus, from Mind', 'Clarifying Boluses', 49, ['Vyke’s War Spear', 'Madding Hand', 'Nanaya’s Torch']],
  ['Death blight', '', 'You die at once, however much health you have.', 'Look for the gray fog of the big-eyed frogs, and stay out of it.', 'Vitality, from Arcane', 'Rejuvenating Boluses', 950, ['Eclipse Shotel']],
] as const;
const icon = (n: string) => GEAR.find(g => g.n === n)!.i;

export const StatusEffects = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Status effects" art="/aaa/elden-ring/photos/perfumer.webp" noButtons noSpoilers intro="Seven bars that fill up quietly. When one is full, it happens all at once. What each does, which weapons cause it, and the cure." sources={SOURCES}>
    <Section id="all" title="All seven" sub="Bleed and frost are the best two to use. The cure for each is a small ball you can carry.">
      <ul className="eld-effects">{ALL.map(([name, mark, full, use, slow, cure, i, weapons]) => (
        <li key={name} id={name.toLowerCase().replace(' ', '-')} className="aa-box">
          <header>{mark ? <Hurt n={mark} /> : <span className="eld-hurt"><i style={{ background: '#6f6a5c' }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 5 3.5 6.200V20h9v-2.800C18.500 16 20 14 20 11a8 8 0 0 0-8-8zM9 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm6 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fillRule="evenodd" /></svg></i></span>}<h3>{name}</h3></header>
          <p><b>{full}</b> {use}</p>
          <Item i={i} name={cure}>The cure. {slow} slows it down.</Item>
          <h4>{name === 'Death blight' ? 'The weapon with it, in its skill' : 'Weapons that cause it'}</h4>
          <ul>{weapons.map(w => <li key={w}><L at={'tools/items?q=' + encodeURIComponent(w)}><img className="eld-pic" src={withBase(at(icon(w)))} alt="" width="56" height="56" loading="lazy" decoding="async" /><span>{w}</span></L></li>)}</ul>
        </li>))}</ul>
    </Section>
    <Section id="use" title="How to fill a bar faster">
      <ul className="eld-cards">
        <li className="aa-box"><Item i={10362} name="Use fast weapons">Two quick swords that bleed beat one big one.</Item></li>
        <li className="aa-box"><Item i={10324} name="Raise Arcane">If the weapon grows with it. That is why the Blood upgrade and Arcane belong together.</Item></li>
        <li className="aa-box"><Item i={71} name="Mix two">A blade with bleed and a cold skill. Or frost first, then fire to start again.</Item></li>
        <li className="aa-box"><Item i="skull" name="Check the boss first">Many have one bar that never fills. <L at="tools/bosses">Bosses</L> says it for all 207.</Item></li>
        <li className="aa-box"><Item i={84} name="Hit before they see you">The bar then fills 20% more.</Item></li>
        <li className="aa-box"><Item i={8400} name="Put it on any weapon">Hoarfrost Stomp, from <L at="tools/items?q=hoarfrost">an invisible beetle in Liurnia</L>, brings frost to almost every one.</Item></li>
      </ul>
    </Section>
    <Section id="against" title="When it is on you">
      <ul className="eld-cards">
        <li className="aa-box"><Item i={18181} name="Watch the small bar">It grows in the middle of your screen. Get away, and it goes down again by itself.</Item></li>
        <li className="aa-box"><Item i={47} name="Carry three Preserving Boluses">In Caelid, the Lake of Rot and the Haligtree.</Item></li>
        <li className="aa-box"><Item i={6303} name="Learn Flame, Cleanse Me">It heals poison and rot for a little FP, and needs only 12 Faith.</Item></li>
        <li className="aa-box"><Item i={18180} name="Ride through swamps">Torrent keeps you out of it. Where you can’t ride, wear a <L at="tools/items?q=immunity">charm against it</L>.</Item></li>
      </ul>
    </Section>
  </Page>
);
