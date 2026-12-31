// Food (Delta): all 48 with a photo, the game's own map, how much STAMINA each gives and which ones make you ill. Ticks are shared with the map.
import { useMemo, useState } from 'react';
import { Section, Seg, to } from '~/sections/aaa';
import { HOME, MgPage, onMap, src } from '../core';
import { FOODS, SORTS, type Food as F } from '../data/food';
import { read } from '../guides/bits';
import { Cure } from '../guides/inside';
import { Rows, type Row } from '../Rows';
import { Shots } from '../show';

const FILL = ['Bad for you', 'A little', 'Some', 'A lot', 'Nearly all of it', 'All of it'] as const;
const Fill = ({ n }: { n: F['fill'] }) => <span className={'mg-fill' + (n ? '' : ' is-bad')}><i aria-hidden="true">{[1, 2, 3, 4].map(k => <u key={k} className={k <= n ? 'is-on' : undefined} />)}</i><small>{FILL[n]}</small></span>;
const KIND = Object.fromEntries(SORTS) as Record<string, string>, TITLE: Record<string, string> = { water: 'Fish, frogs and crabs' };
const row = (f: F): Row => ({
  id: f.id, name: f.name, group: TITLE[f.sort] ?? KIND[f.sort], sub: f.area, what: f.how, steps: f.steps, k: f.note, warn: f.only ? ['You can miss it', `It is gone ${f.only.replace(/^you /, 'when you ')}.`] : undefined,
  facts: [['STAMINA', <Fill key="f" n={f.fill} />], ...(f.note ? [['Note', f.note] as const] : []), ...(f.also ? [['Also in', f.also] as const] : [])],
  more: <a {...to(onMap(f.id))}>{f.also ? 'The other place on our map' : 'On our map'}</a>,
});

