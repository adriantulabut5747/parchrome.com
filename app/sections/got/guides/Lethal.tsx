import { Tips } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function Lethal() {
  return (
    <GotGuide title="Lethal difficulty" art={ART('kurosawa')} sources={[15, 69, 11, 28, 29, 4]}
      intro="What Lethal really changes, and how to win when two hits end you."
      lead={<p><b>In short:</b> on Lethal, your sword kills faster too. Enemies hit harder, attack more and spot you sooner, and the parry and dodge windows are tighter. Their health stays the same.</p>}
      parts={[
        { id: 'what', title: 'What changes', body: <>
          <p>Lethal came in update 1.05 in July 2020. Sucker Punch’s own notes list these changes:</p>
          <ul><li>Enemies hit much harder.</li><li>Your katana does too.</li><li>Enemies attack more often and see you sooner.</li><li>The windows to parry and dodge are shorter.</li></ul>
          <p>No difficulty raises enemy health. In practice, a combo ends you, and most enemies fall in one or two cuts. You can switch Lethal on or off any time in the options.</p>
        </> },
        { id: 'win', title: 'How to win', body: <><Fig k="autumn" /><Tips tips={[
          ['Deflect Arrows first', 'Arrows are the deadliest thing on Lethal. Get the technique that knocks them aside.'],
          ['Fill your Resolve', 'Do the bamboo strikes. More Resolve means more heals.'],
          ['Keep one heal back', 'Spend Resolve on attacks freely, but never your last heal.'],
          ['Dodge if parrying is hard', 'The Evasion techniques, the dodging slash and the roll, are a fine plan B.'],
          ['Thin the camp first', 'Assassinate, use the bow, and start fights on your terms.'],
          ['Use the Standoff', 'It kills before the fight even starts.'],
        ]} /></> },
        { id: 'gear', title: 'Armor and charms', body: <p>No two guides name one best set. The ones that keep you alive are the safest: Gosaku’s heals you on stagger kills, and Samurai Clan Armor takes less damage. The Charm of Amaterasu, which heals you on every kill, is a strong pick. Our <Go href="tools/armor">armor page</Go> has the full list.</p> },
      ]} />
  );
}
