import type { ReactNode } from 'react';
import { EldGuide, L, P, Pts } from './bits';

const ALL: readonly (readonly [string, ReactNode, string, string])[] = [
  ['Blood loss', 'A burst: 15% of all health, plus a bit. Bosses take less, but it is still the best one against big health bars.', 'Robustness (Endurance)', 'Stanching Boluses'],
  ['Frostbite', 'A burst of 10%, plus a bit. For 30 seconds everything hurts more and stamina comes back slower. Fire ends it, and then you can do it again.', 'Robustness (Endurance)', 'Thawfrost Boluses'],
  ['Scarlet rot', 'Health runs down for 90 seconds, much faster than poison. Hit, then only stay alive.', 'Immunity (Vigor)', 'Preserving Boluses'],
  ['Poison', 'The same, but slow. Good early, weak later.', 'Immunity (Vigor)', 'Neutralizing Boluses'],
  ['Sleep', 'Most enemies fall asleep, and your next hit is a big one. Strong ones only stumble.', 'Focus (Mind)', 'Stimulating Boluses'],
  ['Madness', 'Takes 15% of health and some FP. It works only on you and on people who fight like you.', 'Focus (Mind)', 'Clarifying Boluses'],
  ['Death blight', 'You die at once, however much health you have.', 'Vitality (Arcane)', 'Rejuvenating Boluses'],
];
export const StatusEffects = () => (
  <EldGuide slug="status-effects" next={['flasks', 'levels', 'spirit-ashes']} calm
    intro="Seven bars that fill up quietly. When one is full, it happens all at once."
    lead={<p><b>In short:</b> bleed and frost are the best two to use. Rot is the one to be scared of. And the cure for each is a small ball you can make yourself.</p>}
    parts={[
      { id: 'all', icon: 'status', title: 'What each one does', body: <table className="eld-status"><thead><tr><th scope="col">Name</th><th scope="col">When the bar is full</th><th scope="col">What slows it</th><th scope="col">The cure</th></tr></thead><tbody>{ALL.map(r => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>)}</tbody></table> },
      { id: 'use', icon: 68, title: 'How to use them', body: <Pts>
        <P i={10362}><b>Fast weapons fill bars faster.</b> Two quick swords that bleed beat one big one.</P>
        <P i={10324}><b>Arcane helps</b> if the weapon grows with Arcane. That is why the Blood upgrade and Arcane belong together.</P>
        <P i={71}><b>Mix two.</b> A blade with bleed and a cold skill, or frost first and then fire to start again.</P>
        <P i="skull"><b>Check the boss first.</b> Many of them have one bar that never fills. The <L at="tools/bosses">Bosses page</L> says it for all 207.</P>
        <P i={84}><b>Hit before they see you</b> and the bar fills 20% more.</P>
      </Pts> },
      { id: 'against', icon: 47, title: 'When it is on you', body: <Pts>
        <P i={18181}>The small bar in the middle of your screen is your warning. While it grows, get away. It goes down again by itself.</P>
        <P i={47}>Carry three Preserving Boluses in Caelid, the Lake of Rot and the Haligtree.</P>
        <P i={6303}>The incantation Flame, Cleanse Me heals poison and rot for a little FP. It needs only 12 Faith, so nearly every build can use it.</P>
        <P i={18180}>In a rot lake or a poison swamp, Torrent is your best cure. Where you can’t ride, wear one of the <L at="tools/items?q=immunity">charms against it</L>.</P>
      </Pts> },
      { id: 'best', icon: 10320, title: 'Easy weapons for each', body: <><Pts>
        <P i={10320}><b>Bleed:</b> Uchigatana, then two of them. Later <L at="tools/items?q=rivers%20of%20blood">Rivers of Blood</L>.</P>
        <P i={8400}><b>Frost:</b> the skill Hoarfrost Stomp from <L at="tools/items?q=hoarfrost">an invisible beetle in Liurnia</L>, on almost any weapon.</P>
        <P i={10164}><b>Rot:</b> <L at="tools/items?q=antspur">Antspur Rapier</L>. A few hits, then keep your distance.</P>
        <P i={10058}><b>Sleep:</b> <L at="tools/items?q=sword%20of%20st">Sword of St. Trina</L>. Made for the <L at="tools/bosses#godskin-duo">Godskin Duo</L>.</P>
      </Pts><p>Whole setups with these are on the <L at="tools/builds">builds page</L>.</p></> },
    ]}
    sources={[['Elden Ring Wiki: status effects', 'https://eldenring.wiki.gg/wiki/Status_Effects'], ['Fextralife: status effects', 'https://eldenring.wiki.fextralife.com/Status+Effect'], ['Gamer Tag Mythras: status effects', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-status-effects-guide'], ['Game8: status effects', 'https://game8.co/games/Elden-Ring/archives/351969']]} />
);
