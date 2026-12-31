// The Upgrade Planner: pick weapons and outfits, tap the level they have, and get one list of every part, sorted by where to go:
// what a salvager sells, what each machine has and how not to lose it, and what comes from any fight.
import { useMemo, useRef, useState } from 'react';
import { Fold, Icon, Key, matches, None, Search, Section, Seg, Sheet, useStored } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { HzPage } from '../core';
import { idOf as machineOf } from '../hunter';
import { GEAR_PICS } from './gearPics';
import { COMMON, EXAMPLE, GEAR, gearOf, howTo, idOf, needOf, PARTS, planOf, raise, SELLERS, sum, usesOf, type Plan, type Use } from './upgrade';

const n = (v: number) => v.toLocaleString('en-US'), RARE = ['Legendary', 'Very Rare', 'Rare', 'Uncommon'] as const, TYPES = [...new Set(GEAR.map(g => g.t))].sort((a, b) => +(a === 'Outfit') - +(b === 'Outfit') || a.localeCompare(b));
const uses = (list: Use[]) => list.map(u => `${u.gear.n} ${u.level}${u.n > 1 ? ` (${u.n})` : ''}`).join(', ');
const HZ = '/aaa/horizon/forbidden-west/', plain = (m: string) => m.replace('Elemental ', '');
/** Its picture, where there is one. */
const Pic = ({ id }: { id: string }) => (GEAR_PICS.has(id) ? <img src={withBase(`${HZ}gear/${id}.webp`)} alt="" width={420} height={437} loading="lazy" decoding="async" /> : null);
const WORTH = PARTS.map((_, i) => usesOf(i));

