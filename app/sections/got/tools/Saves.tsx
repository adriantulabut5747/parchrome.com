// Saves: tick off what is done by hand (no reader exists for this game's saves), and the save folder with ready files.
import { SaveCheck, SaveFiles, Section, type SaveGroup } from '~/sections/aaa';
import { ART, GotPage, HOME, sources } from '../core';
import PINS from '../data/pins.json';
import SRC from '../data/sources.json';

const KINDS: [kind: string, name: string][] = [
  ['mythic', 'Mythic Tales'], ['fox-den', 'Fox dens'], ['shinto-shrine', 'Shinto shrines'], ['hot-spring', 'Hot springs'], ['bamboo-strike', 'Bamboo strikes'], ['haiku', 'Haiku spots'],
  ['lighthouse', 'Lighthouses'], ['pillar-of-honor', 'Pillars of Honor'], ['singing-cricket', 'Singing crickets'], ['hidden-altar', 'Hidden altars'],
  ['animal-sanctuary', 'Animal sanctuaries'], ['archery-challenge', 'Archery challenges'], ['memory', 'Memories of your father'], ['forgotten-shrine', 'Forgotten shrines'],
];
const GROUPS: SaveGroup[] = KINDS.map(([k, name]) => {
  const list = PINS.filter(p => p.kind === k);
  return { id: k, name, sub: [...new Set(list.map(p => p.sheet === 'iki' ? 'Iki' : 'Tsushima'))].join(' and '), byHand: true,
    items: list.map(p => ({ id: p.id, name: p.name, how: p.region, href: `${HOME}/map?pin=${p.id}` })) };
});

export function Saves() {
  return (
    <GotPage title="Save check & save files" art={ART('ride')} intro="Tick off what you have done, and find your save folder with the files to drop in it." sources={sources(SRC.saves)}>
      <Section id="check" title="What is still missing?" sub="The ticks are shared with the map: tick a pin there and it is ticked here too.">
        <SaveCheck groups={GROUPS} why={<>No tool can read this game's save files yet, on PC or PlayStation, so this list is ticked by hand. Nothing you tick leaves this device.</>} />
      </Section>
      <Section id="files" title="Save files" sub="Ready saves to start from, and where they go.">
        <SaveFiles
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
    </GotPage>
  );
}
