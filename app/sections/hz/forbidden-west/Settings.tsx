// Forbidden West: values from four guides, costs from PC Optimized Settings' tests and OC3D's.
import type { Setting } from '../../ac/Settings';
import { BestSettings } from '../BestSettings';

const ROWS: readonly Setting[] = [
  ['Upscale Quality', 'Balanced', 'Quality', 'Quality', 0, 'This one gives you frames: 21% more in a test. Pick DLSS on an NVIDIA RTX card and FSR on any other.'],
  ['Texture Quality', 'Medium', 'High', 'Very High', 1, 'Follow your graphics card. Very High wants more than 8 GB, and with less the game stutters.'],
  ['Texture Filtering', '8x', '8x', '16x', 1, 'Keeps the ground sharp far away. 16x cost 5% in a test.'],
  ['Shadow Quality', 'Medium', 'Medium', 'High', 3, 'One of the two dearest settings. Medium runs almost as fast as no shadows at all.'],
  ['Screen Space Shadows', 'Off', 'Off', 'On', 3, 'Small shadows under grass. They cost 12%, and you hardly miss them.'],
  ['Ambient Occlusion', 'SSAO', 'SSAO', 'SSAO', 0, 'Soft shadows in corners. It costs less than 1%, so leave it on.'],
  ['Screen Space Reflections', 'Off', 'High', 'High', 2, 'Mirrors on water and wet ground.'],
  ['Level of Detail', 'Medium', 'High', 'Very High', 3, 'How much you see far away. Very High cost 18%, High only 8%.'],
  ['Hair Quality', 'Medium', 'High', 'High', 1, 'Aloy’s hair and the fur of animals. At most 4%.'],
  ['Crowd Quality', 'Medium', 'Medium', 'High', 2, 'People in the villages. High cost 9%, and Medium leaves few of them out.'],
  ['Terrain Quality', 'High', 'Very High', 'Very High', 1, 'Rocks and soil. About 3%.'],
  ['Water Quality', 'High', 'High', 'High', 1, 'Waves and the sea. About 3%.'],
  ['Clouds Quality', 'Medium', 'High', 'High', 1, 'The sky. About 3%.'],
];
export const SettingsPage = () => (
  <BestSettings game="forbidden-west" version="For the Complete Edition. The names are those of its Graphics menu." rows={ROWS}
    note="Motion blur, bloom and depth of field are a matter of taste. High and Very High run almost alike in this game. The big step is from High to Medium."
    deck={[['Resolution', '1280 x 800'], ['Upscaler', 'FSR, Balanced'], ['Texture Quality', 'Medium. Low if it stutters'], ['Shadow Quality', 'Very Low'], ['Level of Detail', 'Very Low'], ['Hair Quality', 'Very Low'], ['Terrain, clouds, water, crowds', 'Low'], ['Ambient Occlusion', 'Off'], ['Screen Space Reflections', 'Off'], ['Screen Space Shadows', 'Off'], ['Depth of Field', 'Off'], ['Frame limit', '30']]}
    tv={[['Performance', '60 frames with a softer picture. Fights feel much better.'], ['Balanced, with a 120 Hz TV', '40 frames, between the two others. It needs a TV that can do 120 Hz.'], ['PS5 Pro', 'You don’t have to choose. It has the sharp picture and the high frame rate in one mode.']]}
    sources={[['PC Optimized Settings: every setting tested', 'https://pcoptimizedsettings.com/horizon-forbidden-west-pc-optimized-settings/'], ['OC3D: performance and optimisation guide', 'https://overclock3d.net/reviews/software/horizon-forbidden-west-pc-performance-review-and-optimisation-guide/7/'], ['Tom’s Hardware: video memory', 'https://www.tomshardware.com/video-games/pc-gaming/horizon-forbidden-west-pc-port-analysis-another-game-that-can-exceed-8gb-vram-use'], ['Twisted Voxel: settings for PC and Steam Deck', 'https://twistedvoxel.com/horizon-forbidden-west-best-settings-guide-pc/'], ['PC Optimized Settings: Steam Deck', 'https://pcoptimizedsettings.com/horizon-forbidden-west-steam-deck-settings-for-best-performance/'], ['Clawsomegamer: Steam Deck', 'https://clawsomegamer.com/steam-deck-horizon-forbidden-west-best-settings/'], ['Wccftech: patch 1.17, Balanced mode', 'https://wccftech.com/horizon-forbidden-west-patch-1-17-introduces-variable-refresh-rate-and-high-frame-rate-support-balanced-graphics-mode-and-more/'], ['PlayStation Blog: Guerrilla on the PS5 Pro', 'https://blog.playstation.com/2024/09/24/ps5-pro-developers-share-how-theyre-using-new-tech-to-enhance-their-games/']]} />
);