export function Food() {
  const [by, setBy] = useState<'story' | 'kind' | 'best'>('story'), list = useMemo(() => (by === 'best' ? [...FOODS].sort((a, b) => b.fill - a.fill) : by === 'kind' ? SORTS.flatMap(([s]) => FOODS.filter(f => f.sort === s)) : FOODS).map(row), [by]);
  return (
    <MgPage only="delta" checked="2026-12-30" title="Food list" art="d5" at="50% 60%" intro="All 48 foods: a photo of the spot, how much STAMINA each one gives, and which ones make you ill." sources={[...src(['Photos, maps and spots: Gameranx', 'https://gameranx.com/features/id/550348/article/metal-gear-solid-delta-snake-eater-how-to-find-all-plants-and-animals-gastronome-achievement-guide/'], ['Gameranx: how to get the EZ Gun', 'https://gameranx.com/features/id/546819/article/metal-gear-solid-delta-snake-eater-how-to-get-the-ez-gun/'], ['altema.jp: the EZ Gun', 'https://altema.jp/mgs3r/ezgun']), ...read('dCure', 'dCure2'), ...src(
      ['PowerPyx: all food locations', 'https://www.powerpyx.com/metal-gear-solid-3-delta-all-food-locations/'], ['Push Square: all food locations', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-all-food-collection-locations'], ['Game8: food and taste', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/545562'],
      ['GameRevolution: Snake Eater food list', 'https://www.gamerevolution.com/guides/30496-metal-gear-solid-3-snake-eater-faq'], ['Samurai Gamers: Snake Eater food list', 'https://samurai-gamers.com/metal-gear-solid-3-snake-eater/food-list-3/'], ['Metal Gear Wiki: plants', 'https://metalgear.fandom.com/wiki/Plants_(food)'], ['Metal Gear Wiki: fish', 'https://metalgear.fandom.com/wiki/Fish_(food)'], ['Gamer Guides: mushroom locations', 'https://www.gamerguides.com/metal-gear-solid-delta-snake-eater/guide/items/food/all-mushroom-locations'])]}>
      <Section id="carry" title="What to carry" sub="These fill nearly everything and never go bad, so keep them for a long fight.">
        <Shots small items={[
          ['Calorie Mate', 'Snake loves it. You find it in the food store at Bolshaya Past Base, and you start Operation Snake Eater with one.', 'mgs-calorie'],
          ['Instant Noodles', 'One floor up in Ponizovje Warehouse. EVA gives you some too, on the mountain.', 'mgs-noodles'],
          ['Hornets’ Nest', 'Shoot it down from a distance. Keep one for the fight with The Pain: it turns into a rare food.', 'mgs-ocelot-hive'],
        ]} />
      </Section>
      <Section id="list" title="All 48 foods" sub="Tick one when you ate it. The ticks are the same ones as on the map. The arrow on each map is Snake at the spot.">
        <div className="mg-bar"><Seg label="Order" items={[['story', 'Story order'], ['kind', 'By kind'], ['best', 'Best first']] as const} value={by} pick={setBy} /></div>
        <Rows key={by} list={list} what="foods" tick="Eaten" flat={by !== 'kind'} />
      </Section>
      <Section id="reward" title="What you get">
        <Shots items={[
          ['The EZ Gun', <>A silent sleep gun that never runs out and raises your camo index to 80%. Guides disagree on the rule: Gameranx and altema say catch every animal and plant in one run, PowerPyx says fill this list. To be safe, eat all 48 in one run and shoot the four medicine plants too. On Very Easy you have it from the start. Using it blocks the top ranks.</>, 'mgs-fear-mushroom'],
          ['The Infinity face paint', <>Keep a live Tsuchinoko to the end and ammo never runs out on your next run. To fill this list as well, save, eat it, and load the save. <a className="aa-link" href="#d-food-tsuchinoko">How to catch it</a></>, 'mgs-tsuchinoko-pickup'],
        ]} />
        <p className="aa-note mg-gap">The list is shared by all your saves. Look under Extras, Food Collection in the main menu to see what is missing.</p>
      </Section>
      <Section id="how" title="How food works">
        <Shots small items={[
          ['STAMINA is your healing', 'With a full bar your LIFE comes back by itself and your aim is steady. With an empty one, neither works.', 'mgs-end-aim'],
          ['Tasty food fills more', 'Snake says what he thinks after a bite. He gets used to a food he eats often.', 'mgs-noodles-door'],
          ['Catch it alive', 'Use the Mk22 on an animal and it goes in a cage. It never goes bad there. You can carry three.', 'mgs-mk22'],
          ['Old food makes you ill', 'Killed animals go bad after a while. Eat them soon or throw them away.', 'mgs-fear-vomit'],
          ['Feed the guards', 'Blow up a food store and guards nearby get hungry. Then throw them something poisonous.', 'mgs-fear-mushroom-throw'],
          ['See them in the dark', 'Put on the Thermal Goggles: animals light up, even in deep grass. Only the Tsuchinoko doesn’t.', 'mgs-thermal1'],
        ]} />
      </Section>
      <Section id="cure" title="What cures what" sub="Every wound in the game, and what to use on it."><Cure /></Section>
      <Section id="plants" title="Four medicine plants" sub="You don’t eat these. Shoot or cut one and it drops medicine. All four stand in one room of Graniny Gorki Lab, on the ground floor.">
        <Shots small items={[
          ['Styptic', 'Chinese Plantain, the small plant right beside the door.', 'mgs-medicinal-none-1'], ['Splint', 'Ezo Comfrey, the thin one with some purple.', 'mgs-medicinal-blue-1'],
          ['Disinfectant', 'Slav Horehound, the bushy one in the southwest corner.', 'mgs-medicinal-purple'], ['Cold medicine', 'Amur Kudzu, the yellow one at the end of the desk.', 'mgs-medicinal-yellow'],
        ]} />
        <p className="aa-note mg-gap">Only Gameranx lists this room, so we could not check it twice.</p>
      </Section>
    </MgPage>
  );
}
