// Upgrade costs: pick a weapon or armor and see every level's cost, what it all adds up to, and where the materials are.
import { useState } from 'react';
import { Section, Seg, to } from '~/sections/aaa';
import { ART, GotPage, HOME, sources } from '../core';
import SRC from '../data/sources.json';

type Mat = 'supplies' | 'iron' | 'steel' | 'gold' | 'bamboo' | 'yew' | 'wax' | 'linen' | 'leather' | 'silk';
const NAME: Record<Mat, string> = { supplies: 'Supplies', iron: 'Iron', steel: 'Steel', gold: 'Gold', bamboo: 'Bamboo', yew: 'Yew wood', wax: 'Wax wood', linen: 'Linen', leather: 'Leather', silk: 'Silk' };
type Lv = readonly [level: string, cost: Partial<Record<Mat, number>>];
const GEAR = {
  katana: { name: 'Katana', who: 'A swordsmith', at: 'Komatsu Forge, the Golden Temple, Umugi Cove, Akashima and Jogaku Temple.', note: 'Level VII in a normal game unlocks the trophy The Perfect Storm.',
    lv: [['II', { supplies: 150, iron: 10 }], ['III', { supplies: 300, iron: 25, steel: 5 }], ['IV', { supplies: 450, iron: 40, steel: 10, gold: 1 }], ['V', { supplies: 600, iron: 65, steel: 20, gold: 2 }], ['VI', { supplies: 750, iron: 80, steel: 40, gold: 4 }], ['VII', { supplies: 1000, iron: 100, steel: 80, gold: 6 }]] as Lv[] },
  tanto: { name: 'Tanto', who: 'A swordsmith', at: 'The same swordsmiths as the katana.', note: 'A stronger tanto means stronger assassinations.',
    lv: [['II', { supplies: 150, iron: 30 }], ['III', { supplies: 300, iron: 70 }]] as Lv[] },
  half: { name: 'Half bow', who: 'A bowyer', at: 'The Golden Temple, Hiyoshi Springs, Akashima and Jogaku Temple.', note: 'Wax wood comes only from Shinto shrine climbs, so the last two levels wait on those.',
    lv: [['II', { supplies: 150, bamboo: 25 }], ['III', { supplies: 300, bamboo: 50, yew: 15 }], ['IV', { supplies: 450, bamboo: 100, yew: 30, wax: 2 }], ['V', { supplies: 600, bamboo: 150, yew: 75, wax: 4 }]] as Lv[] },
  long: { name: 'Longbow', who: 'A bowyer', at: 'The same bowyers as the half bow.', note: 'You get the Longbow from the Mythic Tale The Curse of Uchitsune.',
    lv: [['II', { supplies: 200, bamboo: 50 }], ['III', { supplies: 400, bamboo: 100, yew: 20 }], ['IV', { supplies: 600, bamboo: 150, yew: 40, wax: 2 }], ['V', { supplies: 800, bamboo: 200, yew: 60, wax: 4 }]] as Lv[] },
  armor: { name: 'Sakai Clan or Ghost Armor', who: 'An armorer', at: 'Any armorer in a liberated town.', note: 'Checked for these two sets only. Other sets may cost a different amount, so look at the armorer before you plan.',
    lv: [['II', { supplies: 250, linen: 10 }], ['III', { supplies: 500, linen: 20, leather: 10 }], ['IV', { supplies: 750, linen: 30, leather: 20, silk: 6 }]] as Lv[] },
};
type Gear = keyof typeof GEAR;

const sum = (lv: Lv[]) => lv.reduce<Partial<Record<Mat, number>>>((t, [, c]) => { for (const k in c) t[k as Mat] = (t[k as Mat] ?? 0) + c[k as Mat]!; return t; }, {});
const mats = (lv: Lv[]) => (Object.keys(NAME) as Mat[]).filter(m => lv.some(([, c]) => c[m]));

export function Upgrades() {
  const [g, setG] = useState<Gear>('katana'), gear = GEAR[g], cols = mats(gear.lv), all = sum(gear.lv);
  return (
    <GotPage title="Upgrade costs" art={ART('bridge')} intro="Every level of your katana, tanto, bows and armor: what it costs, what it adds up to, and who sells it." sources={sources(SRC.upgrades)}>
      <Section id="costs" title="Pick what to upgrade" sub="Costs for each level, then the total from the first level to the last.">
        <Seg label="Gear" items={(Object.keys(GEAR) as Gear[]).map(k => [k, GEAR[k].name.split(' or ')[0]] as const)} value={g} pick={setG} />
        <div className="aa-box got-cost" aria-live="polite">
          <div className="got-cost-scroll"><table>
            <thead><tr><th scope="col">Level</th>{cols.map(m => <th key={m} scope="col">{NAME[m]}</th>)}</tr></thead>
            <tbody>{gear.lv.map(([l, c]) => <tr key={l}><th scope="row">{l}</th>{cols.map(m => <td key={m}>{c[m] ?? '·'}</td>)}</tr>)}</tbody>
            <tfoot><tr><th scope="row">All</th>{cols.map(m => <td key={m}>{all[m]!.toLocaleString('en-US')}</td>)}</tr></tfoot>
          </table></div>
          <dl><div><dt>Who</dt><dd>{gear.who}: {gear.at}</dd></div><div><dt>Know</dt><dd>{gear.note}</dd></div></dl>
        </div>
        <p className="aa-note got-gap">New Game+ adds one more level to the katana, the Longbow and Ghost Armor. We left those costs out because only one source lists them.</p>
      </Section>
      <Section id="where" title="Where the materials come from" sub="What runs out first, and where to get more.">
        <ul className="aa-tips got-rules">
          <li className="aa-box"><b>Steel and gold</b><p>These hold the katana back. Gold comes from freeing Mongol strongholds; steel from outposts and their tents. Free every camp you pass.</p></li>
          <li className="aa-box"><b>Wax wood</b><p>Only Shinto shrine climbs give it. The two top levels of each bow need six in all.</p></li>
          <li className="aa-box"><b>Silk</b><p>Character tales, like Ishikawa's and Lady Masako's, and the trappers. Save it for the last armor level.</p></li>
          <li className="aa-box"><b>Supplies</b><p>Everything costs them. Get the Charm of Inari early: it adds to everything you pick up.</p></li>
        </ul>
        <p className="got-gap"><a className="aa-key is-small" {...to(`${HOME}/tools/items`)}>Every material and what it is for</a></p>
      </Section>
    </GotPage>
  );
}
