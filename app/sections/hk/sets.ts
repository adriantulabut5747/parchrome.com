// The sets on Charms and Builds: what you wear, what each part brings to it, the bosses it suits and who shows it. Numbers
// come from the two calculators (BUILD_SOURCES); a boss stands with a set only if its own guide names a part of it (tests/hk.test.mjs).
import type { Source } from '~/sections/aaa';
import type { Which } from './data';

export interface Build {
  id: string; name: string; /** What it is about, in a line or two. */ say: string;
  /** Each part and what it brings to this set: a charm's number, or the pin of a silk skill or tool. */ on: readonly (readonly [part: number | string, brings: string])[];
  /** Where it is at its best. */ best: string; good?: readonly string[]; /** When a part is missing. */ swap?: string; mind?: string;
  /** Silksong: the pin of its crest, its name, and what that crest does differently. */ crest?: readonly [pin: string, name: string, rule: string];
  /** The part of a video about this set: [id, channel, from, to, what else it is about], in seconds. All opened on Dec 28, 2026. */ videos: readonly (readonly [id: string, by: string, from: number, to: number, about?: string])[];
}

export const BUILDS: Record<Which, readonly Build[]> = {
  hk: [
    {
      id: 'first', name: 'First hours', say: 'You see where you are, pick up all geo, and every slip pays you a little soul.',
      on: [[2, 'Shows your place whenever you open the map. The road is half of this game.'], [1, 'Geo flies to you by itself, so you keep moving.'], [3, '15 soul each time you are hit. Two slips nearly pay for one heal.']],
      best: 'Finding your way, until the first real boss.', swap: 'For a boss, wear Soul Catcher instead of the compass and the swarm. It costs the same, and more soul means more heals.', mind: 'You can only change charms on a bench.',
      videos: [['PV9o3g06EYo', 'Aertosaber', 72, 202]],
    },
    {
      id: 'nail', name: 'Strong nail', say: 'Stay close and don’t stop. More than twice the damage of a bare nail, without a drop of soul.',
      on: [[32, '47% more hits, and each of them brings soul. If only one of these fits, take this one before Strength.'], [25, 'Every hit is worth half as much again. It does nothing for nail arts.'], [13, '25% more reach: you hit without standing in the way.'], [14, 'You don’t slide back when you hit, so you never lose the rhythm.'], [26, 'A nail art is ready in 0.75 seconds instead of 1.35.']],
      best: 'Bosses that let you stay close.', good: ['boss-hive-knight', 'boss-mantis-lords', 'boss-traitor-lord', 'boss-grey-prince-zote', 'boss-nightmare-king', 'pure-vessel'],
      swap: 'No Mark of Pride yet? Longnail and Grubsong fit in its place.', mind: 'Nothing in it helps you heal. If a boss keeps beating you, learn it with the set “Stuck on a boss” first.',
      videos: [['xrzjp2ey-5Q', 'Relyea', 0, 525], ['uxNBys0j9N0', 'i_haskill', 216, 330]],
    },
    {
      id: 'spells', name: 'Strong spells', say: 'Hit a few times, then let a spell do the work. Nothing hurts a big boss more.',
      on: [[19, 'Spells get bigger and hit a third to a half harder. Abyss Shriek goes from 80 to 120.'], [33, 'A spell costs 24 soul instead of 33: four casts from a full vessel, not three.'], [21, '8 more soul from every hit.'], [20, '3 more. Together you get 22 soul from a hit, twice the normal amount.']],
      best: 'Big bosses that hold still for a moment.', good: ['boss-soul-master', 'boss-uumuu', 'boss-flukemarm', 'boss-no-eyes', 'boss-soul-tyrant', 'boss-radiance'],
      swap: 'No Soul Eater yet? Quick Slash and Nailmaster’s Glory take the same four notches, and faster hits bring soul too.', mind: 'A heal always costs 33 soul, even with Spell Twister.',
      videos: [['P9M4gsDB_i8', 'Relyea', 0, 644], ['uxNBys0j9N0', 'i_haskill', 77, 216], ['QdiezuyoKvE', 'Vegathron', 0, 720, 'how strong it gets']],
    },
    {
      id: 'both', name: 'Nail and spells', say: 'Strong nail, strong spells. You have an answer to whatever the boss does.',
      on: [[25, 'Half as much again from every hit.'], [32, 'More hits, and more soul for your spells.'], [19, 'A third to a half more from every spell.'], [33, 'Four spells from a full vessel.']],
      best: 'The hardest fights, where openings are sometimes short and sometimes long.', good: ['boss-grey-prince-zote', 'boss-lost-kin', 'boss-nightmare-king', 'absolute-radiance'],
      swap: 'With Shade Cloak you can wear Sharp Shadow instead of Spell Twister. Your dash then goes through a boss and hurts it.', mind: 'Your nail stays short here. Know when a boss is open before you step in.',
      videos: [['uxNBys0j9N0', 'i_haskill', 330, 392], ['QdiezuyoKvE', 'Vegathron', 523, 607, 'spells or nail']],
    },
    {
      id: 'safe', name: 'Stuck on a boss', say: 'For a boss you are still learning. You heal fast, and you can walk while you do it.',
      on: [[7, 'A mask takes 0.6 seconds instead of 0.9.'], [28, 'You move while you heal, flat on the ground, and a lot flies over you.'], [32, 'Soul comes back faster, and short openings count.'], [4, 'You are safe for 1.75 seconds after a hit instead of 1.3. Time to get away.'], [3, 'Every hit you take gives back 15 soul, nearly half a heal.']],
      best: 'Fast bosses with short openings, and the long pantheons.', good: ['boss-hornet-1', 'boss-hollow-knight', 'boss-grimm', 'oro-mato', 'sisters-of-battle', 'pure-vessel'],
      swap: 'Deep Focus fits instead of Shape of Unn and Stalwart Shell: two masks from each heal, almost as fast as one without charms.', mind: 'A hit while you heal costs you the soul too. Wait for the opening.',
      videos: [['p2p6viwb6RU', 'Lejjadon', 17, 83], ['wY5EMZ-lIXE', 'Vegathron', 0, 197, 'Quick Focus'], ['oKmOEDu2ijI', 'Vegathron', 0, 140, 'Shape of Unn']],
    },
    {
      id: 'helpers', name: 'Helpers fight for you', say: 'They fight, you dodge.',
      on: [[39, 'Three small weavers run along and bite.'], [22, 'Little ones hatch from your soul and dive at enemies, 9 damage each.'], [40, 'It shoots by itself, up to 11 damage a shot.'], [3, 'With it the weavers bring you soul, and that soul hatches more helpers.'], [10, 'Your cloud hurts what comes close, and the little ones burst into clouds of their own.'], [37, 'Your weavers get faster too, not only you.']],
      best: 'Bosses that are hard to reach, and fights against many.', good: ['boss-broken-vessel', 'boss-god-tamer', 'boss-lost-kin', 'boss-nightmare-king'],
      swap: 'Two notches are still free. Dashmaster makes the dodging easier.', mind: 'If you banished the Grimm Troupe you have Carefree Melody instead of Grimmchild. It costs one notch more and still fits.',
      videos: [['4IsOVqoFlUU', 'i_haskill', 214, 347], ['rog-7SFCcWw', 'Red Spirit', 427, 498], ['uA55v4URTUQ', 'Vegathron', 0, 211, 'Glowing Womb']],
    },
    {
      id: 'one-mask', name: 'Most damage, one mask', say: 'The hardest hits in the game, and the next mistake ends it.',
      on: [[6, '75% more damage while you have one mask left.'], [25, 'It multiplies with Fury: one hit is worth more than two and a half.'], [32, 'And you land them almost half again as often.'], [35, 'Your nail fires beams at full health. With Fury on, also at your last mask.']],
      best: 'Bosses in dreams. Losing there costs you nothing, and Fragile Strength does not break.', good: ['boss-grey-prince-zote', 'boss-lost-kin', 'absolute-radiance'],
      swap: 'No Grubberfly’s Elegy? Mark of Pride costs the same and keeps you further away.', mind: 'A blue mask on top of your last one switches the beams off.',
      videos: [['p2p6viwb6RU', 'Lejjadon', 342, 490], ['eBH34YH6qYw', 'Vegathron', 0, 162, 'Fury of the Fallen'], ['38ZYoRA0sAI', 'Relyea', 215, 372]],
    },
    {
      id: 'swarms', name: 'Many small enemies', say: 'Everything around you gets hurt, even while you heal.',
      on: [[10, 'A cloud that never stops. Small ones and balloons burst in it.'], [17, 'Each heal leaves a cloud behind. With Defender’s Crest it does 40 damage instead of 28.'], [12, 'If something does touch you, the vines hit back as hard as your nail.'], [7, 'Faster heals, so more clouds.'], [32, 'Clears what is left.'], [3, 'Soul for the next heal when something gets through.']],
      best: 'Bosses that keep calling small ones.', good: ['boss-broken-vessel', 'boss-collector', 'boss-marmu', 'boss-lost-kin'],
      swap: 'One notch is still free. With Nailmaster’s Glory a Cyclone Slash is ready fast, and it clears a whole circle.',
      videos: [['rog-7SFCcWw', 'Red Spirit', 535, 651], ['-vaMsytiflg', 'Vegathron', 0, 221, 'Defender’s Crest']],
    },
    {
      id: 'spikes', name: 'Spikes and saws', say: 'No boss to fear, only spikes and saws. Every charm here gives masks back.',
      on: [[29, 'The last mask you lost grows back after 10 seconds. Stand on safe ground and wait.'], [34, 'Each heal gives two masks for the same soul. It is slow, but here you have time.'], [3, 'Every slip gives 15 soul, and there is hardly anything else to get soul from.'], [31, 'You can dash again sooner.']],
      best: 'The White Palace, down to its hardest way.', swap: 'Another way is Hiveblood with Joni’s Blessing: 40% more masks, all blue, and the last one still grows back, in 20 seconds. You can’t heal at all then.',
      videos: [['RVKBJo6gYYY', 'Aertosaber', 156, 188], ['lVbi5pquC-I', 'Relyea', 0, 917, 'every jump'], ['1mEw0hZtLEA', 'Vegathron', 0, 180, 'Hiveblood']],
    },
    {
      id: 'road', name: 'Exploring', say: 'Quick on your feet, with your place on the map.',
      on: [[31, 'You dash more often, and straight down too.'], [37, 'You run faster, and with Dashmaster faster still.'], [2, 'Your place on the map.'], [18, 'Enough reach for whatever stands in the way.'], [1, 'Geo comes along by itself.'], [3, 'Soul for a heal when you run into something.']],
      best: 'Long walks, and what is still open on your list.', swap: 'Three notches are still free: Fragile Greed when you save up geo, Dream Wielder when you collect essence.',
      videos: [['p2p6viwb6RU', 'Lejjadon', 83, 158]],
    },
  ],
  ss: [
    {
      id: 'first', name: 'First hours', say: 'What you have anyway: one tool of each color and your first silk skill.', crest: ['ss-crest-hunter', 'Hunter Crest', 'The crest you start with. A normal reach, a normal speed, and a strike down at an angle.'],
      on: [['ss-silkspear', 'A long, hard hit from a safe place. Worth its silk whenever a boss stands still.'], ['ss-tool-straight-pin', 'For what flies or sits out of reach.'], ['ss-tool-druids-eye', 'You get silk when you are hit, so a mistake helps to pay for the next bind.'], ['ss-tool-compass', 'Shows where you are. Once you know an area, the Magnetite Brooch fits the same slot.']],
      best: 'Act 1, until you find a crest you like more.', good: ['ss-boss-bell-beast', 'ss-boss-savage-beastfly', 'ss-boss-sister-splinter', 'ss-boss-great-conchflies'],
      mind: 'Save your first Memory Lockets: a slot you open with one belongs to that crest only. And you can only change crests and tools on a bench.',
      videos: [['oH3AhYXPOF8', 'Probably Riku', 68, 140]],
    },
    {
      id: 'hunter', name: 'Hunter', say: 'Don’t get hit, and every hit of yours gets harder.', crest: ['ss-crest-eva', 'Hunter Crest, better version', 'Six hits in a row and your needle does 30% more. In Eva’s last version twelve make it 50%. One hit taken and it starts over.'],
      on: [['ss-thread-storm', 'Cuts everything around you, again and again.'], ['ss-tool-cogfly', 'Hits for you while you keep your distance.'], ['ss-tool-plasmium-phial', 'One blue mask more.'], ['ss-tool-longclaw', '20% more reach is the easiest way not to get hit.'], ['ss-tool-spool-extender', 'More silk, so a heal and a skill both fit.'], ['ss-tool-barbed-bracelet', 'Another 25% on every hit. You take double damage, but the plan is to take none.'], ['ss-tool-weighted-belt', 'You aren’t pushed away in the middle of a good run.']],
      best: 'Bosses you know well.', good: ['ss-boss-phantom', 'ss-boss-craggler', 'ss-boss-plasmalax', 'ss-boss-silk'],
      swap: 'Leave the Barbed Bracelet off while you are still learning a boss.',
      videos: [['G8d0A4qCZHs', 'i_haskill', 908, 1042], ['BsEX4iE_aK0', 'Probably Riku', 57, 147], ['OTwnojmuCDk', 'Vegathron', 0, 373, 'every number']],
    },
    {
      id: 'reaper', name: 'Reaper', say: 'Wide, heavy swings and always enough silk. The crest most guides name for bosses.', crest: ['ss-crest-reaper', 'Reaper Crest', 'Its slashes are wide but slow. For ten seconds after a bind, every third hit gives one more strand of silk.'],
      on: [['ss-thread-storm', 'This is where the extra silk goes.'], ['ss-tool-cogfly', 'Flies at the boss by itself while you wait for an opening.'], ['ss-tool-sting-shard', 'Hangs in the air where the boss will be next.'], ['ss-tool-volt-filament', '25% more from every silk skill.'], ['ss-tool-longclaw', 'Even more reach: 20%.'], ['ss-tool-weighted-belt', 'You keep your feet between two slow swings.'], ['ss-tool-barbed-bracelet', '25% harder hits for double damage taken.']],
      best: 'Big bosses, and all you can strike from above.', good: ['ss-boss-moorwing', 'ss-boss-craggler', 'ss-boss-dreadclaw', 'ss-boss-blueblood'],
      swap: 'In Act 1 you have no Cogfly and no Volt Filament. Threefold Pin and the Warding Bell do well until then.',
      videos: [['G8d0A4qCZHs', 'i_haskill', 18, 219], ['BsEX4iE_aK0', 'Probably Riku', 245, 333], ['qYrgpJ6QQ5Y', 'Vegathron', 0, 348, 'every number']],
    },
    {
      id: 'wanderer', name: 'Wanderer', say: 'Stay close and never stop hitting. It moves like the Knight in the first game.', crest: ['ss-crest-wanderer', 'Wanderer Crest', 'The fastest needle: a slash every 0.3 seconds, the Hunter needs 0.41. Two hits in a hundred are critical and count three times. Its reach is short.'],
      on: [['ss-cross-stitch', 'Turns an attack away and cuts back at once. You are close enough to need it.'], ['ss-tool-tacks', 'They lie on the floor and work while you hit.'], ['ss-tool-longclaw', '20% more reach, the one thing this crest is short of.'], ['ss-tool-injector-band', 'You bind 40% faster, so you don’t have to walk away for it.'], ['ss-tool-barbed-bracelet', '25% more, on a lot of hits.'], ['ss-tool-magnetite-dice', 'Now and then a hit does nothing to you. Up close that is worth a slot.'], ['ss-tool-weighted-belt', 'You aren’t pushed out of your own short reach.']],
      best: 'Bosses that stay on the ground and near you.', good: ['ss-boss-skull-tyrant', 'ss-boss-forebrothers', 'ss-boss-dreadclaw', 'ss-boss-plasmidia'],
      swap: 'For the road its three yellow slots are the best there are: Compass, Magnetite Brooch and Ascendant’s Grip.',
      videos: [['G8d0A4qCZHs', 'i_haskill', 219, 354], ['BsEX4iE_aK0', 'Probably Riku', 628, 792], ['z_yAdHlcORI', 'Vegathron', 0, 555, 'every number']],
    },
    {
      id: 'beast', name: 'Beast', say: 'Bind, then bite. Your health comes out of the enemy.', crest: ['ss-crest-beast', 'Beast Crest', 'A bind heals nothing by itself. It starts five seconds of fury: 25% harder, faster, and each hit gives back a mask, three at most. Being hit cuts the fury short.'],
      on: [['ss-thread-storm', 'For silk you don’t need for the next fury.'], ['ss-tool-flea-brew', 'You are faster for ten seconds. Drink it, then bind, and more hits fit into the fury.'], ['ss-tool-plasmium-phial', 'A blue mask for when nothing is near that you could bite.'], ['ss-tool-barbed-bracelet', 'Another 25% on top of the fury.'], ['ss-tool-weighted-belt', 'You stay in reach while it lasts.']],
      best: 'Big bosses that stay in reach.', good: ['ss-boss-forebrothers', 'ss-boss-blueblood', 'ss-boss-karmelita'],
      swap: 'This crest has no blue slot. Later Eva gives you one that every crest can use: put the Sawtooth Circlet there. Its blades cut each time you open your cloak.', mind: 'If you must wait long for an opening, take another crest. You can’t heal without hitting.',
      videos: [['G8d0A4qCZHs', 'i_haskill', 354, 476], ['2qL9mbK5MhM', 'Aurora Skongalis', 0, 762], ['BsEX4iE_aK0', 'Probably Riku', 527, 628], ['JFrkHpso9s0', 'Vegathron', 0, 616, 'every number']],
    },
    {
      id: 'witch', name: 'Witch', say: 'Healing is your strongest attack.', crest: ['ss-crest-witch', 'Witch Crest', 'A bind sends roots out all around you. They hurt what they hit, and only then do they heal you.'],
      on: [['ss-sharpdart', 'Takes you right through an enemy, close enough for the roots.'], ['ss-tool-flea-brew', 'Ten fast seconds to fill your silk again.'], ['ss-tool-plasmium-phial', 'A blue mask, in case a bind hits nothing.'], ['ss-tool-claw-mirror', 'A flash around you with every bind, on top of the roots.'], ['ss-tool-injector-band', 'You bind 40% faster, so it fits into short openings.'], ['ss-tool-spool-extender', 'You carry more silk. Every strand of it is an attack here.']],
      best: 'Bosses you stand right next to, and groups.', good: ['ss-boss-plasmidia'], mind: 'A boss that keeps its distance leaves you without healing.',
      videos: [['G8d0A4qCZHs', 'i_haskill', 476, 627], ['mtxNWeuI_i8', 'TayXDc', 0, 686], ['BsEX4iE_aK0', 'Probably Riku', 333, 442], ['VJLUgOuHIAM', 'Vegathron', 0, 476, 'every number']],
    },
    {
      id: 'architect', name: 'Architect', say: 'Throw everything, make more, throw again.', crest: ['ss-crest-architect', 'Architect Crest', 'Three red tools and no silk skill. In the middle of a fight you turn silk into new tools. That costs shell shards.'],
      on: [['ss-tool-cogfly', 'Finds the boss by itself.'], ['ss-tool-cogwork-wheel', 'A saw along the floor that hits up to seven times.'], ['ss-tool-curveclaw', 'Flies out and back. For what is in the air.'], ['ss-tool-pollip-pouch', 'Poison on all three.'], ['ss-tool-quick-sling', 'You throw two at once.'], ['ss-tool-shard-pendant', '25% more shards. This crest eats them.']],
      best: 'The boss that keeps beating you. Come with your shards full.', good: ['ss-boss-craggler', 'ss-boss-silk', 'ss-boss-abersham', 'ss-boss-plasmalax'],
      swap: 'Pimpillo and Throwing Ring are as good. Take what reaches the boss.', mind: 'Poison does nothing to The Unravelled.',
      videos: [['G8d0A4qCZHs', 'i_haskill', 627, 768], ['WM73N17c0jw', 'Victor', 0, 592], ['BsEX4iE_aK0', 'Probably Riku', 147, 245], ['JAopqzdmG2M', 'Vegathron', 0, 418, 'every number']],
    },
    {
      id: 'shaman', name: 'Shaman', say: 'Your silk does the fighting.', crest: ['ss-crest-shaman', 'Shaman Crest', 'Three silk skills at once, each 40% harder, and no red or yellow tools.'],
      on: [['ss-thread-storm', 'For a boss that stands next to you.'], ['ss-silkspear', 'For one across the room.'], ['ss-cross-stitch', 'Turns an attack away and cuts back.'], ['ss-tool-volt-filament', 'Another 25% on each skill.'], ['ss-tool-egg-of-flealia', 'A skill costs three strands instead of four while you have all your masks.'], ['ss-tool-weavelight', 'Your silk comes back faster. It sits in the extra blue slot from Eva.'], ['ss-tool-weighted-belt', 'You keep your place. It sits in the extra yellow slot from Eva.']],
      best: 'Everything in the last act, if you can keep your masks.', good: ['ss-boss-first-sinner', 'ss-boss-dreadclaw', 'ss-boss-blueblood', 'ss-boss-nyleth'],
      mind: 'This is the set of the first video, thirteen bosses of Act 3 without a hit. Pale Nails and Sharpdart take turns with the first two skills there.',
      videos: [['0wW205uOSwI', 'FFFFusion', 0, 701], ['G8d0A4qCZHs', 'i_haskill', 768, 908], ['BsEX4iE_aK0', 'Probably Riku', 442, 527], ['wDp5lE6B0vk', 'Vegathron', 0, 366, 'every number']],
    },
    {
      id: 'seafarer', name: 'Seafarer', say: 'Hook the enemy, tear, and let go again.', crest: ['ss-crest-seafarer', 'Seafarer Crest', 'Your side slash is a hook that pulls you to the enemy, and the next hit tears. A bind is three small heals. In the better version each of them makes one tear stronger.'],
      on: [['ss-silkspear', 'For when the hook doesn’t reach.'], ['ss-tool-cogfly', 'Keeps hitting while you hang on.'], ['ss-tool-curveclaw', 'For what flies above you.'], ['ss-tool-multibinder', 'One more small heal in every bind.'], ['ss-tool-injector-band', 'And all of them come faster.']],
      best: 'Bosses that move a lot. You travel with them.', good: ['ss-boss-plasmidia', 'ss-boss-abersham'], mind: 'This crest is only a few weeks old. The tools are our own pick from what it does. The videos show the ways players found so far.',
      videos: [['WSD6hfybl88', 'Probably Riku', 0, 994], ['ksa4tiSTum4', 'Envy YounGBlooD', 0, 499], ['wRX34IkXVFA', 'UncleMumble', 0, 1355]],
    },
    {
      id: 'fire', name: 'Bosses with fire', say: 'For the Last Judge, the Fourth Chorus and everything in Deep Docks.', crest: ['ss-tool-magma-bell', 'Any crest with two blue slots', 'Hunter, Reaper and Wanderer all do. Keep the one you play best.'],
      on: [['ss-tool-magma-bell', 'Takes one mask off every hit by fire or lava.'], ['ss-tool-fractured-mask', 'Saves you once from the last hit. Whole again after a rest.'], ['ss-tool-tacks', 'Do their work while you dodge the flames.'], ['ss-tool-weighted-belt', 'You aren’t pushed into the lava.']],
      best: 'Every boss that burns.', good: ['ss-boss-fourth-chorus', 'ss-boss-last-judge', 'ss-boss-forebrothers', 'ss-boss-father-flame', 'ss-boss-savage-beastfly-2'],
      swap: 'Only one blue slot open? The Magma Bell goes first.',
      videos: [['_AStHAbkJFw', 'Relyea', 0, 671, 'the Last Judge'], ['hMgoOQlI0g0', 'Vegathron', 0, 83, 'Magma Bell']],
    },
  ],
};

