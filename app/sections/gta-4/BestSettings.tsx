// Best settings: Gillian's three lists (without mods, with FusionFix, on a Steam Deck) in the shared table (../ac/Settings).
import { Key, Section, Steps } from '~/sections/aaa';
import { Settings, type Pc, type Setting } from '../ac/Settings';
import { GtaGame } from '../gta/GtaGame';

const G = 'https://gillian-guide.github.io/', SOURCES = [['Gillian’s GTA IV Modding Guide: best settings', G + 'additional-setup/#optimal-graphics-settings'], ['Gillian’s guide: faster with Vulkan', G + 'optimization/'], ['FusionFix', 'https://fusionfix.io/games/gtaiv/']] as const;
const PCS: readonly [Pc, Pc, Pc] = [['plain', 'Without mods', 'The menu the game comes with. Fewer choices, and higher isn’t always better in it.'], ['fusion', 'With FusionFix', 'For a PC of today. FusionFix is a free mod that adds the settings the game should have had.'], ['deck', 'Steam Deck', 'For 40 to 60 frames, on a Deck or another handheld PC. With FusionFix.']];
const NO = 'Not in the menu';
/** In the order of the menu. What costs most is what FusionFix's and Gillian's pages say to turn down first. */
const ROWS: readonly Setting[] = [
  ['Texture Quality', 'High', 'High', 'High', 1, 'How sharp everything is. Any PC of today can take High.'],
  ['Reflection Resolution', 'Very High', 'Very High', 'High', 2, 'Mirrors on cars and windows.'],
  ['Water Quality', 'Medium', 'Very High', 'High', 1, 'Without mods, Medium looks most like the consoles. Higher makes wild waves.'],
  ['Shadow Quality', 'High', 'Very High', 'High', 3, 'The first one to turn down. Without mods, Very High can look broken. On a Deck, Medium gives you a few frames more.'],
  ['Night Shadows', 'Medium', 'Very High', 'High', 3, 'Shadows from car lights. Without mods, more than Medium shows errors. Turn it off for more speed.'],
  ['View Distance', '21 to 70', 'Up to 70', '25', 2, 'How far away houses and cars are drawn. Above 70 you gain nothing.'],
  ['Detail Distance', '10 to 70', 'Up to 70', '31', 2, 'The same for small things on the street.'],
  ['Vehicle Density', 'Below 70', 'Below 70', 'Below 50', 3, 'How many cars are on the road. More of them block the streets.'],
  ['Definition', 'On', 'On', 'Off', 0, 'Without mods, On takes the blur away. On a Deck the picture gets too jagged with it.'],
  ['VSync', 'On', 'Off with Vulkan', 'Off', 0, 'Stops the picture from tearing.'],
  ['FPS Limiter', NO, '60', '60 or 30', 0, 'Above 60 the game makes mistakes, for example in the last mission.'],
  ['Anti-aliasing', NO, 'SMAA', 'SMAA', 1, 'Smooth edges.'],
  ['Ambient Occlusion', NO, 'On', 'Off', 2, 'Soft dark corners.'],
  ['Extended Sunlight Reach', NO, 'On', 'Off', 2, 'Sunlight in places it never reached before.'],
  ['Volumetric Fog', NO, 'As you like', 'As you like', 3, 'Mist far away and up high. Turn it off when the game is slow.'],
  ['Graphics API', NO, 'Vulkan', 'DirectX 9', 0, 'Vulkan is smoother on most PCs. A Deck turns DirectX 9 into Vulkan by itself.'],
  ['Console Gamma', NO, 'Xbox 360', 'Xbox 360', 0, 'Takes the grey veil off the picture.'],
];
export const BestSettings = () => (
  <GtaGame game="gta-4" pic="best-settings" at="50% 22%" title="Best settings" intro="What to set on a PC and on a Steam Deck, and what each setting costs you." sources={SOURCES} noButtons noSpoilers>
    <Section id="pc" title="Copy the list" sub="Pick yours. Texture Filter Quality is Anisotropic x16 on every one.">
      <Settings dir="gta-4" pcs={PCS} rows={ROWS} />
      <div className="g5-keys g5-gap"><Key href="/gta-4/mods" end="go">Get FusionFix</Key></div>
    </Section>
    <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Switch to Vulkan', 'The game asks a lot of one part of your processor. Vulkan helps most there.'],
        ['Turn off Shader Pre-caching in Steam', 'Settings, Downloads. It gets in the way of Vulkan on Windows.'],
        ['Shadow Quality and Night Shadows down', 'They cost the most.'],
        ['Vehicle Density below 50', 'More cars cost more than anything you can see.'],
      ]} /></div>
      <div className="g5-keys g5-gap"><Key href="/gta-4/fix" end="go">It stutters or crashes</Key></div>
    </Section>
  </GtaGame>
);
