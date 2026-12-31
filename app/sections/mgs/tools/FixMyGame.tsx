// Fix my game: pick what is wrong and do one step at a time, in the shared box (../../ac/Fixer).
import { Section } from '~/sections/aaa';
import { Fixer } from '../../ac/Fixer';
import { HOME, MgPage, src, useWhich, type Which } from '../core';
import { FIX_PIC, FIXES } from '../data/fixes';
import { Cards } from '../parts';

const SRC = {
  v: src(['PC Gamer: graphics tweaks', 'https://www.pcgamer.com/metal-gear-solid-5-pc-graphics-tweaks-guide/2/'], ['NVIDIA: graphics guide', 'https://www.nvidia.com/en-us/geforce/news/metal-gear-solid-v-the-phantom-pain-graphics-and-performance-guide/'], ['GamingBolt: PC errors', 'https://gamingbolt.com/?p=242954'], ['MGSV Modding Wiki: when mods break', 'https://mgsvmodding.wiki/Troubleshooting/']),
  delta: src(['Switchblade Gaming: best settings', 'https://switchbladegaming.com/game-settings/metal-gear-solid-delta-best-settings/'], ['PC Optimized Settings: tests on an RTX 4090', 'https://pcoptimizedsettings.com/metal-gear-solid-delta-pc-optimization-settings-guide-ue5-engine-tweaks/'], ['Gamepressure: crashes', 'https://www.gamepressure.com/newsroom/crashes-during-shaders-compilation-and-fatal-error-in-metal-gear/z184cb'], ['Gamepressure: ultrawide', 'https://www.gamepressure.com/newsroom/does-metal-gear-solid-delta-support-ultrawide-players-with-219-mo/z884c9'], ['Gamepressure: the 60 frame limit', 'https://www.gamepressure.com/newsroom/players-complain-about-60-fps-lock-in-metal-gear-solid-delta-howe/z784c8'],
    ['PlayStation Universe: patch 1.2.1', 'https://www.psu.com/news/metal-gear-solid-delta-snake-eater-update-1-2-1-brings-fox-hunt-mode-ps5-pro-performance-full-patch-notes-listed/'], ['OpenCritic: the PS5 Pro after the patch', 'https://opencritic.com/news/22929/two-months-after-launch-metal-hear-solid-delta-snake-eater-is-finally-fixed-on-ps5-pro'], ['Dbltap: console modes', 'https://www.dbltap.com/guides/metal-gear-solid-delta-console-graphics-quality-performance'], ['MGSDeltaFix', 'https://codeberg.org/Lyall/MGSDeltaFix']),
};
const HELP: Record<Which, readonly [string, string]> = { v: ['Konami’s support', 'https://www.konami.com/games/inquiry/en/'], delta: ['Konami’s support', 'https://www.konami.com/games/inquiry/en/'] };

export function FixMyGame() {
  const [which] = useWhich();
  return (
    <MgPage title="Fix my game" art={which === 'v' ? 'v1' : 'd8'} at="50% 40%" checked="2026-12-30" noButtons noSpoilers intro="Pick what is wrong and do one step at a time. Try the game after each one." sources={[...SRC[which], ['Pictures: Konami on Steam', which === 'v' ? 'https://store.steampowered.com/app/287700/' : 'https://store.steampowered.com/app/2417610/']]}>
      <Section id="problem" title="What is wrong?">
        <Fixer key={which} fixes={FIXES[which]} pic={id => `/aaa/metal-gear/g/${FIX_PIC[id]}.webp`} help={HELP[which]} last="Write to Konami. Tell them your graphics card, your driver and what you tried." />
      </Section>
      <Section id="next" title="Next"><Cards items={[
        { name: 'Best settings', ico: 'screen', text: 'What to set for a slow, a middle and a strong PC, and for the Steam Deck.', href: HOME + '/tools/best-settings', link: 'Open' },
        { name: 'Mods', ico: 'mods', text: 'The free fixes for wide screens and more.', href: HOME + '/tools/mods', link: 'Open' },
        { name: 'Save files', ico: 'save-files', text: 'Where your save is, and how to copy it first.', href: HOME + '/tools/save-files', link: 'Open' },
      ]} /></Section>
    </MgPage>
  );
}
