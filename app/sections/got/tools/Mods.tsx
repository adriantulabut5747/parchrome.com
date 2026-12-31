// Mods for the PC version: the best rated, with what each needs and how to install it, and two ready sets.
import { ModList, Section, to } from '~/sections/aaa';
import { ART, GotPage, HOME, sources } from '../core';
import { MODS, PACKS } from '../data/mods';
import SRC from '../data/sources.json';

export function Mods() {
  return (
    <GotPage noButtons noSpoilers title="Mods" art={ART('mods')} intro="The best mods for the PC version, picked by hand: five to start with, two ready sets, and the rest by what they change." sources={sources(SRC.mods)}>
      <ModList game="got" mods={MODS} packs={PACKS} rules="Copy your save, and keep every mod out of Legends." how="note" />
      <Section id="note" title="Few mods, and that's fine" sub="There are no official mod tools. Most mods are picture presets, file swaps and new colors for armor.">
        <ul className="aa-tips got-rules">
          <li className="aa-box"><b>Copy your save first</b><p>Before any mod, copy the save folder somewhere safe. Our <a {...to(`${HOME}/tools/save-files`)}>save files page</a> shows where it is.</p></li>
          <li className="aa-box"><b>Never into Legends</b><p>Keep cheats and changed files out of online play. Take a mod out before you play Legends.</p></li>
          <li className="aa-box"><b>One at a time</b><p>Add one mod, start the game, then add the next. If something breaks, you know which one did it.</p></li>
        </ul>
      </Section>
    </GotPage>
  );
}
