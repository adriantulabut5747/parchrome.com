// The cars: the thirty the ship wants on its own chalkboard, what it sells, the special vehicles, and the ones nothing can hurt.
import { useState } from 'react';
import { Fold, Icon, isCalm, Key, matches, Missable, None, Search, Section, useTicks } from '~/sections/aaa';
import { Ico } from '../gta-5/bits';
import { withBase } from '~/shell/paths';
import { GtaGame } from '../gta/GtaGame';
import { BONUS, EXPORTS, RIDES, SCHOOLS, TOUGH, WEEK, type Car } from './lists';

const W = 'https://www.gta.wiki/w/';
const SOURCES = [['GTA Wiki: Exports and Imports', W + 'Exports_and_Imports'], ['Gamer Guides: cars nothing can hurt', 'https://www.gamerguides.com/grand-theft-auto-san-andreas-the-definitive-edition/guide/game-basics/tips-and-tricks/best-special-vehicles'], ['Grand Theft Wiki: half of the pictures, cropped and made brighter (CC BY-SA 3.0), of a game by Rockstar Games', 'https://www.grandtheftwiki.com/Vehicles_in_GTA_San_Andreas'], ['GTA Wiki: where each vehicle stands, and the other pictures (Rockstar Games)', W + 'Vehicles_in_GTA_San_Andreas']] as const;
const money = (n: number) => '$' + n.toLocaleString('en-US'), LISTS = [1, 2, 3] as const, of = (l: Car['list']) => EXPORTS.filter(c => c.list === l);
const Pic = ({ n }: { n: string }) => <img className="g4-pic" src={withBase(`/aaa/gta-san-andreas/cars/${n}.webp`)} alt="" width="560" height="280" loading="lazy" decoding="async" />;
const slug = (n: string) => n.toLowerCase().replace(/\W+/g, '-');

