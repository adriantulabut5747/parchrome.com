// What is this item for: tap one and see what it does, who wants it and where more of it is.
import { ItemFor, Section } from '~/sections/aaa';
import { MgPage, src, useWhich } from '../core';
import { DELTA_THINGS, V_THINGS, type Thing } from '../data/items';
import { thingIcon } from '../data/icons';
import { photos } from '../data/photo';
import { by } from '../data/shots';
import { KEYS } from '../data/unlocks';
import { withBase } from '~/shell/paths';
import { Spot } from '../show';
import { at } from '../signs';

/** Things without a pin that a photo shows. The Cure menu lists the whole kit. */
const CURE = [['mgs-pain-heal', 'The Cure menu with the kit in a row']] as const;
const PHOTO: Record<string, readonly (readonly [file: string, alt: string])[]> = {
  'Phantom Cigar': [['mgv-c-cigar-10', 'Snake smokes the Phantom Cigar']], 'Cardboard Box': [['mgv-c-box-6', 'Snake in the cardboard box']], 'Night Vision Goggles': [['mgv-so081-2', 'The view through the goggles']], 'Int-Scope': [['mgv-g-gr-3', 'The Int-Scope']],
  Serum: [['mgs-fear-heal', 'The Cure menu asks for serum']], Mousetrap: [['mgs-tsuchinoko-traps', 'Snake with his mousetraps']], 'Survival Knife': CURE, Cigar: CURE, Ointment: CURE, Disinfectant: CURE, Styptic: CURE, Splint: CURE, Bandage: CURE,
};
const show = (x: Thing) => { const p = PHOTO[x.name] ?? (x.id ? photos(x.id) : []); return p.length ? <Spot pics={p.slice(0, 1)} /> : undefined; };
/** The page opens on the one named here, so it starts with a photo. */
const first = (list: Thing[], name: string) => [...list.filter(x => x.name === name), ...list.filter(x => x.name !== name)];
const signed = (list: Thing[]) => list.map(x => ({ ...x, show: show(x), img: withBase(at(thingIcon(x.name, x.kind, x.kind === 'Key items' ? KEYS.find(k => k.name === x.name)?.id : undefined))) }));
const V = signed(first(V_THINGS, 'Cardboard Box')), DELTA = signed(first(DELTA_THINGS, 'Thermal Goggles'));

export function Items() {
  const [which] = useWhich(), v = which === 'v';
  return (
    <MgPage title="What is this item for?" art={v ? 'v8' : 'd3'} at={v ? '50% 30%' : '50% 26%'} noButtons checked="2026-12-30" intro="Tap anything you carry to see what it does, and where it comes from." sources={v ? src(
      ...by('cigar-10', 'box-6', 'ninja-10'), ['Photos: Gamer Guides', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide'], ['Steam: blueprints and key items, with photos', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3018308052'],
      ['Gamer Guides: items', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/development/items'], ['Gamer Guides: support weapons', 'https://gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/development/support-weapons'], ['Gamer Guides: farming resources', 'https://gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/mother-base/farming-resources'], ['CheatCC: items', 'https://cheatcc.com/guides/metal-gear-solid-5-the-phantom-pain-guide-walkthrough/weapon-analysis-24/phantom-pain-items/'],
      ['SegmentNext: equipment', 'https://segmentnext.com/mgs-v-phantom-pain-equipment-guide-items-uniforms-tools'], ['Gosu Noob: medicinal plants', 'https://www.gosunoob.com/metal-gear-solid-5/medicinal-plants-locations/'], ['GameSkinny: Mother Base', 'https://www.gameskinny.com/tips/metal-gear-solid-v-the-phantom-pain-complete-mother-base-guide/'],
    ) : src(
      ['Photos: Gameranx', 'https://gameranx.com/'],
      ['Altema: items (Japanese)', 'https://altema.jp/mgs3r/item'], ['Game8: items', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/538954'], ['Game8: the battery', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/545753'], ['Metal Gear Wiki: equipment', 'https://metalgear.fandom.com/wiki/Metal_Gear_Solid_3_equipment'],
      ['Samurai Gamers: equipment', 'https://samurai-gamers.com/metal-gear-solid-3-snake-eater/equipment-list-3/'], ['GamingBolt: all items', 'https://gamingbolt.com/?p=627333'], ['Deltia’s Gaming: Fake Death Pill', 'https://deltiasgaming.com/?p=333021'],
    )}>
      <Section id="items" title={v ? 'Everything you find in the field' : 'Everything in your backpack'} sub={v ? 'Materials, plants, gear, all 27 blueprints and all 20 key items.' : 'Sensors, medicine, the cure kit, disguises and tricks. Food has a page of its own.'}>
        <ItemFor key={which} items={v ? V : DELTA} what="items" />
      </Section>
    </MgPage>
  );
}
