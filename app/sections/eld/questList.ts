// Every character's quest, one step at a time. data/quests.json is written by our build script; the words are ours.
import RAW from './data/quests.json';

export interface Step { t: string; /** The nearest grace, or the person's own pin. */ g?: string; /** What the step gives. */ r?: string; /** Can be skipped. */ o?: 1; /** Closed for good by one of the MOMENTS. */ x?: string[]; /** What else loses it. */ m?: string; /** A kind of pin on the map that this step needs, and the words of the link. */ all?: [kind: string, say: string] }
export interface Quest { id: string; n: string; g: string; i: number; w: string; gets: [icon: number, name: string][]; s: Step[] }
export const QUESTS = RAW as unknown as Quest[];
export const GROUPS = [['lim', 'They start in Limgrave'], ['hold', 'They start at Roundtable Hold'], ['liu', 'They start in Liurnia'], ['cae', 'They start in Caelid'], ['alt', 'They start at Volcano Manor'], ['dlc', 'The Land of Shadow']] as const;

/** The big moments that close steps for good. `veil` is what it says while spoilers are hidden. */
export interface Moment { id: string; n: string; veil?: string; /** After "before you". */ v: string; /** What to know about it. */ say: string; dlc?: 1 }
export const MOMENTS: readonly Moment[] = [
  { id: 'godrick', n: 'Beat Godrick', v: 'beat Godrick', say: 'Talk to everybody in the castle while its lord still sits there. Two of them have more to say.' },
  { id: 'liurnia', n: 'Rest in Liurnia', v: 'rest at a grace in Liurnia', say: 'Two people near the first graces move on without you: Roderika in her shack, and the witch at the Church of Elleh.' },
  { id: 'radahn', n: 'Beat Radahn', v: 'beat Radahn', say: 'The festival opens on its own once you reach Altus. Meet Blaidd before it, so he comes along.' },
  { id: 'manor', n: 'Join Volcano Manor', v: 'join Volcano Manor', say: 'Patches, Rya and Bernahl each have something for you before that.' },
  { id: 'rykard', n: 'Beat Rykard', v: 'beat Rykard', say: 'When its lord is dead, everyone leaves the house. Finish the letters and the requests first.' },
  { id: 'blade', n: 'Give Ranni the Fingerslayer Blade', v: 'give Ranni the Fingerslayer Blade', say: 'Two quests stop the moment she has it.' },
  { id: 'burn', n: 'Burn the Erdtree', veil: 'Use the forge on the mountaintop', v: 'use the great forge on the mountaintop', say: 'The forge is the big bowl behind the Fire Giant. After it, half of Roundtable Hold is empty. Roderika, the smith and the shop stay.' },
  { id: 'maliketh', n: 'Beat Maliketh', veil: 'Beat the last boss of Crumbling Farum Azula', v: 'beat the last boss of Crumbling Farum Azula', say: 'This is the biggest one. The capital you know is gone after this fight, with everything you left in it.' },
  { id: 'charm', n: 'Go up to the Shadow Keep', v: 'go up to the Shadow Keep’s gate or cross the bridge east of Bonny Village', say: 'A charm breaks when you come close to the keep, and people start to move. Talk to all of them at the crosses first.', dlc: 1 },
  { id: 'messmer', n: 'Beat Messmer', v: 'beat Messmer', say: 'One man wants to be at your side in the last fight there. Let him.', dlc: 1 },
  { id: 'bayle', n: 'Beat Bayle', v: 'beat Bayle', say: 'One old hunter has waited for this fight all his life. Bring him.', dlc: 1 },
  { id: 'tree', n: 'Burn the Sealing Tree', veil: 'Use the kindling after the Church of the Bud', v: 'use the kindling after the Church of the Bud', say: 'One press on the tree with the kindling ends nearly every quest in the expansion. Only Queelign, Count Ymir and Igon still wait for you.', dlc: 1 },
];
export const MOMENT = new Map(MOMENTS.map(m => [m.id, m]));

export const stepId = (q: Quest, n: number) => `q-${q.id}-${n + 1}`;
/** The steps that have to be done; the others are extras. */
export const mustIds = (q: Quest) => q.s.flatMap((s, n) => (s.o ? [] : [stepId(q, n)]));
export const canMiss = (q: Quest) => q.s.some(s => s.x || s.m);
/** Words between {{ and }} give something away. */
export const plain = (t: string) => t.replace(/\{\{.*?\}\}/g, '…').replace(/\s+/g, ' ').trim();
