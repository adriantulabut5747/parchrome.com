// Every ability of both games in the order you get them: what it does, why you want it, the way there and its part of a video.
// Our own words, checked on Dec 31, 2026 against POWER_SOURCES and what the videos show. `needs` stands where it says more than the pin on the map does.
import type { Source } from '~/sections/aaa';
import type { Which } from './data';

export const MAKERS = {
  pargoat: { name: 'Pargoat', at: 'Pargoat' }, concon: { name: 'ConCon', at: 'ConCon' }, gamerpillar: { name: 'Gamerpillar', at: 'thegamerpillar' }, infection: { name: 'Gaming Infection', at: 'GamingInfectionOfficial' },
} as const;
export interface Power {
  /** The pin on the map. */ id: string; kind: 'Ability' | 'Spell' | 'Nail art' | 'Silk skill' | 'Key item' | 'Boss' | 'Dreamer' | 'Story' | 'Wish'; /** A step of the story that is no ability (story.ts): its pin, name and picture where they aren't its own, and the page that goes deeper. */ pin?: string; name?: string; art?: string; link?: readonly [label: string, href: string];
  does: string; why: string; way: readonly string[]; needs?: string; easier?: string;
  /** Without one, the card shows the place on the map. */ clip?: { video: string; at: number; end: number; by: keyof typeof MAKERS };
}
const clip = (video: string, at: number, end: number, by: keyof typeof MAKERS = 'pargoat') => ({ video, at, end, by });
const SKILL = 'Put it in the white slot of your crest at a bench. It costs 4 silk each time.';

