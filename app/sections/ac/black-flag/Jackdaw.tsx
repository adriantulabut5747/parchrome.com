// The Jackdaw Planner: tap the level each part has, see what to buy next, what is still missing in all, and where the twelve plans are.
import { Key, Section, useStored, useTicks } from '~/sections/aaa';
import { AcPage } from '../core';
import { Rows, type Row } from './Rows';
import './black-flag.css';
import { HARBOR, harborOf, levelsOf, MAX, need, nextBuys, PARTS, PLANS, type Level } from './ship';

const R = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'], GOODS = [['reales', 'Reales'], ['metal', 'Metal'], ['wood', 'Wood'], ['cloth', 'Cloth']] as const, n = (v: number) => v.toLocaleString('en-US');
const price = (u: Level) => GOODS.filter(([k]) => u[k]).map(([k, w]) => `${n(u[k])}\u00a0${w.toLowerCase()}`).join(', ');
const FIND: Row[] = PLANS.map(p => ({ id: 'plan-' + p.id, name: p.name, group: p.kind === 'Shipwreck' ? 'In shipwrecks' : 'With a treasure map', sub: p.where, at: p.at, what: p.what, facts: p.map ? [['The map', `${p.map} treasure map`]] : [['You need', 'The diving bell, from Sequence 6']], k: 'ultimate plan' }));
export function Jackdaw() {
  const [raw, save] = useStored('pc-aaa-ac-bf-ship', ''), [hraw, setHarbor] = useStored('pc-aaa-ac-bf-harbor', '0'), t = useTicks();
  const lv = levelsOf(raw), harbor = harborOf(hraw), have = (id: string) => t.has('plan-' + id), left = need(lv, harbor), all = need(PARTS.map(p => p.from), 0), next = nextBuys(lv, harbor, have);
  const set = (i: number, v: number) => save(lv.map((x, j) => (j === i ? (v === x && v > PARTS[i].from ? v - 1 : Math.max(v, PARTS[i].from)) : x)).join('.')), done = left.reales === 0 && !left.metal;
  const plan = PLANS.find(p => p.id === next.plan);
  return (
    <AcPage game="black-flag" checked="2026-12-30" title="Jackdaw Planner" art="jackdaw-planner" at="50% 33%" noButtons noSpoilers intro="Tap the level each part of your ship has. See what to buy next and what it still takes to finish her."
      sources={[['Maps and photos: PC Gamer, treasure maps', 'https://www.pcgamer.com/games/assassins-creed/black-flag-resynced-treasure-map-locations/'], ['PC Gamer, all twelve plans', 'https://www.pcgamer.com/games/assassins-creed/black-flag-resynced-ultimate-ship-plan-locations/'], ['Maps: Vandal, shipwrecks', 'https://vandal.elespanol.com/en/assassin-s-creed-black-flag-resynced/assassin-s-creed-black-flag-resynced-all-underwater-shipwrecks.html'], ['PowerPyx, all ship upgrades', 'https://www.powerpyx.com/assassins-creed-4-black-flag-resynced-all-jackdaw-ship-upgrades/'], ['Steam guide, all ship upgrades', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3761277754'], ['Vandal, ultimate upgrades', 'https://vandal.elespanol.com/en/assassin-s-creed-black-flag-resynced/assassin-s-creed-black-flag-resynced-ultimate-ship-upgrades-and-how-to-get-them.html'], ['04AM, every ultimate plan', 'https://www.youtube.com/watch?v=fNaDPc2wU0M']]}>
      <Section id="ship" title="Your ship today" sub="The best parts to buy come first. It opens on a ship with no upgrades.">
        <div className="ac-jack">
          <div className="ac-bf-parts">
            <div className="aa-box ac-part ac-harbor"><b>Harbormaster<small>His level locks the better parts</small></b><div role="group" aria-label="Harbormaster’s level">{[1, 2, 3].map(v => <button key={v} type="button" aria-pressed={v <= harbor} aria-label={`Level ${v}`} onClick={() => setHarbor(String(v === harbor ? v - 1 : v))}>{R[v]}</button>)}</div><span>{harbor < 3 ? `${n(HARBOR[harbor])} reales` : 'Done'}</span></div>
            <ul>{PARTS.map((p, i) => { const up = p.up[lv[i] - p.from]; return (
              <li key={p.id} className="ac-part" data-done={!up || undefined}><b>{p.name}{up && up.harbor > harbor && <small>Needs harbormaster {R[up.harbor]}</small>}{up && up.harbor <= harbor && up.plan && !have(up.plan) && <small>Needs its ultimate plan</small>}</b>
                <div role="group" aria-label={`${p.name}, level`}>{Array.from({ length: MAX(p) }, (_, k) => k + 1).map(v => <button key={v} type="button" aria-pressed={v <= lv[i]} aria-label={`Level ${v}`} disabled={v <= p.from} onClick={() => set(i, v)}>{R[v]}</button>)}</div>
                <span>{up ? price(up) || 'Free' : 'Done'}</span></li>); })}</ul>
          </div>
          <aside className="aa-box ac-need" aria-live="polite">
            {!done && <><h3>Buy next</h3><ol>{next.harbor && <li><b>Harbormaster {R[harbor + 1]}</b><small>{n(next.harbor)} reales</small></li>}{next.buy.map(x => <li key={x.part.id}><b>{x.part.name} {R[x.to]}</b><small>{price(x.up) || 'Free, in the story'}</small></li>)}{!next.buy.length && plan && <li><b>Find the plan: {plan.name}</b><small>{plan.where}</small></li>}</ol></>}
            <h3>{done ? 'The Jackdaw is finished' : 'Still needed in all'}</h3>
            <dl>{GOODS.map(([k, w]) => <div key={k}><dt>{w}</dt><dd>{n(left[k])}</dd><i aria-hidden="true"><u style={{ transform: `scaleX(${1 - left[k] / all[k]})` }} /></i></div>)}<div><dt>Ultimate plans</dt><dd>{left.plans}</dd><i aria-hidden="true"><u style={{ transform: `scaleX(${1 - left.plans / 12})` }} /></i></div></dl>
            <Key small onClick={() => { save(''); setHarbor('0'); }}>Start over</Key>
          </aside>
        </div>
      </Section>
      <Section id="plans" title="The twelve ultimate plans" sub="Tick the ones you have. The top level of these parts can’t be bought without them."><Rows list={FIND} what="plans" video={{ id: 'fNaDPc2wU0M', by: '04AM' }} tick="Found" watch="Watch the way" /></Section>
      <Section id="pay" title="Where the money comes from">
        <ul className="ac-ways">{[['Take the forts', 'Each one pays in metal, wood and reales.'], ['Look before you fight', 'The spyglass shows what you get for boarding a ship. Pick the ones with what you need.'], ['Raid warehouses', 'The big stores of cloth, wood and metal. The guards come back after two hours.'], ['Skip the diving bell', 'It comes free in Sequence 6 when you do what Adé asks. That saves 5,000 of the sum above.']].map(([a, b]) => <li key={a} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ul>
      </Section>
    </AcPage>
  );
}
