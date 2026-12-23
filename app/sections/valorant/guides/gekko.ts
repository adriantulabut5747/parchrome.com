import type { Clip, Guide, Place } from './types';

const mosh = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'C', to, from, text });
const seen = undefined; // the clip doesn't show clearly where to stand

export const gekko: Guide = {
  quick: [
    ['Send your buddies in first, then you.', 'Dizzy blinds them, Wingman runs in, your team follows.'],
    ['Dizzy (E) is free. Use it every round.', 'It blinds everyone it can see. Turning around does not help them.'],
    ['Wingman (Q) can plant and defuse.', 'Aim at the spot and right-click. You keep your gun up while it works.'],
    ['Pick your buddies back up.', 'They leave a ball on the floor for 20 seconds. Grab it to use them again.'],
    ['But only when it is safe.', 'Picking one up takes 1.5 seconds. Look around first.'],
    ['Keep Mosh Pit (C) for the spike.', 'Once it is planted, throw it there when you hear the defuse.'],
  ],
  kit: [
    { key: 'E', stats: 'Free · 1 use · blinds about 2 sec · pick it up to use it again',
      yes: ['Throw it high over the wall, so it sees the whole site.', 'Go in as soon as it starts shooting.', 'They shot it? Someone is there. Say where.', 'Pick it up on the site and use it again after 15 seconds.'],
      no: ['Throw it with nobody ready to go in.', 'Throw it straight at them. It has only 20 health.'] },
    { key: 'Q', stats: '300 credits · 1 use · stuns 2.5 sec · pick it up to use it again',
      yes: ['Right-click on the site to plant. You need to carry the spike.', 'Right-click on the spike to defuse, while you guard it.', 'Send it down a hallway to see if someone is there.', 'Dizzy first, so nobody can shoot it.'],
      no: ['Let it defuse with nobody watching.', 'Send it far ahead of your team.'] },
    { key: 'C', stats: '250 credits · 1 use · goes off after 3 sec · up to 150 damage',
      yes: ['Spike planted: throw it there when you hear the defuse.', 'Push someone out of a corner. They have 3 seconds to leave.', 'On defense, throw it where they plant.', 'Best on someone who is stuck or stunned.'],
      no: ['Stand in it. It hurts you too.', "Look for a ball after it. This one doesn't come back."] },
    { key: 'X', stats: '8 points · you drive Thrash 6 sec · holds them 6 sec',
      yes: ['Drive it into the site, then leap next to them.', 'Whoever it catches is stuck. Tell your team to shoot.', 'Pick it up once and you can use it a second time.', 'Hide first. You stand still while you drive.'],
      no: ['Leap close to a teammate. It holds them too.', 'Drive it with nobody close enough to shoot.'] },
  ],
  plan: {
    A: [
      ['Buy', ['Rifle and armor first, then Wingman, then Mosh Pit.', 'The full kit is 550 credits, so it is a cheap one.', 'Saving? Dizzy is still free, so you still matter.']],
      ['First 20 seconds', ['Stand behind your duelist.', 'Ask to carry the spike, so Wingman can plant it.', 'Send Wingman down one hallway, then pick it up again.', 'Keep Dizzy for the site.']],
      ['Going in', ['Dizzy over the wall. Say "Dizzy out, go".', 'Wingman right after it, to plant or to stun.', 'Walk in second or third.', 'Site is yours? Pick up both balls.']],
      ['Spike is down', ['Leave the site. Stand where Mosh Pit still reaches the spike.', 'Hear the defuse? Throw it.', 'Dizzy ready again? Use it when they come in.', 'Thrash can hold the one who defuses.']],
    ],
    D: [
      ['Buy', ['Rifle and armor first, then Wingman, then Mosh Pit.', 'Wingman is worth it here: it can defuse for you.', 'Saving? Dizzy is still free, so you still matter.']],
      ['First 20 seconds', ['Stay behind cover, close to your site.', 'Dizzy into the main way in, with a teammate ready.', 'Nobody there? Say it, then pick the ball up.', 'Leave the ball if someone is watching it.']],
      ['They are coming', ['Dizzy at the door, then peek with a teammate.', 'Mosh Pit on the spot where they plant.', 'Too many? Call how many and fall back.', 'Keep Wingman for the defuse.']],
      ['Taking the site back', ['Wait for everyone. Never go one by one.', 'Thrash or Dizzy first, then all go at once.', 'Wingman on the spike, your guns on the corners.', 'They have to shoot Wingman. That shows where they are.']],
    ],
  },
  learn: ['Mosh Pit throws to learn', 'Throws to learn'],
  clips: {
    summit: {
      A: [mosh(0, 'a-site', 'a-main', 'Spike on A: from close'), mosh(17, 'a-site', 'a-lobby', 'Spike on A: from far back'), mosh(61, 'b-site', 'b-main', 'Spike on B: from close'), mosh(137, 'b-site', 'b-main', 'Spike on B: from further back')],
      D: [],
    },
    lotus: {
      A: [mosh(32, 'a-site', 'a-root', 'Spike on A: from Root'), mosh(45, 'a-site', 'a-rubble', 'Spike on A: from Rubble'), mosh(59, 'b-site', 'b-main', 'Spike on B: from close'), mosh(72, 'b-site', 'a-root', 'Spike on B: from A Root'), mosh(131, 'c-site', 'c-mound', 'Spike on C: from Mound')],
      D: [],
    },
    sunset: {
      A: [mosh(0, 'a-site', 'a-lobby', 'Spike on A: from far back'), mosh(23, 'a-site', 'a-elbow', 'Spike on A: from Elbow'), mosh(48, 'b-site', 'b-lobby', 'Spike on B: from far back'), mosh(60, 'b-site', 'mid-bottom', 'Spike on B: from mid')],
      D: [mosh(36, 'a-site', 'a-alley', 'Taking A back: from Alley'), mosh(85, 'b-site', 'b-market', 'Taking B back: from Market')],
    },
    abyss: {
      A: [mosh(41, 'a-site', 'a-lobby', 'Spike on A: the usual spot'), mosh(25, 'a-bridge', 'a-lobby', 'Spike at A Bridge'), mosh(60, 'b-site', 'b-main', 'Spike on B: from close'), mosh(76, 'b-site', 'b-main', 'Spike on B: another spot')],
      D: [],
    },
    bind: {
      A: [mosh(94, 'a-site', 'a-lobby', 'Spike on A: from far back'), mosh(113, 'a-site', 'a-short', 'Spike on A: from Short'), mosh(188, 'b-site', 'b-short', 'Spike on B: from Short'), mosh(169, 'b-site', 'b-long', 'Spike on B: from Long')],
      D: [],
    },
    corrode: {
      A: [mosh(210, 'a-site', 'a-pocket', 'Spike on A: from Pocket'), mosh(226, 'a-site', [59, 20], 'Spike on A: from A Main'), mosh(240, 'b-site', 'b-lobby', 'Spike on B: from far back'), mosh(256, 'b-site', 'mid-stairs', 'Spike on B: from mid')],
      D: [],
    },
    haven: {
      A: [mosh(276, 'a-site', 'a-long', 'Spike on A: from Long'), mosh(292, 'a-site', 'a-garden', 'Spike on A: from Garden'), mosh(321, 'b-site', 'a-garden', 'Spike on B: from Garden'), mosh(363, 'c-site', 'c-lobby', 'Spike on C: from far back')],
      D: [],
    },
    pearl: {
      A: [mosh(378, 'a-site', [91, 54], 'Spike on A: from A Main'), mosh(393, 'a-site', 'attacker-spawn', 'Spike on A: from far back'), mosh(425, 'b-site', seen, 'Spike on B: from Ramp'), mosh(440, 'b-site', seen, 'Spike on B: from mid')],
      D: [],
    },
    split: {
      A: [mosh(0, 'a-site', 'a-lobby', 'Spike on A: from far back'), mosh(38, 'a-site', 'a-main', 'Spike on A: from close'), mosh(65, 'b-site', 'b-garage', 'Spike on B: from close'), mosh(51, 'b-site', 'b-lobby', 'Spike on B: from far back')],
      D: [],
    },
  },
  mind: [
    ['Use, pick up, use again.', 'A Gekko who gets his balls back has twice the kit for the same money.'],
    ['A ball is not worth your life.', 'Win the fight first, then pick it up.'],
    ['Let Wingman take the risk.', 'It plants and defuses. You keep both hands on your gun.'],
    ['Think where the ball will land.', 'Close to your team is good. In their crosshair it is lost.'],
    ['Dizzy opens the door.', 'Nobody shoots back for 2 seconds. Go then, not later.'],
    ['One Mosh Pit throw per site is enough.', 'Learn the easy one first, more later.'],
  ],
  mistakes: [
    ['Running for a ball while they are shooting', 'Clear the corners, then grab it'],
    ['Sending Wingman in alone', 'Dizzy first, team right behind'],
    ['Planting by hand when you have Wingman', 'Let it plant while you hold a corner'],
    ['Forgetting the balls after you win the site', 'Look at the floor, you have 20 seconds'],
    ['Using Mosh Pit for early damage', 'Keep it for the spike'],
    ['Driving Thrash from the open', 'Hide, with a teammate next to you'],
  ],
  team: [
    ['Fast duelists:', 'Raze, Jett, Neon. They go the second Dizzy starts shooting.'],
    ['Smokes:', 'Omen, Brimstone. They hide Wingman while it plants or defuses.'],
    ['Stuns and holds:', "Breach, Fade. Someone who is stuck can't walk out of Mosh Pit."],
    ['Scouts:', 'Sova, Fade. They show the corner, you send a buddy there.'],
  ],
  say: ['Dizzy out, go', 'Wingman is planting, cover it', 'Wingman on the defuse, hold them', 'Cover me, grabbing a ball', 'Dizzy ready again', 'One caught, shoot', 'Mosh Pit on the spike'],
  jett: {
    quick: "Match is loading, so be quick. Four little monsters, six rules. Yes, one of them defuses for you. No, I'm not jealous.",
    keys: "Buy screen's open? Cheapest kit in the room. Read the ticks, skip the crosses.",
    round: "Pick your side and follow along. Dizzy goes over, I go in, you pick up your pets behind me.",
    clips: "Pick your map, tap a number, and a YouTube clip shows you the throw. They're all for after the plant: hide, listen, splash.",
    mind: "Your buddies distract them, I drop them. That's the deal. Wingman gets a high five, you get a nod.",
  },
};
