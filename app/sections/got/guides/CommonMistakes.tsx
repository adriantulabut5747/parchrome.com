import { Tips } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function CommonMistakes() {
  return (
    <GotGuide title="Common mistakes" art={ART('grass')} noSpoilers sources={[9, 27, 45, 59, 73, 75, 58, 70]}
      intro="What new players get wrong, and the quick fix for each."
      lead={<p><b>In short:</b> don’t mash, switch stances to match the enemy, watch leaders before you kill them, and choose your horse with care, because you keep it.</p>}
      parts={[
        { id: 'fights', title: 'In fights', body: <Tips tips={[
          ['Mashing the attack button', 'Enemies punish it. Wait, parry or dodge, then counter.'],
          ['Staying in Stone stance', 'From Act 2 on, switch to the stance that breaks the enemy in front of you. Our stances page shows which.'],
          ['Spending every bit of Resolve', 'Keep enough for one heal, always.'],
          ['Saving ghost weapons', 'Kunai and bombs are meant to be thrown. You can buy more.'],
        ]} /> },
        { id: 'growth', title: 'In how you grow', body: <Tips tips={[
          ['Killing leaders without watching first', 'Watch unseen, then kill. Both count toward your next stance.'],
          ['Only playing the story', 'Ally tales and exploring give the gear and health that make later acts easy.'],
          ['Upgrading every armor set', 'Materials run short. Upgrade two or three sets and max the katana and tanto.'],
          ['Wearing one outfit for everything', 'Swap to Ghost Armor for stealth and to the Traveler’s Attire when you explore.'],
          ['Leaving the half bow weak', 'Take it to level III for a faster draw and reload.'],
          ['Skipping hot springs, bamboo and fox dens', 'They give health, Resolve and charms for good.'],
        ]} /> },
        { id: 'horse', title: 'Choosing your horse in a hurry', body: <><Fig k="bamboo" /><p>Early on you pick one of three horses. They all ride the same, so the choice is only how it looks, but you keep that look: no stable changes it later. New Game+ lets you rename it, not recolor it.</p></> },
        { id: 'next', title: 'Where to go next', body: <p>The <Go href="tools/stances">stances page</Go> and the <Go href="tools/armor">armor page</Go> help with the first two lists.</p> },
      ]} />
  );
}
