// CJ's stats: set the bars, pick what you want, and get the days, the meals and the minutes. Dress him from the six shops. Then the jobs that change him for good.
import { useState } from 'react';
import { Fold, Key, Missable, Section, useStored, useTicks, Icon } from '~/sections/aaa';
import { Ico } from '../gta-5/bits';
import { GtaGame } from '../gta/GtaGame';
import { withBase } from '~/shell/paths';
import { Bars } from './Bars';
import { Dress } from './Dress';
import { type Body, CREW, NEW_GAME, plan, type Want } from './body';

const W = 'https://www.gta.wiki/w/';
const SOURCES = [['GTA Wiki: what moves each bar', W + 'Statistics'], ['GTA Wiki: gyms', W + 'Gyms_in_GTA_San_Andreas'], ['Grand Theft Wiki: every piece of clothing with its picture, price and points, and CJ in the gym (CC BY-SA 3.0, pictures cropped and made brighter)', 'https://www.grandtheftwiki.com/Clothing_in_GTA_San_Andreas'], ['GTA Wiki: sex appeal, with the numbers from the game’s own files', W + 'Sex_Appeal'], ['gta-reversed: how many men follow you', 'https://github.com/gta-reversed/gta-reversed'], ['Gamer Guides: how to raise the stats', 'https://www.gamerguides.com/grand-theft-auto-san-andreas-the-definitive-edition/guide/game-basics/introduction']] as const;
const GOALS: readonly (readonly [id: string, name: string, why: string, want: Want])[] = [
  ['strong', 'As strong as he gets', 'He hits hard, runs far and falls softer.', { fat: [5, 10], muscle: [100, 100], stamina: [100, 100] }],
  ['moves', 'New fighting moves', 'The three trainers only talk to you from 35% muscle on. All three count for 100%.', { muscle: [35, 100] }],
  ['race', 'The triathlon', 'Beat the Cock asks for 50% stamina, and 50% cycling skill. Ride a bicycle for that one.', { stamina: [50, 100] }],
  ['helena', 'Thin, for Helena', 'She wants no fat and no muscle.', { fat: [0, 20], muscle: [0, 20] }],
  ['katie', 'Muscles, for Katie', 'She wants 75% muscle.', { muscle: [75, 100] }],
  ['big', 'Big, for Michelle and Barbara', 'Michelle wants 55% fat, Barbara 60%.', { fat: [60, 100] }],
];
/** Clothes you can't buy: [its picture in cj/, name, how you get it]. They go over what he wears and give no points. */
const GIFTS = [['valet', 'Valet Uniform', 'After the mission 555 We Tip'], ['croupier', 'Croupier', 'After Breaking the Bank at Caligula’s'], ['pimp', 'Pimp Suit', 'From Denise, at 100%'], ['racing', 'Racing Suit', 'From Michelle, at 100%'], ['rural', 'Rural Clothes', 'From Helena, at 100%'], ['cop', 'Cop', 'From Barbara, at 100%. The police stations let you in'], ['medic', 'Medic Uniform', 'From Katie, at 100%']] as const;
/** CJ in the gym, for the jobs of the plan that have him there. */
const DOING: Record<string, string> = { run: 'treadmill', bmx: 'bike', dumbbell: 'weights' };
const JOBS: readonly (readonly [id: string, icon: string, name: string, how: string, get: string])[] = [
  ['medic', 'heart', 'Paramedic', 'Level 12, in an ambulance', 'The longest health bar there is'], ['cop', 'shield', 'Vigilante', 'Level 12, in a police car', '50% more armor'], ['fire', 'fire', 'Firefighter', 'Level 12, in a fire truck', 'Fire can’t hurt you'],
  ['burglar', 'house', 'Burglar', 'Steal things for $10,000, from 8 PM to 6 AM', 'You never get tired'], ['taxi', 'driver', 'Taxi driver', '50 rides', 'Every taxi jumps and has nitro'], ['oysters', 'dive', 'All 50 oysters', 'Under water, all over the map', 'You hold your breath forever, and every girlfriend likes you'],
];

const cj = (n: string) => withBase(`/aaa/gta-san-andreas/cj/${n}.webp`);

