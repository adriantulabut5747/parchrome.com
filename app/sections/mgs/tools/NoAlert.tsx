// Clear it with no alert, both games. Delta: the whole way, area by area, and what it gives. V: what each kind of stealth is worth and the missions made for it.
import { useState } from 'react';
import { Icon, Missable, None, Search, Seg, matches, useStored, useTicks, Section, to, VideoAt } from '~/sections/aaa';
import { DELTA, HOME, MgPage, src, useWhich, V } from '../core';
import { MISSIONS, SCORE, UNSEEN } from '../data/missions';
import { LEGS, SHOTS, STOPS, type Stop } from '../data/route';
import { read } from '../guides/bits';
import { Learn } from '../guides/inside';
import { Cards, Done } from '../parts';
import { SRANK_SOURCES } from './SRank';
import { G, Jobs, Shots, Walk, type Stage } from '../show';

const T = HOME + '/tools/';
const DELTA_SOURCES = src(
  ['PowerPyx: trophy guide', 'https://www.powerpyx.com/metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'], ['PowerPyx: all camos', 'https://www.powerpyx.com/metal-gear-solid-3-delta-all-camo-face-paint-locations/'], ['GamingBolt: 15 hidden tricks', 'https://gamingbolt.com/metal-gear-solid-delta-15-hidden-mechanics-and-tricks-you-probably-missed'], ['altema: replay rewards (Japanese)', 'https://altema.jp/mgs3r/torikaeshi'],
  ['Game8 Japan: Stealth Camouflage (Japanese)', 'https://game8.jp/mgs3r/713021'], ['Game8: Stealth Camo', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/545856'], ['Game8: FOXHOUND rank', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546552'], ['Maps, photos and the FOXHOUND rank: Gameranx', 'https://gameranx.com/features/id/550427/'],
  ['Game8: walkthrough', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/536721'], ['Into Indie Games: walkthrough', 'https://intoindiegames.com/walkthroughs/metal-gear-solid-delta-walkthrough-part-5-the-end/'], ['GameRevolution: Snake Eater guide', 'https://www.gamerevolution.com/guides/30496-metal-gear-solid-3-snake-eater-faq']);

const RULES = [['Level', 'Extreme or European Extreme'], ['Time', 'Under 5 hours'], ['Alerts', 'None'], ['Kills', 'None'], ['Continues', 'None. Load a save instead'], ['Serious wounds', '20 at most'], ['LIFE lost', '5 bars at most'], ['LIFE Medicine', 'None'], ['Special items', 'No Stealth Camo, EZ Gun or Infinity face paint']] as const;
const stage = (x: Stop): Stage => ({
  id: x.id, name: x.area, tag: x.tag, text: x.how, warn: x.lose ? ['Last chance here', x.lose + '.'] : undefined,
  pics: (SHOTS[x.id] ?? []).flatMap((n, i) => n ? [[n, i ? `A photo from ${x.area}` : `The map of ${x.area}`] as const] : []),
});

function Snake() {
  const [leg, setLeg] = useStored('pc-aaa-metal-gear-leg', LEGS[0].id), t = useTicks('route'), now = LEGS.find(l => l.id === leg) ?? LEGS[0], at = LEGS.indexOf(now), next = LEGS[at + 1];
  return (
    <>
      <Section id="get" title="What you get">
        <Shots items={[
          ['Stealth Camo', 'Finish the story with no alert at all, on any difficulty. Kills and continues don’t matter for this one. PowerPyx, GamingBolt and three Japanese guides say so. Game8’s English page leaves it out.', 'mgs-film11-view'],
          ['The sure way to it', <>If you got seen, shoot all 64 frogs, over as many runs as you like, then finish the game. <a className="aa-link" {...to(HOME + '/map?game=delta&kind=kerotan')}>All 64 frogs on the map</a></>, 'mgs-frog24'],
          ['The Ghillie Suit', <>Shoot all 64 ducks and finish the game. It is called AT-Camo and doubles your camouflage bonus. <a className="aa-link" {...to(HOME + '/map?game=delta&kind=gako')}>All 64 ducks on the map</a></>, 'mgs-duck2'],
        ]} />
      </Section>
      <Section id="rules" title="What counts as an alert">
        <Shots small items={[
          ['Only the red ALERT', 'The yellow Caution is allowed, and so is a guard who looks around with a question mark.', 'mgs-film15-sight'],
          ['Boss fights don’t count', 'Neither does the chase at the end.', 'mgs-ocelot-stun'],
          ['Load, never Continue', 'Seen? Open the pause menu, go back to the title and load your autosave from the start of the area. That is not a continue.', 'mgs-film12-holdup'],
          ['Keep your own saves', 'Make a new save at the start of every area. There are 31 places for them.', 'mgs-healing-easy'],
          ['Check before you go on', 'The result screen comes only at the end. Pause and look under Records and Titles to see your alerts so far.', 'mgs-collectibles'],
          ['On European Extreme', 'One alert ends the game at once.', 'mgs-duck48'],
        ]} />
      </Section>
      <Section id="route" title="The whole way" sub="Every area with its map. Tick one when you are through. The white arrow on a map is Snake where the photo was taken.">
        <div className="mg-bar"><Seg label="Part of the story" items={LEGS.map(l => [l.id, l.name] as const)} value={now.id} pick={setLeg} /></div>
        <Done n={STOPS.filter(x => t.has(x.id)).length} of={STOPS.length} what="areas done" />
        <Walk key={now.id} list="route" items={now.stops.map(stage)} />
        {next && <button type="button" className="aa-key mg-gap" onClick={() => { setLeg(next.id); document.getElementById('route')?.scrollIntoView({ block: 'start' }); }}>Next: {next.name}<Icon n="go" /></button>}
        <p className="aa-note mg-gap">Guard numbers are for Normal and Hard. Extreme adds a few.</p>
      </Section>
      <Section id="foxhound" title="The FOXHOUND rank" sub="The hardest title: Stealth Camo, Infinity face paint and the EZ Gun in one go.">
        <div className="aa-box mg-fox"><dl className="mg-facts">{RULES.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><G n="mgs-foxhound" alt="The result screen with the title FOXHOUND" /></div>
        <p className="aa-note mg-lead-t mg-gap">You may use the Ghillie Suit and the Patriot. The same run on Hard gives FOX, on Normal DOBERMAN and on Easy HOUND, but only FOXHOUND has a trophy.</p>
        <Shots small items={[
          ['Play it once on Normal', 'You need to know where every guard walks.', 'mgs-duck29'],
          ['Get the Ghillie Suit first', 'Shoot all 64 ducks in an earlier run. It makes hiding much easier, and it is allowed.', 'steam-ghillie'],
          ['Learn the bosses', <>Sleep darts and stun grenades only. <a className="aa-link" {...to(T + 'bosses')}>All of them without killing</a></>, 'mgs-fury-stun'],
          ['Every area saves by itself', 'Someone saw you? Load that save, and the alert never happened. Never press Continue on the screen after you die.', 'mgs-duck14'],
          ['Watch the clock', 'It runs in the radio and in menus, but not in the pause menu. Skip every scene and every call, and you stay far under five hours.', 'mgs-relax'],
          ['What counts as a kill', 'A sleeping man who is eaten by vultures, drowns, falls or touches a live fence. Animals don’t count, nor do men who die by a barrel you shot, nor the pilots of the flying platforms.', 'mgs-film10-holdup'],
        ]} />
        <div className="mg-part mg-one"><VideoAt id="-NVOIWUGOHY" by="Perfect Stealth" title="The Ultimate Foxhound Rank Guide" wide /></div>
        <p className="aa-note mg-gap">Two hours and twenty minutes, from the first jump to the last scene.</p>
      </Section>
    </>
  );
}

/** What each bonus looks like in the game. */
const SCORE_PIC: Record<string, string> = { traces: 'mgv-so021-1', perfect: 'mgv-sneak-3', kills: 'mgv-st18', alerts: 'mgv-sneak-1', retries: 'mgv-score-2' };
function Phantom() {
  const [q, setQ] = useState(''), rows = MISSIONS.filter(m => m.run === 'quiet' && matches([m.n, m.name].join(' '), q)), t = useTicks('unseen');
  return (
    <>
      <Section id="get" title="What you get" sub="The same in every mission that has a rank. An S needs 130,000 points.">
        <Shots small items={[...SCORE.map(x => [<>{x.name} <span className="mg-nb">+{x.pts.toLocaleString('en-US')}</span></>, x.text, SCORE_PIC[x.id]] as const), ['No rank in 2, 22 and 43', 'These three missions have no score, so play them any way you like.', 'mgv-m02-1']]} />
        <p className="aa-note mg-gap">There is no uniform for a no-kill run in this game. What stealth gives you is points, and an S rank in every mission gives the Raiden suit.</p>
      </Section>
      <Section id="missions" title="Missions you can clear unseen" sub="In all of these nobody has to see you. Tick one when you did it.">
        <Search what="a mission" value={q} set={setQ} />
        <Done n={MISSIONS.filter(m => m.run === 'quiet' && t.has('u-' + m.n)).length} of={MISSIONS.filter(m => m.run === 'quiet').length} what="cleared unseen" />
        {rows.length ? <Jobs list="unseen" items={rows.map(m => ({ id: 'u-' + m.n, name: m.n + '. ' + m.name, tag: m.needs && 'Take: ' + m.needs, pic: UNSEEN[m.n], text: m.how }))} /> : <None clear={() => setQ('')}>No mission fits that.</None>}
      </Section>
      <Section id="learn" title="How the guards learn" sub="They remember how you play. Small pictures on the right side of the iDroid map show it, and red ones are at the top.">
        <Shots items={[['See it on the map', 'Each small picture at the right stands for one thing they have learned.', 'mgv-learn-1'], ['Helmets are the first sign', 'Too many headshots. Your sleep darts bounce off now.', 'mgv-learn-2']]} />
        <div className="mg-gap"><Learn /></div></Section>
      <Section id="traces" title="How to get No Traces">
        <Missable title="One dart is too much">No Traces means the guards never know you came. Sleep darts and grabs end it, but you keep Perfect Stealth.</Missable>
        <div className="mg-gap"><Shots small items={[
          ['Start with mission 30', 'Skull Face has a clear path along the edge and nothing to fight. PowerPyx counts 120,000 points for it there.', 'mgv-m30-1'],
          ['Mission 1 works too', 'On a second run you can walk past every guard to Miller.', 'mgv-m01-2'],
          ['Go at night', 'Set the start to 18:00. Guards see much less, and you can run when you are far from a base.', 'mgv-so141-3'],
          ['Sneaking Suit', 'It takes the sound out of your steps, so you can crouch-run behind a guard.', 'mgv-so071-2'],
          ['Leave Reflex Mode off', 'If it starts, somebody saw you.', 'mgv-sneak-2'],
          ['Rain and sand', 'A sandstorm hides you completely for a minute. Rain hides your steps.', 'mgv-so131-1'],
        ]} /></div>
      </Section>
    </>
  );
}

export function NoAlert() {
  const [which] = useWhich(), v = which === 'v';
  return (
    <MgPage title="No alert run" art={v ? 'v4' : 'd8'} at={v ? '50% 30%' : '50% 50%'} sources={v ? [...SRANK_SOURCES, ...read('adapt', 'revenge', 'dynamic')] : [...DELTA_SOURCES, ...read('dNoKill', 'dNoKill2')]}
      checked="2026-12-30" intro={v ? `How to finish ${V} missions without being seen, and what each kind of stealth is worth.` : `The way through ${DELTA} area by area without a single alert, and exactly what you get for it.`}>
      {v ? <Phantom /> : <Snake />}
      <Section id="more" title="Goes well with this"><Cards items={v
        ? [{ name: 'S rank routes', ico: 's-rank', text: 'All 50 missions and a score you can add up.', href: T + 's-rank', link: 'Open' }, { name: 'Unlocks', ico: 'unlocks', text: 'Raiden, Stealth Camouflage, the endless bandana and all 20 key items.', href: T + 'unlocks', link: 'Open' }]
        : [{ name: 'Camo helper', ico: 'camo', text: 'What to wear in each of these areas.', href: T + 'camo', link: 'Open' }, { name: 'Boss rewards', ico: 'bosses', text: 'Every boss without killing, with a video.', href: T + 'bosses', link: 'Open' }, { name: 'Radio numbers', ico: 'radio', text: 'Healing songs that fill your STAMINA.', href: T + 'radio', link: 'Open' }]} /></Section>
    </MgPage>
  );
}
