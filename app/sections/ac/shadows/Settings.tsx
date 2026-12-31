// Best settings: pick how strong your PC is and copy the list, in the order of the game's own menu.
import { Section, Steps, to } from '~/sections/aaa';
import { AcPage } from '../core';
import { Settings, type Pc, type Setting } from '../Settings';

const PCS: readonly [Pc, Pc, Pc] = [['slow', 'Slow PC', 'What costs the most is down. With less than 8 GB on your card, take Low for the textures too.'], ['mid', 'Most PCs', 'Close to the High preset, which runs at 60 in 1080p on an RTX 3060 Ti with DLSS. Start here.'], ['strong', 'Strong PC', 'Light rays everywhere. For an RTX 4070 or better, and 12 GB on the card.']];
/** Costs: OC3D, and pcoptimizedsettings.com on an RTX 4090. */
const ROWS: readonly Setting[] = [
  ['Raytraced GI', 'Diffuse Hideout Only', 'Diffuse Hideout Only', 'Diffuse Everywhere', 3, 'Real light and soft shadows. It takes 10 to 15% of your frames. Leave “Specular” off: 10% more for little.'],
  ['Raytracing Quality', 'Medium', 'High', 'Very High', 1, 'How fine those rays are. Below Medium the light looks wrong.'],
  ['BVH Quality', 'Medium', 'High', 'Very High', 1, 'Which things the rays see. Lower it if your processor is old.'],
  ['Screen Space Effects', 'Medium', 'High', 'High', 1, 'Small mirrors and dark corners. High takes 4%.'],
  ['Light Source Quality', 'Medium', 'High', 'High', 3, 'How far candles and torches shine. The highest setting takes 20%, mostly at night.'],
  ['Shadow Quality', 'Medium', 'High', 'High', 3, 'How sharp shadows are. The highest setting takes 17%, High only 9%.'],
  ['Texture Streaming Pool', 'Medium', 'High', 'Ultra High', 1, 'Memory for the ground, walls and clothes. Not the highest on a card with 8 GB, or the game starts to stutter.'],
  ['Water Quality', 'Medium', 'Medium', 'Medium', 2, 'Waves and ripples. Above Medium it takes up to 8% at the coast.'],
  ['Particle Quality', 'Medium', 'High', 'Ultra High', 1, 'Rain, smoke and fire. It is the processor that pays for it.'],
  ['Loading Distance', 'Medium', 'High', 'Ultra High', 2, 'How far away you see houses and trees. Too low and they pop up in front of you.'],
  ['Draw Distance', 'Medium', 'High', 'Ultra High', 2, 'How far away things keep their detail.'],
  ['Terrain Quality', 'Medium', 'High', 'High', 1, 'Stones and bumps in the ground. Lower it if the game stutters.'],
  ['Character Quality', 'Medium', 'High', 'Ultra High', 1, 'Folds and patterns on clothes.'],
  ['Hair Strands', 'Player Only', 'Player Only', 'All High', 2, 'Every hair on its own. For everyone around you it takes 6 to 8%.'],
  ['Cloud Quality', 'Medium', 'High', 'Ultra High', 1, 'The sky. You hardly see a difference in frames.'],
  ['Fog Quality', 'Medium', 'Medium', 'Medium', 1, 'Mist in the valleys. It looks fine on Medium.'],
];
export function SettingsPage() {
  return (
    <AcPage game="shadows" checked="2026-12-30" title="Best settings" art="best-settings" at="50% 40%" noButtons noSpoilers intro="What to set on your PC, what each setting costs you, and which mode to take on a console."
      sources={[['OC3D: PC performance and optimisation guide', 'https://overclock3d.net/reviews/software/assassins-creed-shadows-pc-performance-review-and-optimisation-guide/'], ['pcoptimizedsettings.com: every setting on an RTX 4090', 'https://pcoptimizedsettings.com/assassins-creed-shadows-optimization-best-settings-for-pc/'], ['Ubisoft: questions about the PC version', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/4XbPPtFyQEtIMWrA9xVDmZ'], ['Ubisoft: questions about the consoles', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/3S3Ddt4Hmcyzk1PTIkGgjs']]}>
      <Section id="pc" title="On a PC" sub="The same names as in the game. Not in the list: Post Effects, Micropolygon, Deformation, Scatter Density and Virtual Texture. They cost next to nothing, so leave them on High.">
        <Settings game="shadows" pcs={PCS} rows={ROWS} />
      </Section>
      <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
        <div className="aa-box va-pad"><Steps steps={[
          ['Run the benchmark', 'It is in the game. Remember the number, so you can see if a step helped.'],
          ['Turn on DLSS, FSR or XeSS', 'Take Quality first, then Balanced. The game draws a smaller picture and makes it bigger. This helps more than any setting above.'],
          ['Lower the lights, the shadows and the water', 'They give back the most.'],
          ['Then turn on frame generation', 'It nearly doubles the frames. Do it last: when the game is slow without it, it still feels slow in your hands.'],
          ['Is it slow only in the hideout?', 'That is normal. Ray tracing is always on there, even when you turn it off for the rest.'],
        ]} /></div>
        <p className="aa-note va-after">Does it crash, or stay on a black screen? Then it isn’t the settings. Go to <a {...to('/assassins-creed/shadows/fix')}>Fix my game</a>.</p>
      </Section>
      <Section id="console" title="On a console" sub="The switch is in the options of the game.">
        <ul className="aa-tips">
          <li className="aa-box"><b>PS5 and Series X: Performance</b><p>60 frames. Quality looks better but runs at 30.</p></li>
          <li className="aa-box"><b>A 120 Hz TV? Try Balanced</b><p>40 frames, with nearly the picture of Quality. Without such a TV you can’t pick it.</p></li>
          <li className="aa-box"><b>Xbox Series S: nothing to pick</b><p>It always runs at 30.</p></li>
          <li className="aa-box"><b>PS5 Pro: look if PSSR is on</b><p>The picture gets sharper with it. If you installed the game in the first weeks, you have to turn it on yourself.</p></li>
        </ul>
      </Section>
    </AcPage>
  );
}
