// Weapons & Outfits: how do you play, and the sword, dagger and outfit that fit it. Then change any of the three.
import { Section, Seg, to, useStored } from '~/sections/aaa';
import { AcPage } from '../core';
import { FIT, GEAR, LOOKS, setOf, SLOTS, type Slot } from './gear';

const list = (s: Slot) => GEAR.filter(g => g.slot === s);
export function Loadout() {
  const [raw, save] = useStored('pc-aaa-ac-mirage-set', FIT[0].set.join()), set = setOf(raw), fit = FIT.find(f => f.set.join() === set.join());
  return (
    <AcPage game="mirage" checked="2026-12-28" title="Weapons and outfits" art={8} at="50% 35%" noButtons noSpoilers intro="Say how you play and get a sword, a dagger and an outfit that work together. Change any of them."
      sources={[['PowerPyx, all weapons', 'https://www.powerpyx.com/assassins-creed-mirage-all-weapons-locations/'], ['PowerPyx, all outfits and costumes', 'https://www.powerpyx.com/assassins-creed-mirage-all-outfits-costumes-locations/'], ['PowerPyx, all talismans', 'https://www.powerpyx.com/assassins-creed-mirage-all-talismans-locations/'], ['JorRaptor, best weapons', 'https://www.youtube.com/watch?v=GDnxb-rK0r4']]}>
      <Section id="set" title="How do you play?" sub="The sets are our own picks from what each piece does.">
        <Seg label="How you play" items={FIT.map(f => [f.id, f.name] as const)} value={fit?.id ?? ''} pick={id => save(FIT.find(f => f.id === id)!.set.join())} />
        <p className="ac-set-why" aria-live="polite">{fit?.why ?? 'Your own mix.'}</p>
        <div className="ac-set">{SLOTS.map(([slot, name], i) => { const on = GEAR.find(g => g.id === set[i])!; return (
          <section key={slot} className="aa-box" aria-label={name}>
            <header aria-live="polite"><small>{name}</small><h3>{on.name}</h3><p>{on.perk}</p><p className="ac-from">{on.go ? <a {...to(on.go)}>{on.from}</a> : on.from}</p></header>
            <ul>{list(slot).map(g => <li key={g.id}><button type="button" aria-pressed={g.id === on.id} onClick={() => save(set.map((x, j) => (j === i ? g.id : x)).join())}><b>{g.name}</b><small>{g.perk}</small></button></li>)}</ul>
          </section>); })}
        </div>
      </Section>
      <Section id="looks" title="Costumes and talismans" sub="They only change how Basim looks. A costume goes over your outfit, so you keep what the outfit does.">
        <ul className="ac-looks">{LOOKS.map(([name, from]) => <li key={name}><b>{name}</b><span>{from}</span></li>)}</ul>
      </Section>
    </AcPage>
  );
}
