// Fix my game: pick what is wrong on PC and get the fixes in the order to try them.
import { useState, type ReactNode } from 'react';
import { Section, Seg, Steps } from '~/sections/aaa';
import { ART, GotPage, sources } from '../core';
import SRC from '../data/sources.json';

type Bug = 'crash' | 'slow' | 'deck' | 'sound' | 'legends';
const FIX: Record<Bug, { name: string; lead: ReactNode; steps: readonly (readonly [string, ReactNode])[] }> = {
  crash: { name: 'It crashes', lead: 'Most crashes on PC came down to frame generation or running out of video memory. Try these in order.', steps: [
    ['Turn off frame generation', 'Graphics, then turn off DLSS or FSR frame generation. Crashes around launch were often tied to it, mostly on NVIDIA cards.'],
    ['Lower the heavy settings', 'Drop Textures, Volumetric Fog and Terrain, or set the whole preset to Medium. When the card runs out of memory, faces could also look broken.'],
    ['Check the files', 'In Steam: right-click the game, Properties, Installed Files, Verify integrity of game files.'],
    ['Update everything', 'Your graphics driver, Windows, and the game. Later patches fixed crashes with Steam Input, some Bluetooth headsets on Epic, and Turkish keyboards.'],
    ['Old processor?', 'Patch 4 let processors without AVX2 run the PlayStation part of the game. If you play an old copy, update it.'],
  ] },
  slow: { name: 'Low frame rate', lead: 'The PC version runs smoothly on the right settings. Video memory is what usually runs out first.', steps: [
    ['Turn on an upscaler', 'DLSS, FSR or XeSS on Quality gives back the most for the least.'],
    ['Lower the memory-heavy settings', 'Textures, Volumetric Fog and Terrain cost the most video memory.'],
    ['Try a tested mix', 'Digital Trends found this set about a quarter faster with little visible loss: Textures Medium, Shadows Medium, Level of Detail High, Terrain Low, Volumetric Fog Medium, Screen Space Reflections Low.'],
    ['Leave frame generation for last', 'It adds smoothness but can cause crashes on some cards. Use it only if the game stays stable.'],
  ] },
  deck: { name: 'Steam Deck', lead: 'The game is Steam Deck Verified since Patch 8 (Oct 27, 2025). Two guides agree on aiming for 40 to 45 frames a second.', steps: [
    ['Use FSR', 'Turn on FSR. SteamDeckHQ uses its dynamic resolution aimed at 45 frames a second.'],
    ['Lower shadows, fog and terrain', 'Set Shadows, Volumetric Fog and Terrain to Low and Textures to Medium.'],
    ['Cap the frame rate', 'Set a 45 frames a second cap in the game, and leave frame generation off.'],
    ['Turn on HDR', 'Both guides say the game looks very dark on the Deck without it.'],
  ] },
  sound: { name: 'Sound is wrong', lead: 'The two sound problems on record were both fixed in patches, so update first.', steps: [
    ['Update the game', 'Patch 8 fixed missing sound in the mission Eternal Blue Sky and a crash at start-up on Epic with some Bluetooth headsets.'],
    ['Check the files', 'If it still happens, verify the game files in Steam: Properties, Installed Files, Verify integrity of game files.'],
  ] },
  legends: { name: 'Legends won’t start', lead: 'Legends is the only part of the game that needs an account.', steps: [
    ['Sign in to PlayStation', 'On PC, Legends asks you to sign in with a PlayStation account. The story does not.'],
    ['Get the free add-on', 'Since Patch 8, Legends is a free add-on of its own on PC. Add it from the store page if the menu says it is missing.'],
    ['On a console', 'Sony says Legends on PS4 and PS5 needs PlayStation Plus.'],
    ['Playing with a friend on the other side', 'PC and PlayStation can play together. Invite each other through PlayStation’s friends list.'],
  ] },
};

export function FixMyGame() {
  const [b, setB] = useState<Bug>('crash'), f = FIX[b];
  return (
    <GotPage title="Fix my game" art={ART('vista')} intro="Pick what is wrong and try the fixes in order. Everything here is for the PC version." sources={sources(SRC.fixes)}>
      <Section id="fix" title="What is wrong?">
        <Seg label="Problem" items={(Object.keys(FIX) as Bug[]).map(k => [k, FIX[k].name] as const)} value={b} pick={setB} />
        <div className="aa-box got-fix" aria-live="polite"><p>{f.lead}</p><Steps steps={f.steps} /></div>
      </Section>
    </GotPage>
  );
}
