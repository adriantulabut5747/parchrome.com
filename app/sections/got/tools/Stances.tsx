// Stances: each enemy with its picture, the stance that breaks it and your buttons for it.
import type { ReactNode } from 'react';
import { Btn, Section } from '~/sections/aaa';
import { ART, Go, GotPage, sources } from '../core';
import SRC from '../data/sources.json';
import { Rows, type Row } from '../Rows';

const Heavy = () => <Btn ps="triangle" pc="Right_Mouse" />;
const s = (id: string, name: string, stance: string, ps: string, pc: string, sub: string, what: string, three: string, hold: string, skills: string, unlock: string): Row => ({
  id: 'foe-' + id, group: 'The four enemies', name, tag: stance + ' stance', sub, what,
  facts: [['Switch', <Btn ps={ps} pc={pc} />], ['Three times', <><Heavy /> {three}</>], ['Hold', <><Heavy /> {hold}</>], ['Skills', skills], ['You learn it', unlock]],
});
const o = (id: string, name: string, tag: string, what: ReactNode): Row => ({ id: 'foe-' + id, group: 'Everyone else', name, tag, what });

const FOES: readonly Row[] = [
  s('sword', 'Swordsman', 'Stone', 'R2+cross', '1', 'One sword or two. The most common enemy', 'Strong cuts with both hands break the guard of a sword.', 'Swordbreaker: two cuts down, one strong cut up', 'Piercing Strike: a stab that does a lot of damage', 'Puncture and Full Puncture add a second and a third stab. Momentum makes the heavy attack fast.', 'You have it from the start'),
  s('shield', 'Shieldman', 'Water', 'R2+circle', '2', 'Sword and shield. All six Mongol leaders you duel fight like this', 'Fast cuts push the shield away. Arrows only hit the shield.', 'Shieldbreaker: two cuts up, one hard cut down', 'Flurry Strike: hold, then tap twice for three fast cuts', 'Flowing Strikes makes it four cuts, Surging Strikes five. Downpour makes each cut stronger.', 'After 3 leaders'),
  s('spear', 'Spearman', 'Wind', 'R2+triangle', '3', 'A long spear with a wide reach', 'Jumps and kicks get you past the point. Dodge his red stab first.', 'Spearbreaker: two leaps and a kick', 'Typhoon Kick: a low kick that throws him back. Next to a cliff, it kills', 'Spear Defense parries spears for you while you attack. Take it first.', 'After 8 leaders'),
  s('brute', 'Brute', 'Moon', 'R2+square', '4', 'Big, with a heavy weapon, a shield or a hand cannon', 'You can’t stop his swings. Kick him off balance, then cut.', 'Heavy Strike: two kicks and a slam', 'Spinning Strike: a wide spin that hits everyone near you', 'Whirlwind and Tornado add a second and a third spin.', 'After 12 leaders'),
  o('archer', 'Archer', 'Any stance', 'Go for them first. They die in one or two hits up close, and before they shoot they shout a warning. When they draw a sword, use Stone.'),
  o('dog', 'War dog', 'Any stance', <>One or two hits. Its hide pays for bigger quivers and bags. <Go href="tools/items">What hides are for</Go></>),
  o('leader', 'Mongol leader', 'Look at the weapon', 'Better armor than the rest. Before you have Ghost Stance, a stab from behind only hurts him. Throw kunai, then use the stance for his weapon.'),
  o('shaman', 'Shaman', 'Any stance', 'Only on Iki. While he sings, everyone around him hits harder and faster, and is harder to break. Kill him before anyone else: kunai, then a heavy attack.'),
];

export function Stances() {
  return (
    <GotPage noSpoilers title="Stances" art={ART('stances')} checked="2026-12-30" intro="Which stance beats which enemy, and your buttons to switch." sources={sources(SRC.stances)}>
      <Section id="foes" title="Who is in front of you?" sub="Look at the weapon. You can switch in the middle of a fight, and time slows down while you do.">
        <Rows list={FOES} what="enemies" />
        <p className="aa-note got-gap">Keyboard: 1 to 4 pick a stance at once, T opens the wheel. You can change every key in Options, Controls.</p>
      </Section>
      <Section id="unlock" title="How to learn them" sub="Mongol leaders teach you, always in this order: Water, Wind, Moon.">
        <Rows list={[
          { id: 'stance-watch', group: '', name: 'Watch the leader first', sub: 'In every big Mongol camp', what: 'Watching him counts once, and killing him counts again. So one camp can give you two.', steps: ['Sneak into the tall grass near him. He is often training with his sword.', <>Look at him and hold <Btn ps="R2" pc="Shown_in_game" /> until the ring is full.</>, 'Now kill him.', 'When you have enough, the stance opens by itself. Each one then has four skills you pay with technique points.'] },
          { id: 'stance-ghost', group: '', name: 'Ghost Stance', sub: 'Act 2. You get it in the story tale The Ghost of Yarikawa', what: <>Fill its bar by killing without being hit, then press <Btn ps="L3+R3" pc="Shown_in_game" />. Your next hits kill at once.</>, facts: [['Fills with', '7 kills in a row without being hit, or one leader you assassinate'], ['Trophy', 'Haunting Precision: 20 kills with it']] },
        ]} what="ways" />
      </Section>
    </GotPage>
  );
}
