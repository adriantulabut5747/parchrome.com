// Weapons & Outfits: how do you play, and the sword, dagger and outfit that fit it. Then the way to the best ones, step by step.
import { withBase } from '~/shell/paths';
import { Section, Seg, to, useStored } from '~/sections/aaa';
import { AcPage } from '../core';
import { Trail } from '../Trail';
import { WeaponView } from '../WeaponView';
import { FIT, GEAR, LOOKS, pic, setOf, SLOTS, type Slot } from './gear';
import { FULL, HUNTS, pic as own, W } from './hunts';
import './mirage.css';

const list = (s: Slot) => GEAR.filter(g => g.slot === s), wiki = (p: string) => 'https://assassinscreedwiki.accesstheanimus.com/wiki/' + p, PP = 'https://www.powerpyx.com/assassins-creed-mirage-';
export function Loadout() {
  const [raw, save] = useStored('pc-aaa-ac-mirage-set', FIT[0].set.join()), set = setOf(raw), fit = FIT.find(f => f.set.join() === set.join());
  return (
    <AcPage game="mirage" checked="2026-12-30" title="Weapons and outfits" art="weapons-and-outfits" at="50% 29%" noButtons noSpoilers intro="Say how you play and get a sword, a dagger and an outfit that work together. Below are the best ones, with every step to them."
      sources={[['Pictures, numbers and the newer weapons: Ubisoft, from the Assassin’s Creed Wiki', wiki('Wardrobe_of_Basim_ibn_Ishaq')], ['Contracts of the Rostam set: Assassin’s Creed Wiki', wiki('The_Weapons_Dealer')], ['Maps: Sportskeeda', 'https://www.sportskeeda.com/esports/all-assassin-s-creed-mirage-gear-chest-locations'], ['PowerPyx, all weapons', PP + 'all-weapons-locations/'], ['PowerPyx, all outfits and costumes', PP + 'all-outfits-costumes-locations/'], ['PowerPyx, all talismans', PP + 'all-talismans-locations/'], ['JorRaptor, best weapons', 'https://www.youtube.com/watch?v=GDnxb-rK0r4'], ['Ubisoft, title update 1.1.1', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/6lwuoJeJbHTyxSX5DklbjU/ac-mirage-title-update-111-release-notes']]}>
      <Section id="set" title="How do you play?" sub="The sets are our own picks from what each piece does.">
        <Seg label="How you play" items={FIT.map(f => [f.id, f.name] as const)} value={fit?.id ?? ''} pick={id => save(FIT.find(f => f.id === id)!.set.join())} />
        <p className="ac-set-why" aria-live="polite">{fit?.why ?? 'Your own mix.'}</p>
        <div className="ac-set ac-mi-set">{SLOTS.map(([slot, name], i) => { const on = GEAR.find(g => g.id === set[i])!; return (
          <section key={slot} className="aa-box" aria-label={name}>
            <header aria-live="polite"><img key={on.id} src={withBase(pic(on.id))} alt="" decoding="async" /><small>{name}</small><h3>{on.name}</h3><p>{on.perk}</p>{on.hits && <p className="ac-mi-hits">Fully upgraded: damage {on.hits[0]}, defense damage {on.hits[1]}</p>}<p className="ac-from">{on.go ? <a {...to(on.go)}>{on.from}</a> : on.from}</p></header>
            <ul>{list(slot).map(g => <li key={g.id}><button type="button" aria-pressed={g.id === on.id} onClick={() => save(set.map((x, j) => (j === i ? g.id : x)).join())}><img src={withBase(pic(g.id))} alt="" loading="lazy" decoding="async" /><span><b>{g.name}</b><small>{g.perk}</small></span></button></li>)}</ul>
          </section>); })}
        </div>
      </Section>
      <Trail hunts={HUNTS} store="pc-aaa-ac-mi-hunt" power="Level" first={W} full={h => FULL[h.id] && <WeaponView h={h} w={FULL[h.id]} pic={own} />} />
      <Section id="looks" title="Costumes and talismans" sub="They only change how Basim looks. A costume goes over your outfit, so you keep what the outfit does.">
        {LOOKS.map(([group, items]) => <div key={group} className="ac-mi-looks"><h3>{group}</h3><ul>{items.map(([p, name, from]) => <li key={p} className="aa-box"><img src={withBase(`/aaa/ac/mirage/looks/${p}.webp`)} alt="" loading="lazy" decoding="async" /><b>{name}</b><span>{from}</span></li>)}</ul></div>)}
      </Section>
    </AcPage>
  );
}
