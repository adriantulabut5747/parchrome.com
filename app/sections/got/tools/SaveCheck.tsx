// Save check: tick off what is done. No tool can read this game's saves yet, so it is by hand, and its ticks are the map's.
import { SaveCheck as Check, Section, type SaveGroup } from '~/sections/aaa';
import { ART, Go, GotPage, HOME, sources } from '../core';
import PINS from '../data/pins.json';
import TALES from '../data/tales.json';
import SRC from '../data/sources.json';
import { OPEN } from './Duels';

const G = '/aaa/ghost-of-tsushima/g/';
const KINDS: readonly (readonly [kind: string, name: string, pic: string])[] = [
  ['mythic', 'Mythic Tales', 'tadayori-tale'], ['fox-den', 'Fox dens', 'fox'], ['shinto-shrine', 'Shinto shrines', 'shinto-shrine-izuhara-4'], ['hot-spring', 'Hot springs', 'hot-spring-izuhara-4'], ['bamboo-strike', 'Bamboo strikes', 'bamboo-strike'], ['haiku', 'Haiku spots', 'haiku'],
  ['lighthouse', 'Lighthouses', 'lh-komoda'], ['pillar-of-honor', 'Pillars of Honor', 'pillar-of-honor-izuhara-6'], ['singing-cricket', 'Singing crickets', 'singing-cricket-izuhara-6'], ['hidden-altar', 'Hidden altars', 'al-what'],
  ['animal-sanctuary', 'Animal sanctuaries', 'iki-monkey'], ['archery-challenge', 'Archery challenges', 'iki-archery'], ['memory', 'Memories of your father', 'iki-memory'], ['forgotten-shrine', 'Forgotten shrines', 'ps-blood'],
];
const GROUPS: SaveGroup[] = [
  { id: 'tales', name: 'Side tales', icon: G + 't-the-headman.webp', sub: 'Tsushima', byHand: true, items: TALES.map(t => ({ id: t.id, name: t.name, how: t.at, href: `${HOME}/guides/tales-and-allies#${t.id}` })) },
  { id: 'duels', name: 'Duels', icon: G + 'kanetomo.webp', sub: 'Tsushima, without the five of the story', byHand: true, items: OPEN.map(d => ({ id: d.id, name: d.name, how: d.sub as string, href: `${HOME}/tools/duels#${d.id}` })) },
  ...KINDS.map(([k, name, pic]) => {
    const list = PINS.filter(p => p.kind === k);
    return { id: k, name, icon: `${G}${pic}.webp`, sub: [...new Set(list.map(p => p.sheet === 'iki' ? 'Iki' : 'Tsushima'))].join(' and '), byHand: true,
      items: list.map(p => ({ id: p.id, name: p.name, how: p.region, href: `${HOME}/map?pin=${p.id}` })) };
  }),
];

export function SaveCheck() {
  return (
    <GotPage noButtons noSpoilers title="Save check" art={ART('save-check')} checked="2026-12-30" intro="Every tale, duel and place on Tsushima and Iki, ticked off as you go." sources={sources(SRC.saves)}>
      <Section id="check" title="What is still missing?" sub="Tick it here, on the map or on its own page: all three show it. The arrow takes you to the way there.">
        <Check groups={GROUPS} why={<>No tool can read this game’s save files yet, on PC or PlayStation, so this list is ticked by hand. Nothing you tick leaves this device.</>} />
        <p className="aa-note got-gap">The trophies have a list of their own on the <Go href="tools/checklist">100% page</Go>, and your save folder is on <Go href="tools/save-files">save files</Go>.</p>
      </Section>
    </GotPage>
  );
}
