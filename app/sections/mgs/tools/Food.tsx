// Food (Delta): all 48 with how much STAMINA each gives, where it is and which ones make you ill. Ticks are shared with the map.
import { useState } from 'react';
import { matches, None, Search, Seg, useTicks, Section } from '~/sections/aaa';
import { MgPage, onMap, src } from '../core';
import { FOODS, SORTS, type Food as F } from '../data/food';
import { foodIcon } from '../data/icons';
import { read } from '../guides/bits';
import { Cure } from '../guides/inside';
import { Cards, Done, Lines } from '../parts';
import { Tips } from '../signs';

const FILL = ['Bad for you', 'A little', 'Some', 'A lot', 'Nearly all', 'All of it'] as const;
const Fill = ({ n }: { n: F['fill'] }) => <span className={'mg-fill' + (n ? '' : ' is-bad')}><i aria-hidden="true">{[1, 2, 3, 4].map(k => <u key={k} className={k <= n ? 'is-on' : undefined} />)}</i><small>{FILL[n]}</small></span>;
const pin = (k: string) => onMap('d-food-' + k);

export function Food() {
  const [q, setQ] = useState(''), [sort, setSort] = useState<string>(''), [by, setBy] = useState<'story' | 'best'>('story'), t = useTicks();
  const rows = FOODS.filter(f => (!sort || f.sort === sort) && matches([f.name, f.area, f.note].join(' '), q)); if (by === 'best') rows.sort((a, b) => b.fill - a.fill);
  return (
    <MgPage only="delta" title="Food list" art="d5" at="50% 60%" intro="All 48 foods: where each one is, how much STAMINA it gives, and which ones make you ill. Eat them all once for the EZ Gun." sources={[...read('dCure', 'dCure2'), ...src(
      ['PowerPyx: all food locations', 'https://www.powerpyx.com/metal-gear-solid-3-delta-all-food-locations/'], ['Push Square: all food locations', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-food-collection-locations'], ['Game8: food and taste', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/545562'],
      ['GameRevolution: Snake Eater food list', 'https://www.gamerevolution.com/guides/30496-metal-gear-solid-3-snake-eater-faq'], ['Samurai Gamers: Snake Eater food list', 'https://samurai-gamers.com/metal-gear-solid-3-snake-eater/food-list-3/'], ['Metal Gear Wiki: plants', 'https://metalgear.fandom.com/wiki/Plants_(food)'], ['Metal Gear Wiki: fish', 'https://metalgear.fandom.com/wiki/Fish_(food)'], ['Gamer Guides: mushroom locations', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/guide/items/food/all-mushroom-locations'])]}>
      <Section id="list" title="All 48 foods" sub="Tick one when you ate it. The ticks are the same ones as on the map.">
        <div className="aa-tools"><Search what="a food or an area" value={q} set={setQ} /><Seg label="Kind" items={SORTS} value={sort} pick={setSort} /></div>
        <div className="mg-bar"><Seg label="Order" items={[['story', 'Story order'], ['best', 'Best first']] as const} value={by} pick={setBy} /></div>
        <Done n={FOODS.filter(f => t.has(f.id)).length} of={FOODS.length} what="foods eaten" />
        {rows.length ? <div className="mg-two"><Lines items={rows.map(f => ({ id: f.id, name: f.name, ico: foodIcon(f.id, f.sort), pin: f.id, badge: <Fill n={f.fill} />, text: <><b className="mg-area">{f.area}</b> {f.how}{f.note && <span className="mg-how"> {f.note}</span>}{f.only && <span className="mg-only-t"> Only before {f.only}.</span>}</> }))} /></div> : <None clear={() => { setQ(''); setSort(''); }}>Nothing fits that.</None>}
      </Section>
      <Section id="carry" title="What to carry" sub="These fill nearly everything and never go bad, so keep them for a long fight.">
        <Cards items={[
          { name: 'Calorie Mate', ico: 'food', tag: 'Nearly all', text: 'Tastes great, never goes bad. The best thing to keep in your bag.', rows: [['Where', 'Food store at Bolshaya Past Base']], href: pin('calorie') },
          { name: 'Instant Noodles', ico: 'noodles', tag: 'Nearly all', text: 'EVA loves them too. Give her some when you walk with her at the end.', rows: [['Where', 'One floor up in Ponizovje Warehouse']], href: pin('noodles') },
          { name: 'Hornets’ Nest', ico: 'nest', tag: 'Nearly all', text: 'Shoot it down from a distance. Keep one for the fight with The Pain: it turns into a rare food.', rows: [['Where', 'Trees in Dremuchij and Dolinovodno']], href: pin('hornets') },
        ]} />
      </Section>
      <Section id="how" title="How food works">
        <Tips tips={[
          ['STAMINA is your healing', 'With a full bar your LIFE comes back by itself and your aim is steady. With an empty one, neither works.', 'heart'],
          ['Tasty food fills more', 'Snake says what he thinks after a bite. He gets used to a food he eats often.', 'fruit'],
          ['Catch it alive', 'Use the Mk22 on an animal and it goes in a cage. It never goes bad there. You can carry three.', 'mk22'],
          ['Old food makes you ill', 'Killed animals go bad after a while. Eat them soon or throw them away.', 'worm'],
          ['Feed the guards', 'Blow up a food store and guards nearby get hungry. Then throw them something poisonous.', 'guard'],
          ['Ate something bad?', <>Use Digestive Medicine in the Cure menu, or a Baikal Scaly Tooth.</>, 'syringe'],
        ]} />
      </Section>
      <Section id="cure" title="What cures what" sub="Every wound in the game, and what to use on it."><Cure /></Section>
      <Section id="reward" title="What you get">
        <Cards items={[
          { name: 'EZ Gun', ico: 'mk22', tag: 'All 48', text: 'A silent sleep gun that never runs out and raises your camo index to 80%. Very Easy gives it to you from the start.', rows: [['Careful', 'Using it blocks the top ranks.']] },
          { name: 'Keep the Tsuchinoko alive', ico: 'snake', tag: 'Infinity face paint', text: 'Catch it, keep it to the end, and ammo never runs out on your next run. To fill the list, eat a second one.', rows: [['Careful', 'It is gone when you are caught. Catch another by the waterfall after the river.']], href: pin('tsuchinoko'), link: 'Where to catch it' },
        ]} />
        <p className="aa-note mg-gap">The list is shared by all your saves. Look under Extras, Food Collection in the main menu to see what is missing.</p>
      </Section>
    </MgPage>
  );
}
