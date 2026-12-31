// The secrets: every one in full, with a photo of the thing itself, the map and the way to it.
import { Key, Section, useTicks } from '~/sections/aaa';
import { CLIPS } from './clips';
import { EGGS, KILLER, PEAKS, SEA, STORY, TOWN, UFOS } from './eggs';
import { GtaPage } from './GtaPage';
import { Places, Strip, type PlaceData } from './Place';

const SOURCES = [
  ['The game’s own scripts: hours, weather and places', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GamesRadar: Easter eggs, with photos', 'https://www.gamesradar.com/gta-5-easter-eggs'], ['GamesRadar: the serial killer, with photos', 'https://www.gamesradar.com/gta-5-serial-killer-guide'], ['GTA BOOM: the Infinite 8 mystery', 'https://www.gtaboom.com/the-infinite-8-mystery-merle-abrahams-d41d'],
  ['GTA Wiki: Easter eggs', 'https://gta.wiki/w/Easter_Eggs_in_GTA_V'], ['SegmentNext: UFO locations', 'https://segmentnext.com/gta-5/items/ufos'], ['SVG: the hatch', 'https://www.svg.com/787836/everything-to-know-about-the-lost-hatch-in-grand-theft-auto-v/'],
] as const;
const BIG: readonly PlaceData[] = [
  { id: 'big-murder', name: 'The Murder Mystery', at: 'Seven stops, only as Michael', photo: 'gr-mm-2b', clip: CLIPS.murder, what: 'Michael solves an old Vinewood murder and gets two film filters.', more: <p className="g5p-keys"><Key end="go" href="/gta-5/tools/murder-mystery">All seven stops</Key></p> },
  { id: 'big-epsilon', name: 'The Epsilon Program', at: 'Eight missions, only as Michael', photo: 'gr-eps-3a', clip: CLIPS.epsilon, what: 'Join a strange religion for $90,500, or run off with its money.', more: <p className="g5p-keys"><Key end="go" href="/gta-5/guides/epsilon">All eight missions</Key></p> },
];

export function Secrets() {
  const n = useTicks().count(EGGS.map(e => e.id));
  return (
    <GtaPage pic="secrets" at="50% 40%" checked="2026-12-30" title="Secrets" intro="Four UFOs, a ghost, a killer’s last clue and a hatch in the sea: where each one is, when it shows up and what you need." sources={SOURCES} noButtons noSpoilers>
      <Section id="all" title="All of them" sub={`${n} of ${EGGS.length} found. Tap one to go to it.`}><Strip of={EGGS} /></Section>
      <Section id="ufos" title="The four UFOs" sub="One is there from the start. The other three wait for 100%."><Places of={UFOS} /></Section>
      <Section id="mountains" title="On the mountains" sub="A drawing nobody has solved, and a woman who fell."><Places of={PEAKS} /></Section>
      <Section id="sea" title="Under the sea" sub="The Sonar Collections Dock comes with a submarine."><Places of={SEA} /></Section>
      <Section id="killer" title="A killer nobody mentions" sub="A trail of notes across the desert."><Places of={[KILLER]} /></Section>
      <Section id="story" title="In the story" sub="Easy to drive past."><Places of={STORY} pair /></Section>
      <Section id="more" title="Around the map" sub="Short ones, for when you are close."><Places of={TOWN} pair /></Section>
      <Section id="mystery" title="Two bigger mysteries" sub="They have their own pages."><Places of={BIG} tick="" pair /></Section>
    </GtaPage>
  );
}
