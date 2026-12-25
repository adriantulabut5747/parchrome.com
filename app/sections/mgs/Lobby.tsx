// The Metal Gear lobby: one page, and the switch in the banner turns all of it from Metal Gear Solid V to Snake Eater Delta.
import { Challenge, Facts, Gallery, GuideCards, Hero, Specs, Stops, Stores, ToolIndex } from '~/sections/aaa';
import { HOME, KONAMI, MgPage, pic, PHOTOS, Tabs, useWhich, type Which } from './core';
import { pickGuides } from './guides/list';
import { STOPS_DELTA, STOPS_V } from './guides/WherePlayersStop';
import { DARES, LOBBY, START } from './lobby.data';
import { hasTools, heroKeys, notFor } from './pages';
import { at, Sec, Tips } from './signs';

const TOP: Record<Which, string[]> = { v: ['v-true-ending', 'v-quiet', 'v-stealth', 'v-shortcuts', 'v-side-ops', 'coming-back'], delta: ['delta-last-chances', 'delta-foxhound', 'delta-stealth', 'delta-tips', 'delta-healing', 'coming-back'] };

const PARTS = { System: at('windows'), Processor: at('cpu'), Memory: at('ram'), 'Graphics card': at('gpu'), Storage: at('ssd') };

export function Lobby() {
  const [which, pick] = useWhich(), d = LOBBY[which], me = which === 'v' ? 'Venom' : 'Snake', friend = which === 'v' ? 'Miller' : 'EVA';
  return (
    <MgPage sources={d.sources} hero={
      <Hero key={which} {...d.hero} text={<span className="mg-hero-p">{d.hero.text}</span>} top={<Tabs which={which} pick={pick} />} art={pic(which + '-hero')} phone={pic(which + '-hero-phone')} keys={heroKeys()} />
    }>
      {hasTools() && <Sec id="tools" title="Every tool" by={friend} say="Free, with nothing to install." all={['All tools', HOME + '/tools/']}><ToolIndex skip={notFor(which)} /></Sec>}
      <Sec id="guides" title="Newest guides" by={me} say="In plain words, and the story stays hidden until you open it." all={['All guides', HOME + '/guides/']}><GuideCards guides={pickGuides(...TOP[which])} /></Sec>
      <Sec id="before" title="Before you start" by={friend} say="Six things for the first hour. No spoilers." all={['All the tips', HOME + '/guides/before-you-start']}><Tips tips={START[which]} /></Sec>
      <Sec id="stops" title="Where players stop" ico="achievements" say={which === 'v' ? 'The share of Steam players who got past each point, and what helps.' : 'The share of players who got past each point, from the Steam players Exophase follows.'} all={['How to get past them', HOME + '/guides/where-players-stop']}><Stops stops={which === 'v' ? STOPS_V : STOPS_DELTA} /></Sec>
      <Sec id="dare" title="Bored? Try this" by={me} say="A small challenge for tonight."><Challenge key={which} dares={DARES[which]} /></Sec>
      <Sec id="facts" title="About the game" ico="lobby" say={d.factsSay}><Facts {...d.facts} /></Sec>
      <Sec id="specs" title="System requirements" ico="can-i-run-it" say={d.specsSay}><Specs versions={d.specs} icons={PARTS} /></Sec>
      <Sec id="get" title="Get the game" ico="bag" say={d.storesSay}><Stores stores={d.stores} /></Sec>
      <Sec id="photos" title="Photos" ico="camera" say={d.photosSay}><Gallery key={which} pics={PHOTOS[which]} credit={KONAMI[which]} /></Sec>
    </MgPage>
  );
}
