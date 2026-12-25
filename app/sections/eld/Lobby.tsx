// The Elden Ring lobby.
import { Challenge, Facts, Gallery, GuideCards, Hero, Page, Section, Specs, Stops, Stores, Tips, ToolIndex } from '~/sections/aaa';
import { CUPS } from './cups';
import { CHECKED, ELD, FACTS, FROM, LOBBY_SOURCES, PHOTOS, RELEASES, SCORES, SPECS, STORES } from './data';

import { card, find } from './guides/list';

const READ = ['first-hours', 'common-mistakes', 'margit', 'malenia', 'missables', 'dlc-start'] as const;
const START: [string, string][] = [
  ['Can’t beat it? Leave it', 'The map is open. Go somewhere else, grow, and come back. The game wants you to.'],
  ['Put your levels in Vigor first', 'It is your health. Every other stat needs you to be alive.'],
  ['The golden knight on the road is not for you yet', 'Crouch and go around him. He is the first lesson, and the lesson is patience.'],
  ['Follow the light at each grace', 'It points down the main road. Everything off that road is extra, and often better.'],
];
/** The bosses that end most journeys, with the numbers of the achievement list, so they can't disagree. */
const STOPS = ([['Margit, the Fell Omen', 'Limgrave. The first wall, on the bridge to the castle.', 'margit'], ['Shardbearer Godrick', 'Stormveil Castle, a few hours later.', 'godrick'], ['Shardbearer Radahn', 'Caelid. You have to open the festival first.', 'radahn'], ['Fire Giant', 'The mountaintops, with a huge health bar.', 'fire-giant'], ['Godskin Duo', 'Crumbling Farum Azula. Two at once.', 'godskin-duo'], ['Maliketh, the Black Blade', 'The end of Farum Azula.', 'maliketh'], ['Shardbearer Malenia', 'The bottom of the Haligtree.', 'malenia'], ['Dragonlord Placidusax', 'Hidden in Farum Azula. Most never find the way.', 'placidusax']] as const)
  .map(([name, what, slug]) => ({ name, what, pct: CUPS.find(c => c.name === name)!.pct, href: '/elden-ring/guides/' + slug, link: 'How to win' }));
const DARES = [
  { name: 'First level', hard: 'Hard', rules: 'Start as a Wretch and never level up. Weapons and flasks may grow.' },
  { name: 'The thing you started with', hard: 'Story', rules: 'Finish the game with the first weapon of your class. Upgrade it as far as it goes.' },
  { name: 'No spirits, no friends', hard: 'Hard', rules: 'No spirit ashes and no summon signs. Every boss alone.' },
  { name: 'On foot', hard: 'Story', rules: 'Never whistle for Torrent, unless a fight or a jump can’t be done without him.' },
  { name: 'Only magic', hard: 'Story', rules: 'Nothing you hold may hit anyone. Staffs and seals only.' },
  { name: 'Fists', hard: 'Hard', rules: 'Fist and claw weapons from the first camp to the throne.' },
  { name: 'One of each', hard: 'Story', rules: 'After every boss, put your weapon away for good and use another kind.' },
  { name: 'Only what you find', hard: 'Easy', rules: 'Buy nothing. If it isn’t on a body, in a chest or dropped, you don’t have it.' },
] as const;

export function Lobby() {
  return (
    <Page game={ELD} checked={CHECKED} sources={LOBBY_SOURCES} noButtons noSpoilers hero={
      <Hero name="Elden" red="Ring" art="/aaa/elden-ring/hero.webp" phone="/aaa/elden-ring/hero-phone.webp"
        text="Every grace, boss, seed and quest of the Lands Between and the Land of Shadow. Find your way, beat what stops you, and miss nothing."
        keys={[['Browse tools', '/elden-ring/tools/'], ['Open the map', '/elden-ring/map']]}
        strip={[['30 million+', 'copies sold'], ['96', 'on Metacritic, PS5'], ['207', 'bosses, with the expansion'], ['Feb 2022', 'first released']]} />
    }>
      <Section id="tools" title="Every tool" sub="Free, with nothing to install."><ToolIndex /></Section>
      <Section id="guides" title="Newest guides" sub="In plain words, checked in two places." all={['All guides', '/elden-ring/guides/']}><GuideCards guides={READ.map(g => card(find(g)))} /></Section>
      <Section id="before" title="Before you start" sub="Four things for the first hour. No spoilers." all={['The first five hours', '/elden-ring/guides/first-hours']}><div className="eld-four"><Tips tips={START} /></div></Section>
      <Section id="stops" title="Where players stop" sub="The share of Steam players who beat each one. The lower it is, the more people gave up there."><Stops stops={STOPS} /></Section>
      <Section id="dare" title="Play it another way" sub="Finished it already? Pick a challenge for your next run, or let the button pick one."><Challenge dares={DARES} /></Section>
      <Section id="facts" title="About the game" sub="The Elden Ring is broken and its pieces have gone to warring demigods. You are a Tarnished, called back to put it together and take the throne."><Facts items={FACTS} releases={RELEASES} scores={SCORES} /></Section>
      <Section id="specs" title="System requirements" sub="What Bandai Namco asks for on PC. The expansion needs nothing stronger, only more room."><Specs versions={SPECS} /></Section>
      <Section id="get" title="Get the game" sub="The official stores only."><Stores stores={STORES} /></Section>
      <Section id="photos" title="Photos" sub="Official pictures from the game and the expansion."><Gallery pics={PHOTOS} credit={FROM} /></Section>
    </Page>
  );
}
