// Forbidden West's Machine Hunter. The parts an upgrade asks for come from the Upgrade Planner's own list, so the two never disagree.
import { Key, Missable, Section } from '~/sections/aaa';
import { HzPage } from '../core';
import type { Machine } from '../hunter';
import { MachineHunter, type Keep } from '../MachineHunter';
import { MACHINES, WORDS } from './machines';
import { howTo, PARTS, usesOf } from './upgrade';

const NEED = PARTS.map((p, i) => ({ p, gear: new Set(usesOf(i).map(u => u.gear.n)).size })).filter(x => (x.p.how === 'off' || x.p.how === 'whole') && x.gear);
const keep = (m: Machine): Keep[] => NEED.filter(({ p }) => p.m === m.n || p.m === `Elemental ${m.n}`).map(({ p, gear }) => {
  const it = p.at!.endsWith('s') ? 'them' : 'it', are = it === 'them' ? 'they are' : 'it is';
  return { at: p.at!, off: p.how === 'off', text: `${gear} piece${gear === 1 ? '' : 's'} of gear need${gear === 1 ? 's' : ''} the ${p.n}. ${p.how === 'off' ? `Take ${it} off before the machine dies, or ${are} gone.` : 'It is only in the body while this sac is whole, so leave it alone if you want it.'}` };
});
/** Everything it has inside, with the odds; what has to be shot off is with the parts. */
const drops = (m: Machine) => PARTS.filter(p => (p.m === m.n || p.m === `Elemental ${m.n}`) && p.how !== 'off').map(p => ({ n: p.n, text: howTo(p) }));
const planner = (m: Machine) => (PARTS.some(p => p.m === m.n) ? <Key small href="/horizon/forbidden-west/upgrade-planner" end="go">What your gear needs</Key> : null);

export function HunterPage() {
  return (
    <HzPage game="forbidden-west" checked="2026-12-30" title="Machine Hunter" art="machine-hunter" noButtons intro="What to hit every machine with, which parts stop its attacks, and what is gone if it dies too soon."
      sources={[['Horizon Wiki, machines', 'https://horizon.fandom.com/wiki/Machine'], ['PowerPyx, all machines', 'https://www.powerpyx.com/horizon-forbidden-west-all-machines-database/'], ['Android Central, list of machines (most of the pictures)', 'https://www.androidcentral.com/horizon-forbidden-west-list-all-machines'], ['GamesRadar, Burning Shores machines (two pictures)', 'https://www.gamesradar.com/horizon-forbidden-west-burning-shores-new-machines/'], ['The Nerd Stash, Grimhorn (its picture)', 'https://thenerdstash.com/horizon-forbidden-west-defeat-a-grimhorn'], ['GamingBolt, Burning Shores machines', 'https://gamingbolt.com/horizon-forbidden-west-burning-shores-guide-all-new-machines']]}>
      <MachineHunter game="forbidden-west" first="Thunderjaw" list={MACHINES} w={WORDS} video={{ id: 'Qy2LCXdwL4g', by: 'PowerPyx' }} keep={keep} drops={drops} after={planner} sub="Apex machines have black armor, other weak elements, and can’t be overridden." />
      <Section id="scan" title="Scan the Specters">
        <Missable title="A few quests, and never out in the world" before="you finish Singularity, the last main quest">The Specter comes in Death’s Door, Cradle of Echoes and Singularity, and in the side quests What Was Lost and The Valley of the Fallen (only while Singularity is still open). The Specter Prime comes only in Singularity, where the notebook adds it by itself since patch 1.08. One of the trophies asks for every machine. Missed the Specter? The Horizon Wiki says an update put a dead one near the Ninmah Research Lab: scan it before you loot it. If you can’t find it, scan one in New Game+.</Missable>
      </Section>
    </HzPage>
  );
}
