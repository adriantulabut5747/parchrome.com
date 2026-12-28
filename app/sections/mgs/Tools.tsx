// The three hub pages, Archive, Resources and Tools, for the game picked in the tabs. The address says which.
import { ToolIndex, useHub, Section } from '~/sections/aaa';
import { MgPage, Tabs, useWhich } from './core';
import { notFor } from './pages';

const HUBS = {
  Archive: { art: ['v7', 'd1'], intro: ['Everything to look up in The Phantom Pain: the map, S ranks, gear, buddies, unlocks and secrets.', 'Everything to look up in Snake Eater Delta: the map, no-alert route, bosses, radio numbers, food and secrets.'], title: 'Look it up', say: 'Each page checked against at least two guides.' },
  Resources: { art: ['v6', 'd3'], intro: ['What you need around The Phantom Pain: mods, save files, fixes and every button.', 'What you need around Snake Eater Delta: mods, save files, fixes and every button.'], title: 'All resources', say: 'Free, and tried before they went on this page.' },
  Tools: { art: ['v3', 'd2'], intro: ['Tick what you have in The Phantom Pain and see what is left. It stays on this device.', 'The best camo for each area of Snake Eater Delta, and a list of what you still miss.'], title: 'All tools', say: 'Free, with nothing to install.' },
};
export function Tools() {
  const [which, pick] = useWhich(), name = useHub(), h = HUBS[name], i = which === 'v' ? 0 : 1;
  return (
    <MgPage title={name} art={h.art[i]} at="50% 30%" tabs={<Tabs which={which} pick={pick} />} noButtons noSpoilers intro={h.intro[i]}>
      <Section id="all" title={h.title} sub={h.say}><ToolIndex key={which} group={name} skip={notFor(which)} /></Section>
    </MgPage>
  );
}
