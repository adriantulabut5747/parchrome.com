import type { Clip, Guide, Place } from './types';

const haunt = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'E', to, from, text });
const seize = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'Q', to, from, text });
const seen = undefined; // the clip doesn't show clearly where to stand

export const fade: Guide = {
  quick: [
    ['You find them, others go in.', 'Throw Haunt, say what it shows, then walk in second or third.'],
    ['Haunt (E) is free. Use it every round.', 'It comes back after 50 seconds, so most rounds give you two.'],
    ['Land it behind a box or up high.', 'It has to see them, but one bullet breaks it.'],
    ['Send a Prowler (C) down the trail.', 'Everyone Haunt sees leaves a trail. The Prowler runs along it and makes them almost blind.'],
    ['Say how many and where, right away.', '"Two on site, one back." That call is your best weapon.'],
    ['Keep one Prowler for the spike.', 'Send it at the spike when you hear the defuse, then peek.'],
  ],
  kit: [
    { key: 'E', stats: 'Free · 1 use · sees 30 meters · back after 50 sec',
      yes: ['Press E again in the air to drop it earlier.', 'Peek the moment it lands, while they are busy shooting it.', 'Trails last 12 seconds. Follow them or send a Prowler.', 'They broke it? Someone is close. Say that too.'],
      no: ['Drop it in the open, right in front of them.', 'Throw it with nobody ready to use it.'] },
    { key: 'C', stats: '250 credits each · 2 Prowlers · almost blind for 2.75 sec',
      yes: ['Aim at a trail and it runs to that player by itself.', 'No trail? Hold the button and steer it around the corner.', 'Walk right behind it and shoot whoever it bites.', 'It costs less than a teammate. Send it into the dark corner first.'],
      no: ['Send both at the same corner.', 'Send it far ahead of your team.'] },
    { key: 'Q', stats: '200 credits · 1 use · holds them about 4.5 sec · takes 75 health for a while',
      yes: ['Throw it at a corner where someone sits, then shoot them.', "They can't leave, so a grenade or fire hits them for sure.", 'On defense, throw it in the doorway as they rush.', 'Press Q again in the air to drop it earlier.'],
      no: ['Throw it when nobody can shoot them.', 'Expect a kill. It never kills by itself.'] },
    { key: 'X', stats: '8 points · 40 meters long, 20 wide · lasts 8 sec · through walls',
      yes: ['Use it right before your team goes in.', 'Everyone it hits gets a trail. Send a Prowler too.', "They can't hear you and they are weak, so go fast.", 'Best for taking a site back.'],
      no: ['Ult and then wait. It is over in 8 seconds.', 'Count on it for a kill. You still have to shoot.'] },
  ],
  plan: {
    A: [
      ['Buy', ['Rifle and armor first, then Prowlers, then Seize.', 'The full kit is 700 credits.', 'Saving? Haunt is still free, so you still matter.']],
      ['First 20 seconds', ['Stay behind your duelist.', 'Ask one thing: "Where are we going?"', 'Get to your Haunt spot for that site and wait.', 'One Prowler can clear a hallway for your team.']],
      ['Going in', ['Say "Haunt in three", then throw it when everyone is at the door.', 'Call how many and where.', 'Prowler down the closest trail, and walk behind it.', 'Haunt not ready? Seize the corner that worries you.']],
      ['Spike is down', ['Leave the site and hide.', 'Haunt again when they come in. It should be back.', 'Hear the defuse? Prowler or Seize on the spike, then peek.', 'Ult ready? This is a great moment for it.']],
    ],
    D: [
      ['Buy', ['Rifle and armor first, then Prowlers, then Seize.', 'Seize is good here: it stops a rush in a doorway.', 'Saving? Haunt is still free, so you still matter.']],
      ['First 20 seconds', ['Throw Haunt into the main way in.', 'Nobody there? Say "A main clear". That helps too.', 'Go back behind cover. Your job was to look, not to push.', 'They broke it? Someone is there. Say it.']],
      ['They are coming', ['Seize the doorway as they run through it.', 'Prowler down a trail, then peek with a teammate.', 'Too many? Call how many and fall back.', 'Keep one Prowler for taking the site back.']],
      ['Taking the site back', ['Wait for everyone. Never go one by one.', 'Ult or Haunt first, then everyone goes together.', 'Send your last Prowler at the closest trail.', 'One goes on the spike, the rest watch.']],
    ],
  },
  learn: ['Haunts to learn first', 'Haunts to learn'],
  clips: {
    summit: {
      A: [haunt(35, 'a-site', seen, 'See A site before you walk in'), haunt(227, 'b-site', seen, 'See B site before you walk in'), haunt(256, 'mid-fountain', 'mid-tiles', 'Who is in mid?'), haunt(54, 'a-site', seen, 'See A site when A Main is smoked'), haunt(242, 'b-site', seen, 'Spike on B: who is on it?')],
      D: [haunt(344, 'a-main', seen, 'Is anyone coming A?'), haunt(433, 'b-main', seen, 'Is anyone coming B?'), haunt(562, 'mid-bottom', 'a-link', 'Is anyone coming mid?'), haunt(388, 'a-site', seen, 'Taking A back'), haunt(479, 'b-site', seen, 'Taking B back')],
    },
    corrode: {
      A: [haunt(45, 'a-yard', seen, 'See A Yard before you walk in'), haunt(128, 'b-site', seen, 'See B site before you walk in'), haunt(256, 'mid-top', 'mid-bottom', 'Who is in mid?'), seize(147, 'b-main', seen, 'Trap someone in B Main'), haunt(190, 'b-site', seen, 'Spike on B: who is on it?')],
      D: [haunt(329, [59, 20], 'a-site', 'Is anyone coming A?'), haunt(431, 'b-main', 'b-site', 'Is anyone coming B?'), haunt(506, 'mid-top', 'mid-window', 'Is anyone coming mid?'), haunt(450, 'b-site', seen, 'Taking B back'), seize(371, 'a-elbow', seen, 'Trap someone in A Elbow')],
    },
    abyss: {
      A: [haunt(132, 'a-site', seen, 'See A site before you walk in'), haunt(185, 'b-site', seen, 'See B site before you walk in'), haunt(238, 'mid-bottom', seen, 'Who is in mid?')],
      D: [haunt(3, 'a-site', seen, 'Holding A: who is there?'), haunt(55, 'b-site', seen, 'Holding B: who is there?'), haunt(115, 'mid-bottom', seen, 'Is anyone coming mid?'), haunt(39, 'a-site', seen, 'Holding A, another spot'), haunt(94, 'b-site', seen, 'Holding B, another spot')],
    },
    bind: {
      A: [haunt(7, 'a-site', seen, 'See A site before you walk in'), haunt(191, 'b-site', seen, 'See B site before you walk in'), haunt(214, 'b-site', 'b-long', 'See B site from B Long'), seize(148, 'b-window', seen, 'Trap someone in Hookah'), haunt(108, 'a-site', seen, 'Spike on A: who is on it?')],
      D: [haunt(318, 'a-short', seen, 'Is anyone in A Short?'), haunt(466, 'b-site', 'b-hall', 'See B site from Hall'), seize(341, 'a-short', seen, 'Trap someone in A Short'), haunt(404, 'a-site', 'defender-spawn', 'Taking A back'), haunt(501, 'b-site', 'defender-spawn', 'Help B from spawn')],
    },
    haven: {
      A: [haunt(32, 'a-site', seen, 'See A site before you walk in'), haunt(120, 'b-site', seen, 'See B site before you walk in'), haunt(168, 'c-site', seen, 'See C site before you walk in'), haunt(144, 'mid-window', seen, 'Who is in mid?'), haunt(74, 'a-site', seen, 'Spike on A: who is on it?')],
      D: [haunt(246, 'a-garden', seen, 'Is anyone in A Garden?'), haunt(393, 'c-long', seen, 'Is anyone coming C?'), haunt(369, 'mid-courtyard', seen, 'Is anyone coming mid?'), haunt(273, 'a-site', seen, 'Taking A back'), haunt(418, 'c-site', seen, 'Taking C back')],
    },
    lotus: {
      A: [haunt(351, 'a-site', seen, 'See A site before you walk in'), haunt(472, 'c-main', seen, 'Who is in C Long?'), haunt(329, 'a-main', seen, 'Is anyone in A Main?'), haunt(374, 'a-tree', seen, 'Is anyone in A Tree?')],
      D: [haunt(41, 'a-main', seen, 'Is anyone coming A?'), haunt(308, 'c-main', seen, 'Is anyone coming C?'), haunt(118, 'b-site', seen, 'Help or take back B'), haunt(64, 'a-site', seen, 'Taking A back'), haunt(178, 'c-site', seen, 'Taking C back')],
    },
    sunset: {
      A: [haunt(28, 'a-site', seen, 'See A site before you walk in'), haunt(7, 'a-elbow', seen, 'Is anyone in A Elbow?'), haunt(92, 'mid-courtyard', seen, 'Who is in mid?'), seize(50, 'a-site', seen, 'Trap someone by the generator')],
      D: [haunt(117, 'a-main', seen, 'Is anyone coming A?'), haunt(289, 'b-site', seen, 'Holding B: who is there?'), haunt(246, 'mid-courtyard', seen, 'Is anyone coming mid?'), haunt(155, 'a-site', seen, 'Taking A back'), haunt(335, 'b-site', 'b-market', 'Taking B back')],
    },
    ascent: {
      A: [haunt(72, 'a-site', seen, 'See A site before you walk in'), haunt(239, 'b-site', seen, 'See B site before you walk in'), haunt(258, 'mid-courtyard', seen, 'Who is in mid?'), haunt(125, 'a-main', seen, 'Is anyone in A Main?'), haunt(142, 'a-rafters', seen, 'Spike on A: who is in Heaven?')],
      D: [haunt(317, 'a-main', seen, 'Is anyone coming A?'), haunt(458, 'b-lobby', seen, 'Is anyone coming B?'), haunt(620, 'mid-courtyard', 'mid-market', 'Is anyone coming mid?'), haunt(390, 'a-site', seen, 'Taking A back'), haunt(520, 'b-site', seen, 'Taking B back')],
    },
    breeze: { // the video itself says attacker or defender, here and on Split
      A: [haunt(31, 'a-site', seen, 'See A site before you walk in'), haunt(59, 'b-site', seen, 'See B site before you walk in'), haunt(89, 'mid-pillar', seen, 'Who is in mid?'), seize(3, 'b-site', seen, 'Trap someone on B')],
      D: [haunt(230, 'a-site', seen, 'Holding A: who is there?'), haunt(431, 'b-site', seen, 'Holding B: who is there?'), haunt(401, 'mid-pillar', seen, 'Is anyone coming mid?'), seize(205, 'a-site', seen, 'Trap someone on A')],
    },
    fracture: {
      A: [haunt(97, 'a-site', 'a-dish', 'See A site before you walk in'), haunt(141, 'b-site', 'b-main', 'See B site before you walk in'), haunt(50, 'a-dish', seen, 'Is anyone in Dish?'), haunt(165, 'b-arcade', seen, 'Is anyone in Arcade?')],
      D: [haunt(242, 'a-main', seen, 'Is anyone coming A?'), haunt(384, 'b-main', seen, 'Is anyone coming B?'), haunt(404, 'b-bench', 'b-tower', 'Is anyone in Bench?'), haunt(336, 'a-site', seen, 'Taking A back'), haunt(423, 'b-site', 'b-generator', 'Taking B back')],
    },
    pearl: {
      A: [haunt(418, 'a-site', seen, 'See A site before you walk in'), haunt(521, 'b-site', [9, 52], 'See B site before you walk in'), haunt(342, [91, 54], seen, 'Is anyone in A Main?'), seize(397, [91, 54], seen, 'Trap someone in A Main'), haunt(438, 'a-site', seen, 'Spike on A: who is on it?')],
      D: [haunt(7, [91, 54], seen, 'Is anyone coming A?'), haunt(251, [9, 52], seen, 'Is anyone coming B?'), haunt(194, [54, 56], seen, 'Is anyone coming mid?'), haunt(129, 'a-site', seen, 'Taking A back'), haunt(271, 'b-site', seen, 'Taking B back')],
    },
    split: {
      A: [haunt(112, 'a-site', seen, 'See A site before you walk in'), haunt(178, 'b-site', seen, 'See B site before you walk in'), haunt(20, 'a-ramps', seen, 'Is anyone on A Ramps?'), haunt(91, 'mid-mail', seen, 'Who is in mid?'), seize(3, 'a-site', seen, 'Trap someone on A')],
      D: [haunt(290, 'a-main', seen, 'Is anyone coming A?'), haunt(423, 'b-garage', seen, 'Is anyone coming B?'), haunt(445, 'mid-bottom', seen, 'Is anyone coming mid?'), seize(237, 'b-garage', seen, 'Trap someone in B Main'), haunt(488, 'a-site', seen, 'Taking A back')],
    },
  },
  mind: [
    ['Their kill is your kill.', 'If a teammate shoots someone your Haunt showed, you did your job.'],
    ['Haunt starts it, Prowler finishes it.', 'Trail first, then the Prowler runs down it. Use them as a pair.'],
    ['You have no flash.', 'Ask for one: Haunt, flash, go.'],
    ['Stay alive.', 'A living Fade gives a new Haunt every 50 seconds. A dead one gives none.'],
    ["Don't be a habit.", 'The same Haunt at the same time gets shot every round.'],
    ['One Haunt per site is enough.', 'Learn the easy one first, more later.'],
  ],
  mistakes: [
    ['Dropping Haunt in the open', 'Behind a box, or up high'],
    ['Taking 20 seconds to line up while your team is fighting', 'Throw it past the corner now'],
    ['Watching the Prowler from far away', 'Walk right behind it'],
    ['Throwing Haunt, Seize and both Prowlers at once', 'Haunt, then one Prowler'],
    ['Entering first because you know where they are', 'Tell the duelist, then follow'],
    ['Ulting before your team is ready', 'Everyone at the door first, then ult'],
  ],
  team: [
    ['Fast duelists:', 'Jett, Raze, Neon. Count your Haunt down so they go as it lands.'],
    ['Flashes:', 'Breach, Skye, KAY/O. You have none, so ask: Haunt, flash, go.'],
    ['Grenades and fire:', "Raze, Brimstone, KAY/O. Seize holds them, so they can't run from it."],
    ['Shooting through walls:', 'Haunt shows them behind a thin wall? Shoot the wall.'],
  ],
  say: ['Haunt in three, two, one', 'Two A site, one back', 'Haunt broken, someone is close', 'Prowler out, follow it', 'One is stuck, shoot', 'B main clear', 'Haunt back in ten'],
  jett: {
    quick: "Match is loading, so be quick. She's creepy, but she finds people. Learn these six and I'll go wherever you point.",
    keys: "Buy screen's open? Two Prowlers, then the rest. Read the ticks, skip the crosses.",
    round: "Pick your side and follow along. You scare them, you tell me where, I do the fun part.",
    clips: "Pick your map, tap a number, and a YouTube clip shows you the throw. One per site is plenty. No nightmares, promise.",
    mind: "You see them, I drop them. That's the deal. Keep the cat thing away from me, though.",
  },
};
