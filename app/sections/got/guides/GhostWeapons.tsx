import { Tips } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function GhostWeapons() {
  return (
    <GotGuide title="Skills and ghost weapons" art={ART('roof')} sources={[24, 27, 59, 0, 13, 33, 36, 43]}
      intro="Which techniques to unlock first, and what each ghost weapon is good for."
      lead={<p><b>In short:</b> start with the parry techniques, add Safe Landing, then put points into stance stagger. Of the ghost weapons, the kunai and the smoke bomb carry most fights.</p>}
      parts={[
        { id: 'first', title: 'Techniques to take first', body: <Tips tips={[
          ['Perfect Parry', 'A parry at the last moment opens the enemy to a deadly counter.'],
          ['Deflect Arrows', 'Knocks arrows aside while you block.'],
          ['Unyielding Sword and Spear Parry', 'Together with the two above, they cover most attacks in the game.'],
          ['Safe Landing', 'Roll out of a high fall instead of dying from it.'],
          ['Stance stagger', 'Upgrades that break guards faster, like Water’s and Wind’s, pay off in every fight.'],
        ]} /> },
        { id: 'choice', title: 'Two you can take or leave', body: <>
          <p><b>Iron Will</b> lets you get back up from a killing blow with Resolve. Some guides take it early, others say to wait; it helps most on Lethal.</p>
          <p><b>The Evasion techniques</b>, the dodging slash and the roll, are the better path if parrying never feels right.</p>
        </> },
        { id: 'weapons', title: 'The ghost weapons', body: <><Fig k="vista" />
          <p>The kunai comes with an early Legend rank. Four later ranks each open one more. Each costs one technique point once it is open.</p>
          <ul>
            <li><b>Kunai:</b> staggers anyone it hits and finishes a wounded enemy. Most guides rate it the most useful.</li>
            <li><b>Smoke bomb:</b> blinds everyone near you so you can escape or assassinate. Fully upgraded, it heals.</li>
            <li><b>Sticky bomb:</b> sticks and explodes. Take Guarded Throw so you don’t hurt yourself.</li>
            <li><b>Black powder bomb:</b> a bomb you throw at a group.</li>
            <li><b>Wind chime:</b> lures guards to where it hangs. You need it before you can take the firecracker.</li>
          </ul>
          <p>Throw them fast with one button, and buy more from merchants. Unlocking every throw technique gives the trophy Every Trick in the Book.</p>
        </> },
        { id: 'next', title: 'Where to go next', body: <p>The <Go href="tools/stances">stances page</Go> shows what each stance breaks, and <Go href="tools/armor">armor & charms</Go> has the sets that make ghost weapons stronger.</p> },
      ]} />
  );
}
