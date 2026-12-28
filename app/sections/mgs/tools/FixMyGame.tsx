// Fix my game: pick what is wrong and try the fixes in order, plus tested settings for weak PCs and the Steam Deck.
import { useState, type ReactNode } from 'react';
import { Seg, Steps, to, Section } from '~/sections/aaa';
import { HOME, MgPage, src, Tabs, useWhich, type Which } from '../core';
import { Cards, type Card } from '../parts';
import { Ico } from '../signs';

interface Bug { id: string; name: string; lead: string; steps: readonly (readonly [string, ReactNode])[] }
const VERIFY = ['Check the files', 'In Steam: right-click the game, Properties, Installed Files, Verify integrity of game files.'] as const;
const DRIVER = ['Update your graphics driver', 'Get the newest one from NVIDIA, AMD or Intel, then restart the PC.'] as const;

const BUGS: Record<Which, Bug[]> = {
  v: [
    { id: 'crash', name: 'It crashes', lead: 'Most crashes come from an overlay or a broken Windows part, not from the game itself.', steps: [
      DRIVER, ['Close every overlay', 'Switch off the overlays of Steam and NVIDIA. With them the game can freeze after about 20 minutes.'], ['Undo overclocking', 'Put the processor and the graphics card back to their normal speed.'],
      ['Install Visual C++ 2012 again', 'It lies in the game’s folder, under _CommonRedist\\vcredist\\2012. Remove the old one in Windows first, then install both files.'], ['Start it as administrator', 'Right-click mgsvtpp.exe in the game’s folder and pick Run as administrator.'], VERIFY,
      ['On a laptop', 'Tell Windows to use the strong graphics card for the game, and keep the charger in.'], ['On an AMD card', 'Switch off Motion Blur and Camera Shake in the options.'] ] },
    { id: 'slow', name: 'Low frame rate', lead: 'The game runs well on old PCs. If it stutters, one setting is almost always to blame.', steps: [
      ['Effects from Extra High to High', 'Start here. PC Gamer and NVIDIA both found it to be the most expensive one.'], ['Ambient Occlusion from Extra High to High', 'You lose a little shadow in the corners.'], ['Switch off Depth of Field', 'It gives back about five frames a second.'],
      ['Leave Post Processing on High', 'Lower also removes the smoothing of edges, and the game looks jagged.'], ['Move it to an inside drive', 'From a USB drive, the world loads in with small stops.'] ] },
    { id: 'picture', name: 'Black or shaky picture', lead: 'Two old problems with easy fixes.', steps: [
      ['Black screen with white squares', 'Raise the resolution in the options, then restart the game.'], ['The camera turns by itself', 'Unplug every controller, wheel or flight stick you are not using.'], ['Bars on an ultrawide screen', <>The free MGSVFix fills the screen. It is on our <a {...to(HOME + '/tools/mods?game=v')}>mods page</a>.</>] ] },
    { id: 'save', name: 'It can’t save', lead: 'The message is “Failed to create save data”.', steps: [
      ['Make room', 'Free a few gigabytes on the drive with your Steam folder.'], VERIFY, ['Never delete the folder 311340', <>It looks like another game, but your save is in it. The <a {...to(HOME + '/tools/save-files?game=v')}>save files page</a> explains both folders.</>] ] },
    { id: 'mods', name: 'A mod broke it', lead: 'Endless loading and crashes after a new mod can be undone.', steps: [
      ['Bring back the clean game', 'SnakeBite, Settings, Restore Backup Game Files. This takes every mod out.'], VERIFY, ['Make a new backup', 'Run SnakeBite’s setup wizard once more.'], ['Mods back in, one by one', 'Newest versions first. Leave out the old ones made for an earlier version of the game.'] ] },
  ],
  delta: [
    { id: 'stutter', name: 'It stutters', lead: 'A lot of the stutter is the game preparing its graphics for the first time.', steps: [
      ['Let the first start finish', 'The game prepares its graphics for about three minutes. Don’t skip or close it. After a new driver it does this once more.'], ['Install it on an SSD', 'From a hard drive, each new area loads in with stops.'], ['Switch off Motion Blur', 'The picture gets clearer when you turn.'], ['Limit it to 30 or 60', 'The game only knows these two. If your PC jumps between 45 and 60, a steady lower number feels better.'] ] },
    { id: 'slow', name: 'Low frame rate', lead: 'Ultra costs a lot and shows little. High is the right place to start.', steps: [
      ['Graphics Quality from Ultra to High', 'Tests got 13 to 24% more frames from this alone.'], ['Switch on an upscaler', 'DLSS on NVIDIA, FSR on AMD, or TSR on any card. Quality for 1080p, Balanced for 1440p and 4K.'], ['Shadows to Medium', 'About 11% more frames.'], ['Global Illumination to High or Medium', 'It is the light in the jungle. Below Medium it looks flat.'], ['Close your browser', 'The game wants 7 to 10 GB of memory on the graphics card.'] ] },
    { id: 'crash', name: 'It crashes', lead: 'Patch 1.1.3 repaired most crashes, so update first.', steps: [
      ['Update the game', 'The newest version we know of is 1.2.4, from January 2026.'], ['Close every overlay', 'Discord, MSI Afterburner and Steam.'], DRIVER, ['Unplug a controller or second screen', 'Several players could start the game after that.'], ['“Out of video memory” on a 13th or 14th gen Intel', 'It is the processor, not the memory. Install the newest BIOS from the maker of your mainboard.'],
      ['Tell your antivirus', 'Allow MGSDelta.exe and MGSDelta-Win64-Shipping.exe.'], VERIFY, ['A crash after the first fight with Volgin', 'If you added ray tracing lines to Engine.ini yourself, take them out.'] ] },
    { id: 'picture', name: 'Ultrawide and 60 frames', lead: 'What the game can and can’t do by itself.', steps: [
      ['Ultrawide', 'It fills 21:9 screens since patch 1.2.1, from October 30, 2025. Cutscenes keep their bars.'], ['More than 60 frames', 'The game stops at 60. A mod can lift that, but its maker calls it a test, and some scenes can break.'], ['No bars in cutscenes', <>MGSDeltaFix removes them. It is on our <a {...to(HOME + '/tools/mods?game=delta')}>mods page</a>.</>] ] },
    { id: 'console', name: 'On a console', lead: 'Patches made it better, but no console holds 60 all the time.', steps: [
      ['Pick Performance for fights', 'It aims for 60 frames. Digital Foundry found the Xbox Series X the smoothest of all.'], ['Pick Quality if the swings bother you', 'It is a steady 30, and sharper.'], ['Xbox Series S', 'It only has 30 frames.'], ['PS5 Pro', 'Tests at launch found it no better than a normal PS5.'], ['Use VRR', 'If your TV has it, switch it on. It hides most of the drops.'] ] },
  ],
};

