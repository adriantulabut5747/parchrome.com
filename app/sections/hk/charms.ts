// The 40 charms: what one costs to wear and what it does. Where it is comes from the map.
export const CHARMS: readonly (readonly [notches: number, does: string, kind: string])[] = [
  [1, 'A swarm picks up geo for you.', 'Exploring'], [1, 'Shows where you are on the map.', 'Exploring'], [1, 'You get soul when you are hit.', 'Soul'], [2, 'You stay safe for longer after a hit.', 'Health'], [2, 'A shell protects you while you heal. It breaks after four hits, until you rest.', 'Health'],
  [2, 'At one mask, your nail hits much harder.', 'Nail'], [3, 'You heal faster.', 'Health'], [2, 'Two blue masks each time you rest.', 'Health'], [3, 'Four blue masks each time you rest.', 'Health'], [1, 'A cloud around you that hurts enemies. Leg Eater gives you a lower price.', 'Helpers'],
  [3, 'Vengeful Spirit becomes a shower of flukes. Best close up.', 'Spells'], [1, 'Vines lash out when you are hit.', 'Nail'], [3, 'A much longer nail.', 'Nail'], [1, 'You don’t move back when you hit something.', 'Nail'], [2, 'Enemies fly further back.', 'Nail'],
  [2, 'Your shadow dash hurts, and goes further.', 'Moving'], [1, 'You leave a cloud of spores when you heal.', 'Health'], [2, 'A longer nail.', 'Nail'], [3, 'Your spells are bigger and hit harder.', 'Spells'], [2, 'More soul from every hit.', 'Soul'],
  [4, 'Much more soul from every hit.', 'Soul'], [2, 'Small helpers hatch from your soul and fly at enemies.', 'Helpers'], [2, 'Two more masks. It breaks when you die.', 'Health'], [2, 'More geo from enemies. It breaks when you die.', 'Exploring'], [3, 'Your nail hits half again as hard. It breaks when you die.', 'Nail'],
  [1, 'Nail arts charge faster.', 'Nail'], [4, 'More masks, all of them blue. You can’t heal at all.', 'Health'], [2, 'You can move while you heal, as a slug.', 'Health'], [4, 'The last mask you lost grows back by itself.', 'Health'], [1, 'The Dream Nail is faster and gives more soul.', 'Soul'],
  [2, 'You dash more often, and downward too.', 'Moving'], [3, 'You swing much faster.', 'Nail'], [2, 'Spells cost less soul: four casts instead of three.', 'Spells'], [4, 'You heal two masks at once, but slowly.', 'Health'], [3, 'At full health your nail fires a beam.', 'Nail'],
  [5, 'Your soul fills by itself, slowly.', 'Soul'], [1, 'You run faster.', 'Moving'], [3, 'A shield turns around you and blocks shots.', 'Helpers'], [2, 'Small weavers fight beside you.', 'Helpers'], [2, 'Grimmchild follows you and shoots fire. Carefree Melody, its other form, costs 3 and sometimes blocks a hit.', 'Helpers'],
];
/** [name, when to wear it, charm numbers]. Each fits the notches it names. */
export const CHARM_BUILDS: readonly (readonly [name: string, say: string, charms: readonly number[]])[] = [
  ['First hours', 'You see yourself on the map, pick up all geo and earn soul when you slip.', [2, 1, 3]],
  ['Nail', 'Hit hard, fast and from far away. The simplest way to beat almost any boss.', [25, 32, 18, 20]],
  ['Spells', 'Cast four times in a row, and every cast is bigger. Very strong against groups.', [19, 33, 21, 30]],
  ['Both', 'Strong nail, strong spells. What many players end with.', [25, 32, 19, 33]],
  ['Safe', 'For a boss you are still learning. You heal fast and have more masks.', [7, 23, 4, 20, 3]],
  ['Path of Pain', 'No enemies to fear, only spikes. The last mask grows back by itself and every slip gives soul.', [29, 3, 4, 14, 37]],
  ['Exploring', 'Quick on your feet, with your place on the map.', [2, 1, 31, 37, 14, 18, 3]],
];
/** Silksong: [name, crest, when, tools]. */
export const TOOL_BUILDS: readonly (readonly [name: string, crest: string, say: string, tools: readonly string[]])[] = [
  ['First hours', 'Hunter Crest', 'What you have anyway. Compass and brooch for the road, a pin for things that fly.', ['Straight Pin', 'Compass', 'Magnetite Brooch', 'Druid’s Eye']],
  ['Silk and long swings', 'Reaper Crest', 'Wide, strong hits, and more silk after you bind. The crest most guides name for bosses.', ['Sting Shard', 'Fractured Mask', 'Warding Bell', 'Weavelight']],
  ['Fast hits', 'Wanderer Crest', 'The fastest crest, but short. Stay close and hit without a break.', ['Longclaw', 'Multibinder', 'Magnetite Dice', 'Straight Pin']],
  ['Tools do the work', 'Architect Crest', 'It makes new tools out of silk in the middle of a fight. It eats shell shards, so keep it for bosses.', ['Cogfly', 'Cogwork Wheel', 'Pollip Pouch', 'Quick Sling']],
  ['For bosses with fire', 'Any crest', 'For the Last Judge and everything in Deep Docks.', ['Magma Bell', 'Fractured Mask', 'Cogfly']],
];
