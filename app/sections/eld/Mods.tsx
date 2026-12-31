// Mods: what to do before the first one, four ready sets, and every mod with its real page.
import { Fold, Key, Missable, ModList, Page, Paste, Steps, Section } from '~/sections/aaa';
import './eld.css';
import { CHECKED, ELD } from './data';
import { MODS, PACKS } from './modList';

const SOURCES = [
  ['Nexus Mods: the page of each mod', 'https://www.nexusmods.com/eldenring/mods/510'], ['Seamless Co-op: how to install it', 'https://ersc-docs.github.io/how-to-install-and-update'], ['Seamless Co-op: with other mods', 'https://ersc-docs.github.io/seamless-modding/'],
  ['PC Gamer: the best mods', 'https://www.pcgamer.com/elden-ring-mods'], ['Windows Central: anti-cheat off and on', 'https://www.windowscentral.com/how-disable-anti-cheat-elden-ring'], ['me3', 'https://github.com/garyttierney/me3/releases'],
] as const;
export const Mods = () => (
  <Page game={ELD} className="eld-page" checked={CHECKED} title="Mods" art="/aaa/elden-ring/photos/fire-spirit.webp" intro="The best mods for Elden Ring on PC, picked by hand: five to start with, four ready sets, and the rest by what they change." sources={SOURCES} noButtons noSpoilers>
    <ModList game="eld" mods={MODS} packs={PACKS} rules="Mods need the anti-cheat off, and going online with one can get you banned. Only Seamless Co-op goes online, on its own servers." />
    <Section id="first" title="Before the first mod" sub="Five minutes that keep your game and your account safe.">
      <Missable title="Never go online with a mod">Mods need the anti-cheat off. If you go online with a mod, or with a save that a mod changed, you can get banned. Only Seamless Co-op goes online, on its own servers.</Missable>
      <div className="aa-box eld-pad eld-gap"><Steps steps={[
        ['Copy your save', <>Copy this whole folder to the desktop. <Paste text="%APPDATA%\EldenRing" /></>],
        ['Set the game to offline', 'In the game: System, Network, Launch Setting, Play Offline.'],
        ['Look at the version', 'Every update of the game can break a mod until its maker updates it. Read the date on its page before you download.'],
        ['Put them in one at a time', 'Start the game after each one. When it crashes, you know which one did it.'],
      ]} /></div>
    </Section>
    <Section id="trouble" title="When something breaks" sub="It is nearly always one of these.">
      <Fold title="“Inappropriate activity detected”" sub="Normal with the anti-cheat off. Not normal with Seamless Co-op.">With the toggler or Elden Mod Loader you can ignore it and play offline. When Seamless Co-op shows it, the mod didn’t load. Your antivirus often took a file away. Let the game folder through and unzip the mod again.</Fold>
      <Fold title="It worked before the last update" sub="The mod is older than the game.">Look at the mod’s page for a new version. For mods that change regulation.bin, let Steam check the game files first, then put the new file in.</Fold>
      <Fold title="Two mods, and only one works" sub="Both want the same file.">Only one mod can change regulation.bin. Convergence, Reforged, Easy Mode and the randomizers all do. Pick one of them, or let the randomizer merge the other where its page says it can.</Fold>
      <Fold title="I want everything back to normal" sub="Mods out, files checked, old save back.">Take the mod files out, or rename dinput8.dll. Let Steam check the game files: Properties, Installed Files, Verify. Switch the anti-cheat back on, and put the save you copied before the first mod back in. Only then go online.</Fold>
      <div className="eld-gap"><Key href="/elden-ring/tools/fix" end="go">Fix my game</Key></div>
    </Section>
  </Page>
);