const BUG: Record<string, string> = { crash: 'crash', slow: 'slow', picture: 'screen', save: 'save-files', mods: 'mods', stutter: 'ssd', console: 'aim' };
const SETS: Record<Which, Card[]> = {
  v: [
    { name: 'Weak PC', ico: 'slow', tag: 'Aim: 60', rows: [['Resolution', '1080p, or 900p on very old cards'], ['Effects', 'High'], ['Ambient Occlusion', 'High, then Off'], ['Post Processing', 'High'], ['Depth of Field', 'Off'], ['Motion Blur', 'Off']] },
    { name: 'Steam Deck', ico: 'deck', tag: 'Aim: 60', rows: [['Resolution', '1280 x 800'], ['Effects', 'High'], ['Depth of Field', 'Off'], ['Speed', '60 most of the time'], ['Battery', 'About 16 watts, so it lasts well']] },
    { name: 'Strong PC', ico: 'gpu', tag: 'Looks best', rows: [['Everything', 'Extra High'], ['Effects', 'High if it ever drops under 60'], ['Even further', 'The mod Beyond Ultra Settings']], href: HOME + '/tools/mods?game=v', link: 'See the mod' },
  ],
  delta: [
    { name: 'Weak PC', ico: 'slow', tag: 'Aim: 60', rows: [['Resolution', '1080p'], ['Upscaler', 'DLSS, FSR or TSR on Quality'], ['Graphics Quality', 'Medium'], ['Shadows', 'Medium'], ['Global Illumination', 'Medium'], ['Motion Blur', 'Off']] },
    { name: 'Steam Deck', ico: 'deck', tag: 'Aim: 30', text: 'Reviewers call it only just playable. Expect drops under 30 in the jungle.', rows: [['Resolution', '1280 x 720'], ['Upscaler', 'TSR on Performance'], ['Everything', 'Low'], ['Bloom, blur, depth', 'Off']] },
    { name: 'Strong PC', ico: 'gpu', tag: 'Looks best', rows: [['Graphics Quality', 'High. Ultra costs up to 24%'], ['Upscaler', 'Quality or Balanced'], ['Shadows', 'High'], ['Global Illumination', 'High']] },
  ],
};

