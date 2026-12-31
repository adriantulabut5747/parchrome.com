// The four legendary fights, each one in full: the ship, where it waits, the plan with a photo of every part, the prize and one video.
// Below: whether the visitor's Jackdaw (Jackdaw.tsx) is ready.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, Section, Tips, to, useStored, useTicks, Viewer, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import './black-flag.css';
import { src } from './Rows';
import { levelsOf, MAX, PARTS } from './ship';

interface Fight { id: string; name: string; where: string; at: number; what: string; plan: readonly (readonly [title: string, text: string])[]; gets: string }
const prize = (n: string) => `12,000 reales, the hull, sails, wheel and figurehead of ${n}, and its model for your manor.`;
export const SHIPS: readonly Fight[] = [
  { id: 'ship-prince', name: 'HMS Prince', where: 'South-east corner, Navassa, 854, 55', at: 1112, what: 'The ghost ship. Its own cannons are nothing special, so it runs off into the fog and rains fire from there. A good one to start with.', gets: prize('HMS Prince'), plan: [
    ['Trade shots', 'Stay at medium range: too far for its mines, too near for its mortar. Chain shot in its sails keeps it from getting away.'],
    ['It hides in the fog', 'After each part of its health it runs and fires its mortar. Brace for every rain. Don’t sail right behind it, you never catch up. Cut off its way.'],
    ['Once more, further away', 'Its cannonballs burn now. Same plan: brace, cut it off, get close and finish it.'],
  ] },
  { id: 'ship-dama', name: 'La Dama Negra', where: 'South-west corner, Serranilla, 240, 72', at: 650, what: 'The only ship with armor, and a mortar that reaches everywhere. It is slow, and that is how you beat it.', gets: prize('La Dama Negra'), plan: [
    ['Not the sides', 'Metal plates protect its sides. Aim at the front and the back, that is where it hurts.'],
    ['Slow it down', 'Chain shot from your front cannons, or shrapnel barrels. Then sail around to its back.'],
    ['Rain of fire', 'Orange spots on the water show where the mortar lands. Brace a moment later and shoot in the pause. Far away it only gets more time for this.'],
    ['Barrels in its wake', 'After the first part it drops fire barrels behind it. Shoot them with the swivel guns while they are still next to it.'],
    ['The end', 'Its cannonballs burn and the mortar hardly stops. Keep the same plan: brace, then fire at the front or back.'],
  ] },
  { id: 'ship-twins', name: 'HMS Fearless and Royal Sovereign', where: 'North-east corner, Eleuthera, 811, 858', at: 1644, what: 'Two ships, one with white sails and one with black. Each has less health than the others, but they work together.', gets: prize('HMS Fearless'), plan: [
    ['Never between them', 'They want to hit you from both sides at once. Pass one of them on the outside, fire, and drop your barrels.'],
    ['Stop one', 'Chain shot from the front cannons stops a ship. Now ram it, fire all you have and use the mortar.'],
    ['They drop barrels', 'After the first part of their health. Shoot the barrels with the swivel guns at once and the ship takes the damage.'],
    ['Sink them together', 'Wear both down evenly. When one sinks, the other sets itself on fire and rams you again and again.'],
  ] },
  { id: 'ship-impoluto', name: 'El Impoluto', where: 'North-west corner, Dry Tortuga, 115, 842', at: 0, what: 'It rams, it is fast, and its volleys go on and on. Many players call it the hardest.', gets: prize('El Impoluto'), plan: [
    ['It rams at once', 'The fight opens with it. Don’t ram back, that hurts you too. Brace at the last moment.'],
    ['Every time it charges', 'Drop your barrels behind you and put a mortar in its way. Brace, slide past its side, fire, and turn away.'],
    ['Take its sails', 'Chain shot stops the ramming for a while. That is your time for mortar and broadsides.'],
    ['Long burning volleys', 'From its second part on. Brace through them and shoot in the gaps. When it charges you still do the most damage.'],
  ] },
];
function Ships() {
  const t = useTicks(), [at, open] = useState(-1), pics = SHIPS.flatMap(s => [[s.id, s.name], [s.id + '-map', `Map: where to find ${s.name}`], ...s.plan.map(([a], i) => [`${s.id}-${i + 1}`, `${s.name}: ${a}`])]);
  const shot = (file: string, own?: string) => <button type="button" className={'ac-bf-shot' + (own ? ' ' + own : '')} aria-label={'Open picture: ' + pics.find(p => p[0] === file)![1]} onClick={() => open(pics.findIndex(p => p[0] === file))}><img src={withBase(src(file))} alt="" loading="lazy" decoding="async" /></button>;
  return (
    <div className="ac-bf-ships">
      {SHIPS.map(s => { const has = t.has(s.id); return (
        <article key={s.id} id={s.id} className="aa-box" data-done={has || undefined}>
          <div className="ac-bf-top">{shot(s.id)}
            <div><h3>{s.name}</h3><p className="ac-bf-where">{s.where}</p><p>{s.what}</p>{shot(s.id + '-map', 'ac-bf-map')}
              <button type="button" className="aa-key ac-bf-sunk" aria-pressed={has} onClick={() => t.toggle(s.id)}><Icon n="check" />{has ? 'Sunk' : 'I sank it'}</button></div></div>
          <ol data-n={s.plan.length}>{s.plan.map(([a, b], i) => <li key={a}>{shot(`${s.id}-${i + 1}`)}<h4><i aria-hidden="true">{i + 1}</i>{a}</h4><p>{b}</p></li>)}</ol>
          <footer><p><b>You get</b> {s.gets}</p><Watch clip={{ id: 'ag5XhuOT0-g', by: 'PowerPyx', at: s.at, title: s.name }}>Watch the fight</Watch></footer>
        </article>); })}
      <Viewer pics={pics.map(([f, alt]) => ({ src: src(f), alt }))} at={at} set={open} />
    </div>
  );
}
export function Legendary() {
  const [raw] = useStored('pc-aaa-ac-bf-ship', ''), lv = levelsOf(raw), must = PARTS.map((p, i) => ({ p, ok: lv[i] === MAX(p), lv: lv[i] })).filter(x => x.p.need), n = must.filter(x => x.ok).length;
  return (
    <AcPage game="black-flag" checked="2026-12-30" title="Legendary ships" art="legendary-ships" at="50% 55%" noButtons noSpoilers intro="Five ships in four fights, one in each corner of the map. Where they wait, and how to beat them part by part."
      sources={[['Banner: Ubisoft, fan kit of Black Flag Resynced', 'https://www.ubisoft.com/en-au/game/assassins-creed/news/64EgWZziW0Ug1Bzpf1qzGU/assassins-creed-black-flag-resynced-fan-kit'], ['Photos of the fights: PC Gamer, all four legendary ships', 'https://www.pcgamer.com/games/assassins-creed/black-flag-resynced-legendary-ships/'], ['Ships and maps: Vandal, all legendary ships', 'https://vandal.elespanol.com/en/assassin-s-creed-black-flag-resynced/ac-black-flag-resynced-all-legendary-ships-and-locations.html'], ['PowerPyx, all legendary ships', 'https://www.powerpyx.com/assassins-creed-4-black-flag-resynced-all-legendary-ship-locations/'], ['Arekkz Gaming, how to beat them', 'https://www.youtube.com/watch?v=mvIQFU729TM'], ['HarryNinetyFour, all boss fights', 'https://www.youtube.com/watch?v=vZHYNNI2ZyQ']]}>
      <Section id="ships" title="The four fights" sub="A ship shows up on your map once you hold the forts of its region. You can’t board these ships or put them in your fleet, and they come back if you want another round."><Ships /></Section>
      <Section id="ready" title="Is your ship ready?" sub={<>From your <a {...to('/assassins-creed/black-flag/jackdaw-planner')}>Jackdaw Planner</a>. These parts at their top make the fights fair, and so do your <a {...to('/assassins-creed/black-flag/officers-and-quests')}>three officers</a>.</>}>
        <ul className="ac-ready" aria-label={`${n} of ${must.length} ready`}>{must.map(({ p, ok, lv }) => <li key={p.id} data-ok={ok || undefined}><b>{p.name}</b><span>{ok ? 'Ready' : `Level ${lv} of ${MAX(p)}`}</span></li>)}</ul>
      </Section>
      <Section id="tips" title="True for all of them"><Tips tips={[
        ['Fire barrels win', 'They do more damage than anything else you have. Let the ship come up behind you and drop the lot.'],
        ['Brace every time', 'One volley you don’t brace for can cost a third of your health. Cannons glow orange right before they fire.'],
        ['Mortar on a straight line', 'Aim it when the ship sails straight at you or away from you.'],
        ['No way out', 'The fight has its own piece of sea. It ends when one of you sinks.'],
        ['Turn it down', 'You can lower the difficulty of sea fights alone, in the options.'],
      ]} /></Section>
    </AcPage>
  );
}
