// Best settings: pick how strong your PC is and copy the list, in the order of the game's own Graphics menu.
import { Section, Steps, to } from '~/sections/aaa';
import { AcPage } from '../core';
import { Settings, type Pc, type Setting } from '../Settings';

const PCS: readonly [Pc, Pc, Pc] = [['slow', 'Slow PC', 'Everything that costs frames is down. The far view stays, and that is most of what you see.'], ['mid', 'Most PCs', 'Looks almost like the highest settings and runs clearly better. Start here.'], ['strong', 'Strong PC', 'As high as it makes sense. Only the settings you can’t see are lower.']];
/** Costs: PC Gamer measured each one alone, on a GTX 1060 and an RX 580. The options of each: a player's list on ResetEra. */
const ROWS: readonly Setting[] = [
  ['Adaptive Quality', 'Off', 'Off', 'Off', 0, 'Makes the picture softer by itself to hold 30, 45 or 60 frames. Turn it on only when nothing else helps.'],
  ['Anti-Aliasing', 'Low', 'High', 'High', 0, 'Smooth edges. Less than 1% in the test.'],
  ['Shadows', 'Low', 'High', 'Very High', 2, 'How sharp shadows are and how far they reach. About 5%.'],
  ['Environment Details', 'Medium', 'Very High', 'Very High', 1, 'How far away you see good trees and houses. When it is low, they pop up in front of you.'],
  ['Texture Detail', 'Medium', 'High', 'High', 1, 'Ground and walls. This is about memory: 6 GB is enough for High, with 4 GB take Medium.'],
  ['Terrain', 'Medium', 'High', 'High', 0, 'The shape of the ground. About 1%.'],
  ['Clutter', 'Low', 'High', 'Very High', 1, 'Grass and small stones. About 2%.'],
  ['Fog', 'Low', 'Medium', 'High', 1, 'Haze and rays of light. About 3%.'],
  ['Water', 'Medium', 'High', 'Very High', 1, 'Waves. You see it all the time from the Adrestia, so don’t take the lowest.'],
  ['Screen Space Reflections', 'Off', 'Medium', 'High', 2, 'Mirrors on wet ground and water. About 4%.'],
  ['Volumetric Clouds', 'Low', 'Medium', 'High', 3, 'The big one: 20 to 25% of your frames, and it only changes the sky. Above High you see no difference.'],
  ['Character Textures', 'Medium', 'High', 'High', 0, 'Clothes and faces. The same rule for memory.'],
  ['Character', 'Medium', 'High', 'Ultra High', 0, 'How finely people are built. Less than 1%.'],
  ['Ambient Occlusion', 'Off', 'High', 'High', 2, 'Soft shadows in corners. About 4%.'],
  ['Depth of Field', 'Off', 'Low', 'High', 0, 'A soft background while people talk. About 1%.'],
];
export function SettingsPage() {
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Best settings" art="best-settings" at="50% 40%" noButtons noSpoilers intro="What to set on your PC, what each setting costs you, and what to expect on a console."
      sources={[['PC Gamer: every setting measured', 'https://www.pcgamer.com/performance-guide-what-you-need-for-60fps-in-assassins-creed-odyssey'], ['PCGamesN: the presets compared', 'https://www.pcgamesn.com/assassins-creed-odyssey-pc-graphics-performance'], ['ResetEra: every option of every setting', 'https://www.resetera.com/threads/assassins-creed-odyssey-pc-performance-thread.72079/'], ['A player’s settings on Steam', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3026400290'], ['GamesRadar: 60 frames on consoles', 'https://www.gamesradar.com/assassins-creed-odyssey-gets-60fps-support-on-ps5-and-xbox-series-xs'], ['Windows Central: 4K on Xbox One X', 'https://www.windowscentral.com/assassins-creed-odyssey-achieves-native-4k-resolution-xbox-one-x'], ['Pictures: Ubisoft, from the Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
      <Section id="pc" title="On a PC" sub="The same names and the same order as in the game, under Options, Graphics.">
        <Settings game="odyssey" pcs={PCS} rows={ROWS} />
      </Section>
      <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
        <div className="aa-box va-pad"><Steps steps={[
          ['Look at your frames', 'Press F1 in the game. A panel shows how many you get.'],
          ['Lower the clouds once more', 'No other setting gives back as much.'],
          ['Set a limit you can hold', 'The game stutters when the number jumps. A steady 45 feels better than 40 to 60. Set it with FPS Limit.'],
          ['Lower Resolution Modifier', 'Go down in steps of 10. This always helps, but you see it.'],
          ['Restart the game', 'Most changes only count after that.'],
        ]} /></div>
        <p className="aa-note va-after">Does it crash or stay on a black screen? Then it isn’t the settings. Go to <a {...to('/assassins-creed/odyssey/fix')}>Fix my game</a>. An NVIDIA card can do more with the DLSS <a {...to('/assassins-creed/odyssey/mods')}>mod</a>.</p>
      </Section>
      <Section id="console" title="On a console" sub="There is nothing to set, but one update makes a big difference.">
        <ul className="aa-tips">
          <li className="aa-box"><b>PS5 and Xbox Series X|S: update it</b><p>Version 1.6.0 from August 2021 brought 60 frames. Without it you play at 30.</p></li>
          <li className="aa-box"><b>PS4 and Xbox One: 30 frames</b><p>No update changes that. Restart the game when it gets worse after some hours.</p></li>
          <li className="aa-box"><b>Xbox One X: the sharpest old one</b><p>It draws the game in up to 4K, still at 30 frames.</p></li>
        </ul>
      </Section>
    </AcPage>
  );
}