export const BUILD_SOURCES: Record<Which, readonly Source[]> = {
  hk: [['Hallownest Calculator, by Albert: damage, soul and healing times', 'https://github.com/betorzdev/hallownest-calculator'], ['Game Rant: charm sets', 'https://gamerant.com/hollow-knight-best-charm-combo-builds/'], ['Noobfeed: charm sets', 'https://noobfeed.com/articles/hollow-knight-guide-best-charm-builds'], ['GamesFuze: charms that change each other', 'https://gamesfuze.com/guides/hollow-knight-charm-interactions-and-combos/'], ['Pindrop: charm costs', 'https://pindrop.gg/hollow-knight/charms']],
  ss: [['Pharloom Calculator, by Albert: crests, speeds and damage', 'https://github.com/betorzdev/pharloom-calculator'], ['Gamereactor: a set for every crest', 'https://www.gamereactor.eu/hollow-knight-silksong-guide-how-to-get-all-the-crest-and-the-best-builds-to-use-them-1599793/'], ['The Escapist: best crests', 'https://www.escapistmagazine.com/best-crests-hollow-knight-silksong/'], ['Silksong Wiki: what each tool does', 'https://silksongwiki.com/database/tools/'], ['PCGamesN: tools', 'https://www.pcgamesn.com/hollow-knight-silksong/tools']],
};
