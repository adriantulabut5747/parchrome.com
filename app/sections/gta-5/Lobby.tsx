// The GTA 5 lobby.
import { Challenge, Facts, Gallery, GuideCards, Hero, Page, Section, Specs, Stops, Stores, Tips, ToolIndex } from '~/sections/aaa';
import { CHECKED, DARES, FACTS, GTA, PHOTOS, RELEASES, ROCKSTAR, SCORES, SPECS, STOPS, STORES, TIPS } from './data';
import { card, GUIDES } from './guides/list';
import './gta.css';

const SOURCES = [
  ['Rockstar Games: Grand Theft Auto V', 'https://www.rockstargames.com/gta-v'], ['Wikipedia: Grand Theft Auto V', 'https://en.wikipedia.org/wiki/GTA_V'], ['PC Gamer: GTA V Enhanced', 'https://pcgamer.com/games/grand-theft-auto/gta-5-enhanced-release-date-features-upgrades'], ['Steam: what Enhanced needs', 'https://store.steampowered.com/app/3240220/'], ['Steam: what Legacy needs', 'https://store.steampowered.com/app/271590/'],
  ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements'], ['Metacritic: PS4', 'https://www.metacritic.com/game/grand-theft-auto-v/'],
] as const;
const TOP = ['first-hours', 'mistakes', 'money', 'endings', 'gold-medals', 'epsilon'];

export function Lobby() {
  return (
    <Page game={GTA} checked={CHECKED} sources={SOURCES} noButtons noSpoilers hero={
      <Hero name="Grand Theft" red="Auto V" art="/aaa/gta-5/hero.webp" phone="/aaa/gta-5/hero-phone.webp" at="100% 100%"
        text="Three criminals, one city and a map full of secrets. Find every collectible, plan the best heists and finish the story your way."
        keys={[['Browse tools', '/gta-5/tools/'], ['Open the map', '/gta-5/map']]}
        strip={[['230 million+', 'copies sold'], ['97', 'on Metacritic, PS4'], ['69', 'story missions'], ['Sept 2013', 'first released']]} />
    }>
      <Section id="tools" title="Every tool" sub="Free, with nothing to install." all={['All tools', '/gta-5/tools/']}><ToolIndex /></Section>
      <Section id="guides" title="Newest guides" sub="In plain words, and the endings stay hidden until you open them." all={['All guides', '/gta-5/guides/']}><GuideCards guides={TOP.map(t => card(GUIDES.find(g => g[0] === t)!))} /></Section>
      <Section id="before" title="Before you start" sub="Six things you will be glad you knew. No spoilers."><Tips tips={TIPS} /></Section>
      <Section id="stops" title="Where players stop" sub="The share of Steam players who got each one, and the guide that gets you past it."><Stops stops={STOPS} /></Section>
      <Section id="dare" title="Bored? Try this" sub="A small challenge for tonight."><Challenge dares={DARES} /></Section>
      <Section id="facts" title="About the game" sub="Who made it, when it came out and what it scored."><Facts items={FACTS} releases={RELEASES} scores={SCORES} /></Section>
      <Section id="specs" title="System requirements" sub="Two versions are on PC. Buying one gives you both." all={['Check your PC', '/gta-5/tools/can-i-run-it']}><Specs versions={SPECS} /></Section>
      <Section id="get" title="Get the game" sub="The official stores only."><Stores stores={STORES} /></Section>
      <Section id="photos" title="Photos" sub="Rockstar’s own pictures from GTA V Enhanced."><Gallery pics={PHOTOS} credit={ROCKSTAR} /></Section>
    </Page>
  );
}
