// Best settings: pick how strong your PC is and copy the list. The numbers are from OC3D's test on an RTX 4070 in 4K.
import { Section, Steps } from '~/sections/aaa';
import { Settings, type Pc, type Setting } from '~/sections/ac/Settings';
import { ART, Go, GotPage, sources } from '../core';
import SRC from '../data/sources.json';

const PCS: readonly [Pc, Pc, Pc] = [['slow', 'Slow PC', 'Close to the Medium preset. Don’t go lower than that: trees and rocks start to pop up in front of you.'], ['mid', 'Most PCs', 'Close to the High preset. OC3D got 27% more frames than on Very High with nearly the same picture. Start here.'], ['strong', 'Strong PC', 'The Very High preset, with only the settings lowered that you can’t see.']];
const ROWS: readonly Setting[] = [
  ['Upscale Method', 'DLSS or FSR', 'DLSS or FSR', 'DLSS or DLAA', 0, 'The game draws a smaller picture and makes it bigger. DLSS for NVIDIA cards, FSR for all others. This gives you the most frames.'],
  ['Upscale Quality', 'Balanced', 'Quality', 'Quality', 0, 'Below Balanced the picture gets soft.'],
  ['Frame Generation', 'Off', 'Your choice', 'Your choice', 0, 'Adds frames in between. Turn it off if the game crashes, or if cutscenes flicker.'],
  ['Level of Detail', 'Medium', 'High', 'Very High', 3, 'How far away you still see trees and houses. High gave 4% more frames than Very High, Medium 10%.'],
  ['Screen Space Reflections', 'Low', 'Low', 'High', 3, 'Mirrors on water and wet ground. Low gave 8% more frames, and you hardly see it.'],
  ['Depth of Field', 'Off', 'Off', 'High', 2, 'A soft background. Off gave 5% more, and with DLSS it also stops a shimmer around blurry things.'],
  ['Volumetric Fog', 'Medium', 'Medium', 'High', 2, 'Mist and rays of light. Medium gave 4% more and looks nearly the same as High.'],
  ['Screen Space Shadows', 'Medium', 'High', 'Very High', 1, 'Small shadows under grass and stones. High and Medium both gave 3% more.'],
  ['Shadow Quality', 'Medium', 'Medium', 'High', 1, 'How sharp shadows are. High instead of Very High changed nothing on a strong card; a weaker one gains more.'],
  ['Ambient Occlusion', 'SSAO Performance', 'SSAO Performance', 'HBAO+', 1, 'Dark corners. The fast setting only gave 1% more.'],
  ['Terrain Detail', 'Low', 'Medium', 'High', 1, 'Rocks and ground. This one is about memory: lower it if your graphics card has 8 GB or less.'],
  ['Texture Quality', 'Medium', 'High', 'Very High', 1, 'How sharp surfaces are. Also about memory. With 8 GB, stay on High.'],
];
export const BestSettings = () => (
  <GotPage title="Best settings" art={ART('best-settings')} checked="2026-12-30" noButtons noSpoilers intro="What to set on your PC and on a Steam Deck, and what each setting gives you back." sources={sources(SRC.settings)}>
    <Section id="pc" title="On a PC" sub="Pick yours. The picture shows the preset it is close to.">
      <Settings dir="ghost-of-tsushima" pcs={PCS} rows={ROWS} />
    </Section>
    <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Test it in a town', 'Villages and the Golden Temple are the heaviest places. If it runs well there, it runs well everywhere.'],
        ['Set DLSS or FSR to Balanced', 'Then to Performance, if you can live with a softer picture.'],
        ['Turn on Dynamic Resolution', 'The game lowers the resolution by itself in heavy moments, so the frames stay steady.'],
        ['Go down one resolution', '1440p instead of 4K helps more than all the small settings together. Your processor hardly matters in this game, your graphics card does.'],
      ]} /></div>
      <p className="aa-note va-after">Does it crash or stay black? Then it isn’t the settings. Go to <Go href="tools/fix-my-game">Fix My Game</Go>.</p>
    </Section>
    <Section id="deck" title="On a Steam Deck" sub="Verified by Valve since Patch 8, in October 2025.">
      <ul className="aa-tips">
        <li className="aa-box"><b>Pick the Steam Deck preset</b><p>Patch 8 added one of its own. Start with it.</p></li>
        <li className="aa-box"><b>Hold it at 40 to 45 frames</b><p>Set the limit in the game. Two guides agree on this range. Leave frame generation off.</p></li>
        <li className="aa-box"><b>Turn HDR on with an OLED Deck</b><p>Both guides found the picture very dark without it.</p></li>
        <li className="aa-box"><b>Only the story</b><p>Legends doesn’t run on the Deck, so you don’t need its download.</p></li>
      </ul>
    </Section>
  </GotPage>
);
