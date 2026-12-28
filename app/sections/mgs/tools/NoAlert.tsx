// Clear it with no alert, both games. Delta: the whole way, area by area, and what it gives. V: what each kind of stealth is worth and the missions made for it.
import { useState } from 'react';
import { Icon, Missable, None, Search, Seg, matches, useStored, useTicks, Section } from '~/sections/aaa';
import { DELTA, HOME, MgPage, src, Tabs, useWhich, V } from '../core';
import { STOP } from '../data/icons';
import { MISSIONS, SCORE } from '../data/missions';
import { LEGS, STOPS } from '../data/route';
import { read } from '../guides/bits';
import { Foxhound, Learn } from '../guides/inside';
import { Cards, Done, Lines } from '../parts';
import { SCORE_ICO, SRANK_SOURCES } from './SRank';
import { Tips } from '../signs';

const T = HOME + '/tools/';
const DELTA_SOURCES = src(
  ['PowerPyx: trophy guide', 'https://www.powerpyx.com/metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'], ['PowerPyx: all camos', 'https://www.powerpyx.com/metal-gear-solid-3-delta-all-camo-face-paint-locations/'], ['GamingBolt: 15 hidden tricks', 'https://gamingbolt.com/metal-gear-solid-delta-15-hidden-mechanics-and-tricks-you-probably-missed'], ['altema: replay rewards (Japanese)', 'https://altema.jp/mgs3r/torikaeshi'],
  ['Game8 Japan: Stealth Camouflage (Japanese)', 'https://game8.jp/mgs3r/713021'], ['Game8: Stealth Camo', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/545856'], ['Game8: FOXHOUND rank', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546552'], ['Gameranx: FOXHOUND rank', 'https://gameranx.com/features/id/550427/'],
  ['Game8: walkthrough', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/536721'], ['Into Indie Games: walkthrough', 'https://intoindiegames.com/walkthroughs/metal-gear-solid-delta-walkthrough-part-5-the-end/'], ['GameRevolution: Snake Eater guide', 'https://www.gamerevolution.com/guides/30496-metal-gear-solid-3-snake-eater-faq']);

function Snake() {
  const [leg, setLeg] = useStored('pc-aaa-metal-gear-leg', LEGS[0].id), t = useTicks('route'), now = LEGS.find(l => l.id === leg) ?? LEGS[0], at = LEGS.indexOf(now), next = LEGS[at + 1];
  return (
    <>
      <Section id="get" title="What you get">
        <Cards items={[
          { name: 'Stealth Camouflage', ico: 'stealth', tag: 'No alert', text: 'Finish the story with no alert at all, on any difficulty. Kills and continues don’t matter for this one.', rows: [['Proof', 'PowerPyx, GamingBolt and three Japanese guides say so. Game8’s English page leaves it out.']] },
          { name: 'Stealth Camouflage', ico: 'stealth', id: 'k64', tag: '64 Kerotans', text: 'The sure way, if you got seen: shoot every frog, over as many runs as you like, then finish the game.', href: HOME + '/map?game=delta&kind=kerotan', link: 'All 64 frogs on the map' },
          { name: 'Ghillie Suit', ico: 'ghillie', tag: '64 GA-KOs', text: 'Shoot every duck and finish the game. It is called AT-Camo and doubles your camouflage bonus.', href: HOME + '/map?game=delta&kind=gako', link: 'All 64 ducks on the map' },
        ]} />
      </Section>
      <Section id="foxhound" title="The FOXHOUND rank" sub="The hardest title: Stealth Camouflage, Infinity face paint and the EZ Gun in one go."><Foxhound /></Section>
      <Section id="route" title="The whole way" sub="Tick an area when you are through. The orange line is the last chance to go back.">
        <Seg label="Part of the story" items={LEGS.map(l => [l.id, l.name] as const)} value={now.id} pick={setLeg} />
        <Done n={STOPS.filter(x => t.has(x.id)).length} of={STOPS.length} what="areas done" />
        <Lines list="route" items={now.stops.map(x => ({ id: x.id, name: x.area, ico: STOP[x.id], tag: x.tag, text: <>{x.how}{x.lose && <span className="mg-last"><Icon n="warn" />Last chance here. {x.lose}.</span>}</> }))} />
        {next && <button type="button" className="aa-key mg-gap" onClick={() => { setLeg(next.id); document.getElementById('route')?.scrollIntoView({ block: 'start' }); }}>Next: {next.name}<Icon n="go" /></button>}
        <p className="aa-note mg-gap">Guard numbers are for Normal and Hard. Extreme adds a few.</p>
      </Section>
      <Section id="rules" title="What counts as an alert">
        <Tips tips={[
          ['Only the red ALERT', 'The yellow Caution is allowed, and so is a guard who looks around with a question mark.', 'binos'],
          ['Boss fights don’t count', 'Neither does the chase at the end.', 'bosses'],
          ['Load, never Continue', 'Seen? Open the pause menu, go back to the title and load your autosave from the start of the area. That is not a continue.', 'save-files'],
          ['Keep your own saves', 'Make a new save at the start of every area. There are 31 places for them.', 'steps'],
          ['Check before you go on', 'The result screen comes only at the end. Write down when an alert happened, so you know which save is clean.', 'book'],
          ['On European Extreme', 'One alert ends the game at once.', 'medal'],
        ]} />
      </Section>
    </>
  );
}

function Phantom() {
  const [q, setQ] = useState(''), rows = MISSIONS.filter(m => m.run === 'quiet' && matches([m.n, m.name].join(' '), q)), t = useTicks('unseen');
  return (
    <>
      <Section id="get" title="What you get" sub="The same in every mission that has a rank. An S needs 130,000 points.">
        <Cards items={[...SCORE.map(s => ({ name: s.name, ico: SCORE_ICO[s.id], tag: '+' + s.pts.toLocaleString('en-US'), text: s.text })), { name: 'Nothing in 2, 22 and 43', ico: 'steps', tag: 'No rank', text: 'These three missions have no score, so play them any way you like.' }]} />
        <p className="aa-note mg-gap">There is no uniform for a no-kill run in this game. What stealth gives you is points, and an S rank in every mission gives the Raiden suit.</p>
      </Section>
      <Section id="missions" title="Missions you can clear unseen" sub="In all of these nobody has to see you. Tick one when you did it.">
        <Search what="a mission" value={q} set={setQ} />
        <Done n={MISSIONS.filter(m => m.run === 'quiet' && t.has('u-' + m.n)).length} of={MISSIONS.filter(m => m.run === 'quiet').length} what="cleared unseen" />
        {rows.length ? <div className="mg-two"><Lines list="unseen" items={rows.map(m => ({ id: 'u-' + m.n, name: m.n + '. ' + m.name, text: <>{m.how}{m.needs && <span className="mg-how"> Take: {m.needs}.</span>}</> }))} /></div> : <None clear={() => setQ('')}>No mission fits that.</None>}
      </Section>
      <Section id="learn" title="How the guards learn" sub="They remember how you play. Small pictures on the right side of the iDroid map show it, and red ones are at the top."><Learn /></Section>
      <Section id="traces" title="How to get No Traces">
        <Missable title="One dart is too much">No Traces means the guards never know you came. Sleep darts and grabs end it, but you keep Perfect Stealth.</Missable>
        <div className="mg-gap"><Tips tips={[
          ['Start with mission 30', 'Skull Face has a clear path along the edge and nothing to fight. PowerPyx counts 120,000 points for it there.', 'house'],
          ['Mission 1 works too', 'On a second run you can walk past every guard to Miller.', 'mountain'],
          ['Go at night', 'Set the start to 18:00. Guards see much less, and you can run when you are far from a base.', 'night'],
          ['Sneaking Suit', 'It takes the sound out of your steps, so you can crouch-run behind a guard.', 'suit'],
          ['Leave Reflex Mode off', 'If it starts, somebody saw you.', 'clock'],
          ['Rain and sand', 'A sandstorm hides you completely for a minute. Rain hides your steps.', 'rain'],
        ]} /></div>
      </Section>
    </>
  );
}

export function NoAlert() {
  const [which, pick] = useWhich(), v = which === 'v';
  return (
    <MgPage title="No alert run" art={v ? 'v4' : 'd8'} at={v ? '50% 30%' : '50% 50%'} tabs={<Tabs which={which} pick={pick} />} sources={v ? [...SRANK_SOURCES, ...read('adapt', 'revenge', 'dynamic')] : [...DELTA_SOURCES, ...read('dNoKill', 'dNoKill2')]}
      intro={v ? `How to finish ${V} missions without being seen, and what each kind of stealth is worth.` : `The way through ${DELTA} area by area without a single alert, and exactly what you get for it.`}>
      {v ? <Phantom /> : <Snake />}
      <Section id="more" title="Goes well with this"><Cards items={v
        ? [{ name: 'S rank routes', ico: 's-rank', text: 'All 50 missions and a score you can add up.', href: T + 's-rank', link: 'Open' }, { name: 'Unlocks', ico: 'unlocks', text: 'Raiden, Stealth Camouflage, the endless bandana and all 20 key items.', href: T + 'unlocks', link: 'Open' }]
        : [{ name: 'Camo helper', ico: 'camo', text: 'What to wear in each of these areas.', href: T + 'camo', link: 'Open' }, { name: 'Boss rewards', ico: 'bosses', text: 'Every boss without killing, with a video.', href: T + 'bosses', link: 'Open' }, { name: 'Radio numbers', ico: 'radio', text: 'Healing songs that fill your STAMINA.', href: T + 'radio', link: 'Open' }]} /></Section>
    </MgPage>
  );
}
