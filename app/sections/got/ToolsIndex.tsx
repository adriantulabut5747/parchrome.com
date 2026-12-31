// The three hub pages: Archive, Resources and Tools. The address says which. Each card takes its picture from public/aaa/home/got/p/.
import { Section, ToolIndex, useHub } from '~/sections/aaa';
import { ART, GotPage } from './core';

const HUBS = {
  Archive: { art: 'archive', intro: 'Everything to look up in Ghost of Tsushima: the tales, the duels, the armor.', title: 'All pages' },
  Resources: { art: 'resources', intro: 'What to get first, what you can and can’t do, and what helps when the game doesn’t run.', title: 'All resources' },
  Tools: { art: 'tools', intro: 'Find every place on the map, tick what you have done and see what is left. It stays on this device.', title: 'All tools' },
} as const;
export function ToolsIndex() {
  const name = useHub(), h = HUBS[name];
  return <GotPage title={name} art={ART(h.art)} intro={h.intro} checked="2026-12-30" noButtons noSpoilers><Section id="all" title={h.title}><ToolIndex group={name} art="/aaa/home/got/p/" /></Section></GotPage>;
}
