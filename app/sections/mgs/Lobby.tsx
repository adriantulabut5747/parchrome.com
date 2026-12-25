// The Metal Gear lobby: one page, and the switch in the banner turns all of it from Metal Gear Solid V to Snake Eater Delta.
import { Facts, Gallery, Hero, Section, Specs, Stores, ToolIndex } from '~/sections/aaa';
import { HOME, KONAMI, MgPage, pic, PHOTOS, Tabs, useWhich } from './core';
import { LOBBY } from './lobby.data';
import { hasTools, heroKeys, notFor } from './pages';

export function Lobby() {
  const [which, pick] = useWhich(), d = LOBBY[which];
  return (
    <MgPage sources={d.sources} hero={
      <Hero key={which} {...d.hero} top={<Tabs which={which} pick={pick} />} art={pic(which + '-hero')} phone={pic(which + '-hero-phone')} keys={heroKeys()} />
    }>
      {hasTools() && <Section id="tools" title="Every tool" sub="Free, with nothing to install." all={['All tools', HOME + '/tools/']}><ToolIndex skip={notFor(which)} /></Section>}
      <Section id="facts" title="About the game" sub={d.factsSay}><Facts {...d.facts} /></Section>
      <Section id="specs" title="System requirements" sub={d.specsSay}><Specs versions={d.specs} /></Section>
      <Section id="get" title="Get the game" sub={d.storesSay}><Stores stores={d.stores} /></Section>
      <Section id="photos" title="Photos" sub={d.photosSay}><Gallery key={which} pics={PHOTOS[which]} credit={KONAMI[which]} /></Section>
    </MgPage>
  );
}
