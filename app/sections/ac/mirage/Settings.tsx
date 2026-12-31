// Best settings: pick how strong your PC is and copy the list, with the names of the game's own Graphics menu.
import { Section, Steps, to } from '~/sections/aaa';
import { AcPage } from '../core';
import { Settings, type Pc, type Setting } from '../Settings';
import '../valhalla/resources.css';

const PCS: readonly [Pc, Pc, Pc] = [['slow', 'Slow PC', 'Everything that costs frames is down. Good for a handheld too.'], ['mid', 'Most PCs', 'Looks almost like the highest settings and runs clearly better. Start here.'], ['strong', 'Strong PC', 'As high as it makes sense. Only what you can’t see is lower.']];
/** Costs: PCOptimizedSettings' test on an RTX 3080 Ti in 4K and ASUS's own on the ROG Ally. */
const ROWS: readonly Setting[] = [
  ['Upsample Type', 'DLSS, FSR or XeSS', 'DLSS, FSR or XeSS', 'DLSS, FSR or XeSS', 0, 'The game draws a smaller picture and makes it bigger. Take DLSS on an NVIDIA RTX card, FSR on AMD, XeSS on Intel.'],
  ['Upsample Quality', 'Performance', 'Quality', 'Quality', 3, 'In the test, Quality gave 15 to 17% more frames, and Performance about 35%.'],
  ['Adaptive Quality', 'Off', 'Off', 'Off', 0, 'Makes the picture blurry by itself when the frames drop. Turn it on only when nothing else helps.'],
  ['World Details', 'Low', 'Medium', 'High', 3, 'How far away you see houses, trees and people. Medium gave 12% more frames than the highest.'],
  ['Clutter Density', 'High', 'High', 'Ultra High', 0, 'Pots, grass and small things. No difference in frames.'],
  ['Shadows', 'Low', 'Medium', 'High', 2, 'Low gave 8 to 9% more frames than the highest.'],
  ['Volumetric Clouds', 'Medium', 'High', 'High', 1, 'The sky. It costs only a few frames here.'],
  ['Water', 'Low', 'Medium', 'High', 2, 'The Tigris and the canals. Almost free on a strong card, but one of the most expensive on a handheld.'],
  ['Screen Space Reflections', 'On', 'On', 'On', 1, 'Mirrors on the water. You pay only when you stand near it.'],
  ['Environment Textures', 'Low', 'High', 'Ultra High', 2, 'Walls and ground. Low gave 9% more frames. Take it with 6 GB of memory on your graphics card or less.'],
  ['Character Textures', 'Medium', 'High', 'High', 1, 'Clothes and faces. About 2 frames between the lowest and the highest.'],
  ['Depth of Field', 'Low', 'Low', 'High', 2, 'A soft background. ASUS found that High costs a lot on a handheld.'],
  ['Motion Blur', 'Off', 'Off', 'Off', 0, 'Smears the picture when you turn. It is a matter of taste.'],
];
export const SettingsPage = () => (
  <AcPage game="mirage" checked="2026-12-30" title="Best settings" art="best-settings" at="50% 45%" noButtons noSpoilers intro="What to set on your PC, what each setting costs you, and which mode to take on a console."
    sources={[['PCOptimizedSettings: a test of every setting', 'https://pcoptimizedsettings.com/assassins-creed-mirage-optimized-settings-best-graphics-settings-for-pc-with-benchmarks/'], ['ASUS: Mirage on the ROG Ally', 'https://rog.asus.com/au/articles/assassins-creed-mirage-on-the-rog-ally-performance-guide--best-settings/'], ['GINX: settings for slow and normal PCs', 'https://www.ginx.tv/en/best-graphics-settings-2'], ['Ubisoft Help: what your PC needs', 'https://www.ubisoft.com/help/article/000105411'], ['Digital Foundry on the consoles, on NeoGAF', 'https://www.neogaf.com/threads/digital-foundry-assassins-creed-mirage-df-tech-review-ps5-xbox-series-x-s-tested-at-30fps-60fps.1662133/'], ['Ubisoft: update 1.1.1', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/6lwuoJeJbHTyxSX5DklbjU/ac-mirage-title-update-111-release-notes'], ['Pictures: the Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
    <Section id="pc" title="On a PC" sub="The names are the ones in the game, under Options, Graphics.">
      <Settings dir="ac/mirage" pcs={PCS} rows={ROWS} />
    </Section>
    <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Look at your frames', 'Press F1 in the game. A panel shows how many you get. The main menu has a Benchmark too: run it before and after a change.'],
        ['Go one step down with the upscaling', 'From Quality to Balanced, then to Performance. It gives back the most of all.'],
        ['Lower World Details and Shadows', 'They cost the most of what is left.'],
        ['Set a limit you can hold', 'A steady 45 feels better than jumping between 40 and 60.'],
        ['Close other programs', 'In the busy streets the processor is often the slow part, and a lower picture doesn’t help it.'],
      ]} /></div>
      <p className="aa-note va-after">Does it crash or stay on a black screen? Then it isn’t the settings. Go to <a {...to('/assassins-creed/mirage/fix')}>Fix my game</a>.</p>
    </Section>
    <Section id="console" title="On a console" sub="The switch is in the options of the game.">
      <ul className="aa-tips">
        <li className="aa-box"><b>PS5 and Xbox Series X: Performance</b><p>60 frames in up to 1800p. Quality is sharper, up to 4K, but it runs at 30. Digital Foundry picks Performance.</p></li>
        <li className="aa-box"><b>Xbox Series S: Performance too</b><p>60 frames too, with a softer picture. Quality is sharper but runs at 30.</p></li>
        <li className="aa-box"><b>Turn off motion blur</b><p>Since update 1.1.1 there is a switch for it on consoles too.</p></li>
      </ul>
    </Section>
  </AcPage>
);
