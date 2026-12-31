// The save check: the game's own 100% list with the share of each group, ticked by hand (PC saves are locked) or on the map.
import { useEffect } from 'react';
import { SaveCheck, useTicks, Section } from '~/sections/aaa';
import { Ico } from './bits';
import { GtaPage } from './GtaPage';
import { GROUPS, SHARES, SUMS } from './hundred';
import { PINS } from './places';

const SOURCES = [
  ['The game’s own scripts: the list and the shares', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['PowerPyx: 100% checklist', 'https://www.powerpyx.com/gta-v-100-completion-checklist-guide/'], ['GamesRadar: 100% guide', 'https://www.gamesradar.com/gta-5-100-completion-guide'], ['GTA Wiki: random events', 'https://gta.wiki/w/Random_Events_in_GTA_V'],
] as const;
const idsOf = (kind: string) => PINS.filter(p => p.kind === kind).map(p => p.id);
const PARTS = SUMS.map(([line, kind, need]) => ({ line, need, ids: idsOf(kind) }));
/** "32 of 50 ticked on your map" */
const OnMap = ({ line, how }: { line: string; how?: string }) => { const t = useTicks(), p = PARTS.find(x => x.line === line)!, n = t.count(p.ids); return <>{how && how + ' '}{n} of {p.need} ticked on your map.</>; };
const ICON: Record<string, string> = { story: 'missions', misc: 'collectibles', sf: 'people', hobby: 'golf', event: 'star-plus', friend: 'drunk' };
const LIST = GROUPS.map(x => ({ ...x, icon: `/aaa/gta-5/icons/${ICON[x.id] ?? 'save-check'}.svg` })).map(g => (g.id === 'misc' ? { ...g, items: g.items.map(x => (PARTS.some(p => p.line === x.id) ? { ...x, how: <OnMap line={x.id} how={typeof x.how === 'string' ? x.how : undefined} /> } : x)) } : g));

function Percent() {
  const t = useTicks(), rows = SHARES.map(s => ({ ...s, got: Math.min(1, t.count(s.items) / s.need) })), all = rows.reduce((n, r) => n + r.got * r.share, 0);
  useEffect(() => { const full = PARTS.filter(p => t.count(p.ids) >= p.need && !t.has(p.line)).map(p => p.line); if (full.length) t.add(full); }); // all parts ticked on the map = the line is done
  return (
    <div className="aa-box g5-pct">
      <p aria-live="polite"><b>{all >= 99.95 ? 100 : all.toFixed(1)}<small>%</small></b><span>{all >= 99.95 ? 'All done. Franklin has one more visitor, The Last One.' : 'of the game, from what you ticked'}</span></p>
      <ul>{rows.map(r => <li key={r.id}><span><Ico n={ICON[r.id]} />{r.name}</span><i aria-hidden="true"><u style={{ transform: `scaleX(${r.got})` }} /></i><b>{(r.got * r.share).toFixed(r.got * r.share % 1 ? 1 : 0)}<small> of {r.share}%</small></b></li>)}</ul>
    </div>
  );
}
export function SaveCheckPage() {
  return (
    <GtaPage pic="save-check" at="50% 40%" checked="2026-12-30" title="Save check" intro="Everything that counts for 100%, just as the game counts it. Tick what you have and see what is left." sources={SOURCES} noButtons noSpoilers>
      <Section id="how-far" title="How far are you" sub="What you tick on the map counts here too."><Percent /></Section>
      <Section id="list" title="The whole list" sub="Mission names give away a little of the story. For the events, any 14 are enough.">
        <SaveCheck groups={LIST} why="GTA 5 locks its save files, and the way to read them isn’t public. So you tick this one by hand, on PC and console. Pause the game and open Stats, 100% Completion, to see what your game has." />
      </Section>
      <Section id="ask" title="Good to know" sub="What the list doesn’t say.">
        <div className="g5-two">
        <div className="aa-box g5-pad"><h3>What doesn’t count</h3><p>Golden peyotes, mosaics, rampages and the Epsilon Program. They give you achievements or fun, not percent. The same goes for the submarine parts, the nuclear waste, the bail bonds and the hunting.</p></div>
        <div className="aa-box g5-pad"><h3>My game says 14 events, but nothing happens</h3><p>Drive through the places on the map without a wanted level. If one doesn’t start, go about a kilometer away and come back later. Each place counts once, and only 14 are needed.</p></div>
        <div className="aa-box g5-pad"><h3>My game stands at 99%</h3><p>It is nearly always a hobby. Look at the flight school, the shooting range and the triathlons first. All six guns need bronze in all three challenges.</p></div>
        <div className="aa-box g5-pad"><h3>What do I get for 100%?</h3><p>The achievement Career Criminal, the UFOs in the sky, and a last mission for Franklin with a man who hunts Bigfoot.</p></div>
        </div>
      </Section>
    </GtaPage>
  );
}
