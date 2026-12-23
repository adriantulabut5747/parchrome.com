import type { Clip, Guide, Place } from './types';

const stun = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'Q', to, from, text });
const salvo = (at: number, to: Place, text: string): Clip => ({ at, key: 'E', to, text });
const ult = (at: number, to: Place, text: string): Clip => ({ at, key: 'X', to, text });
const seen = undefined; // the clip doesn't show clearly where to stand

export const tejo: Guide = {
  quick: [
    ['Find someone first, then fire.', 'Your missiles only hurt people who are really there. Ask your team where.'],
    ['Guided Salvo (E) needs no lineup.', 'Press E, click one or two spots on the map, and the missiles fly there.'],
    ["Hit someone who can't leave.", 'Planting, defusing or stunned. Three hits kill, even with full armor.'],
    ['Special Delivery (Q) stuns through walls.', 'Throw it at a corner, then your team goes in.'],
    ['Buy in this order: second missile, stun, drone.', 'That is 150, 200, then 400 credits.'],
    ['Keep a missile for the spike.', 'Once it is planted, click the spike when you hear the defuse.'],
  ],
  kit: [
    { key: 'E', stats: 'First one free, then 150 · 2 missiles · up to 45 meters',
      yes: ['Click where a teammate just saw someone.', 'Each spot is hit three times, up to 65 damage a hit.', 'Spike planted: click the spike when you hear the defuse.', 'Clear Cypher and Killjoy traps before you walk in.'],
      no: ['Fire at an empty site and hope.', 'Expect both back. What you shoot is gone for this round.'] },
    { key: 'Q', stats: '200 credits · 1 use · stuns 2.5 sec, through walls',
      yes: ['Throw it at the corner that worries you, then go in.', 'Right-click makes it bounce once, around a corner.', 'Stun first, missile right after. They can\'t run out.', 'On defense, throw it in the doorway as they rush.'],
      no: ['Throw it next to your own team.', 'Throw it with nobody ready to go in.'] },
    { key: 'X', stats: '9 points · 32 meters long, 12 wide · 60 damage a hit',
      yes: ['Click a start and an end on the map. It rolls from one to the other.', 'Best on a full doorway or on the spike.', 'It takes about 3 seconds, so stun them first.', 'Nobody dies? They still had to run. Go in behind it.'],
      no: ['Roll it over your own team.', 'Use it on one player who can walk away.'] },
    { key: 'C', stats: '400 credits · 1 drone · flies about 6 sec',
      yes: ['Hide first. You stand still while you fly it.', 'Its pulse shows them and turns their abilities off for 8 seconds.', 'Found someone? Missile on that spot.', 'Your team walks right behind it.'],
      no: ['Buy it before missile, stun, rifle and armor.', 'Fly it while your team is still far away.'] },
  ],
  plan: {
    A: [
      ['Buy', ['Rifle and armor first, then the second missile, then the stun.', 'The drone is last. The full kit is 750 credits.', 'Saving? One missile is still free, so you still matter.']],
      ['First 20 seconds', ['Stay behind your duelist.', 'Ask one thing: "Where are we going?"', 'Get within 45 meters of that site.', "Don't fire yet. Wait until someone sees an enemy."]],
      ['Going in', ['Stun the corner they hide in. Say "stun out".', 'Missile on a spot they like, so they have to leave it.', 'Walk in second or third.', 'Drone in hand? Fly it first and call what you see.']],
      ['Spike is down', ['Leave the site and stay within 45 meters.', 'Hear the defuse? Click the spike. No lineup needed.', 'They try again? Second missile, or the ult.', "Don't peek. Time is on your side."]],
    ],
    D: [
      ['Buy', ['Rifle and armor first, then the second missile, then the stun.', 'The drone is good for taking a site back.', 'Saving? One missile is still free, so you still matter.']],
      ['First 20 seconds', ['Stand behind cover, close to the middle of the map.', 'From there your missiles reach more places.', 'Hear a rush? Stun the doorway.', 'Keep both missiles until someone is seen.']],
      ['They are coming', ['Missile the doorway they are stuck in.', 'Smoke in the door? They wait behind it. Click there.', 'Call how many, then fall back.', 'Planting? Click the plant spot.']],
      ['Taking the site back', ['Wait for everyone. Never go one by one.', 'Drone or stun first, then all go at once.', 'Missiles on the corners they hold from.', 'Careful: no missile on the spike while a teammate defuses.']],
    ],
  },
  learn: ['Throws and ults to learn', 'Clips to learn'],
  clips: {
    haven: {
      A: [stun(342, 'a-site', seen, 'Stun A site before you go in'), stun(393, 'c-site', seen, 'Stun C site before you go in'), stun(58, 'a-site', 'a-long', 'Spike on A: stop the defuse'), stun(128, 'b-site', 'mid-window', 'Spike on B: stop the defuse'), stun(293, 'c-site', 'c-long', 'Spike on C: stop the defuse')],
      D: [stun(103, 'mid-courtyard', 'b-back', 'Stop a push on B'), stun(218, 'c-long', 'c-cubby', 'Stop a push on C Long'), ult(323, 'a-long', 'Ult on A Long'), ult(362, 'a-sewer', 'Ult on A Sewer'), ult(377, 'c-long', 'Ult on C Long')],
    },
    bind: {
      A: [stun(178, 'a-site', seen, 'Stun A site before you go in'), stun(228, 'b-site', seen, 'Stun B site before you go in'), stun(146, 'a-bath', seen, 'Stun Showers'), stun(193, 'b-window', seen, 'Stun Hookah'), salvo(131, 'a-site', 'Missiles: break the traps on A')],
      D: [ult(173, 'a-bath', 'Ult on Showers')],
    },
    abyss: {
      A: [stun(63, 'a-site', seen, 'Stun A site before you go in'), stun(133, 'b-site', seen, 'Stun B site before you go in'), stun(32, 'a-main', seen, 'Stun A Main'), salvo(151, 'a-site', 'Missiles: break the traps on A'), salvo(161, 'b-site', 'Missiles: break the traps on B')],
      D: [ult(17, 'b-site', 'Taking B back with the ult')],
    },
    lotus: {
      A: [stun(437, 'b-site', seen, 'Stun B site before you go in'), stun(493, 'c-site', seen, 'Stun C site before you go in'), stun(453, 'c-mound', seen, 'Stun C Mound')],
      D: [ult(407, 'a-tree', 'Ult on A Tree')],
    },
    corrode: {
      A: [stun(0, 'b-site', seen, 'Stun B site before you go in')],
      D: [ult(254, 'a-yard', 'Ult on A Yard'), ult(292, 'b-main', 'Ult on B Main')],
    },
    sunset: {
      A: [],
      D: [ult(494, 'a-elbow', 'Ult on A Elbow'), ult(509, 'b-main', 'Ult on B Main')],
    },
    ascent: {
      A: [salvo(171, 'a-site', 'Missiles: break the traps on A'), salvo(183, 'b-site', 'Missiles: break the traps on B')],
      D: [ult(97, 'a-main', 'Ult on A Main'), ult(142, 'b-main', 'Ult on B Main')],
    },
    breeze: {
      A: [],
      D: [ult(207, 'a-shop', 'Ult on A Main')],
    },
    fracture: {
      A: [stun(273, 'a-site', seen, 'Stun A site before you go in'), stun(313, 'b-site', seen, 'Stun B site before you go in'), stun(240, 'a-main', seen, 'Stun A Main'), stun(283, 'b-main', seen, 'Stun B Main')],
      D: [],
    },
    icebox: {
      A: [salvo(193, 'a-site', 'Missiles: break the traps on A'), salvo(203, 'b-site', 'Missiles: break the traps on B')],
      D: [],
    },
    pearl: {
      A: [stun(528, 'a-site', seen, 'Stun A site before you go in'), stun(543, 'b-site', seen, 'Stun B site before you go in'), stun(513, 'a-site', seen, 'Stun the back of A')],
      D: [ult(443, [9, 52], 'Ult on B Main')],
    },
    split: {
      A: [stun(598, 'a-site', seen, 'Stun A site before you go in'), stun(653, 'b-site', seen, 'Stun B site before you go in'), stun(618, 'mid-vent', seen, 'Stun Vents')],
      D: [ult(468, 'b-garage', 'Ult on B Main'), ult(484, 'mid-vent', 'Ult on Vents')],
    },
  },
  mind: [
    ['No spot, no missile.', 'If nobody can say where they are, keep it.'],
    ['Moving them is enough.', 'They ran from your missile? Your duelist is waiting.'],
    ['Stun, then missile.', 'One holds them, the other hurts them. Use them as a pair.'],
    ['Play from the middle.', '45 meters reaches two sites on many maps.'],
    ['Nothing comes back.', 'You have two missiles for the whole round. Count them.'],
    ['After the plant you are the boss.', 'Hide far away and click the spike.'],
  ],
  mistakes: [
    ['Firing both missiles as the round starts', 'Wait until someone is seen'],
    ['Opening the map in the open', 'Step behind a wall first'],
    ['Buying the drone and playing with a pistol', 'Rifle, armor, missile, stun, then drone'],
    ['Clicking the spike while a teammate defuses', 'Look at the map, then click'],
    ['Stunning after your team went in', 'Stun first, then they go'],
    ['Ulting an empty site', 'Doorway full of people, or the spike'],
  ],
  team: [
    ['Scouts:', 'Sova, Fade, Cypher. They show the spot, you click it.'],
    ['Stuns and holds:', "Breach, Gekko, Deadlock. Someone stuck can't leave your missiles."],
    ['Fast duelists:', 'Raze, Jett, Neon. They catch everyone who runs from it.'],
    ['Smokes:', 'Block the door they want to run out of, then fire.'],
  ],
  say: ['Where did you see them?', 'Missile on the corner', 'Stun out, go', 'Two missiles left', 'Drone in, follow it', 'Ult on main, stay out', 'Missile on the spike'],
  jett: {
    quick: "Match is loading, so be quick. You click a map, things blow up. Even you can do this one. Six rules.",
    keys: "Buy screen's open? Missile, stun, then the shiny drone if you're rich. Read the ticks, skip the crosses.",
    round: "Pick your side and follow along. You chase them out, I catch them on the way. Teamwork, sort of.",
    clips: "Pick your map, tap a number, and a YouTube clip shows you where it lands. The missiles need no practice. The stuns do.",
    mind: "You make them run, I make them stop. That's the deal. Aim at them, not at me.",
  },
};
