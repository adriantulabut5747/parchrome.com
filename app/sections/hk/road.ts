// The road of a whole run, for Steel Soul and for runs against the clock. What lies within reach at each step is worked out
// from open.json (Where to Go Next), so nothing here says it twice.
import type { Which } from './data';

/** `at`: the pins on the map cuts, `gain`: what you have after this step, `fights`: the boss, and when it is safe to heal. */
export interface Stage { title: string; at: readonly string[]; gain: readonly string[]; text: string; fights?: readonly (readonly [boss: string, heal: string])[]; go?: readonly [label: string, href: string] }
export const ROAD: Record<Which, readonly Stage[]> = {
  hk: [
    { title: 'A spell, then the False Knight', at: ['spirit'], gain: [], text: 'Take Vengeful Spirit first. It hits three times as hard as your first nail. Sly sells the safest health in the game: two mask shards and a vessel fragment.', fights: [['boss-false-knight', 'When it has leapt to the far side.']] },
    { title: 'Mothwing Cloak', at: ['dash'], gain: ['dash'], text: 'Through Greenpath, to Hornet. With the dash you leave a bad corner before it costs you a mask.', fights: [['boss-hornet-1', 'While her needle is away, and during her thread storm.']] },
    { title: 'Mantis Claw', at: ['claw'], gain: ['claw'], text: 'Through the Fungal Wastes. Walk past the Mantis Lords, they wait for you. The claw opens half the kingdom, so collect before you go deeper.' },
    { title: 'Soul Master', at: ['dive'], gain: ['dive'], text: 'On your way through the City of Tears, buy the first upgrade at the Nailsmith. He asks for geo only.', fights: [['boss-soul-master', 'After a slam, from the other side of the room.']] },
    { title: 'Crystal Heart and the Dream Nail', at: ['heart', 'dream-nail'], gain: ['heart', 'dream-nail', 'lantern'], text: 'Buy the Lumafly Lantern from Sly before you go up. A dark room is a bad place to lose a save.' },
    { title: 'Monarch Wings', at: ['wings'], gain: ['wings'], text: 'Down in Ancient Basin. After this, most of the mask shards are yours to fetch.', fights: [['boss-broken-vessel', 'When it has leapt away. Burst the balloons first.']] },
    { title: 'Isma’s Tear', at: ['isma'], gain: ['isma'], text: 'Acid can’t hurt you any more, and the way to Monomon is open.' },
    { title: 'The three Dreamers', at: ['dreamer-herrah', 'dreamer-lurien', 'dreamer-monomon'], gain: [], text: 'They sleep, so none of them fights. What stands in front of two of them does.', fights: [['boss-watcher-knights', 'Right after one falls, before the next stands up.'], ['boss-uumuu', 'On a low platform, while it is open.']] },
    { title: 'The Black Egg', at: ['boss-hollow-knight'], gain: [], text: 'One fight and you are done. The first ending is enough for the achievement.', fights: [['boss-hollow-knight', 'While it stabs itself, and after the pillars of fire.']] },
  ],
  ss: [
    { title: 'Silkspear and the Bell Beast', at: ['ss-silkspear', 'ss-boss-bell-beast'], gain: ['ss-silkspear'], text: 'When she is beaten she carries you from bellway to bellway, so you never walk far to a bench.', fights: [['ss-boss-bell-beast', 'When she has gone under and the bells are down.']] },
    { title: 'Swift Step', at: ['ss-dash'], gain: ['ss-dash'], text: 'In the Deep Docks. Lace waits at the way out.', fights: [['ss-boss-lace', 'After the circle of cuts, or when she glides back.']] },
    { title: 'Drifter’s Cloak', at: ['ss-drift'], gain: ['ss-drift'], text: 'The Seamstress in Far Fields wants 25 Spine Cores from the Hokers around her home.', go: ['The wish', '/hollow-knight/tools/wishes#ss-wish-spines'] },
    { title: 'Cling Grip', at: ['ss-cling'], gain: ['ss-cling'], text: 'In Shellwood. Now you can hold on to a wall and catch your breath.', fights: [['ss-boss-sister-splinter', 'When she lies on her back.']] },
    { title: 'Widow and the Needolin', at: ['ss-needolin'], gain: ['ss-needolin'], text: 'She holds Bellhart. Once she is gone the town has shops, wishes and a bench, and the last of the five bells is hers.', fights: [['ss-boss-widow', 'During the rubble, in the air.']], go: ['The five bells', '/hollow-knight/tools/songs'] },
    { title: 'Into the Citadel', at: ['ss-boss-last-judge', 'ss-boss-phantom'], gain: ['act2'], text: 'There are two doors. The Last Judge guards the big one. The other leads through Sinner’s Road and the Mist to Phantom. Take the fight you know better.', fights: [['ss-boss-last-judge', 'While the ball spins, far away from it.'], ['ss-boss-phantom', 'After a fall of light that missed you.']] },
    { title: 'Clawline', at: ['ss-clawline'], gain: ['ss-clawline'], text: 'In the Underworks, under the Citadel. It pulls you over gaps that would cost you masks.' },
    { title: 'Faydown Cloak', at: ['ss-fay'], gain: ['ss-fay'], text: 'On top of Mount Fay. The cold takes your masks, so go from one warm place to the next. The second jump opens almost everything that is left.' },
    { title: 'The three melodies', at: ['ss-boss-trobbio', 'ss-boss-cogwork-dancers'], gain: [], text: 'Vaultkeeper, Architect, Conductor. The last one is a long fight against waves, so bring a friend.', fights: [['ss-boss-trobbio', 'While he is under the floor.'], ['ss-boss-cogwork-dancers', 'When a part ends and they are wound up again.']], go: ['All three, step by step', '/hollow-knight/tools/songs'] },
    { title: 'The Cradle', at: ['ss-boss-lace-2'], gain: [], text: 'Lace again, at full speed, then the last fight of Act 2 right above her. That one is enough for the achievement.', fights: [['ss-boss-lace-2', 'During the first circle of cuts, well away from it.']] },
  ],
};
/** What costs a run and what doesn't: [picture, what, how]. */
export const RULES: Record<Which, readonly (readonly [art: string, name: string, text: string])[]> = {
  hk: [
    ['item-mask-shard', 'Health before bosses', 'Fetch what lies within reach at each step below, then fight.'], ['dream-nail', 'Dreams don’t kill', 'When you lose inside a dream you wake up. Warrior Dreams are safe, and so are the fights in Godhome.'], ['charm-7', 'Spikes take one mask', 'So does acid. Heal before every jump over them.'],
    ['boss-zote', 'Leave the Colosseum', 'It is no dream, so losing there ends your save. No ending asks for it.'], ['item-rancid-egg', 'No shade, no second try', 'Nothing of you stays behind. So never save up geo you could turn into health.'], ['charm-2', 'Know where the bench is', 'Unlock the bench first, then look for the boss.'],
  ],
  ss: [
    ['item-ss-mask-shard', 'Health before the Citadel', 'Fetch what lies within reach in Act 1 before you climb.'], ['ss-tool-fractured-mask', 'Wear the Fractured Mask', 'It takes the last hit for you once. A bench mends it.'], ['item-ss-map', 'Some benches bite', 'The one in Hunter’s March is a trap. Our map tells you which.'],
    ['crest-reaper', 'Pick your crest early', 'And stay with it. A new one means learning to heal and to strike down again.'], ['ss-silkspear', 'Keep nine silk', 'A Bind gives you three masks, but only with a full nine. Don’t spend the last of it on a skill.'], ['item-ss-shell-shard', 'A tool for this mode only', 'Shell Satchel lies in Wormways. You can’t get it in a normal game.'],
  ],
};