export function Cars() {
  const t = useTicks(), [q, setQ] = useState('');
  const sum = EXPORTS.reduce((n, c) => n + (t.has(c.id) ? c.pay : 0), 0) + LISTS.reduce((n, l) => n + (of(l).every(c => t.has(c.id)) ? BONUS[l - 1] : 0), 0), done = t.count(EXPORTS.map(c => c.id));
  const fits = (c: Car) => matches([c.name, c.at, c.also ?? ''].join(' '), q);
  const go = (c: Car) => { setQ(''); requestAnimationFrame(() => document.getElementById(c.id)?.scrollIntoView({ block: 'center', behavior: isCalm() ? 'auto' : 'smooth' })); };
  return (
    <GtaGame game="gta-san-andreas" pic="cars" at="50% 62%" title="Cars and Jetpack" intro="The thirty cars for the ship, where the jetpack, the jet and the tank stand, and the cars nothing can hurt." sources={SOURCES} noButtons noSpoilers>
      <Section id="export" title="Thirty cars for the ship" sub="Bring them to the docks of Easter Basin in San Fierro. The board opens after the mission Customs Fast Track.">
        <div className="sa-board">
          {LISTS.map(l => { const cars = of(l), n = t.count(cars.map(c => c.id)); return (
            <div key={l}><h3>List {l}</h3><ul>{cars.map(c => (
              <li key={c.id} className={t.has(c.id) ? 'is-done' : ''}><button type="button" className="aa-tick" aria-pressed={t.has(c.id)} aria-label={'Delivered: ' + c.name} onClick={() => t.toggle(c.id)}><Icon n="check" /></button><button type="button" onClick={() => go(c)} aria-label={'Where is the ' + c.name}>{c.name}<span>{money(c.pay)}</span></button></li>
            ))}</ul><p>{n === 10 ? 'Done' : `${n} of 10`}<span>+ {money(BONUS[l - 1])}</span></p></div>
          ); })}
          <footer aria-live="polite"><span>{done} of 30 on the ship</span><b>{money(sum)}</b></footer>
        </div>
        <p className="aa-note g5-gap">Tick what you brought, or press a name to see where it stands. The money at the right of each list comes with its tenth car. All of it together is {money(EXPORTS.reduce((n, c) => n + c.pay, 0) + BONUS.reduce((a, b) => a + b, 0))}.</p>
        <div className="aa-tools g5-gap"><Search what="30 cars and places" value={q} set={setQ} /></div>
        {LISTS.map(l => { const cars = of(l).filter(fits); return cars.length > 0 && (
          <section key={l} aria-label={`List ${l}`}><h3 className="g5-h3">List {l}</h3>
            <ul className="g4-cars is-five">{cars.map(c => (
              <li key={c.id} id={c.id} className={'aa-box' + (t.has(c.id) ? ' is-done' : '')}><Pic n={c.pic} />
                <div><b>{c.name}</b><strong>{money(c.pay)}</strong><small>{c.at}.</small>{c.also && <p>{c.also}</p>}</div>
                <button type="button" className="aa-tick" aria-pressed={t.has(c.id)} aria-label={`Delivered: ${c.name}`} onClick={() => t.toggle(c.id)}><Icon n="check" /></button></li>
            ))}</ul></section>
        ); })}
        {!EXPORTS.some(fits) && <None clear={() => setQ('')}>No car fits that.</None>}
        <div className="g5-gap">
          <Missable title="It only stands there while it is on the board">These places work for the list you are on. A car of list 3 isn’t there while you still do list 1. A dent costs money, so spray the car first: that repairs it too.</Missable>
          <Fold title="How do I get it on the ship" sub="Drive up the ramp, or use the crane.">Small cars fit on the ramp at the side of the ship. For a truck, climb into the crane on the dock, lower the magnet on the roof and put the car on the marker.</Fold>
        </div>
      </Section>
      <Section id="rides" title="Jetpack, jet and tank" sub="Where they stand without a cheat, and when.">
        <ul className="g4-cars">{RIDES.map(r => (
          <li key={r.pic} className="aa-box"><Pic n={r.pic} /><div><b>{r.name}</b><small>{r.when}</small><p>{r.at}</p>{r.cheat && <em>Or type {r.cheat}</em>}</div></li>
        ))}</ul>
        <div className="aa-box g5-cmp g5-gap sa-schools"><table><thead><tr><th scope="col">School prizes</th><th scope="col">All bronze</th><th scope="col">All silver</th><th scope="col">All gold</th></tr></thead>
          <tbody>{SCHOOLS.map(([name, where, n, prizes]) => <tr key={name}><th scope="row">{name}<small>{where}, {n} lessons</small></th>{prizes.map(p => <td key={p}>{p}</td>)}</tr>)}</tbody></table></div>
        <div className="g5-keys g5-gap"><Key href="/gta-san-andreas/cheats" end="go">Codes for all of them</Key></div>
      </Section>
      <Section id="tough" title="Cars nothing can hurt" sub="Some mission cars shrug off bullets, fire or bombs. They stay that way in your garage, if you get them there.">
        <ul className="g4-cars">{TOUGH.map(c => (
          <li key={c.pic} className="aa-box"><Pic n={c.pic} /><div><b>{c.name}</b><small>{c.mission}</small><p>{c.how}</p><em>Safe from {c.safe.toLowerCase()}</em></div></li>
        ))}</ul>
        <div className="g5-gap"><Missable title="Save before the mission, not in the middle">Most of them mean that you fail the mission on purpose. Play it again later, the car stays in the garage. After a story mission is won you can’t go back for its car.</Missable></div>
      </Section>
      <Section id="buy" title="Buy one at the docks" sub="The board also sells. Each day has its own cars, at 80% of the price.">
        <ul className="g4-cars is-small sa-week">{WEEK.map(([day, name, pay, when]) => <li key={day} className="aa-box"><Pic n={slug(name)} /><div><small>{day}</small><b>{name}</b><strong>{money(pay)}</strong><p>{when}</p></div></li>)}</ul>
        <div className="g5-gap"><Fold title="What about the cars I sold" sub="You can buy every one of them back.">Each car you deliver is for sale on one day of the week. The first one you bring for list 1 comes on Saturday, the second on Sunday, and so on. Look at the board on another day if yours isn’t there.</Fold></div>
      </Section>
    </GtaGame>
  );
}
