// Zero Dawn's Machine Hunter: the same tool as Forbidden West's, with this game's machines and words.
import { Section, VideoAt } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { HzPage } from '../core';
import { MachineHunter } from '../MachineHunter';
import type { Machine } from '../hunter';
import { lootOf } from './loot';
import { MACHINES, WORDS } from './machines';

const JAM = { id: 'PBfN65mw0Kc', by: 'Jambomus' };
const drops = (m: Machine) => lootOf(m).map(n => ({ n }));
export function HunterPage() {
  return (
    <HzPage game="zero-dawn" checked="2026-12-30" title="Machine Hunter" art="machine-hunter" noButtons noSpoilers intro="What to hit every machine with, which parts stop its attacks, and what blows up."
      sources={[['The game’s own Machine Catalogue, filmed by FP Good Game', 'https://www.youtube.com/watch?v=xkh2w9NShe0'], ['Horizon Wiki, machines', 'https://horizon.fandom.com/wiki/Machine'], ['Gamepressure, all machines', 'https://www.gamepressure.com/horizon-zero-dawn/all-machines-list/zd9b11'], ['GamesRadar, every robot (the machine pictures)', 'https://www.gamesradar.com/how-to-destroy-every-single-robot-in-horizon-zero-dawn/']]}>
      <MachineHunter game="zero-dawn" first="Thunderjaw" list={MACHINES} w={WORDS} video={JAM} drops={drops} sub="Many machines have no weak element, so go for their parts." />
      <Section id="corrupted" title="Corrupted machines">
        <div className="hz-side"><div><img className="hz-pic" src={withBase('/aaa/horizon/zero-dawn/m/corrupted.webp')} alt="A corrupted machine with red smoke behind it" width={1280} height={720} loading="lazy" decoding="async" /><p>A machine that leaves red smoke behind is corrupted. Whatever the list says, use fire: every corrupted machine is weak to it, and corruption does nothing to them.</p><p>They hit harder than the normal ones, you can’t override them, and the red smoke on the ground hurts you.</p></div><VideoAt {...JAM} at={4026} title="Corrupted machines" /></div>
      </Section>
    </HzPage>
  );
}