export function UpgradePlanner() {
  const [raw, save] = useStored<unknown>('pc-aaa-hz-fw-upgrades', null), example = !raw, plan = useMemo(() => (raw ? planOf(raw) : EXAMPLE), [raw]);
  const [open, setOpen] = useState(false), back = useRef<{ id: string; to: number; plan: Plan } | null>(null);
  const need = useMemo(() => needOf(plan), [plan]), mine = Object.keys(plan.at), left = (p: number) => Math.max(0, sum(need.parts.get(p)) - (plan.have[p] ?? 0));
  const add = (id: string) => { const from = example ? { ...EXAMPLE, at: {} } : plan, at = { ...from.at }; if (id in at) delete at[id]; else at[id] = 0; save({ ...from, at }); };
  // a level tapped by mistake: tapping back gives back the parts it took
  const level = (id: string, v: number) => { const lv = plan.at[id], to = v === lv ? v - 1 : v, b = back.current; if (to > lv) back.current = { id, to: lv, plan }; save(to < lv && b?.id === id && b.to === to ? b.plan : raise(plan, id, to)); };
  const have = (p: number, d: number) => save({ ...plan, have: { ...plan.have, [p]: Math.max(0, (plan.have[p] ?? 0) + d) } });

  const ids = [...need.parts.keys()].sort((a, b) => a - b), shop = ids.filter(p => PARTS[p].buy?.[1] === 'shards'), common = ids.filter(p => PARTS[p].how === 'any'), hunt = ids.filter(p => PARTS[p].how !== 'any' && PARTS[p].buy?.[1] !== 'shards');
  const sellers = Object.keys(SELLERS).map(s => [s, shop.filter(p => PARTS[p].buy![2] === s)] as const).filter(x => x[1].length);
  const machines = [...new Set(hunt.map(p => PARTS[p].m!))].map(m => [m, hunt.filter(p => PARTS[p].m === m).sort((a, b) => +(PARTS[a].how === 'body') - +(PARTS[b].how === 'body'))] as const).sort((a, b) => sum(b[1].flatMap(p => need.parts.get(p)!)) - sum(a[1].flatMap(p => need.parts.get(p)!)));
  const all = ids.reduce((a, p) => a + sum(need.parts.get(p)), 0), got = all - ids.reduce((a, p) => a + left(p), 0), cost = shop.reduce((a, p) => a + left(p) * PARTS[p].buy![0], 0);

  const row = (p: number, how: string) => { const part = PARTS[p], want = sum(need.parts.get(p)), has = Math.min(plan.have[p] ?? 0, want); return (
    <li key={p} data-done={has >= want || undefined}>
      <span><b>{part.n}</b><small>{how}</small></span>
      <div role="group" aria-label={`${part.n}: you have ${has} of ${want}`}><button type="button" aria-label="One less" disabled={!has} onClick={() => have(p, -1)}><Icon n="minus" /></button><output><b>{has}</b> of {want}</output><button type="button" aria-label="One more" disabled={has >= want} onClick={() => have(p, 1)}><Icon n="plus" /></button></div>
    </li>); };

  return (
    <HzPage game="forbidden-west" checked="2026-12-30" title="Upgrade Planner" art="upgrade-planner" noButtons noSpoilers intro="Pick your weapons and outfits. Get one list of every part they need, which machine has it, and how not to lose it."
      sources={[['Horizon Wiki, weapons, outfits and machines', 'https://horizon.fandom.com/wiki/Weapons_in_Horizon_Forbidden_West'], ['APOLLO Database by GuardianWitch', 'https://docs.google.com/spreadsheets/d/1_BkGICEVOhocy9W93vJm6kWtkQUfCi-E7o7NonOQn90'], ['Android Central, all outfits (their pictures)', 'https://www.androidcentral.com/horizon-forbidden-west-list-all-outfits'], ['Android Central, all machines (their pictures)', 'https://www.androidcentral.com/horizon-forbidden-west-list-all-machines'], ['GamesRadar, legendary weapons (their pictures)', 'https://www.gamesradar.com/horizon-forbidden-west-best-weapons/'], ['GamesRadar, the salvage camps (the map)', 'https://www.gamesradar.com/horizon-forbidden-west-best-armor/'], ['PowerPyx, salvage contractors', 'https://www.powerpyx.com/horizon-forbidden-west-all-salvage-contractor-locations/'], ['Looper, Easy Loot', 'https://www.looper.com/776851/how-to-turn-on-easy-loot-in-horizon-forbidden-west/']]}>
      <Section id="plan" title={example ? 'An example list' : 'Your list'} sub={example ? 'Add your own gear and this example goes away.' : 'Tap the level each piece has now. It stays on this device.'}>
        <div className="hz-plan">
          <div className="hz-gear">
            <Key red onClick={() => setOpen(true)} icon="plus">Add weapons and outfits</Key>
            <ul>{mine.map(id => { const g = gearOf(id)!, lv = plan.at[id]; return (
              <li key={id} className="aa-box" data-pic={GEAR_PICS.has(id) || undefined}><Pic id={id} /><b>{g.n}<small>{g.r} {g.t.toLowerCase()}{g.dlc ? ', Burning Shores' : ''}</small></b>
                <button type="button" className="hz-x" aria-label={`Take ${g.n} off the list`} onClick={() => add(id)}><Icon n="x" /></button>
                <div role="group" aria-label={`${g.n}, the level it has`}>{g.up.map((_, i) => <button key={i} type="button" aria-pressed={i < lv} aria-label={`Level ${i + 1}`} onClick={() => level(id, i + 1)}>{i + 1}</button>)}</div>
                {g.ask && lv < g.ask[0] && !(plan.next && g.ask[0] !== lv + 1) && <p>Check level {g.ask[0]} at a workbench. {g.ask[1]}</p>}</li>); })}</ul>
          </div>
          <div className="hz-need">
            <div className="hz-sum aa-box"><Seg label="How far" items={[['all', 'All levels'], ['next', 'Next level only']]} value={plan.next ? 'next' : 'all'} pick={v => save({ ...plan, next: v === 'next' })} />
              <dl><div><dt>Parts</dt><dd>{got} of {all}</dd></div><div><dt>Machines to hunt</dt><dd>{machines.filter(m => m[1].some(left)).length}</dd></div><div><dt>Shards</dt><dd>{n(need.shards + cost)}</dd></div></dl></div>
            {!ids.length && <None>{mine.length ? 'Everything on your list is at its top level.' : 'Add a weapon or an outfit to see what it needs.'}</None>}
            {sellers.length > 0 && <div className="hz-group"><h3>Buy these, skip the hunt{cost > 0 && <small>{n(cost)} shards, counted above</small>}</h3>{sellers.map(([s, list]) => <section key={s} className="aa-box"><h4>{s}<small>{SELLERS[s]}</small></h4><ul>{list.map(p => row(p, PARTS[p].buy![0] ? `${PARTS[p].buy![0]} shards each.` : 'For a few shards each.'))}</ul></section>)}</div>}
            {machines.length > 0 && <div className="hz-group"><h3>Hunt these</h3>{machines.map(([m, list]) => <section key={m} className="aa-box hz-prey"><a href={withBase(`/horizon/forbidden-west/machine-hunter#${machineOf(plain(m))}`)}><img src={withBase(`${HZ}m/${machineOf(plain(m))}-s.webp`)} alt="" width={480} height={270} loading="lazy" decoding="async" /><span><b>{m}</b><small>How to fight it</small></span><Icon n="go" /></a><ul>{list.map(p => row(p, howTo(PARTS[p])))}</ul></section>)}</div>}
            {common.length > 0 && <div className="hz-group"><h3>These come along the way</h3><section className="aa-box"><ul>{common.map(p => row(p, COMMON[PARTS[p].n]))}</ul></section></div>}
          </div>
        </div>
      </Section>
      <Picker open={open} close={() => setOpen(false)} picked={example ? [] : mine} pick={add} />
      <KeepOrSell need={need.parts} />
      <Section id="faster" title="Get parts faster">
        <figure className="aa-box hz-map"><img src={withBase(`${HZ}g/salvage-map.webp`)} alt="Map with rings around the four salvage camps" width={1600} height={900} loading="lazy" decoding="async" /><figcaption>The four salvage camps, ringed on the map.</figcaption></figure>
        <ul className="ac-ways">{[['Turn on Easy Loot', 'Settings, General, then set the difficulty to Custom. Parts still on a machine when it dies then land in its loot.'], ['Shop at the four salvage camps', 'Larend waits west of Barren Light, Handa in the Greenswell, Runda in the Stillsands and Danur in the Raintrace. They sell parts for shards and Processed Metal Blocks.'], ['Save your Metal Blocks', 'Scrappers and scrap piles drop them. They look like junk to sell, but salvagers take them for tusks, horns and sacs.'], ['Trade Black Boxes for the rarest', 'Untalla in the Memorial Grove gives one each of parts like the Thunderjaw Tail and the Tremortusk Tusk.']].map(([a, b]) => <li key={a} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ul>
      </Section>
    </HzPage>
  );
}

function Picker({ open, close, picked, pick }: { open: boolean; close: () => void; picked: string[]; pick: (id: string) => void }) {
  const [q, setQ] = useState(''), [rare, setRare] = useState<'all' | (typeof RARE)[number]>('all'), hits = GEAR.filter(g => (rare === 'all' || g.r === rare) && matches(`${g.n} ${g.t} ${g.r} ${g.dlc ? 'burning shores' : ''}`, q));
  return (
    <Sheet open={open} close={close} label="Add weapons and outfits" wide>
      <div className="hz-pick">
        <h2>Weapons and outfits</h2>
        <Search value={q} set={setQ} what="160 weapons and outfits" />
        <Seg label="Rarity" items={[['all', 'All'], ...RARE.map(r => [r, r] as const)]} value={rare} pick={setRare} />
        {!hits.length && <None clear={() => { setQ(''); setRare('all'); }}>Nothing by that name.</None>}
        {TYPES.map(t => [t, hits.filter(g => g.t === t)] as const).filter(x => x[1].length).map(([t, list]) => <section key={t}><h3>{t}s</h3><ul>{[...list].sort((a, b) => +GEAR_PICS.has(idOf(b.n)) - +GEAR_PICS.has(idOf(a.n))).map(g => <li key={g.n}><button type="button" aria-pressed={picked.includes(idOf(g.n))} onClick={() => pick(idOf(g.n))}><Pic id={idOf(g.n)} /><span>{g.n}</span><small>{g.r}{g.dlc ? ', Burning Shores' : ''}</small>{picked.includes(idOf(g.n)) && <Icon n="check" />}</button></li>)}</ul></section>)}
        <footer><Key red onClick={close}>{picked.length ? `Done, ${picked.length} on your list` : 'Done'}</Key></footer>
      </div>
    </Sheet>
  );
}

function KeepOrSell({ need }: { need: Map<number, Use[]> }) {
  const [q, setQ] = useState(''), hits = PARTS.map((p, i) => [p, i] as const).filter(([p]) => matches(p.n, q)).sort(([a], [b]) => (a.m ?? '').localeCompare(b.m ?? '') || a.n.localeCompare(b.n));
  const groups = [['Keep these for your list', hits.filter(x => need.has(x[1]))], ['Your list doesn’t need these', hits.filter(x => !need.has(x[1]))]] as const;
  return (
    <Section id="keep" title="Keep it or sell it" sub="Look up a part you found. Tap it to see every weapon and outfit that uses it.">
      <div className="hz-keep"><Search value={q} set={setQ} what="137 parts" />
        {!hits.length && <None clear={() => setQ('')}>No upgrade uses a part by that name.</None>}
        {groups.filter(g => g[1].length).map(([title, list], k) => <div key={title} className="hz-group"><h3>{title}{k > 0 && <small>The number is what all gear in the game needs</small>}</h3><div className="hz-parts">{list.map(([p, i]) => { const mine = need.get(i); return <Fold key={p.n} title={p.n} sub={p.how === 'any' ? COMMON[p.n] : howTo(p)} end={<span className="aa-tag" data-keep={mine ? '' : undefined}>{mine ? `Keep ${sum(mine)}` : `${sum(WORTH[i])} in all`}</span>}>
          {mine && <p><b>For your list</b>{uses(mine)}</p>}<p><b>All gear in the game needs {sum(WORTH[i])}</b>{uses(WORTH[i])}</p></Fold>; })}</div></div>)}
      </div>
    </Section>
  );
}
