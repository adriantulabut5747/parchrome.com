// The GTA 5 lobby.
import { Challenge, Facts, Gallery, GuideCards, Hero, Page, Specs, Stops, Stores, Tips, ToolIndex } from '~/sections/aaa';
import { Sec } from './bits';
import { CHECKED, DARES, FACTS, GTA, PHOTOS, RELEASES, ROCKSTAR, SCORES, SPEC_ICONS, SPECS, STOPS, STORES, TIPS } from './data';
import { card, GUIDES } from './guides/list';
import './gta.css';

const SOURCES = [
  ['Rockstar Games: Grand Theft Auto V', 'https://www.rockstargames.com/gta-v'], ['Wikipedia: Grand Theft Auto V', 'https://en.wikipedia.org/wiki/GTA_V'], ['PC Gamer: GTA V Enhanced', 'https://pcgamer.com/games/grand-theft-auto/gta-5-enhanced-release-date-features-upgrades'], ['Steam: what Enhanced needs', 'https://store.steampowered.com/app/3240220/'], ['Steam: what Legacy needs', 'https://store.steampowered.com/app/271590/'],
  ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements'], ['Metacritic: PS4', 'https://www.metacritic.com/game/grand-theft-auto-v/'],
] as const;
const TOP = ['first-hours', 'mistakes', 'money', 'endings', 'gold-medals', 'epsilon'];

export function Lobby() {
  return (
    <Page game={GTA} checked={CHECKED} sources={SOURCES} hero={
      <Hero name="Grand Theft" red="Auto V" art="/aaa/gta-5/hero.webp" phone="/aaa/gta-5/hero-phone.webp" at="100% 100%"
        text="Three criminals, one city and a map full of secrets. Find every collectible, plan the best heists and finish the story your way."
        keys={[['Browse tools', '/gta-5/tools/'], ['Open the map', '/gta-5/map']]}
        strip={[['230 million+', 'copies sold'], ['97', 'on Metacritic, PS4'], ['69', 'story missions'], ['Sept 2013', 'first released']]} />
    }>
      <Sec id="tools" title="Every tool" by="Michael" say="Free, with nothing to install." all={['All tools', '/gta-5/tools/']}><ToolIndex /></Sec>
      <Sec id="guides" title="Newest guides" by="Franklin" say="In plain words, and the endings stay hidden until you open them." all={['All guides', '/gta-5/guides/']}><GuideCards guides={TOP.map(t => card(GUIDES.find(g => g[0] === t)!))} /></Sec>
      <Sec id="before" title="Before you start" by="Trevor" say="Six things you will be glad you knew. No spoilers."><Tips tips={TIPS} /></Sec>
      <Sec id="stops" title="Where players stop" ico="achievements" say="The share of Steam players who got each one, and the guide that gets you past it."><Stops stops={STOPS} /></Sec>
      <Sec id="dare" title="Bored? Try this" by="Trevor" say="A small challenge for tonight."><Challenge dares={DARES} /></Sec>
      <Sec id="facts" title="About the game" ico="lobby" say="Who made it, when it came out and what it scored."><Facts items={FACTS} releases={RELEASES} scores={SCORES} /></Sec>
      <Sec id="specs" title="System requirements" ico="can-i-run-it" say="Two versions are on PC. Buying one gives you both." all={['Check your PC', '/gta-5/tools/can-i-run-it']}><Specs versions={SPECS} icons={SPEC_ICONS} /></Sec>
      <Sec id="get" title="Get the game" ico="bag" say="The official stores only."><Stores stores={STORES} /></Sec>
      <Sec id="photos" title="Photos" ico="camera" say="Rockstar’s own pictures from GTA V Enhanced."><Gallery pics={PHOTOS} credit={ROCKSTAR} /></Sec>
    </Page>
  );
}
