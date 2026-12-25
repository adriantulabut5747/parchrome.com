// Missions: every mission with its gold medal goals. Tick a gold and it counts to the 70 that the achievement wants.
import { useMemo, useState } from 'react';
import { Fold, Icon, mapLink, matches, None, Peek, Search, Seg, Spoiler, to, useTicks } from '~/sections/aaa';
import { Faces, Ico, Sec } from './bits';
import { goldClip } from './clips';
import { GTA } from './data';
import { GtaPage } from './GtaPage';
import { SIDE_GOLD, STORY_GOLD, type Mission, type Who } from './missionGoals';

const SOURCES = [
  ['The game’s own scripts: the table of mission goals', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['Sportskeeda: gold medal guide', 'https://www.sportskeeda.com/gta/gta-5-gold-medal-guide'], ['PowerPyx: gold medals, all missions', 'https://www.powerpyx.com/gta-v-gold-medals-walkthrough-all-missions/'], ['TrueAchievements: Solid Gold, Baby!', 'https://www.trueachievements.com/a195099/solid-gold-baby-achievement'],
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

/** The mission's own gold medal video. An ending shows no picture, it would give itself away. */
const Shot = ({ m }: { m: Mission }) => { const c = m.hush ? undefined : goldClip(m.id, m.name); return c ? <Peek clip={c}><Goals m={m} /></Peek> : <span className="g5-tile"><Ico n={m.hush ? 'endings' : 'missions'} /></span>; };

export function Missions() {
  const t = useTicks(), [q, setQ] = useState(''), [by, setBy] = useState<'' | Who>(''), [left, setLeft] = useState(false), got = t.count(IDS);
  // which ones show is settled when a filter changes, so a row doesn't jump away under the finger that ticks it
  const hidden = useMemo(() => new Set(left ? IDS.filter(t.has) : []), [left, q, by]); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (l: Mission[]) => l.filter(m => (!by || m.who.includes(by)) && !hidden.has(m.id) && matches([m.name, m.part, who(m), ...(m.hush ? [] : m.goals)].join(' '), q));
  const story = pick(STORY_GOLD), side = pick(SIDE_GOLD), clear = () => { setQ(''); setBy(''); setLeft(false); };
  const rows = (l: Mission[]) => (
    <ul className="aa-box g5-gold">{l.map(m => (
      <li key={m.id} className={t.has(m.id) ? 'is-done' : ''}>
        <button type="button" className="aa-tick" aria-pressed={t.has(m.id)} aria-label={`Gold: ${m.name}`} onClick={() => t.toggle(m.id)}><Icon n="check" /></button>
        <Shot m={m} />
        <div className="g5-gold-n"><b>{m.name}</b><small><Faces who={m.who} />{who(m)}</small>{m.part && <small>{m.part}</small>}</div>
        <Goals m={m} />
        {m.map && <a className="aa-go" aria-label={`Show ${m.name} on the map`} {...to(mapLink(GTA, m.map))}><Icon n="pin" /></a>}
      </li>
    ))}</ul>
  );
  return (
    <GtaPage pic="missions" at="50% 38%" title="Missions" intro="Every mission with the goals for its gold medal. Tick the golds you have." sources={SOURCES} noButtons>
      <Sec id="gold" title="Your gold" by="Michael" say="The achievement Solid Gold, Baby! wants 70 of them.">
        <div className="aa-box g5-golds" aria-live="polite"><Ico n="gold-medals" /><p><b>{got}</b><span>of {NEED}</span></p><i aria-hidden="true"><u style={{ transform: `scaleX(${Math.min(1, got / NEED)})` }} /></i><small>{got >= NEED ? 'That is enough for the achievement.' : `${NEED - got} to go. Story and side missions both count.`}</small></div>
      </Sec>
      <Sec id="list" title="Every goal" ico="missions" say="Tap a picture and watch the whole mission done for gold.">
        <div className="aa-tools"><Search what={ALL.length + ' missions'} value={q} set={setQ} /><Seg label="Character" items={[['', 'All'], ['Michael', 'Michael'], ['Franklin', 'Franklin'], ['Trevor', 'Trevor']] as const} value={by} pick={setBy} /><Seg label="Which ones" items={[['all', 'Every one'], ['left', 'No gold yet']] as const} value={left ? 'left' : 'all'} pick={v => setLeft(v === 'left')} /></div>
        {story.length > 0 && <><h3 className="g5-h3">Story missions</h3>{rows(story)}</>}
        {side.length > 0 && <><h3 className="g5-h3">Strangers, freaks and rampages</h3>{rows(side)}</>}
        {story.length + side.length === 0 && <None clear={clear}>No mission fits that.</None>}
      </Sec>
      <Sec id="ask" title="Good to know" ico="tips" say="How the gold works.">
        <Fold title="Do I need all goals in one run" sub="No.">The game remembers every goal you ever reached. Do the time in one run and the headshots in another, and the medal turns gold.</Fold>
        <Fold title="How do I play one again" sub="From the pause menu.">Open Game, then Replay Mission. Your own story and your money stay as they are.</Fold>
        <Fold title="Which golds are the easiest" sub="Start with the short ones."><a className="aa-link" {...to('/gta-5/map?pin=sf-extreme4')}>Uncalculated Risk<Icon n="go" /></a> is one jump. The masks and the boiler suits are a quick visit to a store, and Hang Ten and The Ballad of Rocco only want a good time.</Fold>
        <Fold title="Do flight school and races count" sub="Not here."><a className="aa-link" {...to('/gta-5/guides/gold-medals')}>They have their own achievement and guide<Icon n="go" /></a></Fold>
      </Sec>
    </GtaPage>
  );
}
