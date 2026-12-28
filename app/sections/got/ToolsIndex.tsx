// The three hub pages: Archive, Resources and Tools. The address says which.
import { Section, ToolIndex, useHub } from '~/sections/aaa';
import { ART, GotPage } from './core';

const HUBS = {
  Archive: { art: 'vista', intro: 'Everything to look up in Ghost of Tsushima: the map, the legends, the duels, armor, skills and photo spots.', title: 'Look it up', sub: 'The answer first, checked against at least two guides.' },
  Resources: { art: 'traveler', intro: 'What you need around the game: mods, save files, fixes and every button.', title: 'All resources', sub: 'Free, for PC and PlayStation.' },
  Tools: { art: 'ride', intro: 'Tick what you have done and see what is left. It stays on this device.', title: 'All tools', sub: 'Free, with nothing to install.' },
} as const;
export function ToolsIndex() {
  const name = useHub(), h = HUBS[name];
  return <GotPage title={name} art={ART(h.art)} intro={h.intro} noButtons noSpoilers><Section id="all" title={h.title} sub={h.sub}><ToolIndex group={name} /></Section></GotPage>;
}
