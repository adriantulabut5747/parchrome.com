// Where to Go Next: the steps of the story in order. Most are abilities, whose words, directions and clips are the ones of the
// Abilities page (powerData.ts); the rest stand here, in our own words, from the map and the guides already on the site.
import type { Which } from './data';
import type { Power } from './powerData';

const T = '/hollow-knight/tools/';
const boss = (w: Which, id: string): readonly [string, string] => ['How to beat it', `${T}bosses?game=${w === 'hk' ? 'hollow-knight' : 'silksong'}#${id}`];
/** The parts of the story, each with its steps. An id alone is an ability of powerData.ts. */
export const STORY: Record<Which, readonly (readonly [part: string, steps: readonly (string | Power)[]])[]> = {
  hk: [
    ['The first places', [
      'spirit',
      { id: 'boss-false-knight', kind: 'Boss', link: boss('hk', 'boss-false-knight'), does: 'A slow giant in armor, and the first real boss of the game.', why: 'He drops the City Crest. It opens the big gate from the Fungal Wastes down to the City of Tears.', way: ['Start at the bench in the Ancestral Mound, where you got the spell.', 'Go left one room, then right one room.', 'Beat him, then hit the head inside the armor until it stops.'] },
      'dash', 'claw',
    ]],
    ['The heart of the kingdom', [
      'dive',
      { id: 'lantern', art: 'item-lumafly-lantern', kind: 'Key item', does: 'It lights up dark rooms, so you see the floor and the spikes.', why: 'You need it on the way to one of the three Dreamers, and it opens dark roads in Crystal Peak.', way: ['Find Sly in the village in the Forgotten Crossroads. He sits in a hut there.', 'He goes back to his shop in Dirtmouth.', 'Save up and buy the lantern from him.'] },
      'heart', 'dream-nail', 'wings', 'isma',
    ]],
    ['The three Dreamers', [
      { id: 'dreamer-herrah', art: 'herrah', kind: 'Dreamer', needs: 'Mantis Claw; Dream Nail; Lumafly Lantern', does: 'Herrah the Beast. She sleeps in Deepnest and nobody guards her.', why: 'Three Dreamers keep the door to the last boss shut. Hit all three with the Dream Nail and it opens.', way: ['Go down into Deepnest and look for the Beast’s Den.', 'The first bench there is a trap. You wake up tied, break free and go on.', 'Find her asleep, use the Dream Nail on her and hit her in the dream.'] },
      { id: 'dreamer-lurien', art: 'lurien', kind: 'Dreamer', needs: 'Mantis Claw; Monarch Wings; Dream Nail', link: boss('hk', 'boss-watcher-knights'), does: 'Lurien the Watcher. He sleeps at the top of a tower in the City of Tears.', why: 'The second of the three. The Watcher Knights stand in front of him, one of the hard fights of the game.', way: ['Start at the bench in the Watcher’s Spire.', 'Go right one room, then up three rooms.', 'Beat the Watcher Knights on the way.', 'Use the Dream Nail on him at the top.'] },
      { id: 'dreamer-monomon', art: 'monomon', kind: 'Dreamer', needs: 'Mantis Claw; Dream Nail; Isma’s Tear', link: boss('hk', 'boss-uumuu'), does: 'Monomon the Teacher. She sleeps in a tank in Fog Canyon.', why: 'The last of the three. Uumuu, a giant jellyfish, guards her.', way: ['Start at the bench in the Teacher’s Archives.', 'Go down one room and beat Uumuu.', 'Break the tank behind it and use the Dream Nail on her.'] },
    ]],
    ['The end', [
      { id: 'boss-hollow-knight', kind: 'Boss', needs: 'Dream Nail', link: boss('hk', 'boss-hollow-knight'), does: 'The last boss of the story, inside the Black Egg.', why: 'Win and you see your first ending. You can go back in afterwards, so nothing is over.', way: ['Go to the Temple of the Black Egg in the Forgotten Crossroads.', 'The door is open once all three Dreamers are gone. Rest at the bench next to it.', 'Go in and win the fight.'] },
    ]],
  ],
  ss: [
    ['Act 1', [
      'ss-silkspear',
      { id: 'ss-boss-bell-beast', kind: 'Boss', needs: 'Silkspear', link: boss('ss', 'ss-boss-bell-beast'), does: 'A big beast that jumps out of the ground, in The Marrow.', why: 'Beat her and she carries you from bellway to bellway. That is how you travel fast from now on.', way: ['Start at the bellshrine in The Marrow.', 'Go left one room.', 'Cut the threads around her with Silkspear and win the fight.'] },
      'ss-dash', 'ss-drift', 'ss-cling', 'ss-needolin',
      { id: 'act-2', pin: 'ss-boss-last-judge', name: 'Get into the Citadel', art: 'ss-boss-last-judge', kind: 'Story', needs: 'Cling Grip; Swift Step; Needolin', link: ['Where the five bells are', T + 'songs'], does: 'The Citadel is the city above everything else. Once you are inside, Act 2 begins.', why: 'Most of the game lies up there, and shops, wishes and new abilities come with it.', way: ['Ring the bell in five shrines: The Marrow, Deep Docks, Greymoor, Shellwood and Bellhart.', 'Go to the Grand Gate in the Blasted Steps and play the Needolin.', 'Beat the Last Judge behind it.', 'Too hard? There is a second way in: go through Sinner’s Road and the Mist, and beat Phantom.'] },
    ]],
    ['Act 2', [
      'ss-clawline', 'ss-fay',
      { id: 'song-three', pin: 'ss-bench-core', name: 'The Threefold Melody', art: 'song-core', kind: 'Story', needs: 'Act 2; Needolin; Clawline', link: ['All three parts, step by step', T + 'songs'], does: 'A song in three parts. Play it, and the lift to the last boss of Act 2 moves.', why: 'There is no other way up.', way: ['Get the Vaultkeeper’s Melody in the Whispering Vaults. It is the easiest one.', 'Get the Architect’s Melody at the top of the Cogwork Core.', 'Get the Conductor’s Melody in the High Halls.', 'Play the song at the great lift in the Cogwork Core.'] },
      { id: 'ss-wish-silk-soul', art: 'quest-wayfarer', kind: 'Wish', needs: 'Act 2', link: ['The way to Act 3', T + 'wishes#act-3'], does: 'A wish from the board in Songclave.', why: 'Only with this wish does the story go on after the next boss. Without it you get a short ending. You can still come back and do it later.', way: ['Finish the other wishes you have.', 'Save 25 fleas and move their caravan to Fleatopia.', 'Get your own home in Bellhart.', 'Take the wish in Songclave and finish it.'] },
      { id: 'ss-boss-silk', kind: 'Boss', needs: 'Act 2; Cling Grip', link: boss('ss', 'ss-boss-silk'), does: 'The last boss of Act 2, at the top of the Cradle.', why: 'What you do when she is down decides how it goes on. Act 3 starts here.', way: ['Take the great lift in the Cogwork Core up to the Cradle.', 'Beat Lace on the way.', 'Beat Grand Mother Silk.', 'With Silk and Soul finished, play the Needolin at the end and don’t press Bind. Then Act 3 begins.'] },
    ]],
    ['Act 3', [
      'ss-soar', 'ss-everbloom',
      { id: 'ss-boss-lost-lace', kind: 'Boss', needs: 'Act 3; Everbloom', link: boss('ss', 'ss-boss-lost-lace'), does: 'The last fight of the game, at the bottom of the Abyss.', why: 'Win and you see the real ending.', way: ['Bring the Everbloom down into the Abyss.', 'Jump into the black sea.', 'Win the fight.'] },
    ]],
  ],
};

