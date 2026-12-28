// The five legendary ships: where, what each does, how to beat it, and whether your Jackdaw (Jackdaw.tsx) is ready.
import { Section, Tips, to, useStored } from '~/sections/aaa';
import { AcPage } from '../core';
import { Finder, type Thing } from '../Finder';
import { levelsOf, MAX, PARTS } from './ship';

const V = 'https://vandal.elespanol.com/en/assassin-s-creed-black-flag-resynced/ac-black-flag-resynced-all-legendary-ships-and-locations.html';
const prize = (n: string): Thing['facts'] => [['You get', `Its hull, sails, wheel, figurehead and model${n}, and money`]];
export const SHIPS: Thing[] = [
  { id: 'ship-prince', name: 'HMS Prince', sub: 'South-east corner, Navassa', at: 1112, what: 'Fast, with a mortar, but weak on its sides. The easiest to start with.', steps: ['Trade broadsides with it. Its own cannons do little.', 'After each part of its health it flees and fires the mortar. Brace, and don’t chase it.', 'Wait for its icon to come back, then keep firing.'], facts: prize('') },
  { id: 'ship-dama', name: 'La Dama Negra', sub: 'South-west corner, Serranilla, 240, 72', at: 650, what: 'A mortar that rains fire over any distance. It is slow and has weak cannons.', steps: ['Stay close. Far away you only give it time for the mortar.', 'Brace right before each rain lands.', 'Fire back in the pause after it.'], facts: prize('') },
  { id: 'ship-twins', name: 'HMS Fearless and Royal Sovereign', sub: 'North-east corner, Eleuthera', at: 1644, what: 'Two ships that mirror each other and try to get you between them.', steps: ['Wear them down evenly. When one sinks, the other gets faster and hits harder.', 'Shoot the fire barrels they drop while the other one passes them.', 'Drop your own barrels when one follows you.', 'Brace on every volley, then turn to the nearer ship and fire.'], warn: ['Don’t sink one while the other is healthy', 'The last one alone rams you again and again.'], facts: prize(' of HMS Fearless'), k: 'brothers in arms' },
  { id: 'ship-impoluto', name: 'El Impoluto', sub: 'North-west corner, Dry Tortuga, 115, 842', at: 0, what: 'The fastest ship in the game. It rams you and fires long broadsides. Most players call it the hardest.', steps: ['Stay behind it and use chain shot on its sails.', 'When it lines up, brace just before the volley.', 'Turn your back to it at once and drop all your fire barrels. Five or six hits take a huge part of its health.', 'At a third of its health it only rams. Keep dropping barrels in its way.'], facts: prize('') },
].map(x => ({ ...x, group: 'From easy to hard' }) as Thing);
export function Legendary() {
  const [raw] = useStored('pc-aaa-ac-bf-ship', ''), lv = levelsOf(raw), must = PARTS.map((p, i) => ({ p, ok: lv[i] === MAX(p), lv: lv[i] })).filter(x => x.p.need), n = must.filter(x => x.ok).length;
  return (
    <AcPage game="black-flag" checked="2026-12-28" title="Legendary ships" art={2} at="50% 55%" noButtons noSpoilers intro="Five ships in the four corners of the map. Where each one waits, what it does and how to sink it."
      sources={[['Vandal, all legendary ships', V], ['PowerPyx, all legendary ships', 'https://www.powerpyx.com/assassins-creed-4-black-flag-resynced-all-legendary-ship-locations/'], ['Arekkz Gaming, how to beat them', 'https://www.youtube.com/watch?v=mvIQFU729TM'], ['HarryNinetyFour, all boss fights', 'https://www.youtube.com/watch?v=vZHYNNI2ZyQ']]}>
      <Section id="ships" title="Pick a ship" sub="Their icons show up once you hold the forts. You can’t board them or put them in your fleet, and they come back if you want another round."><Finder list={SHIPS} what="fights" video={{ id: 'ag5XhuOT0-g', by: 'PowerPyx' }} tick="Sunk" /></Section>
      <Section id="ready" title="Is your ship ready?" sub={<>From your <a {...to('/assassins-creed/black-flag/jackdaw-planner')}>Jackdaw Planner</a>. These parts at their top make the fights fair, and Lucy Baldwin’s Perfect Brace even more so.</>}>
        <ul className="ac-ready" aria-label={`${n} of ${must.length} ready`}>{must.map(({ p, ok, lv }) => <li key={p.id} data-ok={ok || undefined}><b>{p.name}</b><span>{ok ? 'Ready' : `Level ${lv} of ${MAX(p)}`}</span></li>)}</ul>
      </Section>
      <Section id="tips" title="True for all of them"><Tips tips={[
        ['Fire barrels win', 'They do more damage than anything else you have. Let the ship come up behind you and drop the lot.'],
        ['Brace every time', 'One volley you don’t brace for can cost a third of your health.'],
        ['Mortar on a straight line', 'Aim it when the ship sails straight at you or away from you.'],
        ['No way out', 'The fight has its own piece of sea. It ends when one of you sinks.'],
        ['Turn it down', 'You can lower the difficulty of sea fights alone, in the options.'],
      ]} /></Section>
    </AcPage>
  );
}
