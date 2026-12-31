// Get these early: nineteen things in order, each with its place on the map, how to get it and a tick.
import { Page, Section } from '~/sections/aaa';
import './eld.css';
import { ELD } from './data';
import { EARLY, LINES } from './earlyList';
import { PinRows } from './pinRows';

const SOURCES = [
  ['GameSpot: what to do first', 'https://gamespot.com/articles/what-to-do-first-in-elden-ring-best-route-weapons-and-important-map-locations/1100-6501034/'], ['Gamer Guides: the first things to do', 'https://www.gamerguides.com/elden-ring/guide/limgrave/getting-started/essential-things-to-do-first'], ['Gamer Guides: every key item in Limgrave', 'https://www.gamerguides.com/elden-ring/guide/limgrave/items/all-key-items-in-limgrave'], ['Gamer Tag Mythras: early route', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-early-game-route'],
  ['Push Square: every weapon and where it is', 'https://www.pushsquare.com/guides/elden-ring-all-weapons-list-and-weapon-locations'], ['Den of Geek: the best early weapons', 'https://www.denofgeek.com/games/elden-ring-best-early-game-weapons-locations-map/'], ['Screen Rant: Meteorite Staff', 'https://screenrant.com/elden-ring-meteorite-staff-location-guide/'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
] as const;
const LIST = EARLY.map(({ at, why, needs, ...x }) => ({ ...x, sub: at, what: why, k: needs, note: needs && `Needs ${needs}` }));

export const Early = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Get these early" art="/aaa/elden-ring/photos/wanderer.webp" intro="Nineteen things that make the first ten hours much easier, in the order to pick them up. Only places, no story." sources={SOURCES} noButtons noSpoilers>
    <Section id="list" title="From the first grace to the first castle" sub="What you tick here is ticked on the map and in the checklist too.">
      <PinRows list={LIST} what="things, by name or place" tick="Got it" lines={LINES} />
    </Section>
  </Page>
);
