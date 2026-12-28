// The save check: the checklist of both games, ticked from the visitor's own save on their own device, or by hand.
import { mapLink, Parts, Paste, SaveCheck, Section, type SaveGroup } from '~/sections/aaa';
import { check, GROUPS } from './check';
import { HK, type Which } from './data';
import { INSIDE } from './guide-texts';
import { HkPage, useWhich } from './HkPage';
import { PINS } from './mapData';
import { REELBUGS } from './reelbugs';
import { readSave } from './saveReader';
import { SAVE_PLACES, SAVE_SOURCES } from './toolData';

const FILE = 'Pick the file called user1.dat, user2.dat, user3.dat or user4.dat.';
const reader = (which: Which) => async (file: File) => {
  let save;
  try { save = readSave(new Uint8Array(await file.arrayBuffer())); } catch { throw new Error(`This is not a save from this game. ${FILE}`); }
  if (save.game !== which) throw new Error(which === 'hk' ? 'This is a Silksong save. Pick Silksong at the top of the page first.' : 'This is a Hollow Knight save. Pick Hollow Knight at the top of the page first.');
  return check(save);
};
// Things that have no pin of their own open the pin of whoever gives them.
const AT: Record<string, string> = {
  'charm-36': 'white-king',
  'nail-1': 'shop-nailsmith', 'nail-2': 'shop-nailsmith', 'nail-3': 'shop-nailsmith', 'nail-4': 'shop-nailsmith', 'dream-nail-2': 'mask-seer', seer: 'mask-seer', godtuner: 'godtuner', 'trial-1': 'ore-colosseum', 'trial-2': 'ore-colosseum', 'trial-3': 'ore-colosseum', 'grimm-end': 'boss-grimm',
  'ss-heart-1': 'ss-boss-bell-beast', 'ss-heart-2': 'ss-boss-unravelled', 'ss-heart-3': 'ss-boss-lace-2', 'ss-needle-1': 'ss-shop-plinney', 'ss-needle-2': 'ss-shop-plinney', 'ss-needle-3': 'ss-shop-plinney', 'ss-needle-4': 'ss-shop-plinney', 'ss-pouch-1': 'ss-shop-mort', 'ss-pouch-2': 'ss-bench-marrow-jail',
  'ss-pouch-3': 'ss-wish-bugs', 'ss-pouch-4': 'ss-bench-fleatopia', 'ss-kit-1': 'ss-shop-forge', 'ss-kit-2': 'ss-wish-crawbugs', 'ss-kit-3': 'ss-shop-grindle', 'ss-kit-4': 'ss-shop-architect', 'ss-crest-seafarer-2': 'ss-boss-blueblood',
};
const HOW: Record<string, string> = {
  'ss-needle-1': 'Beat Widow, then talk to Pinmaster Plinney.', 'ss-needle-2': 'Bring Plinney 1 Pale Oil.', 'ss-needle-3': 'Bring Plinney 1 Pale Oil.', 'ss-needle-4': 'Bring Plinney 1 Pale Oil.', 'ss-pouch-1': '220 rosaries in Pilgrim’s Rest. In Act 3, Grindle has it.', 'ss-pouch-2': 'Hit the target 15 times in Loddie’s first game.',
  'ss-pouch-4': 'Save 20 fleas, then talk to the Fleamaster in Fleatopia.', 'ss-kit-1': '180 rosaries.', 'ss-kit-3': '700 rosaries.', 'ss-kit-4': '450 rosaries.', 'ss-crest-seafarer-2': 'Beat Captain Blueblood at Hatchery Rock and bind.',
  'pantheon-1': 'In Godhome.', 'pantheon-2': 'In Godhome.', 'pantheon-3': 'In Godhome.', 'pantheon-4': 'In Godhome. It opens once the first three are done.', 'dream-nail-2': '1,800 essence, from the Seer.', seer: '2,400 essence, from the Seer.',
};
const pins = { hk: new Map(PINS.hk.map(p => [p.id, p])), ss: new Map(PINS.ss.map(p => [p.id, p])) };
const bugs = new Map([...REELBUGS.line.map(([n, w]) => [n, w] as const), ...REELBUGS.lava.map(([n, w]) => [n, `Lava Lure. ${w}`] as const), ...REELBUGS.life.map(([n, w]) => [n, `Lifeblood Lure. ${w}`] as const)]);
const groups = (which: Which): SaveGroup[] => GROUPS[which].map(g => ({
  id: g.id, name: g.name, sub: g.sub,
  items: g.lines.map(l => {
    const at = AT[l.id] ?? l.id, pin = pins[which].get(at);
    return { id: l.id, name: l.name, how: HOW[l.id] ?? (g.id === 'reelbugs' ? bugs.get(l.name) + '.' : (pin?.how as string | undefined)), href: pin && mapLink(HK, at) };
  }),
}));
const LIST: Record<Which, SaveGroup[]> = { hk: groups('hk'), ss: groups('ss') };

export function SaveCheckPage() {
  const tabs = useWhich(), [which] = tabs, sum = INSIDE[which === 'hk' ? '112-percent' : '107-percent'];
  return (
    <HkPage tabs={tabs} title="Save check" intro="Pick your save and see what you still miss for 112% or 107%. On a console, tick it by hand." sources={[...SAVE_SOURCES, ...sum.sources]} noButtons noSpoilers>
      <Section id="check" title="What you have" sub={which === 'hk' ? 'Everything that counts for 112%, then all 46 grubs and the pale ore. The ticks are the same as on the map.' : 'Everything that counts for 100%, then the 7% of Sea of Sorrow, the fleas, bosses, lockets, keys and 60 reelbugs. The ticks are the same as on the map.'}>
        <SaveCheck key={which} groups={LIST[which]} read={reader(which)} accept=".dat" where={<>
          <p>The number in the name is your save slot: user1.dat is the first one.</p>
          {SAVE_PLACES[which].map(([name, path]) => <Paste key={name} tag={name} text={path} />)}
        </>} />
      </Section>
      <Section id="percent" title={which === 'hk' ? 'What makes 112%' : 'What makes 107%'} sub={which === 'hk' ? '100% is the game as it came out. The other 12% come from the free expansions.' : 'The game gives you 100%. Sea of Sorrow adds 7%, and no achievement needs them.'}><Parts key={which} parts={sum.parts} /></Section>
    </HkPage>
  );
}