export const POWERS: Record<Which, { main: readonly Power[]; extra: readonly Power[] }> = {
  hk: {
    main: [
      { id: 'spirit', kind: 'Spell', clip: clip('bQ2y7Tbn4-E', 88, 174), does: 'A ghost flies straight ahead and hits everything on its way. It costs SOUL, which you get by hitting enemies.', why: 'It is the first power you need to go on. The Elder Baldur, a big shell that blocks the way into Greenpath, dies to it.',
        way: ['From Dirtmouth, drop down the well into the Forgotten Crossroads.', 'Go to the west side of the Crossroads and enter the Ancestral Mound.', 'Talk to the Snail Shaman beside the bench. The spell is yours.'] },
      { id: 'dash', kind: 'Ability', clip: clip('IkX9senFww0', 84, 154), needs: 'Vengeful Spirit', does: 'You dash forward, on the ground or in the air.', why: 'You cross gaps that are too wide for a jump, and you get away from attacks much faster.',
        way: ['Start at the toll bench in Greenpath.', 'Go up one room, then left two rooms.', 'Beat Hornet. The cloak lies on the body in her arena.'] },
      { id: 'claw', kind: 'Ability', clip: clip('XuBFYdXf1Bo', 652, 791), needs: 'Mothwing Cloak', does: 'You hold on to walls and jump off them, so you can climb.', why: 'It opens more of the map than any other ability. Go back to old areas after this one, you can reach a lot more now.',
        way: ['Go down through the Fungal Wastes to the Mantis Village.', 'You can walk past the Mantis Lords. You don’t have to fight them now.', 'From the bench by Bretta, go left one room. The claw is there.'] },
      { id: 'dive', kind: 'Spell', clip: clip('GfYJrs_EWTg', 14, 210), needs: 'Mantis Claw', does: 'You slam into the ground and hit everything around you. For a short moment nothing can hurt you.', why: 'It breaks weak floors. That gets you out of the Soul Sanctum, and it is one of the ways into Crystal Peak.',
        way: ['Start at the toll bench in the City of Tears.', 'Go down one room, then right one room. That is the Soul Sanctum.', 'Go up two rooms, then left one room.', 'Beat the Soul Master to get the spell.'] },
      { id: 'heart', kind: 'Ability', clip: clip('YZgiWiwrZpg', 101, 224), needs: 'Mantis Claw; Desolate Dive or Lumafly Lantern', does: 'Hold the button, let go, and you fly in a straight line until you hit something or stop.', why: 'You cross very long gaps, spikes and lakes that no jump gets you over.',
        way: ['Start at the Crystal Guardian’s bench in Crystal Peak.', 'Go left one room, then up one room.', 'Go right two rooms. The heart is inside an old mining machine.'] },
      { id: 'dream-nail', kind: 'Ability', clip: clip('Kgy2OSyoPQ0', 14, 171), needs: 'Mantis Claw', does: 'You read minds and step into dreams.', why: 'You need it to finish the game. It takes you into the minds of the three Dreamers, who keep the last door shut. It also starts the dream bosses.',
        way: ['Start at the stag station in the Resting Grounds.', 'Go left two rooms, to the memorial of the Dreamers.', 'Look at the memorial. You fall into a dream.', 'Follow the dream to its end to get the Dream Nail.'] },
      { id: 'wings', kind: 'Ability', clip: clip('YvSl0maW2f0', 14, 183), needs: 'Mantis Claw', easier: 'Crystal Heart', does: 'You jump a second time in the air.', why: 'You reach high ledges with no wall beside them. Many mask shards and charms become easy to fetch.',
        way: ['Start at the toll bench in the Ancient Basin.', 'Go left one room, down one room, up one room, then left one room.', 'Beat the Broken Vessel. The wings are just past it.', 'After this, enemies in the Forgotten Crossroads become stronger.'] },
      { id: 'isma', kind: 'Ability', clip: clip('jEx1JSuj0GI', 9, 198), needs: 'Mantis Claw; Crystal Heart; Simple Key or Tram Pass', does: 'You swim in acid without getting hurt.', why: 'It opens the acid ways, like the short way into the Queen’s Gardens. You can finish the game without it.',
        way: ['Start at the bench in the Royal Waterways, under the City of Tears.', 'Go up one room, then right.', 'Beat the Dung Defender on the way.', 'Keep going right and cross the acid with the Crystal Heart, into Isma’s Grove.'] },
      { id: 'shade', kind: 'Ability', clip: clip('Q9C4UenC0pY', 16, 240), needs: 'King’s Brand; Mantis Claw', easier: 'Crystal Heart', does: 'Your dash goes through enemies and their attacks. It needs 1.5 seconds before it works again.', why: 'You dodge attacks you could only run from before, and you pass the black gates. Spikes and acid still hurt.',
        way: ['Start at the toll bench in the Ancient Basin.', 'Go right one room, then down one room, into the Abyss.', 'Light the lighthouse first. It keeps the dark sea calm.', 'Cross the sea to the far right and stand in the bowl.'] },
    ],
    extra: [
      { id: 'cyclone', kind: 'Nail art', clip: clip('hedeof99fjI', 12, 107), needs: 'Vengeful Spirit', does: 'You spin and hit on both sides. Hold attack until it is charged, then let go while you hold up or down. Keep tapping attack to spin longer.', why: 'It hits many times in a row, which is great against big or slow enemies.',
        way: ['Go to the Howling Cliffs, above Greenpath.', 'Find the hut of Nailmaster Mato.', 'Talk to him. He teaches you for free.'] },
      { id: 'wraiths', kind: 'Spell', clip: clip('tLZ2cjniLOY', 18, 182), needs: 'Mantis Claw', does: 'A scream that hits everything above you, up to three times.', why: 'It is your best answer to enemies and bosses that fly over your head.',
        way: ['Start at the bench in the Stone Sanctuary.', 'Go left one room, then down one room, into Fog Canyon.', 'Go left two rooms and through the door of the Overgrown Mound.', 'Follow the mound to its end to get the spell.'] },
      { id: 'great-slash', kind: 'Nail art', clip: clip('hedeof99fjI', 233, 340), needs: 'Mantis Claw; Mothwing Cloak', does: 'One wide, heavy cut in front of you. Hold attack until it is charged, then let go while you stand still.', why: 'It does 2.5 times the damage of a normal hit, so one opening counts for more.',
        way: ['Start at the toll bench in Greenpath.', 'Go down one room, then left two rooms, to Sheo’s hut.', 'Go through the door and talk to Nailmaster Sheo. He teaches you for free.'] },
      { id: 'soul', kind: 'Spell', clip: clip('vLT5x5NbNlc', 49, 159), needs: 'Mantis Claw; Elegant Key', does: 'A stronger Vengeful Spirit. The ghost is bigger and does more damage.', why: 'Every spell you shoot forward gets better at no extra cost.',
        way: ['Bring Sly in Dirtmouth the Shopkeeper’s Key, then buy the Elegant Key from him.', 'Start at the toll bench in the City of Tears.', 'Go down one room, right one room, then up one room.', 'Go left two rooms, through the locked door, and beat the Soul Warrior.'] },
      { id: 'dark', kind: 'Spell', clip: clip('oqiuucL-oa8', 10, 172), needs: 'Mantis Claw; Desolate Dive; Crystal Heart; Lumafly Lantern', does: 'A stronger Desolate Dive. The slam reaches wider and does more damage.', why: 'You keep the short moment where nothing can hurt you, and now you hit much harder with it.',
        way: ['Start at the bench beside the dark room in Crystal Peak.', 'Go right three rooms.', 'Break the weak floor with Desolate Dive and enter the Crystallized Mound.', 'Follow it to the end to get the spell.'] },
      { id: 'dash-slash', kind: 'Nail art', clip: clip('hedeof99fjI', 122, 224), needs: 'Mothwing Cloak; Mantis Claw', does: 'One long cut out of a dash. Hold attack until it is charged, then let go while you dash.', why: 'You hit hard from far away and close the gap at the same time.',
        way: ['Bring 800 geo.', 'Start at the camp bench in Kingdom’s Edge and go down three rooms.', 'Enter the hut and talk to Nailmaster Oro.'] },
      { id: 'shriek', kind: 'Spell', clip: clip('y5H-p27VDi8', 18, 135), does: 'A stronger Howling Wraiths. The scream is bigger and does more damage.', why: 'It is one of the strongest attacks in the game against anything above you.',
        way: ['Start at the toll bench in the Ancient Basin.', 'Go right one room, then down one room, into the Abyss.', 'Go left one room.', 'Stand on the pedestal and use Howling Wraiths there.'] },
    ],
  },
  ss: {
    main: [
      { id: 'ss-silkspear', kind: 'Silk skill', clip: clip('KsCiJ0P26IM', 3, 42, 'gamerpillar'), does: `You throw your needle straight ahead on a thread. ${SKILL}`, why: 'It cuts the walls of silk that block your way. Behind one is the Bell Beast, who carries you between stations once you beat her.',
        way: ['Start at the bench in the Moss Druid’s home.', 'Go left one room.', 'Touch the shrine to get it.'] },
      { id: 'ss-dash', kind: 'Ability', clip: clip('I81jSbBR4nI', 11, 76), needs: 'Silkspear', does: 'You dash. Hold the button and you keep running.', why: 'A jump out of a run goes much farther, and you get away from attacks faster.',
        way: ['Start at the bench by the shaft in the Deep Docks.', 'Go right one room and leave through the top right.', 'Come back down on the left side and go left, to the shrine.'] },
      { id: 'ss-drift', kind: 'Ability', clip: clip('9VXjwNyRnJk', 14, 111, 'concon'), does: 'Hold jump in the air and you float down slowly. Warm air carries you up.', why: 'You cross wide gaps, and you rise to high places wherever hot air blows.',
        way: ['Go to the Seamstress in Far Fields and take her wish, Flexile Spines.', 'Beat the Hokers around her home until you have 25 Spine Cores.', 'Bring them back to her. She sews the cloak for you.'] },
      { id: 'ss-cling', kind: 'Ability', clip: clip('nqb7NWzzkAM', 12, 146), does: 'You hold on to walls and jump off them, so you can climb.', why: 'It opens more of the map than any other ability. Go back to old areas after this one, you can reach a lot more now.',
        way: ['Start at the bench by Sister Splinter in Shellwood. You pay for it once.', 'Beat Sister Splinter.', 'Keep going left, then come back right higher up, to the shrine.'] },
      { id: 'ss-needolin', kind: 'Ability', clip: clip('K1DJ6CyRe2w', 10, 110), does: 'You play music for as long as you hold the button. It slowly uses up your silk.', why: 'It opens the old Weaver doors, and people you play for tell you what they think. You also need it for the way up Mount Fay.',
        way: ['Go to Bellhart, the town wrapped in thread.', 'Find the bellshrine there.', 'Beat Widow. You get the Needolin right after the fight.'] },
      { id: 'ss-clawline', kind: 'Ability', clip: clip('8b_QTd3wRdw', 7, 73), does: 'You throw your needle and pull yourself to a ring or an enemy. It costs a little silk.', why: 'You fly over gaps from ring to ring. You need it for Mount Fay, where the double jump is.',
        way: ['Start at the bench in Whiteward. The White Key opens that place.', 'Go right one room, then down two rooms, into the Underworks.', 'Go left one room, right one room, then up one room.', 'Go left one room, to the shrine in the middle of the lava.'] },
      { id: 'ss-fay', kind: 'Ability', clip: clip('wpq9i-ET4xM', 8, 322), needs: 'Act 2; Swift Step; Cling Grip; Needolin; Clawline', does: 'You jump a second time in the air. The cold no longer hurts you.', why: 'You reach almost everything that is left on the map.',
        way: ['Climb Mount Fay. The cold hurts you, so stop at every lantern to warm up.', 'Rest at the last bench near the top.', 'Go right one room, to the very top.', 'Play the Needolin there to get the cloak.'] },
      { id: 'ss-soar', kind: 'Ability', clip: clip('DjYinkLUJwE', 10, 112, 'concon'), does: 'You shoot straight up, very high.', why: 'It is your way out of the Abyss, and it takes you up the highest shafts in the game.',
        way: ['Start at the last bench in the Abyss.', 'Go right two rooms, to the shrine.'] },
      { id: 'ss-everbloom', kind: 'Key item', does: 'A white flower that keeps the void away from you.', why: 'You need it for the last fight of Act 3, at the bottom of the Abyss.',
        way: ['Go to the Snail Shamans in the Ruined Chapel, in Moss Grotto, and take the wish The Old Hearts.', 'Beat Crust King Khann, Nyleth and Skarrsinger Karmelita. Each one gives you a heart.', 'Bring the three hearts back to the chapel and play through the memory.'] },
    ],
    extra: [
      { id: 'ss-thread-storm', kind: 'Silk skill', clip: clip('KsCiJ0P26IM', 138, 215, 'gamerpillar'), needs: 'Swift Step; Drifter’s Cloak', does: `Silk whirls around you and hits on all sides. ${SKILL}`, why: 'It helps most when small enemies come at you from every side.',
        way: ['Start at the bench by Shakra in Greymoor.', 'Go right two rooms, then up one room, high above Craw Lake.', 'Bounce up on the balloons and keep away from the thorns.'] },
      { id: 'ss-strike', kind: 'Ability', clip: clip('Ak7VPaQ-tMA', 9, 128), needs: 'Cling Grip', does: 'Hold attack until it is charged, then let go for one strong hit. Each crest does it in its own way.', why: 'You use a short opening for one big hit. It costs no silk.',
        way: ['Go to the Blasted Steps.', 'The Great Conchflies can block the way. Beat them.', 'Go to the home of Pinstress and talk to her. She teaches you.'] },
      { id: 'ss-cross-stitch', kind: 'Silk skill', clip: clip('KsCiJ0P26IM', 217, 340, 'gamerpillar'), needs: 'Swift Step; Cling Grip; Needolin', does: `You block a hit and strike back at once. ${SKILL}`, why: 'One well timed press turns a boss’s attack into your own.',
        way: ['Go through the Mist to the Exhaust Organ, in Bilewater.', 'Rest at the bench there.', 'Beat Phantom in the same place.'] },
      { id: 'ss-sharpdart', kind: 'Silk skill', clip: clip('KsCiJ0P26IM', 43, 136, 'gamerpillar'), does: `You shoot forward and cut through every enemy on the way. ${SKILL}`, why: 'It is an attack and a fast way out of a corner in one.',
        way: ['Start at the bench in Zylotol’s laboratory, in Wormways.', 'Go down one room, then left one room.', 'Play the Needolin at the Weaver door and touch the shrine behind it.'] },
      { id: 'ss-rune-rage', kind: 'Silk skill', clip: clip('KsCiJ0P26IM', 340, 603, 'gamerpillar'), does: `Runes blow up all around you. ${SKILL}`, why: 'It covers a wide area, so you hit even when a boss moves a lot.',
        way: ['Start at the bench on the east side of the Slab.', 'Go left one room, then right two rooms.', 'Open the door and beat the First Sinner.'] },
      { id: 'ss-sylphsong', kind: 'Ability', clip: clip('TU_04vRC51M', 33, 158, 'infection'), does: 'Your silk fills up again when you rest at a bench.', why: 'You leave every bench with full silk, ready to heal in the next fight.',
        way: ['Use Memory Lockets and collect crests until you have 32 tool slots open.', 'Go to Weavenest Atla. The Needolin opens its door in Moss Grotto.', 'From the bench there, go right two rooms, to Eva.', 'Talk to her and bind her.'] },
      { id: 'ss-pale-nails', kind: 'Silk skill', clip: clip('KsCiJ0P26IM', 603, 793, 'gamerpillar'), needs: 'Act 3; Silk Soar', does: `Three nails fly at your enemies by themselves. ${SKILL}`, why: 'You can keep dodging while the nails find their target.',
        way: ['In Act 3, go back up to the top of the Cradle.', 'Find the place where you fought the last boss of Act 2.', 'Touch the big arm that lies there.'] },
    ],
  },
};

const WIKI = 'https://hollowknight.fandom.com/wiki/';
export const POWER_SOURCES: Record<Which, Source[]> = {
  hk: [['Hollow Knight Wiki on Fandom: abilities', WIKI + 'Spells_and_Abilities_(Hollow_Knight)'], ['Hollow Knight Wiki on Fandom: Mothwing Cloak', WIKI + 'Mothwing_Cloak']],
  ss: [['GamesRadar: Silksong abilities', 'https://www.gamesradar.com/games/silksong-abilities-skills-powers'], ['Game8: all abilities', 'https://game8.co/games/Hollow-Knight-Silksong/archives/549762'], ['GamingBolt: map, wall jump and double jump', 'https://gamingbolt.com/?p=628317'], ['GamingBolt: all six silk skills', 'https://gamingbolt.com/?p=628319'], ['Nerds Chalk: Needle Strike', 'https://nerdschalk.com/silksong-needle-strike-guide-everything-you-need-to-know/'], ['Nerds Chalk: Eva', 'https://nerdschalk.com/silksong-eva-all-5-upgrade-requirements/'], ['All Things How: the Everbloom', 'https://allthings.how/silksongs-everbloom-what-it-is-how-to-get-it/']],
};
