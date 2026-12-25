// Save check: tick off what is done. No tool can read this game's saves yet, so it is by hand, and its ticks are the map's.
import { SaveCheck as Check, Section, type SaveGroup } from '~/sections/aaa';
import { ART, Go, GotPage, HOME, sources } from '../core';
import PINS from '../data/pins.json';
import SRC from '../data/sources.json';

const KINDS: [kind: string, name: string][] = [
  ['mythic', 'Mythic Tales'], ['fox-den', 'Fox dens'], ['shinto-shrine', 'Shinto shrines'], ['hot-spring', 'Hot springs'], ['bamboo-strike', 'Bamboo strikes'], ['haiku', 'Haiku spots'],
  ['lighthouse', 'Lighthouses'], ['pillar-of-honor', 'Pillars of Honor'], ['singing-cricket', 'Singing crickets'], ['hidden-altar', 'Hidden altars'],
  ['animal-sanctuary', 'Animal sanctuaries'], ['archery-challenge', 'Archery challenges'], ['memory', 'Memories of your father'], ['forgotten-shrine', 'Forgotten shrines'],
];
const GROUPS: SaveGroup[] = KINDS.map(([k, name]) => {
  const list = PINS.filter(p => p.kind === k);
  return { id: k, name, sub: [...new Set(list.map(p => p.sheet === 'iki' ? 'Iki' : 'Tsushima'))].join(' and '), byHand: true,
    items: list.map(p => ({ id: p.id, name: p.name, how: p.region, href: `${HOME}/map?pin=${p.id}` })) };
});

export function SaveCheck() {
  return (
    <GotPage title="Save check" art={ART('foxden')} intro="Everything there is to find on Tsushima and Iki, ticked off as you go. The ticks are shared with the map." sources={sources(SRC.saves)}>
      <Section id="check" title="What is still missing?" sub="Tick a place here or on the map; both show it. Each row opens its pin.">
        <Check groups={GROUPS} why={<>No tool can read this game's save files yet, on PC or PlayStation, so this list is ticked by hand. Nothing you tick leaves this device.</>} />
        <p className="aa-note got-gap">The trophies have a list of their own on the <Go href="tools/checklist">100% page</Go>, and your save folder is on <Go href="tools/save-files">save files</Go>.</p>
      </Section>
    </GotPage>
  );
}