export function Stats() {
  const [b, set] = useStored<Body>('pc-gta-sa-body', NEW_GAME), [g, pick] = useState('strong'), [r, setR] = useState(20), t = useTicks();
  const [, , why, want] = GOALS.find(x => x[0] === g)!, jobs = plan(b, want), bar = (k: 'fat' | 'muscle' | 'stamina') => (n: number) => set({ ...b, [k]: n }), men = CREW.findLast(([x]) => r >= x)?.[1] ?? 0;
  return (
    <GtaGame game="gta-san-andreas" pic="stats" at="50% 6%" title="CJ’s stats" intro="Set his bars, pick what you want him to be, and see how many days, meals and minutes it takes." sources={SOURCES} noButtons noSpoilers>
      <Section id="plan" title="Change CJ" sub="A new game starts with these bars. Hold L1, LT or Tab in the game to see yours, or left on the D-pad in the Definitive Edition.">
        <div className="sa-plan">
          <div className="aa-box g5-pad sa-now"><h3>His bars now</h3><Bars rows={[['Fat', b.fat, bar('fat')], ['Muscle', b.muscle, bar('muscle')], ['Stamina', b.stamina, bar('stamina')]]} />
            <h3>What do you want</h3><ul className="aa-item-l sa-goals">{GOALS.map(([id, name]) => <li key={id}><button type="button" aria-pressed={id === g} onClick={() => pick(id)}>{name}</button></li>)}</ul></div>
          <div className="aa-box g5-pad" aria-live="polite"><h3>{GOALS.find(x => x[0] === g)![1]}</h3><p className="g5-dim">{why}</p>
            {jobs.length ? <ol className="sa-jobs">{jobs.map(j => <li key={j.bar + j.to}>{DOING[j.icon] ? <img src={cj(DOING[j.icon])} alt="" width="480" height="360" decoding="async" /> : <Ico n={j.icon} />}<div><small>{j.bar}, {j.from}% to {j.to}%</small><b>{j.do}</b><p>{j.tip}</p></div></li>)}</ol> : <p className="sa-done"><Icon n="check" />He is ready. You don’t have to do anything.</p>}</div>
        </div>
        <p className="aa-note">A gym day ends at 20% more muscle or stamina, or 40% less fat. Saving the game lets six hours go by, so four saves are a day.</p>
      </Section>
      <Section id="good" title="What changes him for good" sub="Do these early. They work in every mission after that, and most of them count for 100%.">
        <ul className="sa-perks">{JOBS.map(([id, icon, name, how, get]) => { const on = t.has('perk-' + id); return <li key={id} className={'aa-box' + (on ? ' is-done' : '')}><button type="button" className="aa-tick" aria-pressed={on} aria-label={'I have ' + name} onClick={() => t.toggle('perk-' + id)}><Icon n="check" /></button><Ico n={icon} /><div><b>{get}</b><p>{name}: {how}</p></div></li>; })}</ul>
      </Section>
      <Section id="looks" title="Dress him" sub="Tap a part of him, then what he should wear. It stays on this device.">
        <Dress />
      </Section>
      <Section id="more" title="The rest of his looks" sub="Half of his sex appeal is the car he drove last. The other half is his clothes and his hair. Fat and muscle don’t count.">
        <ul className="sa-more">
          <li className="aa-box"><img src={cj('barber')} alt="" width="640" height="360" loading="lazy" decoding="async" /><div><h3>Hair</h3><p>Detail Cut gives the most: <b>+30</b> for $400, at any barber but Macisla. Good for little money: Bald Head, <b>+20</b> for $10, at Macisla south of the Los Santos Forum.</p></div></li>
          <li className="aa-box"><img src={withBase('/aaa/gta-san-andreas/cars/infernus.webp')} alt="" width="640" height="360" loading="lazy" decoding="async" /><div><h3>His car</h3><p>Sports cars and rich cars give <b>50%</b>: Infernus, Cheetah, Buffalo, Sentinel, Premier, Washington. A yacht or a speedboat too. Old cars, bicycles and big trucks give 5% to 25%. A dent takes some away, and so does walking 120 feet from the car.</p></div></li>
        </ul>
        <h3 className="sa-gift-h">Clothes you can’t buy</h3>
        <ul className="sa-suits">{GIFTS.map(([id, name, how]) => <li key={id} className="aa-box"><img src={cj(id)} alt="" width="220" height="580" loading="lazy" decoding="async" /><b>{name}</b><p>{how}</p></li>)}</ul>
      </Section>
      <Section id="respect" title="Respect and guns" sub="Both grow by themselves while you play. This is what you get for them.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3><Ico n="people" />Your gang</h3><Bars rows={[['Respect', r, setR]]} /><p className="sa-men" aria-live="polite"><b>{men}</b> of your gang {men === 1 ? 'follows' : 'follow'} you</p><div className="sa-crew" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} className={i < men ? 'is-on' : ''} />)}</div><p>Fastest: finish missions and take over streets. Killing your own men and losing a street take it away. Wear green on Grove Street.</p></div>
          <div className="aa-box g5-pad"><h3><Ico n="gunman" />Weapon skill</h3><ul className="sa-dots"><li><b>Poor:</b> you stand still when you aim.</li><li><b>Gangster:</b> you walk while you aim, and shoot faster and further.</li><li><b>Hitman:</b> two at once, with the pistol, the sawn-off shotgun, the Micro SMG and the Tec-9.</li></ul><p>Only bullets that hit a person or a car count. Each kind of gun has its own bar, and the silenced pistol is one of its own.</p></div>
        </div>
      </Section>
      <Section id="ask" title="Good to know">
        <Missable title="The gym says he had enough, every day">An old bug. It comes most often when you save in Madd Dogg’s house. Save somewhere else for a while. On a PC, SilentPatch repairs it.</Missable>
        <Fold title="What makes CJ sick" sub="Twelve meals in three hours of game time.">He throws up and all the fat of those meals is gone. No restaurant serves him for eleven hours.</Fold>
        <Fold title="Do I have to eat" sub="Every two days.">After 48 hours without food he loses fat, then muscle, then health. The game warns you first. A salad is enough, it has no fat at all.</Fold>
        <Fold title="How long can he hold his breath" sub="It grows while you dive.">Each minute under water is 5% more. You need a little of it for the mission Amphibious Assault, so go for a dive in time.</Fold>
        <Fold title="Do I need full bars for 100%" sub="No.">Only the moves of the three gyms count, and those need 35% muscle once. <span className="g5-keys"><Key small href="/gta-san-andreas/girlfriends" end="go">Girlfriends, and what they want</Key></span></Fold>
      </Section>
    </GtaGame>
  );
}
