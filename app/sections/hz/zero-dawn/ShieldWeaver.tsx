// Shield-Weaver, told in full like Valhalla's Mjolnir (../../ac/WeaponView): the armor, eight steps with a map and a photo, the answers to both locks.
import { Key, Missable, Section, Steps, Watch } from '~/sections/aaa';
import type { Hunt, Leg } from '../../ac/Trail';
import type { Weapon } from '../../ac/valhalla/weapons';
import { WeaponView } from '../../ac/WeaponView';
import { HzPage } from '../core';
import { LOCKS, SAY } from './locks';

const PYX = { id: 'e8iyv4o_0yU', by: 'PowerPyx' };
interface Cell { id: string; name: string; sub: string; at: number; what: string; steps: string[]; warn?: [string, string] }
const CELLS: Cell[] = [
  { id: 'cell-ruins', name: 'The ruins from your childhood', sub: 'From the start, once Aloy is grown up', at: 268, what: 'On the desk in the room behind the stone spikes. Aloy was too small to get in as a child.',
    steps: ['Go back to the ruins near Mother’s Watch, where young Aloy found her Focus.', 'Pry open the locked door with your spear.', 'Smash the stone spikes that block the next doorway.', 'The cell is on the desk at the back of that room.'] },
  { id: 'cell-all-mother', name: 'All-Mother Mountain', sub: 'Easy to walk past, then locked for a long time', at: 17, what: 'At the end of a low tunnel with candles, left of the door with the red lock.',
    steps: ['You wake up in the mountain and get your gear back. Don’t follow Teersa yet.', 'Walk straight on to the big door with the red lock.', 'Turn left and crawl into the low tunnel.', 'The cell is in the room at the end.'],
    warn: ['Take it before you leave the mountain', 'The mountain closes behind you and only opens again for the quest The Heart of the Nora, near the end. You need two cells for the first lock and all five for the armor.'] },
  { id: 'cell-makers-end', name: 'Maker’s End', sub: 'During or after the quest Maker’s End', at: 64, what: 'On the very top of the tower, above Ted Faro’s office.',
    steps: ['Climb to Faro’s office, the last stop of the quest.', 'Outside, turn around and find the yellow handholds on the big strut.', 'Climb them all the way to the tip of the tower. The cell is there.', 'A rappel point brings you back down to the office.'] },
  { id: 'cell-grave-hoard', name: 'The Grave-Hoard', sub: 'You can’t miss it in the quest', at: 124, what: 'On the ground right behind the door you open for the quest. You walk past it, so look down.',
    steps: ['Turn the rings to give the locked door its power. Your Focus shows how they have to stand, and the video shows every ring.', 'Go through the door and straight on to the next set of doors, on the left of the corridor.', 'The cell lies on the ground beside a supply crate.'] },
  { id: 'cell-gaia-prime', name: 'GAIA Prime', sub: 'During or after The Mountain That Fell', at: 231, what: 'In a cave with purple light, left of the rope that takes you down. Go there before you use the rope.',
    steps: ['Go through the first part of the ruins until you come outside to the rappel point.', 'Don’t rappel. Go left to the edge of the cliff and drop to the ledge below.', 'Follow the ledges down, then to the right, up to the purple light.', 'The cell is on a shelf on the right, at the back.'] },
  { id: 'armory-bunker', name: 'The bunker', sub: 'East of Mother’s Rise, level 25', at: 340, what: 'The first power cell you pick up starts the quest Ancient Armory, and its marker leads you here.',
    steps: ['Go to the hills south-west of the Tallneck at Devil’s Thirst.', 'Look for rusty pylons beside a big rock formation. Climb up and drop into the hole.', 'Follow the water underground until a crack in the wall leads into the bunker.'] },
  { id: 'armory-lock-1', name: 'The first lock', sub: 'The door, 2 power cells', at: 384, what: 'Put in two cells, then turn the five rings: up, right, down, left, up.', steps: [] },
  { id: 'armory-lock-2', name: 'The second lock', sub: 'The armor, the other 3 power cells', at: 424, what: 'Put in three cells, then turn the five rings: right, left, up, right, left.', steps: ['The armor goes into your bag as a treasure box. Open the inventory, then Treasure Boxes, and unpack it.', 'Keep one slot free for an outfit.'] },
];

const HUNT: Hunt = { id: 'shield-weaver', name: 'The armor', group: 'Armor', gives: 'A shield takes every hit until it runs out. Stay out of trouble for a few seconds and it is full again.', when: 'You can start as soon as Aloy is grown up', tip: 'It is the best armor in the game, and you can have it about two thirds into the story.',
  legs: CELLS.map(c => ({ id: c.id, name: c.name, where: c.sub, how: c.what, at: [PYX.id, c.at, PYX.by] })) };