/** Keys and extras that open something on the side: what for, in one line. In the order you can use them. */
export const SIDE_DOORS: Record<Which, readonly (readonly [id: string, text: string])[]> = {
  hk: [
    ['wraiths', 'A spell that hits everything above you. Very good against bosses that fly.'], ['simple', 'Opens one lock: the Royal Waterways, the Pleasure House, Jiji’s cave or the coffin that leads to Godhome.'], ['shop-key', 'Give it to Sly and he sells more, like the Elegant Key.'],
    ['tram', 'You can ride both trams. One of them takes you to the Hive.'], ['charm-40', 'Grimm’s troupe comes to Dirtmouth, with new fights and a charm that fights for you.'], ['elegant', 'Opens the room with Shade Soul, a stronger spell.'],
    ['dream-nail-2', 'Opens the White Palace, which you need for the better endings.'], ['love', 'Opens the Tower of Love, with The Collector and three grubs.'], ['brand', 'Opens the Abyss, where Shade Cloak lies.'], ['shade', 'You dash through enemies and black gates.'],
    ['cyclone', 'A nail art: you spin and hit on both sides.'], ['dash-slash', 'A nail art: a long cut out of a dash.'], ['great-slash', 'A nail art: one big, strong cut.'],
  ],
  ss: [
    ['ss-key-indolent', 'Opens the first cells of The Slab.'], ['ss-key-heretic', 'Opens more cells of The Slab. You need it for the First Sinner.'], ['ss-key-apostate', 'The last key of The Slab. You need it for the First Sinner too.'],
    ['ss-key-white', 'Opens the lift down to Whiteward.'], ['ss-key-surgeon', 'Opens the trapdoor in Whiteward. The Unravelled waits below.'], ['ss-key-architect', 'Opens the Chapel of the Architect, with a new crest.'],
  ],
};
/** What makes you stronger, by the kind of its pin: [kind, name, picture, what it does]. */
export const STRONGER: Record<Which, readonly (readonly [kind: string, name: string, art: string, text: string])[]> = {
  hk: [['mask', 'Mask Shards', 'item-mask-shard', 'Four of them make one more mask of health.'], ['ore', 'Pale Ore', 'item-pale-ore', 'The Nailsmith uses it to make your nail stronger.'], ['vessel', 'Vessel Fragments', 'item-vessel-fragment', 'Three of them make room for more soul, so you heal more often.'], ['notch', 'Charm Notches', 'item-charm-notch', 'Room for more charms.']],
  ss: [['mask', 'Mask Shards', 'item-ss-mask-shard', 'Four of them make one more mask of health.'], ['oil', 'Pale Oil', 'item-ss-pale-oil', 'Plinney in Bellhart uses it to make your needle stronger.'], ['spool', 'Spool Fragments', 'item-ss-spool-fragment', 'Two of them make room for more silk, so you heal more often.'], ['locket', 'Memory Lockets', 'item-ss-memory-locket', 'One more slot for a tool on your crest.']],
};
