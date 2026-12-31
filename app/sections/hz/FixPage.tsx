// Fix my game, for both games: the shared box that gives one step at a time (../ac/Fixer).
// The steps come from Nixxes, the studio that made the PC versions.
import type { ReactNode } from 'react';
import { Section, type Source } from '~/sections/aaa';
import { Fixer, type Fix, type FixStep } from '../ac/Fixer';
import { HzPage, type HzId } from './core';

export const nixxes = (name: string, id: number): Source => ['Nixxes: ' + name, 'https://support.nixxes.com/hc/en-us/articles/' + id];
export const NIXXES = [nixxes('the game crashes after an update', 48432101578003), nixxes('error 0x887A0006', 48432148837011), nixxes('out of video memory', 48432211152403), nixxes('overlays and other programs', 48432157630355), nixxes('stutter and antivirus', 48431928998675), nixxes('the game is not saving', 48431335652371), nixxes('sound', 48432010486931), nixxes('Windows version', 48431477580051), nixxes('PlayStation errors', 48431980891667)] as const;

const s = (what: string, how: string, paste?: string): FixStep => ({ do: what, how, ...(paste && { paste }) });
export const step = s;
const VERIFY = s('Check the game files', 'Steam: right-click the game, Properties, Installed Files, Verify. Epic: Library, the three dots under the game, Manage, Verify.');
const OVERLAY = s('Close what draws over the game', 'MSI Afterburner, RivaTuner, Overwolf, OBS, ReShade and the filters of the NVIDIA app. SteelSeries Sonar and Logitech G HUB can do it too.');
const TEXTURES = 'Lower Textures by one step';
export const COMMON = {
  crash: { id: 'crash', name: 'It crashes while I play', when: 'Now and then, or with the error 0x887A0006.', steps: [OVERLAY, s('Turn off frame generation', 'It is in the display settings. Try a lower preset too.'), s('Install your graphics driver again', 'Pick the clean installation when it asks.'), s('Undo any overclock', 'Of the processor, the memory and the graphics card.'), s('Intel, 13th or 14th generation? Update the BIOS', 'These processors can be unstable by themselves. The maker of your mainboard has the newest BIOS.'), VERIFY] },
  update: { id: 'update', name: 'It crashes since an update', when: 'It worked yesterday.', steps: [s('Take out all mods', 'A mod made for the old version is the usual reason.'), VERIFY, s('Go back to an older version', 'Steam: right-click the game, Properties, Game Versions & Betas. Pick the version before this one.')] },
  memory: { id: 'memory', name: 'Out of video memory', when: 'The game says it used more than your PC has.', steps: [s('Let Windows manage its memory', 'Press Windows and R and paste this. Open Advanced, Performance, Settings, Advanced, Change. Tick “Automatically manage paging file size”, then restart.', 'sysdm.cpl'), s(TEXTURES, 'They use the most video memory by far.'), s('Close your browser', 'It uses video memory too.')] },
  stutter: { id: 'stutter', name: 'It stutters', when: 'The frame rate is fine, but it isn’t smooth.', steps: [s('Tell your antivirus to leave the game alone', 'Add the game as an exception. Players had this most with Malwarebytes, when Real-Time or Ransomware Protection was on.'), OVERLAY, s(TEXTURES, 'A full graphics card has to swap textures all the time.'), s('Install it on an SSD', 'The game loads the world while you walk.')] },
  slow: { id: 'slow', name: 'Low frame rate', when: 'It runs, but slowly.', steps: [s('Turn on an upscaler', 'DLSS on an NVIDIA RTX card, FSR on any other. Start with Quality.'), s('Lower the shadows', 'Shadow Quality gives back the most. Best Settings has a list for your PC.'), s('Turn on frame generation last', 'AMD says to have about 60 frames before you do. Below that it feels slow.'), s('DLSS Frame Generation isn’t in the menu?', 'It needs an RTX 40 card or newer. In Windows, search for Graphics settings, turn on Hardware-accelerated GPU scheduling, and restart.')] },
  sound: { id: 'sound', name: 'No sound, or bad sound', when: 'Or it comes out of the wrong speaker.', steps: [s('Pick your speakers in Windows', 'Open the sound settings and choose the right device.'), s('Unplug what you don’t use', 'Old headsets, and screens with speakers.'), s('Turn off sound programs', 'SteelSeries Sonar and Logitech G HUB for a start.'), s('Update the sound driver', 'Device Manager, Sound, right-click your device, Update driver.')] },
  pad: { id: 'pad', name: 'The controller does nothing', when: 'Or it presses the wrong buttons.', steps: [s('Turn off Steam Input', 'Right-click the game in Steam, Properties, Controller, and pick Disable Steam Input. If it was off, try it on.'), s('Unplug every other controller', 'Wheels and flight sticks too.'), s('Use a cable for a DualSense', 'Its triggers and fine vibration only work with a cable.')] },
} satisfies Record<string, Fix>;
export const saving = (folder: string): Fix => ({ id: 'save', name: 'It doesn’t save', when: 'Or your progress is gone the next day.', steps: [s('Let the game write in Documents', 'Windows Security, Virus & threat protection, Ransomware protection: turn off Controlled folder access, or allow the game.'), s('Sign in to OneDrive, if you use it', 'It often looks after your Documents, where the saves are.'), s('Look at your other security software', 'It can block the game too.'), s('Look if the files are there', 'Your saves are in this folder.', folder)] });
export const start = (cpu: string): Fix => ({ id: 'start', name: 'It doesn’t start', when: 'Nothing happens, or it closes at once.', steps: [s('Update Windows', 'You need Windows 10 version 1909 or newer. The DirectStorage error 80070057 comes from an old Windows as well.'), s('Look at your processor', cpu), s('Turn off compatibility mode', 'Right-click the .exe of the game, Properties, Compatibility, and untick everything. Do the same for Steam or Epic.'), s('Take out the PlayStation tool and put it back', 'For errors that name the PlayStation PC SDK. Remove “PlayStation PC SDK Runtime” in Windows, under Add or remove programs. Then run install_pspc_sdk_runtime.bat in the folder of the game.'), VERIFY] });

export function FixPage({ game, art, at, fixes, pics, sources, children }: { game: HzId; art: number; at?: string; fixes: readonly Fix[]; /** The picture behind each problem: 1 to 8 of the gallery. */ pics: Record<string, number>; sources: readonly Source[]; /** Where else to look, under the box. */ children: ReactNode }) {
  return (
    <HzPage game={game} checked="2026-12-30" title="Fix my game" art={art} at={at} noButtons noSpoilers intro="Pick what is wrong and do one step at a time. Try the game after each one. For PC and Steam Deck." sources={sources}>
      <Section id="problem" title="What is wrong?">
        <Fixer fixes={fixes} pic={id => `/aaa/home/${game}/${pics[id]}-m.webp`} help={['Nixxes’ help', 'https://support.nixxes.com/hc/en-us']} last="Write to Nixxes, the studio that made the PC version. Say which steps you tried." />
        <p className="aa-note hz-after">{children}</p>
      </Section>
    </HzPage>
  );
}
