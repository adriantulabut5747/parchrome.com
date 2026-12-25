// Fix my game: pick what is wrong, then do the steps from the top. Rockstar's own help pages first, then what players measured.
import { useEffect, useState } from 'react';
import { Fold, Key, Paste, Steps, type Step } from '~/sections/aaa';
import { Ico, Sec } from './bits';
import { GtaPage } from './GtaPage';

const R = 'https://support.rockstargames.com/articles/';
const SOURCES = [
  ['Rockstar: help with crashes and slow play', R + '1yIMMXYwArdpjqwe6RDItY/gtav-pc-solucao-de-problemas-instalacao-erros-travamentos-desempenho-ruim'], ['Rockstar: ERR_GFX_STATE', R + '2vEOZW3tzshakakcwRvakg/grand-theft-auto-v-on-pc-crashing-with-err_gfx_state-error'], ['Rockstar: Legacy exited unexpectedly', R + '4bF9wZ3rxdPbBQSEAA2Xfq'], ['Rockstar: launch commands', R + '2VjbVziQCiTiiVhDbmnexc/full-list-of-command-line-parameters-for-grand-theft-auto-v-on-pc'],
  ['Switchblade Gaming: GTA 5 on Steam Deck', 'https://www.switchbladegaming.com/game-settings/gta-5-steam-deck/'], ['PC Gamer: GTA Online and Steam Deck', 'https://pcgamer.com/games/grand-theft-auto/gta-online-is-no-longer-compatible-with-steam-deck-thanks-to-its-new-anti-cheat-software-despite-battleye-having-an-opt-in-system-for-this-sort-of-thing'],
] as const;
interface Fix { id: string; icon: string; name: string; short: string; steps: Step[]; more?: React.ReactNode }
const VERIFY: Step = ['Check the game files', 'Steam: right-click the game, Properties, Installed Files, Verify. Rockstar launcher: Settings, the game, Verify integrity. Epic: the three dots, Manage, Verify.'];
const MODS: Step = ['Take your mods out', 'Every mod and dinput8.dll, and Script Hook V. After an update of the game they are the first thing that breaks.'];
const DRIVER: Step = ['Update your graphics driver', 'From NVIDIA, AMD or Intel, not from Windows Update.'];
const FIXES: Fix[] = [
  { id: 'start', icon: 'power', name: 'It doesn’t start', short: 'The launcher opens, then nothing.', steps: [MODS, VERIFY, DRIVER, ['Run the two installers that come with the game', 'In the game’s folder, open Redistributables and run DirectX and Visual C++.'], ['Let it past your antivirus', 'Add the game’s folder as an exception.'], ['Read launcher.log', 'It is in Documents, Rockstar Games, GTAV. The last lines say what failed.']] },
  { id: 'unexpected', icon: 'crash', name: '“Exited unexpectedly”', short: 'The Rockstar launcher shows this after a crash.', steps: [MODS, VERIFY, ['Remove the game and the Rockstar launcher', 'Copy your save folder first.'], ['Delete what the launcher left behind', 'Social Club and Launcher, under Rockstar Games in Program Files and in Documents. Leave the GTA V folder alone, your saves are in it.'], ['Restart the PC and install again', 'The launcher first, then the game.']] },
  { id: 'gfx', icon: 'gpu', name: 'ERR_GFX_STATE', short: 'The graphics card gave up.', steps: [DRIVER, ['Still there? Go one driver back', 'A few new drivers cause it themselves.'], ['Switch to DirectX 12', 'Settings, Graphics. Set Advanced Settings to Unlocked, then pick DirectX 12 under Graphics API.'], ['Tick two boxes', 'In the game’s folder, right-click GTAV.exe. Under Properties, Compatibility, tick Run this program as administrator and Disable fullscreen optimizations.']] },
  { id: 'black', icon: 'screen', name: 'Black screen or wrong size', short: 'You hear it, but see nothing.', steps: [['Press Alt and Enter', 'It switches between window and full screen.'], ['Start it in safe mode once', <>Put this in the launch options. It starts with the lowest settings and doesn’t save them.<Paste text="-safemode" /></>], ['Or make it build new settings', <>In Documents, Rockstar Games, GTA V, rename <b>settings.xml</b>. The game writes a new one.</>]] },
  { id: 'stutter', icon: 'slow', name: 'It stutters', short: 'Fast, but not smooth.', steps: [['Cap the frame rate', 'At your screen’s rate or lower. Legacy starts to jump when it nears 180 frames a second.'], ['Put the game on an SSD', 'The city loads while you drive.'], ['Turn down grass and the distance sliders', 'They hit the processor the hardest.'], ['Close what records or draws over the game', 'Overlays, recorders and browsers.']] },
  { id: 'slow', icon: 'speed', name: 'It is slow', short: 'A weak PC or an old laptop.', steps: [['MSAA off, FXAA on', 'It gives you the most frames for the least loss.'], ['Grass, water and shadows on Normal', 'Then reflections, if you need more.'], ['Everything in the advanced page to zero or off', 'Distance scaling, high detail streaming and long shadows.'], ['Lower the crowd', 'Population density and variety at the half.'], ['Laptop: plug it in', 'And pick the real graphics card for GTA 5 in the Windows graphics settings.']], more: <Key href="/gta-5/tools/can-i-run-it" end="go">Can I run it</Key> },
  { id: 'deck', icon: 'deck', name: 'Steam Deck', short: 'Story yes, GTA Online no.', steps: [['Take Legacy', 'It needs less power, so the battery lasts about an hour longer.'], ['Set 40 Hz and 40 frames', 'In the quick menu, under Performance.'], ['Textures High, the rest Normal', 'MSAA off, FXAA on, distance scaling as high as it stays smooth.'], ['The story won’t start?', <>Put this in the launch options in Steam.<Paste text="-nobattleye" /></>], ['GTA Online won’t start', 'Rockstar’s anti-cheat isn’t turned on for the Deck. There is no fix for it.']] },
  { id: 'save', icon: 'save-files', name: 'My save is gone', short: 'Or an old one came back.', steps: [['Don’t save over anything', 'Close the game first.'], ['Look in the save folder', <>There can be more than one folder with eight characters, one for each Rockstar account.<Paste text="Documents\Rockstar Games\GTA V\Profiles\" /></>], ['Try the autosave', 'SGTA50015 is the last one the game made by itself.'], ['An old one comes back?', 'Turn off cloud saves in the Rockstar launcher and Steam, then put your copy in again.']], more: <Key href="/gta-5/tools/save-files" end="go">The save folders</Key> },
];
export function FixPage() {
  const [on, pick] = useState('start'), f = FIXES.find(x => x.id === on)!;
  useEffect(() => { const h = location.hash.slice(1); if (FIXES.some(x => x.id === h)) pick(h); }, []);
  return (
    <GtaPage pic="fix" at="50% 40%" title="Fix my game" intro="Pick what is wrong, then go down the steps. Try the game after each one and stop when it works." sources={SOURCES} noButtons noSpoilers>
      <Sec id="problem" title="What is wrong" by="Trevor" say="Broken? Pick it, then do the steps from the top.">
        <div className="aa-item-row g5-fix">
          <ul className="aa-item-l">{FIXES.map(x => <li key={x.id}><button type="button" aria-pressed={x.id === on} onClick={() => { pick(x.id); history.replaceState(null, '', '#' + x.id); }}><Ico n={x.icon} />{x.name}</button></li>)}</ul>
          <article className="aa-box g5-pad" aria-live="polite"><h3><Ico n={f.icon} />{f.name}</h3><p className="g5-dim">{f.short}</p><Steps key={f.id} steps={f.steps} />{f.more && <div className="g5-more">{f.more}</div>}</article>
        </div>
      </Sec>
      <Sec id="also" title="Good to know" ico="tips" say="Where options go, consoles, and stuck missions.">
        <Fold title="Where do I put a launch option" sub="Steam and Rockstar.">In Steam, right-click the game and open Properties. The box is at the bottom of General. Without Steam, make a text file named <b>commandline.txt</b> in the game’s folder and write the option in it.</Fold>
        <Fold title="On a console" sub="Four things, in this order.">Restart the console, not only the game. Free up some space on the disk. Install the newest update. If one save won’t load, load the one before it: the game keeps an autosave next to your own.</Fold>
        <Fold title="A mission won’t go on" sub="A marker doesn’t show or a door stays shut.">Save, close the game and load the save again. Turn off all cheats and take out mods. If you are stuck in the middle of a mission, fail it on purpose and start from the last checkpoint.</Fold>
      </Sec>
    </GtaPage>
  );
}
