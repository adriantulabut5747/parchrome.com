// The best mods of both games, with ready packs, the order to install them in and what clashes.
import { ModList, Section, to } from '~/sections/aaa';
import { HOME, MgPage, src, Tabs, useWhich } from '../core';
import { DELTA_MODS, DELTA_PACKS, V_MODS, V_PACKS } from '../data/mods';

const SAVES = <a {...to(HOME + '/tools/save-files')}>save files page</a>;
export function Mods() {
  const [which, pick] = useWhich(), v = which === 'v';
  return (
    <MgPage tabs={<Tabs which={which} pick={pick} />} title="Mods" art={v ? 'v9' : 'd1'} at={v ? '50% 30%' : '50% 40%'} noSpoilers noButtons intro="The mods players rate best on PC, what each one needs, and ready packs with the order to put them in." sources={v ? src(
      ['Nexus Mods: Metal Gear Solid V', 'https://www.nexusmods.com/metalgearsolidvtpp/mods/106'], ['MGSV Modding Wiki: SnakeBite', 'https://mgsvmodding.wiki/SnakeBite_Mod_Manager/'], ['MGSV Modding Wiki: Infinite Heaven', 'https://mgsvmodding.wiki/Infinite_Heaven/'], ['MGSV Modding Wiki: Zeta', 'https://mgsvmodding.wiki/Zeta/'], ['MGSV Modding Wiki: when mods break', 'https://mgsvmodding.wiki/Troubleshooting/'], ['MGSVFix', 'https://codeberg.org/Afevis/MGSVFix'],
    ) : src(
      ['Nexus Mods: Snake Eater Delta', 'https://www.nexusmods.com/metalgearsoliddeltasnakeeater/mods/17'], ['MGSDeltaFix', 'https://codeberg.org/Lyall/MGSDeltaFix'], ['GamingBolt: ten PC mods', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-10-amazing-pc-mods'], ['Sportskeeda: best mods', 'https://www.sportskeeda.com/esports/best-mods-metal-gear-solid-delta'],
    )}>
      <Section id="rules" title="Three rules first" sub="Mods are for the PC version. Nothing here works on a console.">
        <ul className="aa-tips">
          <li className="aa-box"><b>Copy your save</b><p>Copy the save folder somewhere safe before the first mod. The {SAVES} shows where it is.</p></li>
          <li className="aa-box"><b>Stay offline</b><p>{v ? 'Play offline with mods in the game. Never take them into an FOB or Metal Gear Online.' : 'Take every mod out before you start Fox Hunt, the online mode.'}</p></li>
          <li className="aa-box"><b>One at a time</b><p>Add one, start the game, then add the next. If something breaks, you know which one it was.</p></li>
        </ul>
      </Section>
      <Section id="mods" title="Pick a pack or a mod" sub="A pack is a short list that works together. Go from top to bottom.">
        <ModList key={which} mods={v ? V_MODS : DELTA_MODS} packs={v ? V_PACKS : DELTA_PACKS} />
      </Section>
      {v && <Section id="broken" title="When a mod breaks the game">
        <p className="aa-note">Endless loading or a crash after a new mod: open SnakeBite, go to Settings, press Restore Backup Game Files, then check the files in Steam. Put the mods back one by one, newest versions first.</p>
      </Section>}
    </MgPage>
  );
}
