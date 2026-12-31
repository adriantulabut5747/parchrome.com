// The three hub pages: Archive, Resources and Tools. The address says which.
import { Page, ToolIndex, useHub, Section } from '~/sections/aaa';
import { CHECKED, ELD } from './data';
import './eld.css';

const HUBS = {
  Archive: { art: 'melina', intro: 'Everything you look up while you play: bosses, quests, items and what you can miss.', title: 'Look it up', sub: 'In plain words, with the answer first.' },
  Resources: { art: 'castle', intro: 'What you need around the game: mods, save files, fixes, buttons and playing with a friend.', title: 'All resources', sub: 'Free, and checked before they went on this page.' },
  Tools: { art: 'sunset-duel', intro: 'The map, and tools that work with your own numbers and your own save. What you tick stays on this device.', title: 'All tools', sub: 'Free, no account, and they work on your phone beside the game.' },
};
export function Tools() {
  const name = useHub(), h = HUBS[name];
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title={name} art={`/aaa/elden-ring/photos/${h.art}.webp`} intro={h.intro} noButtons noSpoilers>
      <Section id="all" title={h.title} sub={h.sub}><ToolIndex key={name} group={name} art="/aaa/home/eld/p/" /></Section>
    </Page>
  );
}
