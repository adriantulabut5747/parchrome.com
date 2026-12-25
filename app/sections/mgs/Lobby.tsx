// The Metal Gear lobby: one page, and the switch in the banner turns all of it from Metal Gear Solid V to Snake Eater Delta.
import { Challenge, Facts, Gallery, GuideCards, Hero, Section, Specs, Stops, Stores, Tips, ToolIndex } from '~/sections/aaa';
import { HOME, KONAMI, MgPage, pic, PHOTOS, Tabs, useWhich, type Which } from './core';
import { pickGuides } from './guides/list';
import { STOPS_DELTA, STOPS_V } from './guides/WherePlayersStop';
import { DARES, LOBBY, START } from './lobby.data';
import { hasTools, heroKeys, notFor } from './pages';

const TOP: Record<Which, string[]> = { v: ['v-true-ending', 'v-quiet', 'v-stealth', 'v-shortcuts', 'v-side-ops', 'coming-back'], delta: ['delta-last-chances', 'delta-foxhound', 'delta-stealth', 'delta-tips', 'delta-healing', 'coming-back'] };

export function Lobby() {
  const [which, pick] = useWhich(), d = LOBBY[which];
  return (
    <MgPage sources={d.sources} hero={
      <Hero key={which} {...d.hero} text={<span className="mg-hero-p">{d.hero.text}</span>} top={<Tabs which={which} pick={pick} />} art={pic(which + '-hero')} phone={pic(which + '-hero-phone')} keys={heroKeys()} />
    }>
      {hasTools() && <Section id="tools" title="Every tool" sub="Free, with nothing to install." all={['All tools', HOME + '/tools/']}><ToolIndex skip={notFor(which)} /></Section>}
      <Section id="guides" title="Newest guides" sub="In plain words, and the story stays hidden until you open it." all={['All guides', HOME + '/guides/']}><GuideCards guides={pickGuides(...TOP[which])} /></Section>
      <Section id="before" title="Before you start" sub="Six things for the first hour. No spoilers." all={['All the tips', HOME + '/guides/before-you-start']}><Tips tips={START[which]} /></Section>
      <Section id="stops" title="Where players stop" sub={which === 'v' ? 'The share of Steam players who got past each point, and what helps.' : 'The share of players who got past each point, from the Steam players Exophase follows.'} all={['How to get past them', HOME + '/guides/where-players-stop']}><Stops stops={which === 'v' ? STOPS_V : STOPS_DELTA} /></Section>
      <Section id="dare" title="Bored? Try this" sub="A small challenge for tonight."><Challenge key={which} dares={DARES[which]} /></Section>
      <Section id="facts" title="About the game" sub={d.factsSay}><Facts {...d.facts} /></Section>
      <Section id="specs" title="System requirements" sub={d.specsSay}><Specs versions={d.specs} /></Section>
      <Section id="get" title="Get the game" sub={d.storesSay}><Stores stores={d.stores} /></Section>
      <Section id="photos" title="Photos" sub={d.photosSay}><Gallery key={which} pics={PHOTOS[which]} credit={KONAMI[which]} /></Section>
    </MgPage>
  );
}
