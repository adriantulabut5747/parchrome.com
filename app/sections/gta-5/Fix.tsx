// Fix my game: pick what is wrong and do one step at a time (../ac/Fixer). Rockstar's own help pages first, then what players measured.
import { Section } from '~/sections/aaa';
import { Fixer } from '../ac/Fixer';
import { FIXES, picOf } from './fixes';
import { GtaPage } from './GtaPage';

const R = 'https://support.rockstargames.com/articles/';
const SOURCES = [
  ['Rockstar: help with crashes and slow play', R + '1yIMMXYwArdpjqwe6RDItY/gtav-pc-solucao-de-problemas-instalacao-erros-travamentos-desempenho-ruim'], ['Rockstar: ERR_GFX_STATE', R + '2vEOZW3tzshakakcwRvakg/grand-theft-auto-v-on-pc-crashing-with-err_gfx_state-error'], ['Rockstar: Legacy exited unexpectedly', R + '4bF9wZ3rxdPbBQSEAA2Xfq'], ['Rockstar: launch commands', R + '2VjbVziQCiTiiVhDbmnexc/full-list-of-command-line-parameters-for-grand-theft-auto-v-on-pc'],
  ['Switchblade Gaming: GTA 5 on Steam Deck', 'https://www.switchbladegaming.com/game-settings/gta-5-steam-deck/'], ['PC Gamer: GTA Online and Steam Deck', 'https://pcgamer.com/games/grand-theft-auto/gta-online-is-no-longer-compatible-with-steam-deck-thanks-to-its-new-anti-cheat-software-despite-battleye-having-an-opt-in-system-for-this-sort-of-thing'],
] as const;
export const FixPage = () => (
  <GtaPage pic="fix" at="50% 40%" checked="2026-12-30" title="Fix my game" intro="Pick what is wrong and do one step at a time. Try the game after each one. For PC, Steam Deck and consoles." sources={SOURCES} noButtons noSpoilers>
    <Section id="problem" title="What is wrong?" sub="Everything works in Legacy and in Enhanced, unless a step names one of them.">
      <Fixer fixes={FIXES} pic={picOf} help={['Rockstar’s help', 'https://support.rockstargames.com/']} last="Write to Rockstar. Tell them the exact message, your graphics card and whether you play Legacy or Enhanced." />
    </Section>
    <Section id="option" title="Where a launch option goes" sub="Some steps give you a line to copy.">
      <div className="g5-two">
        <div className="aa-box g5-pad"><h3>On Steam</h3><p>Right-click the game in your library and open Properties. The box is at the bottom of General.</p></div>
        <div className="aa-box g5-pad"><h3>Epic and Rockstar launcher</h3><p>Make a text file named <b>commandline.txt</b> in the game’s folder and write the line in it.</p></div>
      </div>
    </Section>
  </GtaPage>
);
