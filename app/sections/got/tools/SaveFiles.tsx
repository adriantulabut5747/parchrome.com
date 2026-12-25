// Save files: where the PC save lives, with a copy button, how to swap one in safely, and ready saves (placeholders for now).
import { SaveFiles as Files, Section } from '~/sections/aaa';
import { ART, Go, GotPage, sources } from '../core';
import SRC from '../data/sources.json';

export function SaveFiles() {
  return (
    <GotPage title="Save files" art={ART('ride')} intro="Where your save lives on PC, how to put another one in without losing yours, and ready saves to start from." sources={sources(SRC.saves)}>
      <Section id="files" title="Save files" sub="Ready saves to start from, and where they go.">
        <Files
          files={[
            { name: 'Everything done', progress: 'Tsushima and Iki at 100%, ready for New Game+', version: "Director's Cut on PC" },
            { name: 'Start of Iki Island', progress: 'Act 2 just begun, the boat to Iki ready', version: "Director's Cut on PC" },
            { name: 'Before the last act', progress: 'Acts 1 and 2 done, every side tale open', version: "Director's Cut on PC" },
          ]}
          places={[
            { name: 'Steam', path: "%USERPROFILE%\\Documents\\Ghost of Tsushima DIRECTOR'S CUT\\<your Steam ID>\\" },
            { name: 'Epic Games Store', path: "%USERPROFILE%\\Documents\\Ghost of Tsushima DIRECTOR'S CUT\\", sure: false },
          ]}
          steps={[
            ['Close the game', 'Quit to the desktop first.'],
            ['Turn off cloud saves for now', 'In Steam: right-click the game, Properties, General, and switch off Steam Cloud, so it can’t put your old save back.'],
            ['Put the file in', 'Paste the path above into File Explorer’s address bar. Your saves are named like manual_0000.sav; a new file with the same name replaces that slot.'],
            ['Start and load', 'Start the game and load the save. Turn Steam Cloud back on once you are happy.'],
          ]}
          warn="Saves don't officially move between Steam and Epic, or from a PlayStation to a PC."
        />
        <p className="aa-note got-gap">On Epic, the save folder holds one more folder named after your account, and we could not yet confirm its name. Open the folder above and look for the one with .sav files inside.</p>
      </Section>
      <Section id="more" title="Also"><p className="aa-note">Want to see what is still missing in your own game? The <Go href="tools/save-check">save check</Go> lists it, ticked from the map.</p></Section>
    </GotPage>
  );
}