export function FixMyGame() {
  const [which, pick] = useWhich();
  return (
    <MgPage tabs={<Tabs which={which} pick={pick} />} title="Fix my game" art={which === 'v' ? 'v1' : 'd8'} at="50% 40%" noButtons noSpoilers intro="Pick what is wrong and try the fixes from top to bottom. Below are settings for weak PCs and the Steam Deck." sources={which === 'v' ? src(
      ['PC Gamer: graphics tweaks', 'https://www.pcgamer.com/metal-gear-solid-5-pc-graphics-tweaks-guide/2/'], ['NVIDIA: graphics guide', 'https://www.nvidia.com/en-us/geforce/news/metal-gear-solid-v-the-phantom-pain-graphics-and-performance-guide/'], ['GamingBolt: PC errors', 'https://gamingbolt.com/?p=242954'], ['SteamDeckHQ: every Metal Gear on the Deck', 'https://steamdeckhq.com/every-metal-gear-solid-game-on-steam-deck/'], ['MGSV Modding Wiki: when mods break', 'https://mgsvmodding.wiki/Troubleshooting/'],
    ) : src(
      ['Switchblade Gaming: best settings', 'https://switchbladegaming.com/game-settings/metal-gear-solid-delta-best-settings/'], ['Gamepressure: crashes', 'https://www.gamepressure.com/newsroom/crashes-during-shaders-compilation-and-fatal-error-in-metal-gear/z184cb'], ['Gamepressure: ultrawide', 'https://www.gamepressure.com/newsroom/does-metal-gear-solid-delta-support-ultrawide-players-with-219-mo/z884c9'], ['Gamepressure: the 60 frame limit', 'https://www.gamepressure.com/newsroom/players-complain-about-60-fps-lock-in-metal-gear-solid-delta-howe/z784c8'], ['VGC: Series X and PS5', 'https://www.videogameschronicle.com/news/metal-gear-solid-delta-runs-smoother-on-xbox-series-x-than-ps5-and-pro-but-series-s-is-hard-to-recommend-analysis-finds'], ['Dbltap: console modes', 'https://www.dbltap.com/guides/metal-gear-solid-delta-console-graphics-quality-performance'], ['Twisted Voxel: PC and Steam Deck', 'https://twistedvoxel.com/metal-gear-solid-delta-snake-eater-best-settings-guide-for-pc/'], ['Sportskeeda: Steam Deck', 'https://www.sportskeeda.com/gaming-tech/best-metal-gear-solid-delta-snake-eater-settings-steam-deck'], ['MGSDeltaFix', 'https://codeberg.org/Lyall/MGSDeltaFix'],
    )}>
      <Fix key={which} bugs={BUGS[which]} />
      <Section id="settings" title="Settings that work" sub={which === 'v' ? 'The game is from 2015, so almost any PC runs it well.' : 'Start with these, play ten minutes in the jungle, then raise one thing at a time.'}><div className="mg-sets"><Cards items={SETS[which]} /></div></Section>
    </MgPage>
  );
}
function Fix({ bugs }: { bugs: Bug[] }) {
  const [id, set] = useState(bugs[0].id), b = bugs.find(x => x.id === id)!;
  return (
    <Section id="fix" title="What is wrong?">
      <div className="mg-bar"><Seg label="Problem" items={bugs.map(x => [x.id, x.name] as const)} value={id} pick={set} /></div>
      <div className="aa-box mg-pad mg-fix" aria-live="polite"><p className="mg-lead"><Ico n={BUG[b.id]} />{b.lead}</p><Steps steps={b.steps} /></div>
    </Section>
  );
}
