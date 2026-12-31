// Zero Dawn Remastered: values from three guides, costs from PC Optimized Settings' tests on an RTX 4090.
import type { Setting } from '../../ac/Settings';
import { BestSettings } from '../BestSettings';

const ROWS: readonly Setting[] = [
  ['Upscale Quality', 'Balanced', 'Quality', 'Quality', 0, 'This one gives you frames: 25% more in a test. Pick DLSS on an NVIDIA RTX card and FSR on any other.'],
  ['Texture Quality', 'Medium', 'High', 'Very High', 1, 'Follow your graphics card: Low with 4 GB, Medium with 6 GB, High with 8 GB, Very High with more.'],
  ['Texture Filtering', '16x', '16x', '16x', 1, 'Keeps the ground sharp far away. It costs a frame or two.'],
  ['Shadow Quality', 'Low', 'Medium', 'High', 3, 'The dearest setting, up to 16% of your frames. Medium already looks good.'],
  ['Screen Space Shadows', 'Off', 'On', 'On', 1, 'Small shadows under grass and ropes.'],
  ['Ambient Occlusion', 'SSAO', 'SSAO', 'SSAO', 1, 'Soft shadows in corners. Without it everything looks flat, so leave it on.'],
  ['Screen Space Reflections', 'Off', 'High', 'High', 1, 'Mirrors on water and wet ground. You pay for it near rivers and lakes.'],
  ['Level of Detail', 'Medium', 'Medium', 'Very High', 2, 'How much you see far away, up to 8% of your frames. Lower it first when the processor is old.'],
  ['Hair Quality', 'High', 'High', 'High', 1, 'Aloy’s hair. The test found almost no cost.'],
  ['Terrain Quality', 'High', 'Very High', 'Very High', 1, 'Stones and pebbles on the ground.'],
  ['Clouds Quality', 'Low', 'High', 'High', 1, 'The sky.'],
  ['Parallax Occlusion Mapping', 'On', 'On', 'On', 0, 'Depth in stone and mud. Two tests found little or no cost.'],
];
export const SettingsPage = () => (
  <BestSettings game="zero-dawn" version="For the Remastered. The names are those of its Graphics menu." rows={ROWS}
    note="Motion blur, bloom and depth of field are a matter of taste. The Complete Edition from 2020 has another menu, so this list doesn’t fit it."
    deck={[['Resolution', '1280 x 800'], ['Upscaler', 'FSR 3, Balanced'], ['Texture Quality', 'Medium'], ['Shadow Quality', 'Low'], ['Ambient Occlusion', 'SSAO'], ['Screen Space Reflections', 'Off'], ['Screen Space Shadows', 'Off'], ['Hair Quality', 'Low'], ['Clouds Quality', 'Low'], ['Frame generation', 'Off'], ['VSync', 'Off'], ['Frame limit', '30']]}
    tv={[['Take 60 frames', 'Digital Foundry found its picture strong enough to pick it over the others.'], ['40 frames, with a 120 Hz TV', 'Sharper than 60 and smoother than 30. With VRR it goes higher when it can.'], ['30 frames', 'The sharpest picture. It goes for full 4K.']]}
    sources={[['PC Optimized Settings: every setting tested', 'https://pcoptimizedsettings.com/horizon-zero-dawn-remastered-optimization-guide-best-settings-for-performance/'], ['Deltia’s Gaming: settings and video memory', 'https://deltiasgaming.com/?p=75750'], ['Twisted Voxel: settings for PC and Steam Deck', 'https://twistedvoxel.com/horizon-zero-dawn-remastered-best-settings-guide-pc/'], ['PC Optimized Settings: Steam Deck', 'https://pcoptimizedsettings.com/best-horizon-zero-dawn-remastered-graphics-settings-for-the-steam-deck/'], ['Clawsomegamer: Steam Deck', 'https://clawsomegamer.com/steam-deck-best-horizon-zero-dawn-remastered-settings/'], ['TechRadar: the console modes, after Digital Foundry', 'https://www.techradar.com/gaming/consoles-pc/horizon-zero-dawn-remastered-will-have-ps5-pro-support-at-launch-and-also-feature-three-frame-rate-options-including-30-40-and-60fps']]} />
);
