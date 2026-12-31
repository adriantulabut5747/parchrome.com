// The three hub pages, Archive, Resources and Tools, for the game picked in the tabs. The address says which.
import { ToolIndex, useHub, Section } from '~/sections/aaa';
import { MgPage, useWhich } from './core';
import { notFor } from './pages';

const HUBS = {
  Archive: { art: ['v7', 'd1'], intro: ['Everything to look up in The Phantom Pain: S ranks, gear, buddies, unlocks and secrets.', 'Everything to look up in Snake Eater Delta: the no-alert route, bosses, radio numbers, food and secrets.'], title: 'Look it up', say: 'Everything to look up while you play.' },
  Resources: { art: ['v6', 'd3'], intro: ['What you need around The Phantom Pain: mods, save files, fixes and every button.', 'What you need around Snake Eater Delta: mods, save files, fixes and every button.'], title: 'All resources', say: 'Everything around the game.' },
  Tools: { art: ['v3', 'd2'], intro: ['The map of The Phantom Pain, and lists to tick what you have and see what is left. It stays on this device.', 'The map, the best camo for each area of Snake Eater Delta, and a list of what you still miss.'], title: 'All tools', say: 'What you tick stays on this device.' },
};
export function Tools() {
  const [which] = useWhich(), name = useHub(), h = HUBS[name], i = which === 'v' ? 0 : 1;
  return (
    <MgPage checked="2026-12-30" title={name} art={h.art[i]} at="50% 30%" noButtons noSpoilers intro={h.intro[i]}>
      <Section id="all" title={h.title} sub={h.say}><ToolIndex key={which} group={name} skip={notFor(which)} art={`/aaa/home/${which === 'v' ? 'mgv' : 'mgd'}/p/`} /></Section>
    </MgPage>
  );
}
