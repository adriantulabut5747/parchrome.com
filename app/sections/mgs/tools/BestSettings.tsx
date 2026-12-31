// Best settings: pick how strong your PC is and copy the list (../../ac/Settings), then the Steam Deck and the consoles.
import { Section, Steps, to } from '~/sections/aaa';
import { Settings, type Pc, type Setting } from '../../ac/Settings';
import { HOME, MgPage, src, useWhich, type Which } from '../core';
import { Cards, type Card } from '../parts';

const PCS: Record<Which, readonly [Pc, Pc, Pc]> = {
  v: [['v-slow', 'Slow PC', 'Aims for 60 frames on an old card. It still looks like the game.'], ['v-mid', 'Most PCs', 'Looks almost like the highest settings. The two that cost most are one step down.'], ['v-strong', 'Strong PC', 'Everything up. Any card of the last years holds 60 with this.']],
  delta: [['d-slow', 'Slow PC', 'As low as it goes before the jungle looks flat.'], ['d-mid', 'Most PCs', 'Close to High, and clearly smoother. Start here.'], ['d-strong', 'Strong PC', 'High where you see it. Ultra costs up to a quarter of your frames and shows little.']],
};
/** V: NVIDIA's measurements (2015, a GTX 980 Ti) and PC Gamer. Delta: PC Optimized Settings (an RTX 4090 at 4K), Switchblade Gaming, GameRant, Tier1Settings. */
const ROWS: Record<Which, readonly Setting[]> = {
  v: [
    ['Effects', 'Medium', 'High', 'Extra High', 3, 'Smoke, dust, rain and fire. It costs the most by far, and you feel it in a loud fight.'],
    ['Post Processing', 'High', 'High', 'Extra High', 3, 'Smooth edges and glow. Below High the edges turn jagged, and two more settings stop working.'],
    ['Volumetric Clouds', 'Off', 'On', 'On', 2, 'Clouds that throw shadows. About eight frames a second in NVIDIA’s test.'],
    ['Depth of Field', 'Off', 'On', 'On', 2, 'A soft background while you aim. About five frames a second.'],
    ['Ambient Occlusion', 'Off', 'High', 'Extra High', 2, 'Soft shadows in corners. You hardly see the step from High to Extra High.'],
    ['Shadows', 'High', 'High', 'Extra High', 1, 'Medium already looks worse, and Low loses every clear edge.'],
    ['Lighting', 'High', 'Extra High', 'Extra High', 1, 'How many lamps shine at once. It matters most at night and at Mother Base.'],
    ['Model Detail', 'High', 'Extra High', 'Extra High', 1, 'Grass and things far away. Low only wins a frame or two, and things pop up in front of you.'],
    ['Textures', 'High', 'Extra High', 'Extra High', 0, 'Free, as long as your graphics card has 2 GB of memory. At 4K it needs 4 GB.'],
    ['Texture Filtering', 'Extra High', 'Extra High', 'Extra High', 0, 'Keeps the ground sharp far away. It costs nothing you would notice.'],
    ['Motion Blur', 'Off', 'Off', 'Off', 0, 'Smears the picture when you turn. It is a matter of taste.'],
  ],
  delta: [
    ['Upscaling Quality', 'Performance', 'Balanced', 'Quality', 3, 'The game draws a smaller picture and makes it bigger. At 4K Quality gave 33% more frames, and Performance 72%.'],
    ['Anti-Aliasing Method', 'DLSS or TSR', 'DLSS or TSR', 'DLSS or TSR', 0, 'DLSS on an NVIDIA RTX card. On all others take FSR if you see it, or TSR.'],
    ['Shadows', 'Medium', 'Medium', 'High', 3, 'High wins 7% over Ultra and Medium 11%. Low removes the shadows, so stop at Medium.'],
    ['Global Illumination', 'Medium', 'Medium', 'High', 2, 'The light that falls through the leaves. Medium wins 9% over Ultra. On Low the jungle looks flat and too bright.'],
    ['Textures', 'Medium', 'High', 'Ultra', 1, 'This is about memory: Medium for 8 GB on the graphics card, High for 10 GB, Ultra for 12 GB.'],
    ['Bloom', 'High', 'High', 'High', 0, 'The glow around lights. GameRant found no difference in frames.'],
    ['Depth of Field', 'Off', 'Off', 'High', 1, 'A soft background. It looks nice in cutscenes and gets in the way while you sneak.'],
    ['Motion Blur', 'Off', 'Off', 'Off', 0, 'Smears the picture when you turn. It is a matter of taste.'],
    ['Maximum Frame Rate', '60', '60', '60', 0, 'The game doesn’t go higher. If your PC can’t hold it, 30 feels better than jumping up and down.'],
    ['V-Sync', 'On', 'On', 'On', 0, 'Off if your screen has G-Sync or FreeSync.'],
  ],
};
const DECK: Record<Which, Card> = {
  v: { name: 'On a Steam Deck', ico: 'deck', tag: 'Aim: 60', rows: [['Resolution', '1280 x 800'], ['Effects', 'High'], ['Depth of Field', 'Off'], ['Speed', '60 most of the time'], ['Battery', 'About 16 watts, so it lasts well']] },
  delta: { name: 'On a Steam Deck', ico: 'deck', tag: 'Aim: 30', text: 'Reviewers call it only just playable. Expect drops under 30 in the jungle.', rows: [['Resolution', '1280 x 720'], ['Upscaler', 'TSR on Performance'], ['Shadows and light', 'Low'], ['Textures', 'Low'], ['Bloom, blur, depth', 'Off']] },
};
const CONSOLE: Record<Which, readonly Card[]> = {
  v: [{ name: 'On a console', ico: 'aim', text: 'Nothing to set. It aims for 60 frames on PS4 and Xbox One, and newer consoles hold that well.' }],
  delta: [
    { name: 'PS5 and Xbox Series X', ico: 'aim', text: 'Performance aims for 60 frames, Quality for 30 with a sharper picture. Take Performance, and VRR if your TV has it.' },
    { name: 'PS5 Pro', ico: 'star-plus', text: 'Update to patch 1.2.1 or newer. Since then it has both modes too, and Performance is much steadier than at launch.' },
    { name: 'Xbox Series S', ico: 'slow', text: 'There is one mode, and it aims for 30 frames.' },
  ],
};
const MORE: Record<Which, readonly (readonly [string, string])[]> = {
  v: [['Lower Effects first', 'One step gives back more than all the others together.'], ['Then the clouds and Depth of Field', 'Together about 13 frames a second in NVIDIA’s test.'], ['Then the resolution', '1600 x 900 still looks good on a small screen.']],
  delta: [['Lower Upscaling Quality one step', 'It always helps. The picture gets a little softer.'], ['Close your browser', 'It takes memory from the graphics card, and this game wants 8 to 11 GB.'], ['Set the limit to 30', 'A steady 30 feels better than 45 to 60.']],
};
const SRC = {
  v: src(['NVIDIA: graphics and performance guide', 'https://www.nvidia.com/en-us/geforce/news/metal-gear-solid-v-the-phantom-pain-graphics-and-performance-guide/'], ['PC Gamer: graphics tweaks', 'https://www.pcgamer.com/metal-gear-solid-5-pc-graphics-tweaks-guide/2/'], ['SteamDeckHQ: every Metal Gear on the Deck', 'https://steamdeckhq.com/every-metal-gear-solid-game-on-steam-deck/'], ['Pictures: Konami on Steam', 'https://store.steampowered.com/app/287700/']),
  delta: src(['PC Optimized Settings: every setting measured', 'https://pcoptimizedsettings.com/metal-gear-solid-delta-pc-optimization-settings-guide-ue5-engine-tweaks/'], ['Switchblade Gaming: best settings', 'https://switchbladegaming.com/game-settings/metal-gear-solid-delta-best-settings/'], ['GameRant: best settings', 'https://gamerant.com/best-settings-metal-gear-solid-delta-snake-eater-pc/'], ['Tier1Settings: Shadows and light', 'https://tier1settings.com/best-metal-gear-solid-delta-settings-for-fps/'], ['Twisted Voxel: PC and Steam Deck', 'https://twistedvoxel.com/metal-gear-solid-delta-snake-eater-best-settings-guide-for-pc/'], ['Dbltap: console modes', 'https://www.dbltap.com/guides/metal-gear-solid-delta-console-graphics-quality-performance'], ['Twisted Voxel: the PS5 Pro after patch 1.2.1', 'https://twistedvoxel.com/metal-gear-solid-delta-patch-fixes-ps5-pro-performance-achieves-stable-60-fps/'], ['Pictures: Konami on Steam', 'https://store.steampowered.com/app/2417610/']),
};

export function BestSettings() {
  const [which] = useWhich(), v = which === 'v';
  return (
    <MgPage title="Best settings" art={v ? 'v6' : 'd1'} at={v ? '50% 40%' : '50% 30%'} checked="2026-12-30" noButtons noSpoilers sources={SRC[which]}
      intro={v ? 'What to set on your PC and what each setting costs you. The game is from 2015, so almost any PC runs it well.' : 'What to set on your PC, what each setting costs you, and which mode to take on a console.'}>
      <Section id="pc" title="On a PC" sub="The names are the ones in the game’s own menu."><Settings key={which} dir="metal-gear" pcs={PCS[which]} rows={ROWS[which]} /></Section>
      <Section id="more" title="Still too slow?" sub="In this order. Stop when it runs well.">
        <div className="aa-box mg-pad"><Steps steps={MORE[which]} /></div>
        <p className="aa-note mg-gap">Does it stutter, crash or stay black? Then it isn’t the settings. Go to <a {...to(HOME + '/tools/fix')}>Fix my game</a>.</p>
      </Section>
      <Section id="deck" title="Steam Deck and consoles"><div className="mg-sets"><Cards items={[DECK[which], ...CONSOLE[which]]} /></div></Section>
    </MgPage>
  );
}
