// Missions: every mission and rampage with its picture and its gold medal goals, then the gold in the hobbies. A gold counts to the 70 of the achievement.
import { useMemo, useState } from 'react';
import { Btn, Missable, Peek, Section, Seg, Spoiler, useTicks } from '~/sections/aaa';
import { Ico } from './bits';
import { CLIPS, goldClip } from './clips';
import { GtaPage } from './GtaPage';
import { SIDE_GOLD, STORY_GOLD, type Mission, type Who } from './missionGoals';
import { missionPic } from './missionPics';
import { OnMap, Rows, type Pics, type Row } from './Rows';

const SOURCES = [
  ['The game’s own scripts: the table of mission goals', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GTABase: pictures of the missions', 'https://www.gtabase.com/grand-theft-auto-v/missions/'], ['Sportskeeda: gold medal guide', 'https://www.sportskeeda.com/gta/gta-5-gold-medal-guide'], ['PowerPyx: gold medals, all missions', 'https://www.powerpyx.com/gta-v-gold-medals-walkthrough-all-missions/'], ['TrueAchievements: Solid Gold, Baby!', 'https://www.trueachievements.com/a195099/solid-gold-baby-achievement'],
  ['GTA Wiki: rampages', 'https://gta.wiki/w/Rampages_in_GTA_V'], ['Prima Games: rampages', 'https://primagames.com/news/grand-theft-auto-5-rampage-missions-guide'], ['GTA Wiki: flight school', 'https://gta.wiki/w/Flight_School'], ['GTABase: flight school', 'https://www.gtabase.com/grand-theft-auto-v/side-missions/flight-school-challenges'], ['GTA Wiki: shooting ranges', 'https://gta.wiki/w/Shooting_Range'], ['GTABase: shooting range', 'https://www.gtabase.com/grand-theft-auto-v/side-missions/shooting-range-challenges'], ['GTA Wiki: Multi-Disciplined', 'https://gta.wiki/w/Multi-Disciplined'], ['Gamer Guides: triathlon', 'https://gamerguides.com/grand-theft-auto-v/guide/side-activities/sports/triathlon'], ['GTABase: off-road races', 'https://gtabase.com/grand-theft-auto-v/side-missions/off-road-races'], ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements'],
] as const;
const ALL = [...STORY_GOLD, ...SIDE_GOLD], IDS = ALL.map(m => m.id), NEED = 70;
const who = (m: Mission) => (m.who.length === 3 ? 'All three' : m.who.join(' and '));

/** The icon that says what kind of goal it is. */
const SIGNS: readonly (readonly [RegExp, string])[] = [
  [/headshot|shots hit|sniper|one shot|without a miss/i, 'aim'], [/photo|camera/i, 'camera'], [/within|seconds|minutes|minute|quickly/i, 'clock'], [/bridge/i, 'bridge'], [/special ability/i, 'power'], [/bomb|blow|destroy|explo/i, 'sticky'], [/helicopter/i, 'heli'], [/plane|land |parachute|fly/i, 'plane'],
  [/without being seen|alarm|silent|quiet|stealth|not seen/i, 'night'], [/damage|scratch/i, 'shield'], [/top speed|win the race|beat /i, 'speed'], [/kill|shoot/i, 'guns'], [/knock|punch|stun/i, 'fist'], [/\$|money|spend|buy/i, 'cash'], [/car|truck|van|bus/i, 'wheel'], [/swim|jet ski|boat/i, 'swim'],
];
const sign = (g: string) => SIGNS.find(([re]) => re.test(g))?.[1] ?? 'star-plus';

export function Goals({ m }: { m: Mission }) {
  const list = <ul>{m.time && <li className="is-time"><Ico n="clock" />Finish within {m.time}</li>}{m.goals.map(g => <li key={g}><Ico n={sign(g)} />{g}</li>)}</ul>;
  return m.hush ? <Spoiler what="The goals of this ending">{list}</Spoiler> : list;
}

/** How to win each rampage: what to do, how many kills are enough, how long it runs. */
const RAMPAGE: Record<string, readonly [string, string, string, Row['at']]> = {
  ram1: ['Stay at the left side of the liquor store and let them come. Take the headshots and the two trucks first, then just shoot.', '25 kills', '2 minutes', CLIPS.rednecks], ram2: ['Stay on the sidewalk where you start, so no car runs you over. Throw grenades at the cars they come in, and watch the roof of the store.', '30 kills', '2 minutes', CLIPS.vagos],
  ram3: ['Stay in the alley with a wall at your side. A few carry rocket launchers: shoot those the moment you see them.', '30 kills', '2 minutes', CLIPS.ballas], ram4: ['Use the grenade launcher on the trucks, they are full of soldiers. A tank needs about seven hits. Then change to the rifle for the headshots.', '35 kills', '3 minutes', CLIPS.rampages], ram5: ['Aim the shotgun just above their heads and one shot hits several. Two open cars with two people each give you four easy headshots. Blow the cars up after that.', '20 kills', '2 minutes', CLIPS.hipsters],
};
/** One mission as a row: its picture or its place, the goals, and the whole mission done for gold. */
const row = (m: Mission, group: string): Row => { const r = RAMPAGE[m.id.replace('gold-', '')]; return { id: m.id, group: r ? 'Rampages' : group, name: m.name, tag: m.part, sub: r ? 'Trevor' : who(m), what: r?.[0] ?? '', k: m.hush ? '' : m.goals.join(' '), facts: r && [['To pass', r[1]], ['Time', r[2]]], at: m.hush ? undefined : r?.[3] ?? goldClip(m.id, m.name),
  more: <><div className="g5p-goals"><b>For gold</b><Goals m={m} /></div>{m.map && <OnMap id={m.map} />}</> }; };
const ROWS = [...STORY_GOLD.map(m => row(m, 'Story')), ...SIDE_GOLD.map(m => row(m, 'Strangers and Freaks'))];
const PICS: Pics = Object.fromEntries(ALL.map(m => { const p = missionPic(m.id); return [m.id, p ? [[p, m.name]] : m.map ? [['m-' + m.map, m.name + ' on the map']] : []]; }));

const FLY = [
  ['Training Take Off', '0:32', '1:00'], ['Runway Landing', '0:35', '1:10'], ['Inverted Flight', '1:40', '2:20'], ['Knife Flight', '0:54', '1:40'], ['Flat Hatting', '2:15', '3:00'], ['Touch Down', '10 feet', 'Finish'], ['Loop the Loop', '1:35', '2:05'], ['Helicopter Course', '2:40', '3:45'], ['Helicopter Speed Run', '2:10', '3:30'], ['Skydiving', '3 feet', '20 feet'], ['Drop Zone', '0 feet', '20 feet'], ['Earn Your Wings', '2:50', '3:40'],
] as const;
const GUNS = [
  ['Handguns', [2800, 20000, 15000], [1400, 2000, 650]], ['Submachine guns', [12000, 7500, 10000], [4000, 1250, 3000]], ['Assault rifles', [7550, 17500, 5000], [2500, 4750, 1000]], ['Shotguns', [46, 700, 23], [22, 290, 14]], ['Light machine guns', [7500, 40000, 32000], [4500, 5500, 7500]], ['Minigun', [50000, 45000, 70000], [10000, 15000, 20000]],
] as const;
const n = (l: readonly number[]) => l.map(x => x.toLocaleString('en-US')).join(' / ');
const HOBBIES = [
  ['Street races', 'race', 'Five of them', 'Only Franklin, after Hao’s mission Shift Work. Hao texts him when the next one is ready, and that can take a few days. His special ability takes corners at full speed. The last race needs a motorbike.', CLIPS.street],
  ['Off-road races', 'race', 'Six of them', 'You ride what the race gives you, four times a bike or quad and two times a jeep. Canyon Cliffs is a good first gold, Ridge Run is the hardest. Mineward Spiral only runs from 20:00 to 3:00.', CLIPS.offroad],
  ['Sea races', 'swim', 'Four of them', 'On a jet ski. Cut inside at the buoys and stay out of the others’ waves.', CLIPS.sea],
  ['Triathlon', 'triathlon', 'Three of them', 'Swim, ride a bicycle, run. Take your gold in the first one: the third takes half an hour. Raise the stamina before you start, swim under the water because it is faster, and cut the corners on the bicycle.', CLIPS.triathlon],
] as const;

export function Missions() {
  const t = useTicks(), [by, setBy] = useState<'' | Who>(''), got = t.count(IDS);
  const list = useMemo(() => ROWS.filter((_, i) => !by || ALL[i].who.includes(by)), [by]);
  return (
    <GtaPage pic="missions" at="50% 38%" checked="2026-12-30" title="Missions" intro="Every mission and rampage with the goals for its gold medal. Tick the golds you have." sources={SOURCES} noButtons>
      <Section id="gold" title="Your gold" sub="The achievement Solid Gold, Baby! wants 70 of them.">
        <div className="aa-box g5-golds" aria-live="polite"><Ico n="gold-medals" /><p><b>{got}</b><span>of {NEED}</span></p><i aria-hidden="true"><u style={{ transform: `scaleX(${Math.min(1, got / NEED)})` }} /></i><small>{got >= NEED ? 'That is enough for the achievement.' : `${NEED - got} to go. Story and side missions both count.`}</small></div>
        <div className="g5-two g5-gap">
          <div className="aa-box g5-pad"><h3>Not all in one run</h3><p>The game remembers every goal you ever reached. Do the time in one run and the headshots in another, and the medal turns gold.</p></div>
          <div className="aa-box g5-pad"><h3>Play one again</h3><p>Pause the game and open Game, then Replay Mission. Your story and your money stay as they are.</p></div>
        </div>
      </Section>
      <Section id="list" title="Every mission" sub="The last key of each one plays the whole mission done for gold.">
        <div className="aa-tools"><Seg label="Character" items={[['', 'Everyone'], ['Michael', 'Michael'], ['Franklin', 'Franklin'], ['Trevor', 'Trevor']] as const} value={by} pick={setBy} /></div>
        <Rows key={by} pics={PICS} list={list} what="missions" tick="Gold" watch="Watch it for gold" lines={{ Rampages: <>A skull on the map, only for Trevor. You get one gun with endless bullets and 25 grenades. Come with the best armor, and turn on his rage at the start: <Btn ps="L3+R3" pc="Caps_Lock" />. The next one opens when you finish the one before. They count for the achievement Red Mist, not for 100%.</> }} />
        <div className="g5-gap"><Missable title="The rampages need Trevor alive">Finish all five before the last mission, or choose the third ending there.</Missable></div>
      </Section>
      <Section id="hobbies" title="Gold in the hobbies" sub="One gold in each of six gives you the achievement Multi-Disciplined. For 100% bronze is enough.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3>Flight school</h3><p>At the airport in Los Santos. Training Take Off is the easiest gold: give full gas from the first second and lift the nose only a little.</p><table className="g5p-tab"><thead><tr><th scope="col">Lesson</th><th scope="col">Gold</th><th scope="col">Bronze</th></tr></thead><tbody>{FLY.map(([a, b, c]) => <tr key={a}><td>{a}</td><td><b>{b}</b></td><td>{c}</td></tr>)}</tbody></table><Peek clip={CLIPS.flight} /></div>
          <div className="aa-box g5-pad"><h3>Shooting range</h3><p>In the Ammu-Nation stores of Pillbox Hill and Cypress Flats, for $14. Hits without a miss raise your points, so shoot slowly. All gold takes 25% off at Ammu-Nation, all silver 15%, all bronze 10%.</p><table className="g5p-tab"><thead><tr><th scope="col">Gun</th><th scope="col">Gold, 1 / 2 / 3</th><th scope="col">Bronze, 1 / 2 / 3</th></tr></thead><tbody>{GUNS.map(([a, b, c]) => <tr key={a}><td>{a}</td><td><b>{n(b)}</b></td><td>{n(c)}</td></tr>)}</tbody></table><Peek clip={CLIPS.range} /></div>
        </div>
        <ul className="g5-peeks g5p-hob g5-gap">{HOBBIES.map(([b, i, k, text, clip]) => <li key={b} className="aa-box"><Peek clip={clip} /><div><b>{b}</b><small><Ico n={i} />{k}</small><p>{text}</p></div></li>)}</ul>
      </Section>
    </GtaPage>
  );
}
