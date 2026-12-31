// Easiest S rank route (V): add up your score, then the simplest path for each of the 50 missions, with ticks.
import { useState } from 'react';
import { Icon, Missable, None, Search, Seg, matches, useTicks, Section } from '~/sections/aaa';
import { MgPage, src } from '../core';
import { MISSIONS, PHOTO, RUNS, SCORE, type Run } from '../data/missions';
import { Done } from '../parts';
import { Jobs, Shots } from '../show';
import { Ico } from '../signs';

const RANKED = MISSIONS.filter(m => m.run !== 'none'), id = (n: number) => 's-' + n, GOAL = 130000;
export const SCORE_ICO: Record<string, string> = { traces: 'ghost', perfect: 'no-alert', kills: 'hand', alerts: 'guard', retries: 'again' };
export const SRANK_SOURCES = src(
  ['Photos of every mission: Gamer Guides', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide'], ['Photos: Konami on Steam', 'https://store.steampowered.com/app/287700/'],
  ['PowerPyx: S rank walkthrough', 'https://powerpyx.com/guide/metal-gear-solid-v-the-phantom-pain-s-rank-walkthrough.html'], ['Push Square: how to get S ranks', 'https://www.pushsquare.com/news/2015/09/guide_how_to_get_s-ranks_in_metal_gear_solid_v_the_phantom_pain_on_ps4'], ['VideoGamer: S ranks', 'https://www.videogamer.com/guides/metal-gear-solid-5-the-phantom-pain-guide-how-to-get-an-s-rank-in-missions'],
  ['Mission scores, bonuses and penalties', 'https://counterthreats.netlify.app/g1r5k20'], ['Gamer Guides: trophies', 'https://earth.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/extras-22/trophiesachievements-10'], ['speedrun.com: 100% guide', 'https://www.speedrun.com/mgsvtpp/guide/uh78b'], ['Steam: bonus values', 'https://steamcommunity.com/app/287700/discussions/0/523897653316329037']);

function Score() {
  const [on, setOn] = useState<string[]>(['perfect', 'retries']), sum = SCORE.filter(s => on.includes(s.id)).reduce((a, s) => a + s.pts, 0), left = Math.max(0, GOAL - sum);
  const flip = (k: string) => setOn(l => l.includes(k) ? l.filter(x => x !== k) : [...l.filter(x => !(k === 'traces' && x === 'perfect') && !(k === 'perfect' && x === 'traces')), k]);
  return (
    <div className="mg-score">
      <ul>{SCORE.map(s => <li key={s.id}><button type="button" aria-pressed={on.includes(s.id)} onClick={() => flip(s.id)}><span className="mg-box"><Icon n="check" /></span><Ico n={SCORE_ICO[s.id]} /><span><b>{s.name}</b><small>{s.text}</small></span><em>+{s.pts.toLocaleString('en-US')}</em></button></li>)}</ul>
      <div className="aa-box" role="status"><p>Still needed for an S</p><strong>{left.toLocaleString('en-US')}</strong><i aria-hidden="true"><u style={{ width: Math.min(100, sum / GOAL * 100) + '%' }} /></i>
        <small>{left > 100000 ? 'Speed has to do it. Go straight to the goal and skip the rest.' : left ? 'A quick run covers this. Extra tasks and freed prisoners help too.' : 'That is an S already.'}</small></div>
    </div>
  );
}

export function SRank() {
  const [q, setQ] = useState(''), [run, setRun] = useState<Run | ''>(''), [land, setLand] = useState<string>(''), t = useTicks('s-rank');
  const rows = MISSIONS.filter(m => (!run || m.run === run) && (!land || m.land === land) && matches([m.n, m.name, m.needs].join(' '), q));
  return (
    <MgPage only="v" title="S rank routes" art="v7" at="50% 35%" checked="2026-12-30" intro="Every S rank needs 130,000 points, and speed gives most of them. Here is the simplest way through each mission, and the gear that stops you at an A." sources={SRANK_SOURCES}>
      <Section id="score" title="Add it up" sub="The same bonuses count in every mission that has a rank. Tick what you can manage.">
        <Score />
        <p className="aa-note mg-gap">The time bonus is the big one, but the game never shows its table. Not using Reflex Mode adds a little more: sources say 5,000 or 10,000. Each alert takes points away.</p>
      </Section>
      <Section id="cap" title="Gear that stops you at an A">
        <Missable title="Leave these at home" before="you start an S rank run">Using one once is enough. The text of each item says so in red.</Missable>
        <ul className="mg-chips mg-gap">{([['Stealth Camouflage', 'stealth'], ['Infinity Bandana', 'bandana'], ['Parasite Suit', 'suit'], ['Chicken Hat', 'cap'], ['Fire support', 'fire'], ['Helicopter attack support', 'heli'], ['D-Walker’s Fulton Ballista', 'crossbow']] as const).map(([x, n]) => <li key={x}><Ico n={n} />{x}</li>)}</ul>
        <p className="aa-note mg-gap">One guide also names the Raiden and Cyborg Ninja suits. The door gun of your own helicopter is fine.</p>
      </Section>
      <Section id="missions" title="Every mission" sub="Don’t hunt S ranks on your first run. Later you own better gear and can skip every scene.">
        <div className="aa-tools"><Search what="a mission or gear" value={q} set={setQ} /><Seg label="Kind of run" items={[['', 'All'], ['quiet', 'Unseen'], ['fast', 'Fast'], ['loud', 'Fight']] as const} value={run} pick={setRun} /></div>
        <div className="mg-bar"><Seg label="Where" items={[['', 'Everywhere'], ['afg', 'Afghanistan'], ['afr', 'Africa']] as const} value={land} pick={setLand} /></div>
        <Done n={RANKED.filter(m => t.has(id(m.n))).length} of={RANKED.length} what="S ranks" />
        {rows.length ? <Jobs list="s-rank" tick="S rank" items={rows.map(m => ({ id: id(m.n), name: (m.n ? m.n + '. ' : '') + m.name, tag: RUNS[m.run] + (m.needs ? '. Take: ' + m.needs : ''), pic: PHOTO[m.n], fixed: m.run === 'none', text: m.how }))} />
          : <None clear={() => { setQ(''); setRun(''); setLand(''); }}>No mission fits that.</None>}
      </Section>
      <Section id="rules" title="What makes it easy">
        <Shots small items={[
          ['Skip every scene', 'The clock keeps running while you watch.', 'mgv-st13'],
          ['Break the radars first', 'Destroy the anti-air radars in free roam. Then your helicopter lands inside the base.', 'mgv-st11'],
          ['Leave the extras', 'Tasks and prisoners give points, but a faster finish gives more. Do them on another run.', 'mgv-m08-1'],
          ['Ride out', 'You don’t have to wait for the helicopter. Leaving the mission area on your horse counts.', 'mgv-st15'],
          ['Turn Reflex Mode off', 'It is in the options. You keep the bonus and stop leaning on it.', 'mgv-sneak-2'],
          ['Guards learn', 'Many headshots bring helmets, many nights bring night vision. Send your Combat Unit out to destroy their supplies.', 'mgv-learn-2'],
        ]} />
      </Section>
    </MgPage>
  );
}
