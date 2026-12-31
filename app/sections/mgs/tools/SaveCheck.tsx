// Save check: everything there is to find in both games, ticked off by hand. The ticks are the map's own.
import { SaveCheck as Check, to, type SaveGroup, Section } from '~/sections/aaa';
import { HOME, MgPage, onMap, src, useWhich, type Which } from '../core';
import { CAMOS, FACES, type Skin } from '../data/camo';
import DELTA_PINS from '../data/map-delta.json';
import V_PINS from '../data/map-v.json';
import { KEYS } from '../data/unlocks';
import { MORE_BLUEPRINTS } from '../data/items';
import { placeIcon, swatch } from '../data/icons';
import { thumb } from '../data/photo';
import { G } from '../show';
import { at, Ico } from '../signs';

interface Pin { id: string; kind: string; name: string; sheet: string; area?: string; how: string }
const LAND: Record<string, string> = { afghanistan: 'Afghanistan', africa: 'Central Africa', 'mother-base': 'Mother Base' };
const SIGN: Record<string, string> = { invoice: 'invoice', blueprint: 'blueprint', animal: 'bear-sign', prisoner: 'prisoner', soldier: 'soldier', tape: 'tape', plant: 'plant-sign', photo: 'photo', kerotan: 'frog-sign', gako: 'duck-sign', food: 'food-sign', weapon: 'revolver', gear: 'bag', film: 'film' };
/** The line under a name, with its photo, or our drawing where nobody has one. */
const line = (n: string | undefined, how: string, id: string, name = '') => { const p = thumb(id, name); return p ? <span className="mg-pic"><G n={p} />{how}</span> : n ? <span className="mg-pic"><Ico n={n} />{how}</span> : how; };
const group = (pins: readonly Pin[], id: string, name: string, sub?: string): SaveGroup => ({ id, name, sub, icon: at(SIGN[id]), byHand: true, items: pins.filter(p => p.kind === id).map(p => ({ id: p.id, name: p.name, how: line(placeIcon(p.id, p.name) ?? SIGN[p.kind], p.area ?? LAND[p.sheet], p.id), href: onMap(p.id) })) });
const v = (id: string, name: string, sub?: string) => group(V_PINS as Pin[], id, name, sub), d = (id: string, name: string, sub?: string) => group(DELTA_PINS as Pin[], id, name, sub);
const skins = (id: string, name: string, list: readonly Skin[], sub: string): SaveGroup => ({ id, name, sub, icon: at(id === 'camos' ? 'camo' : 'paint'), byHand: true, items: list.map(s => ({ id: s.id, name: s.name, how: line(swatch(id === 'camos' ? 'c' : 'f', s.name), s.how, s.id, s.name), href: s.pin ? onMap(s.pin) : undefined })) });
const blue = v('blueprint', 'Blueprints', 'On the map, and from dispatch missions');

const GROUPS: Record<Which, SaveGroup[]> = {
  v: [
    v('invoice', 'Delivery invoices', 'Each one opens fast travel by cardboard box'),
    { ...blue, items: [...blue.items, ...MORE_BLUEPRINTS.map(b => ({ id: b.id, name: b.name + ' blueprint', how: line(placeIcon(b.id, b.name) ?? 'blueprint', b.from, b.id) }))] },
    { id: 'keys', name: 'Key items', icon: at('key'), sub: 'Found or earned', byHand: true, items: KEYS.map(k => ({ id: k.id, name: k.name, how: line(placeIcon(k.id, k.name) ?? 'key', k.hush ? 'From late in the story' : k.how, k.id), href: k.pin ? onMap(k.id) : undefined })) },
    v('animal', 'Animals', 'For the conservation platform'), v('prisoner', 'Prisoners', 'Good soldiers who wait for a lift'), v('soldier', 'Skilled soldiers', 'They open new gear'), v('tape', 'Music tapes'), v('plant', 'Rare plants'), v('photo', 'Memento photos', 'Side Ops 51 to 60'),
  ],
  delta: [
    d('kerotan', 'Kerotan frogs', 'All 64 give the Stealth Camo'), d('gako', 'GA-KO ducks', 'All 64 give the Ghillie Suit'), skins('camos', 'Camos', CAMOS, 'Found, won and earned'), skins('faces', 'Face paints', FACES, 'Found, won and earned'),
    d('food', 'Food', 'Eat each one once. The last three snakes share a tick'), d('weapon', 'Weapons'), d('gear', 'Gear'), d('film', 'Film reels', 'For the Secret Theater'),
  ],
};
export function SaveCheck() {
  const [which] = useWhich(), isV = which === 'v';
  return (
    <MgPage title="Save check" art={isV ? 'v7' : 'd8'} at="50% 40%" checked="2026-12-30" noButtons noSpoilers intro="Everything there is to find, with a tick for each. The map and this list share their ticks." sources={isV ? src(
      ['Photos of the animals: Steam guide', 'https://steamcommunity.com/sharedfiles/filedetails/?id=513717736'], ['Photos: Gamer Guides', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide'], ['squib, the tool that opens the saves', 'https://github.com/unknown321/squib'], ['MGSV Modding Wiki: save files', 'https://mgsvmodding.wiki/Save_files/'], ['Gamepressure: the whole game', 'https://www.gamepressure.com/mgs5thephantompain/'],
    ) : src(['Photos: Gameranx', 'https://gameranx.com/'], ['PowerPyx: all collectibles', 'https://www.powerpyx.com/metal-gear-solid-delta-snake-eater-trophy-guide-roadmap/'], ['Game8: camouflage', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/538459'])}>
      <Section id="check" title="What do I still miss?" sub="Open a list and tick what you have. Press “Only what I miss” to see the rest.">
        <Check key={which} groups={GROUPS[which]} why={isV ? 'You tick this list by hand, on PC and on consoles. The saves of this game are locked. A free tool opens them, but we could not prove which number in them stands for which item, so we don’t guess. Your ticks never leave this device.' : 'You tick this list by hand, on PC and on consoles. No tool can read this game’s saves yet. Your ticks never leave this device.'} />
        <p className="aa-note mg-gap">{isV ? <>S ranks have a list of their own on the <a {...to(HOME + '/tools/s-rank')}>S rank routes</a>, and trophies on the <a {...to(HOME + '/tools/trophies?game=v')}>trophy list</a>.</> : <>Bosses have a list of their own under <a {...to(HOME + '/tools/bosses')}>boss rewards</a>, and trophies on the <a {...to(HOME + '/tools/trophies?game=delta')}>trophy list</a>.</>}</p>
      </Section>
    </MgPage>
  );
}
