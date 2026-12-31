// The big unlocks of The Phantom Pain: Raiden, Stealth Camo, the Infinity Bandana, Mission 46 and all 20 key items.
import { useState } from 'react';
import { Hush, Missable, None, Search, Seg, VideoAt, matches, useTicks, Section } from '~/sections/aaa';
import { HOME, MgPage, onMap, src } from '../core';
import { KEY } from '../data/icons';
import { KEY_PIC as SHOW } from '../data/photo';
import { by } from '../data/shots';
import { KEYS, TRUTH } from '../data/unlocks';
import { read } from '../guides/bits';
import { Ending } from '../guides/inside';
import { Done } from '../parts';
import { Jobs } from '../show';
import { Ico } from '../signs';

const t = (id: string) => 'truth-' + id, GOALS = ['v-goal-raiden', 'v-goal-stealth', 'v-goal-bandana', 'v-goal-ninja'];
export function Unlocks() {
  const mine = useTicks(), [kind, setKind] = useState<'' | 'find' | 'earn'>(''), [q, setQ] = useState('');
  const keys = KEYS.filter(k => (!kind || k.kind === kind) && matches([k.name, k.how, k.gets].join(' '), q));
  return (
    <MgPage only="v" title="Unlocks" art="v5" at="50% 24%" checked="2026-12-30" intro="The gear everyone asks about, the secret Mission 46 step by step, and all 20 key items with what each one opens." sources={[...read('gpTruth', 'twin46'), ...by('ninja-10', 'jacket-10', 'gold-10', 'jackal-1', 'box-6'), ...src(
      ['Photos: Gamer Guides', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide'], ['Steam: blueprints and key items, with photos', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3018308052'],
      ['Gamer Guides: key items', 'https://peace.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/collectibles-16/key-items'], ['Gosu Noob: key items', 'https://www.gosunoob.com/metal-gear-solid-5/key-items-guide/'], ['Gosu Noob: Raiden uniform', 'https://www.gosunoob.com/metal-gear-solid-5/mgsv-raiden-uniform/'],
      ['Gamer Guides: uniforms', 'https://gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/development/uniforms'], ['SegmentNext: items and uniforms', 'https://segmentnext.com/mgs-v-phantom-pain-equipment-guide-items-uniforms-tools'], ['Gamepressure: Mission 46', 'https://www.gamepressure.com/mgs5thephantompain/unlocking-mission-46-truth-the-man-who-sold-the-world/z37fae'],
      ['Shacknews: Mission 46', 'https://www.shacknews.com/article/91134/how-to-unlock-metal-gear-solid-5-the-phantom-pains-secret-mission-46'], ['Twinfinite: Missions 45 and 46', 'https://twinfinite.net/ps4/metal-gear-solid-v-guide-how-to-get-missions-45-and-46/'], ['Game Informer: getting your buddy back', 'https://gameinformer.com/b/features/archive/2015/11/10/how-to-get-your-missing-buddy-back-in-metal-gear-solid-v.aspx'], ['Gosu Noob: Snake’s uniforms', 'https://www.gosunoob.com/?p=43735'], ['VGFAQ: Raiden and Cyborg Ninja', 'https://www.youtube.com/watch?v=Vz6uYY5wb3s'])]}>
      <Section id="big" title="The four everyone wants">
        <Jobs big tick="You have it" items={[
          { id: GOALS[0], name: 'Raiden suit', pic: 'mgv-g-raiden-1', at: '50% 10%', tag: 'Hard', text: 'You run faster and jump further, and you look like Raiden from Rising.', rows: [['Do this', 'S rank in every normal story mission. The harder repeats don’t count.'], ['Then build', 'R&D level 53, 1,190,000 GMP, 70 Digitalis (Purpurea) and 20 Digitalis (Lutea).'], ['Note', 'It doesn’t work in FOB missions.']], link: ['Easiest S rank routes', HOME + '/tools/s-rank'] },
          { id: GOALS[1], name: 'Stealth Camo', ico: <Ico n="stealth" />, tag: 'Story', text: <>Guards look straight through you. A first version comes early; the full one needs a key item from late in the story.</>, rows: [['First one', 'R&D level 30, 1,000 minor metal and a Metamaterials Specialist on your staff.'], ['Full one', <>Emmerich’s Research Notes. <Hush>You get them in the scene after Mission 43 where he is sent away.</Hush></>], ['Note', 'Wearing it caps your rank at A.']] },
          { id: GOALS[2], name: 'Infinity Bandana', ico: <Ico n="bandana" />, tag: 'Late', text: 'Every weapon has endless ammo, rockets too.', rows: [['Do this', 'Finish Mission 46. You get the Star of Bethlehem, its key item.'], ['Then build', 'R&D level 48 and 1,000,000 GMP.'], ['Note', 'It caps your rank at A.']], link: ['How to open Mission 46', HOME + '/tools/unlocks#truth'] },
          { id: GOALS[3], name: 'Cyborg Ninja suit', pic: 'mgv-c-ninja-10', at: '50% 30%', tag: 'Easier', text: 'The ninja from the first Metal Gear Solid, in red and blue. The same speed idea as Raiden, much earlier.', rows: [['Do this', 'Finish every normal story mission, any rank.'], ['Then build', 'R&D level 40, 460,000 GMP, 40 Digitalis (Purpurea) and 10 Digitalis (Lutea).']] },
        ]} />
        <p className="aa-note mg-gap"><b>Raiden or Cyborg Ninja?</b> Take the ninja first: it asks for no rank at all. Raiden is the same list with an S rank on each. Go back with late gear, and most early missions take five minutes. A drawing in place of a photo means we found no picture that surely shows it.</p>
      </Section>
      <Section id="truth" title="Secret Mission 46" sub="The game never says how to open it. Work down this list and it appears on its own.">
        <Done n={TRUTH.filter(s => mine.has(t(s.id))).length} of={TRUTH.length} what="steps done" />
        <Jobs items={TRUTH.map((x, i) => ({ id: t(x.id), name: `${i + 1}. ${x.name}`, pic: x.pic, text: <>{x.text}{x.hush && <> <Hush>{x.hush}</Hush></>}</> }))} />
        <p className="aa-note mg-gap">You don’t need Mission 45 for it.</p>
        <div id="ending" className="mg-gap"><Ending /></div>
      </Section>
      <Section id="quiet" title="Before Side Op 150">
        <Missable title="Build Quiet’s best gear" before="you start Side Op 150, “Secure Quiet”">
          <p>It runs straight into Mission 45, and after that she is gone from your buddy list.</p>
          <p className="mg-more">She can come back: finish Mission 11 again without killing her, six to eight times, until the mission list shows “[Reunion]” in front of it. Play that one and she joins again.</p>
        </Missable>
      </Section>
      <Section id="keys" title="All 20 key items" sub="Nine have a place on the map. The other eleven are given for something you do. You need all of them for the Collector trophy.">
        <div className="aa-tools"><Search what="an item or a reward" value={q} set={setQ} /><Seg label="Kind" items={[['', 'All'], ['find', 'On the map'], ['earn', 'Earned']] as const} value={kind} pick={setKind} /></div>
        <Done n={KEYS.filter(k => mine.has(k.id)).length} of={KEYS.length} what="key items" />
        {keys.length ? <Jobs tick="You have it" items={keys.map(k => { const n = k.id.slice(6); return { id: k.id, name: k.name, pic: SHOW[n], ico: <Ico n={KEY[n]} />, tag: 'Opens: ' + k.gets, text: k.hush ? <Hush>{k.how}</Hush> : k.how, link: k.pin ? ['On the map', onMap(k.id)] as const : undefined }; })} />
          : <None clear={() => { setQ(''); setKind(''); }}>No key item fits that.</None>}
      </Section>
      <Section id="suits" title="Other suits worth building">
        <Jobs big tick="Built" items={[
          { id: 'suit-sneaking', name: 'Sneaking Suit', pic: 'mgv-c-jackal-1', tag: 'First', text: 'Your steps are much quieter, so you can walk up behind guards. Build it as soon as you can.', rows: [['Build', 'Grade 2 at R&D 12, grade 3 at R&D 24, grade 4 at R&D 36.']] },
          { id: 'suit-battle', name: 'Battle Dress', pic: 'mgv-g-dress-1', at: '50% 20%', tag: 'For fights', text: 'More armor for open fights: tanks, gunships and the Skulls. Not for sneaking.', rows: [['Build', 'R&D 48, Combat Unit 48, 580,000 GMP and 2,000 precious metal.']] },
          { id: 'suit-parasite', name: 'Parasite Suit', ico: <Ico n="soldier" />, tag: 'Powers', text: 'Gives you powers of the Skulls. Each use costs a cartridge.', rows: [['Build', 'R&D 25, Medical 25, 310,000 GMP and a Parasitologist on your staff.'], ['Note', 'Using a power caps your rank at A.']] },
          { id: 'suit-jacket', name: 'Leather Jacket', pic: 'mgv-c-jacket-10', at: '50% 40%', tag: 'Looks', text: 'Cheap, for the look only.', rows: [['Build', 'Finish Mission 46, then pay 10,000 GMP.']] },
          { id: 'suit-silver', name: 'Naked (Silver)', ico: <Ico n="medal" />, tag: 'Looks', text: 'Snake in silver, with a silver arm.', rows: [['Do this', 'Finish every harder repeat.'], ['Then build', 'R&D 45 and 700,000 GMP.']] },
          { id: 'suit-gold', name: 'Naked (Gold)', pic: 'mgv-c-gold-10', at: '50% 20%', tag: 'Looks', text: 'The one for people who did it all.', rows: [['Do this', 'S rank in every harder repeat.'], ['Then build', 'R&D 58 and 1,020,000 GMP.']] },
        ]} />
      </Section>
      <Section id="watch" title="Both ninja suits in action"><div className="mg-one"><VideoAt id="Vz6uYY5wb3s" at={0} by="VGFAQ" title="How both suits are unlocked and what they do" wide /></div></Section>
    </MgPage>
  );
}