const CELL = 'You get a power cell', step = (pic: string, gets: string, spot = true) => ({ pic, gets, icon: 'shield', ...(spot && { spot: pic + '-spot' }) });
const ARMOR: Weapon = {
  photo: 'armor', alt: 'Aloy in the Shield-Weaver, with the shield glowing on it', stats: [['Power cells you need', 5], ['Locks to open', 2], ['Slots for weaves', 0], ['Free outfit slots you need', 1]], note: 'It has no slots, so you can’t make it any better.', poster: 'armor',
  steps: { 'cell-ruins': step('cell-ruins', CELL), 'cell-all-mother': step('cell-all-mother', CELL), 'cell-makers-end': step('cell-makers-end', CELL), 'cell-grave-hoard': step('cell-grave-hoard', CELL), 'cell-gaia-prime': step('cell-gaia-prime', CELL),
    'armory-bunker': step('bunker', 'You find the armor behind two locks'), 'armory-lock-1': { ...step('lock-1', 'The door opens', false), alt: 'The first lock with the numbers on the wall' }, 'armory-lock-2': { ...step('lock-2', 'You get the Shield-Weaver', false), alt: 'The second lock with the numbers on the wall' } },
};
const pic = (n: string) => (n === 'shield' ? '/aaa/nav/shield.svg' : `/aaa/horizon/zero-dawn/g/${n}.webp`);
/** Under a step: how to do it, and what goes wrong. */
const more = (l: Leg) => { const c = CELLS.find(x => x.id === l.id)!; return <>{c.steps.length > 0 && <Steps steps={c.steps} />}{c.warn && <Missable title={c.warn[0]}>{c.warn[1]}</Missable>}{l.id.startsWith('armory-lock') && <Key small href="#locks" end="go">See the rings</Key>}</>; };

/** One ring of a lock, with its red part where it has to stand. */
const Ring = ({ to, note, n }: { to: keyof typeof SAY; note: string; n: number }) => (
  <li><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="23" /><circle cx="32" cy="32" r="23" pathLength="360" strokeDasharray="78 282" transform={`rotate(${SAY[to] - 90 - 39} 32 32)`} /></svg><b>{n}. {to}</b><small>{note}</small></li>
);

export function ShieldWeaver() {
  return (
    <HzPage game="zero-dawn" checked="2026-12-30" title="Shield-Weaver" art="shield-weaver" noButtons noSpoilers intro="The best armor in the game: a shield takes every hit until it runs out, then fills up again. Five power cells and two locks stand in the way."
      sources={[['PC Gamer, power cells (its photos)', 'https://www.pcgamer.com/uk/all-horizon-zero-dawn-power-cells-armor-ancient-armory'], ['PowerPyx, all power cells', 'https://www.powerpyx.com/horizon-zero-dawn-all-power-cell-locations-secret-shield-weaver-outfit/'], ['GamesRadar, power cells and locks (the maps)', 'https://www.gamesradar.com/how-to-get-horizon-zero-dawns-secret-armor-that-makes-aloy-almost-invincible'], ['Horizon Wiki, Ancient Armory', 'https://horizon.fandom.com/wiki/Ancient_Armory'], ['PSU, power cells', 'https://www.psu.com/feature/32348/horizon-zero-dawn-ancient-armory']]}>
      <div className="hz-one"><WeaponView h={HUNT} w={ARMOR} pic={pic} more={more} /></div>
      <Section id="locks" title="Open the two locks" sub="Turn each ring until its red part points the way shown. Count the rings from left to right.">
        <div className="hz-locks">{LOCKS.map(l => (
          <article key={l.name} className="aa-box"><header><h3>{l.name}</h3><p>{l.cells}</p></header>
            <ol>{l.rings.map(([to, note], i) => <Ring key={i} to={to} note={note} n={i + 1} />)}</ol>
            <p>{l.why}</p><Watch clip={{ ...PYX, at: l.at, title: l.shows }}>Watch it done</Watch></article>))}</div>
      </Section>
      <Section id="wear" title="How to wear it well">
        <ul className="ac-ways">{[['Blue is safe, red is not', 'When the shield flashes red, every hit is real again. Hide for a few seconds until you hear the beep. It takes the damage of a long fall as well.'], ['It can’t be modified', 'There are no slots for weaves. That is its only weak side.'], ['It breaks sooner on hard', 'Above Normal the shield takes fewer hits, but it also fills up faster.'], ['The Frozen Wilds can switch it off', 'The pulse of a Control Tower drains the shield at once. Take the tower down first.']].map(([a, b]) => <li key={a} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ul>
        <Missable title="Dying takes a new cell away again">Reach the next checkpoint, or save at a campfire, right after you pick one up.</Missable>
      </Section>
    </HzPage>
  );
}
