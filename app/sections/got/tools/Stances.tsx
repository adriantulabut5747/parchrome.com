// Stances: tap the enemy in front of you and see the stance that breaks it, with your own buttons to switch.
import { useState } from 'react';
import { Btn, Controls, Section, Seg } from '~/sections/aaa';
import { ART, GotPage, Ico, sources } from '../core';
import SRC from '../data/sources.json';

type Foe = 'sword' | 'shield' | 'spear' | 'brute';
const STANCES = [
  { foe: 'sword' as Foe, enemy: 'Swordsman', name: 'Stone', ps: 'R2+cross', pc: '1', unlock: 'You have it from the start.',
    breaks: 'Swordsmen, the most common enemy. Its heavy attacks cut through a sword guard and break their stance fast.',
    moves: [['Swordbreaker', 'Three heavy attacks in a row: two cuts and a rising slash.'], ['Piercing Strike', 'Hold the heavy attack for a thrust that hits staggered enemies very hard.']] },
  { foe: 'shield' as Foe, enemy: 'Shieldman', name: 'Water', ps: 'R2+circle', pc: '2', unlock: 'Learn it from Mongol leaders: 3 points.',
    breaks: 'Shieldmen. A quick flurry of strikes knocks the shield aside so you can hit what is behind it.',
    moves: [['Shieldbreaker', 'Three heavy attacks in a row that batter the shield.'], ['Flurry Strike', 'Hold the heavy attack, then tap it twice for fast strikes that break a shield.']] },
  { foe: 'spear' as Foe, enemy: 'Spearman', name: 'Wind', ps: 'R2+triangle', pc: '3', unlock: 'More leaders: 8 points in all.',
    breaks: 'Spearmen. Leaping strikes and a low kick get past the long reach of a spear.',
    moves: [['Spearbreaker', 'Three heavy attacks: leaping strikes that end in a kick.'], ['Typhoon Kick', 'Hold the heavy attack for a low kick that knocks them back and breaks their guard.']] },
  { foe: 'brute' as Foe, enemy: 'Brute', name: 'Moon', ps: 'R2+square', pc: '4', unlock: 'The last one, from still more leaders.',
    breaks: 'Brutes, the big ones with heavy weapons. Kicks and a spinning slam knock them off balance.',
    moves: [['Heavy Strike', 'Three heavy attacks: two kicks and a slam from above.'], ['Spinning Strike', 'Hold the heavy attack for a wide spin that staggers a group.']] },
];

/** The enemy's weapon, drawn by us. */
const WEAPON: Record<Foe, string> = {
  sword: 'M5 19 17 7l1.5-3.5L22 2l-1.5 3.5L17 7M5 19l-2 2M4 15l5 5',
  shield: 'M12 3 4.5 6v6c0 4.5 3.2 7.6 7.5 9 4.3-1.4 7.5-4.5 7.5-9V6zM12 3v18M4.5 11.5h15',
  spear: 'M4 20 16 8M16 8l1-4.5L21 3l-.5 4L16 8M6.5 15.5l2 2',
  brute: 'M4 20l9-9M11 6.5l6.5 6.5 3-3L14 3.5zM8.5 9l6.5 6.5',
};
const PLURAL: Record<Foe, string> = { sword: 'swordsmen', shield: 'shieldmen', spear: 'spearmen', brute: 'brutes' };

export function Stances() {
  const [foe, setFoe] = useState<Foe>('sword'), s = STANCES.find(x => x.foe === foe)!;
  return (
    <GotPage title="Stances" art={ART('autumn')} intro="Stone, Water, Wind and Moon: which enemy each one breaks, and your buttons to switch in a blink." sources={sources(SRC.stances)}>
      <Section id="pick" title="Who is in front of you?" sub="Tap the enemy. The stance that breaks it comes up with your buttons.">
        <Seg label="Enemy" className="got-seg-i" items={STANCES.map(x => [x.foe, <><Ico d={WEAPON[x.foe]} />{x.enemy}</>] as const)} value={foe} pick={setFoe} />
        <article className="aa-box got-stance" aria-live="polite">
          <header><small>Use</small><h3>{s.name} stance</h3><Btn ps={s.ps} pc={s.pc} /></header>
          <p>{s.breaks}</p>
          <dl>{s.moves.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}<div><dt>How to get it</dt><dd>{s.unlock}</dd></div></dl>
        </article>
      </Section>
      <Section id="switch" title="Switch fast" sub="Switching is free and instant, even in the middle of a combo.">
        <Controls rows={STANCES.map(x => [`${x.name}, against ${PLURAL[x.foe]}`, x.ps, x.pc] as const)} />
        <p className="aa-note got-gap">Keyboard: the number keys pick a stance straight away, and T opens the stance wheel. These are the usual keys on PC; every key can be changed in Options, Controls. With an Xbox controller on PC, hold the right trigger and press the face button in the same place as on a PlayStation pad.</p>
      </Section>
      <Section id="unlock" title="How to learn them" sub="Water, Wind and Moon come from Mongol leaders, in that order.">
        <ul className="aa-tips got-rules">
          <li className="aa-box"><b>Watch, then kill</b><p>A leader practising sword swings in a camp gives a point when you watch him unseen, and another when you kill him. One leader can give two.</p></li>
          <li className="aa-box"><b>Stay in the grass</b><p>Leaders stand in the middle of camps. Watch from tall grass, and you keep both points.</p></li>
          <li className="aa-box"><b>Ghost Stance is apart</b><p>It comes from the story in Act 2. When its meter is full, <Btn ps="L3+R3" pc="Shown_in_game" /> turns your next few strikes into instant kills.</p></li>
        </ul>
      </Section>
    </GotPage>
  );
}
