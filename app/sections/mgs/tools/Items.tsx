// What is this item for: tap one and see what it does, who wants it and where more of it is.
import { ItemFor } from '~/sections/aaa';
import { MgPage, src, Tabs, useWhich } from '../core';
import { DELTA_THINGS, V_THINGS, type Thing } from '../data/items';
import { thingIcon } from '../data/icons';
import { KEYS } from '../data/unlocks';
import { withBase } from '~/shell/paths';
import { at, Sec } from '../signs';

const signed = (list: Thing[]) => list.map(x => ({ ...x, img: withBase(at(thingIcon(x.name, x.kind, x.kind === 'Key items' ? KEYS.find(k => k.name === x.name)?.id : undefined))) }));
const V = signed(V_THINGS), DELTA = signed(DELTA_THINGS);

export function Items() {
  const [which, pick] = useWhich(), v = which === 'v';
  return (
    <MgPage tabs={<Tabs which={which} pick={pick} />} title="What is this item for?" art={v ? 'v8' : 'd3'} at={v ? '50% 30%' : '50% 26%'} noButtons intro="Tap anything you carry to see what it does, and where it comes from." sources={v ? src(
      ['Gamer Guides: items', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/development/items'], ['Gamer Guides: support weapons', 'https://gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/development/support-weapons'], ['Gamer Guides: farming resources', 'https://gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/mother-base/farming-resources'], ['CheatCC: items', 'https://cheatcc.com/guides/metal-gear-solid-5-the-phantom-pain-guide-walkthrough/weapon-analysis-24/phantom-pain-items/'],
      ['SegmentNext: equipment', 'https://segmentnext.com/mgs-v-phantom-pain-equipment-guide-items-uniforms-tools'], ['Gosu Noob: medicinal plants', 'https://www.gosunoob.com/metal-gear-solid-5/medicinal-plants-locations/'], ['GameSkinny: Mother Base', 'https://www.gameskinny.com/tips/metal-gear-solid-v-the-phantom-pain-complete-mother-base-guide/'],
    ) : src(
      ['Altema: items (Japanese)', 'https://altema.jp/mgs3r/item'], ['Game8: items', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/538954'], ['Game8: the battery', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/545753'], ['Metal Gear Wiki: equipment', 'https://metalgear.fandom.com/wiki/Metal_Gear_Solid_3_equipment'],
      ['Samurai Gamers: equipment', 'https://samurai-gamers.com/metal-gear-solid-3-snake-eater/equipment-list-3/'], ['GamingBolt: all items', 'https://gamingbolt.com/?p=627333'], ['Deltia’s Gaming: Fake Death Pill', 'https://deltiasgaming.com/?p=333021'],
    )}>
      <Sec id="items" title={v ? 'Everything you find in the field' : 'Everything in your backpack'} by={v ? 'Miller' : 'EVA'} say={v ? 'Materials, plants, gear, all 27 blueprints and all 20 key items.' : 'Sensors, medicine, the cure kit, disguises and tricks. Food has a page of its own.'}>
        <ItemFor key={which} items={v ? V : DELTA} what="items" />
      </Sec>
    </MgPage>
  );
}
