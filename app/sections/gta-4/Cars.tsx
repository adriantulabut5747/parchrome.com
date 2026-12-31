// The cars: Stevie's thirty with a photo and the street, Brucie's ten from the e-mails, and the ones you may keep.
import { useMemo, useState } from 'react';
import { Fold, Icon, Key, matches, Missable, None, Search, Section, useTicks } from '~/sections/aaa';
import { Ico } from '../gta-5/bits';
import { withBase } from '~/shell/paths';
import { GtaGame } from '../gta/GtaGame';
import { MapCut } from '../gta/MapCut';
import { CARS, EXPORTS } from './lists';
import { SHEETS } from './places';
import RAW from './places.json';

const W = 'https://www.gta.wiki/w/';
const SOURCES = [['GTA Wiki: Stevie’s car thefts, streets and prices', W + 'Stevie%27s_Car_Thefts'], ['GTA Wiki: Exotic Exports', W + 'Exotic_Exports'], ['Grand Theft Wiki: the pictures of Brucie’s cars, cropped and made brighter (CC BY-SA 3.0), of a game by Rockstar Games', 'https://www.grandtheftwiki.com/Vehicles_in_GTA_IV'], ['The other pictures: Rockstar Games, from the GTA Wiki', W + 'Vehicles_in_GTA_IV']] as const;
const AT = RAW.car as unknown as Record<string, [number, number]>;
const money = (n: number) => '$' + n.toLocaleString('en-US'), ALL = CARS.reduce((n, c) => n + c.pay, 0), IDS = CARS.map(c => c.id);
const KEEP = [['Comet', 'comet', 'After No. 1', 'You win the race in it, and Brucie lets you have it.'], ['Infernus', 'infernus', 'After Buoys Ahoy', 'Bernie gives it to you. One of the fastest in the city.'], ['Patriot', 'patriot', 'After The Holland Play', 'Only if you kill Playboy X. It stands at his penthouse.'], ['Huntley Sport', 'huntley-sport', 'After Jacob’s tenth delivery', 'His thank you for all ten.']] as const;
const Pic = ({ n }: { n: string }) => <img className="g4-pic" src={withBase(`/aaa/gta-4/cars/${n}.webp`)} alt="" width="560" height="280" loading="lazy" decoding="async" />;

export function Cars() {
  const t = useTicks(), [q, setQ] = useState(''), [left, setLeft] = useState(false), got = CARS.filter(c => t.has(c.id));
  // which ones show is settled when a filter changes, so a card doesn't jump away under the finger that ticks it
  const gone = useMemo(() => new Set(left ? IDS.filter(t.has) : []), [left, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const list = CARS.filter(c => !gone.has(c.id) && matches([c.name, c.area, c.in, c.at].join(' '), q)), sum = got.reduce((n, c) => n + c.pay, 0), ex = t.count(EXPORTS.map(c => c.id));
  return (
    <GtaGame game="gta-4" pic="cars" at="50% 55%" title="Cars" intro="Where all thirty of Stevie’s cars stand, what each one pays, and the cars you may keep." sources={SOURCES} noButtons noSpoilers>
      <Section id="stevie" title="Stevie’s thirty cars" sub="He sends a photo of one at a time. The ones that pay most come first here.">
        <div className="aa-box g5-golds" aria-live="polite"><Ico n="cash" /><p><b>{money(sum)}</b></p><i aria-hidden="true"><u style={{ transform: `scaleX(${sum / ALL})` }} /></i><small>{got.length} of 30 brought in. All of them pay {money(ALL)}.</small></div>
        <div className="aa-tools g5-gap"><Search what="30 cars" value={q} set={setQ} /><button type="button" className="g4-left" role="switch" aria-checked={left} onClick={() => setLeft(!left)}><Icon n={left ? 'check' : 'hide'} />{left ? 'Showing what is left' : 'Show what is left'}</button></div>
        <ul className="g4-cars">{list.map(c => (
          <li key={c.id} className={'aa-box' + (t.has(c.id) ? ' is-done' : '')}><Pic n={c.pic} />
            <div><b>{c.name}</b><strong>{money(c.pay)}</strong><small>{c.area}{c.area.includes(c.in) ? '' : `, ${c.in}`}</small><p>{c.at}.</p></div>
            <MapCut game="gta-4" sheet={SHEETS[0]} pin={c.id} x={AT[c.id.slice(4)][0]} y={AT[c.id.slice(4)][1]} name={c.name} />
            <button type="button" className="aa-tick" aria-pressed={t.has(c.id)} aria-label={`Brought in: ${c.name}`} onClick={() => t.toggle(c.id)}><Icon n="check" /></button></li>
        ))}</ul>
        {!list.length && <None clear={() => { setQ(''); setLeft(false); }}>No car fits that.</None>}
        <div className="g5-gap"><Missable title="A dent costs money">Small scratches are fine. Broken lights and big dents are not. Park the car at the safehouse in South Bohan first and save: it is whole again when you load, and the garage is one block away.</Missable></div>
      </Section>
      <Section id="brucie" title="Brucie’s ten cars" sub={`From the e-mails, after Logging On. ${ex} of 10 done.`}>
        <ul className="g4-cars is-small is-five">{EXPORTS.map(c => (
          <li key={c.id} className={'aa-box' + (t.has(c.id) ? ' is-done' : '')}><Pic n={c.pic} /><div><b>{c.name}</b><strong>{money(c.pay)}</strong></div>
            <button type="button" className="aa-tick" aria-pressed={t.has(c.id)} aria-label={`Exported: ${c.name}`} onClick={() => t.toggle(c.id)}><Icon n="check" /></button></li>
        ))}</ul>
        <div className="g5-gap">
          <Fold title="Where are they" sub="It is different in every game.">Answer the e-mail and log off, and the car is on your map. Bring it to Brucie’s garage in East Hook. Somebody often guards it, or drives it away. Two of them stand next to the police and give you two stars.</Fold>
          <Fold title="The driver won’t stop" sub="Get in his way.">Most of them stop when your car stands across the road. One only stops when his car is damaged.</Fold>
        </div>
      </Section>
      <Section id="keep" title="Cars you may keep" sub="Free. Park them at a safehouse and they stay yours.">
        <ul className="g4-cars is-four">{KEEP.map(([name, pic, when, why]) => <li key={name} className="aa-box"><Pic n={pic} /><div><b>{name}</b><small>{when}</small><p>{why}</p></div></li>)}</ul>
      </Section>
      <Section id="ask" title="Good to know" sub="When Stevie starts, and what comes after.">
        <Fold title="Stevie doesn’t write to me" sub="Three missions come first.">Finish No. 1 for Brucie, Smackdown for Derrick and A Long Way to Fall for Ray. Then Brucie calls about him. After each car the next text takes a while: save at a safehouse and the time goes by.</Fold>
        <Fold title="Do I have to wait for his text" sub="For the money, yes.">He only pays for the car in his last text, until you have brought all thirty. The order is not the same for everybody.</Fold>
        <Fold title="What happens after the thirtieth" sub="He buys any car.">Bring what you like. A model you sell again and again pays less each time.</Fold>
        <Fold title="I just want a fast car now" sub="Call it."><span className="g5-keys"><Key small href="/gta-4/cheats" end="go">Numbers for a Turismo, Super GT or Comet</Key></span></Fold>
      </Section>
    </GtaGame>
  );
}
