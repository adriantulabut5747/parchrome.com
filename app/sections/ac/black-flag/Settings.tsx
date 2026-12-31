// Best settings: pick how strong your PC is and copy the list, in the order of the game's own menu.
import { Section, Steps, to } from '~/sections/aaa';
import { AcPage } from '../core';
import { Settings, type Pc, type Setting } from '../Settings';

const PCS: readonly [Pc, Pc, Pc] = [['slow', 'Slow PC', 'For a card with 6 or 8 GB of memory, or an older one. Towns and jungles stay full enough to enjoy.'], ['mid', 'Most PCs', 'Looks close to the highest settings without ray tracing, and ran 47% faster in Wccftech’s test. Start here.'], ['strong', 'Strong PC', 'With ray tracing, but only the parts you can see. It still ran 24% faster than Ultra High.']];
/** Values and costs: Wccftech's test on an RTX 4090, Hone, and for a slow PC games.gg and Sportsdunia. */
const ROWS: readonly Setting[] = [
  ['Upscaler', 'Quality', 'Quality', 'Quality', 0, 'Draws a smaller picture and makes it bigger. It gives frames back. DLSS for RTX cards, FSR for AMD, XeSS for Intel.'],
  ['Frame Generation', 'Off', 'Off', 'On', 0, 'Adds pictures in between. Only turn it on when you already have 50 to 60 frames, or it feels slow.'],
  ['Raytracing Mode', 'Off', 'Off', 'Extended', 3, 'Real light and real reflections on the water. It is the one setting that gives back a lot of frames when you turn it off.'],
  ['Raytracing Quality', 'Off', 'Off', 'Medium', 2, 'How clean those reflections are. Above Medium you hardly see it.'],
  ['Character Quality', 'Medium', 'High', 'Very High', 0, 'People in towns and in the story. Lower values gave no more frames in the test.'],
  ['Hair Strands', 'Off', 'Medium', 'High', 1, 'Single hairs that move in the wind. You see it most while people talk.'],
  ['Post Effects', 'Low', 'Very Low', 'Very Low', 1, 'Blur and lens effects. Down is also sharper, so nobody needs this.'],
  ['Particles Quality', 'Low', 'High', 'Very High', 1, 'Rain, smoke, fire and splinters in a sea fight.'],
  ['Water Quality', 'Medium', 'High', 'High', 1, 'You look at the sea most of the time. Leave this up as long as you can.'],
  ['Texture Resolution Quality', 'Medium', 'High', 'Ultra High', 0, 'This is about memory, not about speed. High fits in 8 GB, the two above it need about 10 GB.'],
  ['Loading Distance', 'Medium', 'Medium', 'Medium', 2, 'How far away you see things. Above Medium it costs more than you see.'],
  ['Geometry Quality', 'Medium', 'High', 'High', 1, 'How soon far things lose their shape.'],
  ['Micropolygon', 'Low', 'High', 'High', 1, 'Small details in rocks, walls and ground.'],
  ['Screen Space Effects', 'Low', 'Medium', 'Medium', 2, 'Soft shadows in corners and simple reflections.'],
  ['Light Source Quality', 'Low', 'Medium', 'Medium', 2, 'Lamps and fires at night. It counts most in towns.'],
  ['Shadow Quality', 'Low', 'High', 'High', 2, 'How sharp shadows are and how far they reach.'],
  ['Cloud Quality', 'Low', 'High', 'Ultra High', 1, 'Lower values take clouds out of the sky, so keep it up if you can.'],
  ['Fog Quality', 'Low', 'High', 'High', 1, 'Mist over the sea and between the trees.'],
  ['Terrain Quality', 'Medium', 'High', 'Ultra High', 0, 'Beaches, cliffs and hills. Lower values gave almost nothing back.'],
  ['Scatter Density', 'Low', 'High', 'Very High', 1, 'Grass, stones and small plants. Too low makes an island look empty.'],
  ['Deformation', 'Low', 'Medium', 'Medium', 1, 'Marks and shapes in sand and mud. Hard to see while you play.'],
  ['Terrain Texture Quality', 'Medium', 'Medium', 'Medium', 1, 'How sharp the ground is near your feet.'],
];
export function SettingsPage() {
  return (
    <AcPage game="black-flag" checked="2026-12-30" title="Best settings" art="best-settings" at="50% 60%" noButtons noSpoilers intro="What to set on your PC, what each setting costs you, and which mode to take on a console."
      sources={[['Wccftech: performance test and tuning guide', 'https://wccftech.com/how-to/assassins-creed-black-flag-resynced-pc-performance-analysis-tuning-guide-how-to-get-best-experience-on-pc/'], ['Hone: best settings', 'https://hone.gg/blog/assassins-creed-black-flag-resynced-best-settings/'], ['games.gg: settings for a slow PC', 'https://games.gg/assassins-creed-black-flag-resynced/guides/ac-black-flag-resynced-best-pc-settings/'], ['Sportsdunia: 8 GB cards and the upscaler', 'https://www.sportsdunia.com/gaming/assassins-creed-black-flag-resynced-settings-and-upscaling-modes'], ['Twisted Voxel: Steam Deck', 'https://twistedvoxel.com/assassins-creed-black-flag-resynced-best-settings-guide-pc-steam-deck/'], ['PlayStation Blog: the modes on PS5 and PS5 Pro', 'https://blog.playstation.com/2026/06/29/assassins-creed-black-flag-resynced-ps5-pro-enhancements-detailed/'], ['Windows Central: Xbox Series X and S', 'https://www.windowscentral.com/gaming/xbox/assassins-creed-black-flag-resynced-targets-60-fps-on-xbox-series-x-'], ['RPG Site: the three modes compared', 'https://www.rpgsite.net/feature/20866-assassins-creed-black-flag-resynced-is-stunning-on-all-three-consoles'], ['Pictures: Ubisoft, from Steam and the Assassin’s Creed Wiki', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
      <Section id="pc" title="On a PC" sub="The same names as in the game. Set the Overall Preset first, because it changes all the others.">
        <Settings game="black-flag" pcs={PCS} rows={ROWS} />
      </Section>
      <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
        <div className="aa-box va-pad"><Steps steps={[
          ['Look at your frames in Havana', 'Open sea runs much faster than a full street, so test it there. F2 shows your frames, and the game has its own benchmark.'],
          ['Turn off ray tracing', 'It gives back more than all the small settings together.'],
          ['Set a limit you can hold', 'A steady 40 or 50 feels better than jumping between 40 and 60.'],
          ['Turn on Dynamic Resolution', 'The picture gets smaller only when there is too much to draw.'],
          ['Set the upscaler to Balanced', 'This is the last step, because the picture gets softer.'],
        ]} /></div>
        <p className="aa-note va-after">Many settings only work after you start the game again. Does it crash or stutter? Go to <a {...to('/assassins-creed/black-flag/fix')}>Fix my game</a>.</p>
      </Section>
      <Section id="console" title="On a console" sub="PS5 and Xbox Series X have three modes, all with a 4K picture made from a smaller one.">
        <ul className="aa-tips">
          <li className="aa-box"><b>Normal TV: Performance</b><p>60 frames. The light is still ray traced, only the reflections are simpler.</p></li>
          <li className="aa-box"><b>TV with 120 Hz: Balanced</b><p>40 frames with all the reflections. RPG Site liked this one best.</p></li>
          <li className="aa-box"><b>Fidelity: only for photos</b><p>The sharpest picture, but at 30 frames.</p></li>
          <li className="aa-box"><b>PS5 Pro: Performance</b><p>It has the full reflections in every mode, so you give up almost nothing.</p></li>
          <li className="aa-box"><b>Xbox Series S: no choice</b><p>One mode with 30 frames and a 1620p picture.</p></li>
          <li className="aa-box"><b>Steam Deck: the handheld preset</b><p>About 30 frames, with drops in towns. Leave ray tracing off.</p></li>
        </ul>
      </Section>
    </AcPage>
  );
}
