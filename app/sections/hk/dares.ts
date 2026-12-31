// Challenge Roulette. All of these are our own ideas: rules for one fight and rules for a whole run.
import type { Which } from './data';

export interface Rule { id: string; name: string; text: string; /** The picture from the game that stands for it. */ art: string; /** Sets it makes no sense with. */ not?: readonly string[] }
export const FIGHT: Record<Which, readonly Rule[]> = {
  hk: [
    { id: 'no-heal', name: 'Don’t heal', text: 'Whatever you lose stays lost.', art: 'item-mask-shard' }, { id: 'one-heal', name: 'Heal once', text: 'One heal in the whole fight. Pick the moment well.', art: 'charm-7' },
    { id: 'nail', name: 'Only the nail', text: 'No spells and no nail arts.', art: 'nail-0', not: ['spells', 'both'] }, { id: 'no-dash', name: 'Don’t dash', text: 'Walk and jump out of the way.', art: 'dash' },
    { id: 'no-down', name: 'Never strike down', text: 'No bouncing on the boss.', art: 'claw' }, { id: 'wait', name: 'Let it start', text: 'Your first hit comes after its third attack.', art: 'dream-nail' },
    { id: 'one-less', name: 'One charm less', text: 'Take the best charm of the set off. You know which one it is.', art: 'item-charm-notch' }, { id: 'perfect', name: 'Ten in a row', text: 'Once in the fight, land ten hits without being hit yourself.', art: 'charm-35' },
  ],
  ss: [
    { id: 'no-heal', name: 'Don’t bind', text: 'Whatever you lose stays lost.', art: 'item-ss-mask-shard', not: ['beast', 'witch'] }, { id: 'one-heal', name: 'Bind once', text: 'One bind in the whole fight. Pick the moment well.', art: 'item-ss-spool-fragment', not: ['beast', 'witch'] },
    { id: 'nail', name: 'Only the needle', text: 'No tools and no silk skills.', art: 'needle-0', not: ['architect', 'shaman'] }, { id: 'no-dash', name: 'Don’t dash', text: 'Walk and jump out of the way. No sprint either.', art: 'ss-dash' },
    { id: 'no-down', name: 'Never strike down', text: 'No bouncing on the boss.', art: 'ss-cling' }, { id: 'wait', name: 'Let it start', text: 'Your first hit comes after its third attack.', art: 'ss-needolin' },
    { id: 'one-less', name: 'One tool less', text: 'Take the best tool of the set out. You know which one it is.', art: 'item-ss-crafting-kit' }, { id: 'perfect', name: 'Ten in a row', text: 'Once in the fight, land ten hits without being hit yourself.', art: 'ss-tool-flintslate' },
  ],
};
/** Rules for a whole run. `hard` = how hard we think it is. */
export const RUN: Record<Which, readonly (Rule & { hard: 'Fun' | 'Medium' | 'Hard' })[]> = {
  hk: [
    { id: 'no-spells', name: 'No spells', text: 'Your nail and your charms, nothing else. Vengeful Spirit only where the way needs it.', art: 'spirit', hard: 'Medium' }, { id: 'spells', name: 'Spells only', text: 'Hit enemies with the nail to get soul, but never to finish a boss.', art: 'soul', hard: 'Hard' },
    { id: 'old-nail', name: 'The old nail', text: 'Never visit the Nailsmith.', art: 'nail-0', hard: 'Hard' }, { id: 'five', name: 'Five masks', text: 'Leave every mask shard where it is.', art: 'item-mask-shard', hard: 'Medium' },
    { id: 'helpers', name: 'Helpers', text: 'Glowing Womb, Weaversong, Grimmchild and Defender’s Crest. Let them do the work.', art: 'charm-22', hard: 'Fun' }, { id: 'no-map', name: 'No map', text: 'Buy nothing from Cornifer or Iselda and find your own way.', art: 'item-map-and-quill', hard: 'Fun' },
    { id: 'bench', name: 'One bench', text: 'Pick one bench for each area and rest nowhere else.', art: 'item-hallownest-seal', hard: 'Medium' }, { id: 'change', name: 'Changing charms', text: 'After every boss, take off all your charms and wear only ones you didn’t use before.', art: 'item-charm-notch', hard: 'Fun' },
  ],
  ss: [
    { id: 'crest', name: 'One crest', text: 'The first crest you find after the Hunter Crest is the only one you wear.', art: 'crest-wanderer', hard: 'Medium' }, { id: 'no-red', name: 'No red tools', text: 'Leave everything you throw at home.', art: 'ss-tool-threefold-pin', hard: 'Medium' },
    { id: 'tools', name: 'Tools first', text: 'Architect Crest. The needle is only there to get silk.', art: 'crest-architect', hard: 'Fun' }, { id: 'strings', name: 'No strings', text: 'Never buy a rosary string. What you drop is gone.', art: 'item-ss-rosary-string', hard: 'Medium' },
    { id: 'no-map', name: 'No map', text: 'Buy nothing from Shakra but the sound of her song.', art: 'item-ss-map', hard: 'Fun' }, { id: 'five', name: 'Five masks', text: 'Leave every mask shard where it is.', art: 'item-ss-mask-shard', hard: 'Hard' },
    { id: 'fisher', name: 'Fisher', text: 'After every boss, catch one new reelbug before you go on. You need Sea of Sorrow.', art: 'ss-tool-linecaster', hard: 'Fun' }, { id: 'musician', name: 'Musician', text: 'Play the Needolin for everyone you meet, enemies too, before you hit them.', art: 'ss-needolin', hard: 'Fun' },
  ],
};
