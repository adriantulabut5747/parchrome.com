// Best settings: a list for a slow, a middle and a strong PC, then the Steam Deck and the consoles.
import { Settings, type Pc, type Setting } from '~/sections/ac/Settings';
import { Page, Section, Steps } from '~/sections/aaa';
import { L } from './bits';
import { ELD } from './data';

const PCS: readonly [Pc, Pc, Pc] = [['slow', 'Slow PC', 'What costs the most is down, and the world still looks like Elden Ring.'], ['mid', 'Most PCs', 'Close to the best picture, with room left for the big fights. Start here.'], ['strong', 'Strong PC', 'Everything up. The game stops at 60 frames, so spare power is best spent on the picture.']];
/** In the order of the game's menu. Costs: Logical Increments measured each one between its lowest and its highest step; two later tests agree on what is heavy. */
const ROWS: readonly Setting[] = [
  ['Texture', 'Medium', 'High', 'Maximum', 0, 'How sharp things are up close. It costs memory, not frames: take Low or Medium if your card has 4 GB or less.'],
  ['Antialiasing', 'Low', 'High', 'High', 1, 'Smooth edges. About 5% between Off and High.'],
  ['SSAO', 'Medium', 'High', 'Maximum', 1, 'Soft shadows in corners. Off makes the world look flat, so keep some of it.'],
  ['Depth of Field', 'Off', 'Off', 'High', 0, 'A soft background while people talk. A matter of taste.'],
  ['Motion Blur', 'Off', 'Off', 'Off', 0, 'Smears the picture when you turn. A matter of taste.'],
  ['Shadow', 'Medium', 'High', 'High', 3, 'The heaviest one, about 20% from bottom to top. On Low the shadows of trees flicker.'],
  ['Lighting', 'Medium', 'High', 'Maximum', 1, 'Light from lamps, fires and spells. About 4%.'],
  ['Effects', 'Medium', 'High', 'Maximum', 1, 'Sparks, magic and explosions. You feel it in boss fights.'],
  ['Volumetric', 'Low', 'High', 'High', 1, 'Fog and rays of light. You hardly see the difference on most cards.'],
  ['Reflection', 'Medium', 'High', 'Maximum', 1, 'Mirrors on wet ground and armor. About 4%.'],
  ['Water Surface', 'Low', 'High', 'High', 1, 'Waves and lakes. It only costs something where there is water.'],
  ['Shader', 'Medium', 'High', 'High', 1, 'How real stone, skin and metal look. About 5%.'],
  ['Global Illumination', 'Medium', 'High', 'High', 1, 'Light that bounces off the ground. About 3%.'],
  ['Grass', 'Medium', 'High', 'High', 3, 'As heavy as shadows, about 18%. Medium is the lowest there is.'],
  ['Raytracing', 'Off', 'Off', 'Off', 3, 'About 10% in 1080p and up to 40% in 4K, for a small difference. It also makes stutter worse.'],
];
const DECK = [['Texture', 'High'], ['Antialiasing', 'High'], ['SSAO', 'Medium'], ['Depth of Field', 'Medium'], ['Motion Blur', 'Medium'], ['Shadow', 'High'], ['Lighting', 'Medium'], ['Effects', 'Medium'], ['Volumetric', 'Medium'], ['Reflection', 'Low'], ['Water Surface', 'High'], ['Shader', 'Low'], ['Global Illumination', 'Medium'], ['Grass', 'High'], ['Raytracing', 'Off']] as const;
const SOURCES = [
  ['Logical Increments: what each setting costs', 'https://www.logicalincrements.com/games/build-pc-elden-ring'], ['Frondtech: every setting on a weak card', 'https://frondtech.com/best-elden-ring-graphics-settings-to-fix-stuttering-and-fps-drops/'], ['Tier1Settings: settings for a steady 60', 'https://tier1settings.com/best-elden-ring-settings-for-fps/'],
  ['PC Gamer: the best settings', 'https://www.pcgamer.com/elden-ring-best-settings/'], ['KitGuru: what each preset gives you', 'https://www.kitguru.net/components/graphic-cards/dominic-moass/elden-ring-pc-performance-analysis/'], ['Overkill: Steam Deck', 'https://overkill.wtf/elden-ring-shadow-of-the-erdtree-best-settings-steam-deck'], ['The Backdash: Steam Deck', 'https://thebackdash.com/tech/elden-ring-shadow-of-the-erdtree-steam-deck/'],
  ['Pure Xbox: Xbox and PS5 compared', 'https://www.purexbox.com/news/2022/02/elden-ring-analysis-video-compares-xbox-vs-ps5-performance'], ['Push Square: the PS4 version on a PS5', 'https://www.pushsquare.com/news/2022/02/playing-elden-rings-ps4-version-on-ps5-might-be-your-best-bet-for-a-stable-framerate'], ['Notebookcheck: frame rate on consoles', 'https://www.notebookcheck.net/Elden-Ring-falls-foul-to-frame-rate-jitters-on-PlayStation-5-Xbox-Series-X-and-PC-but-there-are-workarounds.604503.0.html'],
] as const;

export const BestSettings = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Best settings" art="/aaa/elden-ring/photos/castle.webp" intro="What to set on your PC, what each setting costs you, and which mode to take on a console or a Steam Deck." sources={SOURCES} noButtons noSpoilers>
    <Section id="pc" title="On a PC" sub="In the order of the game’s own menu: System, Graphics Settings, Advanced Settings.">
      <Settings dir={ELD} pcs={PCS} rows={ROWS} />
    </Section>
    <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Shadow and Grass down to Medium', 'These two give back more than all the others together.'],
        ['Look at the memory of your card', 'With 4 GB or less, Texture Quality goes to Medium or Low. That also stops most crashes.'],
        ['Set a limit you can hold', 'A steady 45 feels better than jumping between 40 and 60. NVIDIA and AMD both have a limit in their own program.'],
        ['Lower the resolution', 'One step down always helps, but you see it.'],
      ]} /></div>
      <p className="aa-note va-after">Does it stutter, crash or not start at all? Then it isn’t the settings. Go to <L at="tools/fix">Fix my game</L>.</p>
    </Section>
    <Section id="deck" title="On a Steam Deck" sub="1280 × 800 and a limit of 30. What runs in Limgrave runs everywhere in the first game.">
      <dl className="aa-box eld-set">{DECK.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </Section>
    <Section id="console" title="On a console" sub="The switch is in Game Options, Performance Settings.">
      <ul className="aa-tips">
        <li className="aa-box"><b>PS5: Frame Rate, or the PS4 version</b><p>Prioritize Frame Rate runs between 45 and 60. The PS4 version on a PS5 holds 60 much better, with a softer picture. Your PS5 save doesn’t go back to it, so choose before you start.</p></li>
        <li className="aa-box"><b>Xbox Series X and S: Frame Rate</b><p>It runs between 45 and 60, a little lower on Series S. Turn on VRR in the console’s video modes if your TV has it, and you hardly notice the dips.</p></li>
        <li className="aa-box"><b>Leave Quality alone</b><p>Prioritize Quality is sharper, but it swings between 30 and 60. In a game about rolling at the right moment that hurts.</p></li>
      </ul>
    </Section>
  </Page>
);
