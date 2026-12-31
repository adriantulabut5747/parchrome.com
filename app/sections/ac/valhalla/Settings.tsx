// Best settings: pick how strong your PC is and copy the list, in the order of the game's own Graphics menu.
import { Section, Steps, to } from '~/sections/aaa';
import { AcPage } from '../core';
import { Settings, type Pc, type Setting } from '../Settings';
import './resources.css';

const PCS: readonly [Pc, Pc, Pc] = [['slow', 'Slow PC', 'Everything that costs frames is down. The world stays full enough to enjoy.'], ['mid', 'Most PCs', 'Looks almost like the highest settings and runs clearly better. Start here.'], ['strong', 'Strong PC', 'As high as it makes sense. Only the settings you can’t see are lower.']];
/** Costs: OC3D, Digital Foundry and a player's test on an RTX 3080. */
const ROWS: readonly Setting[] = [
  ['Adaptive Quality', 'Off', 'Off', 'Off', 0, 'Makes the picture blurry by itself when the frames drop. Turn it on only when nothing else helps.'],
  ['Anti-Aliasing', 'Low', 'High', 'High', 3, 'Smooth edges. In OC3D’s test Medium gave 8% more frames and Low 18%, but the picture gets softer.'],
  ['World Details', 'Low', 'Very High', 'Ultra High', 1, 'How far away you see houses, trees and rocks. It costs less than you would think.'],
  ['Clutter', 'Medium', 'High', 'Very High', 1, 'Grass and small plants. Almost no difference in frames.'],
  ['Shadows', 'Low', 'High', 'Very High', 2, 'How sharp shadows are and how far they reach.'],
  ['Volumetric Clouds', 'Medium', 'High', 'High', 3, 'The sky. Above High it costs a lot and looks the same. Medium is the lowest there is.'],
  ['Water', 'Low', 'High', 'High', 1, 'Waves and rivers. You see it most from the longship.'],
  ['Screen Space Reflections', 'Off', 'On', 'On', 1, 'Mirrors on wet ground and water. It only costs frames where there is something to mirror.'],
  ['Environment Textures', 'Medium', 'High', 'High', 1, 'Ground and walls. This is about memory: take Low if your graphics card has 4 GB or less.'],
  ['Character Textures', 'Medium', 'High', 'High', 1, 'Clothes and faces. The same rule for memory.'],
  ['Depth of Field', 'Off', 'Low', 'High', 1, 'A soft background while people talk.'],
  ['Motion Blur', 'Off', 'Off', 'Off', 0, 'Smears the picture when you turn. It is a matter of taste.'],
];
export function SettingsPage() {
  return (
    <AcPage game="valhalla" checked="2026-12-29" title="Best settings" art="best-settings" at="50% 40%" noButtons noSpoilers intro="What to set on your PC, what each setting costs you, and which mode to take on a console."
      sources={[['OC3D: PC performance and optimization guide', 'https://overclock3d.net/reviews/software/assassins-creed-valhalla-pc-performance-review-and-optimization-guide/'], ['Digital Foundry’s settings, on ResetEra', 'https://www.resetera.com/threads/digital-foundry-assassins-creed-valhalla-ps5-vs-pc-graphics-analysis-optimised-pc-settings.338830/'], ['A player’s test on an RTX 3080, ResetEra', 'https://www.resetera.com/threads/assassins-creed-valhalla-pc-performance-thread.322018/'], ['noobs2pro: settings for a slow PC', 'https://noobs2pro.com/best-graphics-settings-to-fix-lag-boost-fps-in-assassin-creed-valhalla/'], ['Ubisoft: update 1.0.4, the console modes', 'https://www.ubisoft.com/en-gb/game/assassins-creed/news/1uwOfZmlGNKNuMfFuWoybD/assassins-creed-valhalla-title-update-104'], ['Ubisoft: update 1.8.0', 'https://www.ubisoft.com/en-gb/game/assassins-creed/news/74wt4upd0nKmJsZDHo933S'], ['Pictures: Ubisoft, from Steam and the Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
      <Section id="pc" title="On a PC" sub="The same names and the same order as in the game, under Options, Graphics.">
        <Settings dir="ac/valhalla" pcs={PCS} rows={ROWS} />
      </Section>
      <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
        <div className="aa-box va-pad"><Steps steps={[
          ['Look at your frames', 'Press F1 in the game. A panel shows how many frames you get and whether the processor or the graphics card is the slow part.'],
          ['Lower the clouds and the smooth edges first', 'Volumetric Clouds and Anti-Aliasing give back the most.'],
          ['Turn on FSR', 'The game draws a smaller picture and makes it bigger. It looks better than a lower resolution.'],
          ['Set a limit you can hold', 'A steady 45 feels better than jumping between 40 and 60. Set it with FPS Limit.'],
          ['Lower the resolution scale', 'Go down in steps of 10. This always helps, but you see it.'],
        ]} /></div>
        <p className="aa-note va-after">Does it stutter, crash or stay on a black screen? Then it isn’t the settings. Go to <a {...to('/assassins-creed/valhalla/fix')}>Fix my game</a>.</p>
      </Section>
      <Section id="console" title="On a console" sub="The switch is in the Options menu of the game.">
        <ul className="aa-tips">
          <li className="aa-box"><b>PS5 and Xbox Series X: Performance</b><p>60 frames, and the game lowers the resolution when it has to. It is already set like this. Quality is sharper but runs at 30.</p></li>
          <li className="aa-box"><b>Xbox Series S: try Performance</b><p>It starts on Quality, at 30 frames. Performance gives you 60 with a softer picture, and fights feel much better.</p></li>
          <li className="aa-box"><b>PS5 Pro: update the game</b><p>Update 1.8.0 brought PSSR 2, a sharper picture that also runs better.</p></li>
        </ul>
      </Section>
    </AcPage>
  );
}
