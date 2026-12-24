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
  learn: 'Mosh Pit throws to learn',
  clips: {
    summit: {
      A: [mosh(0, 'a-site', 'a-main', 'Stop the defuse, up close'), mosh(17, 'a-site', 'a-lobby', 'Stop the defuse, far back'), mosh(61, 'b-site', 'b-main', 'Stop the defuse, up close'), mosh(137, 'b-site', 'b-main', 'Stop the defuse, further back')],
      D: [],
    },
    lotus: {
      A: [mosh(32, 'a-site', 'a-root', 'Stop the defuse'), mosh(45, 'a-site', 'a-rubble', 'Stop the defuse'), mosh(59, 'b-site', 'b-main', 'Stop the defuse, up close'), mosh(72, 'b-site', 'a-root', 'Stop the defuse'), mosh(131, 'c-site', 'c-mound', 'Stop the defuse')],
      D: [],
    },
    sunset: {
      A: [mosh(0, 'a-site', 'a-lobby', 'Stop the defuse, far back'), mosh(23, 'a-site', 'a-elbow', 'Stop the defuse'), mosh(48, 'b-site', 'b-lobby', 'Stop the defuse, far back'), mosh(60, 'b-site', 'mid-bottom', 'Stop the defuse')],
      D: [mosh(36, 'a-site', 'a-alley', 'Taking the site back'), mosh(85, 'b-site', 'b-market', 'Taking the site back')],
    },
    abyss: {
      A: [mosh(41, 'a-site', 'a-lobby', 'Stop the defuse, usual spot'), mosh(25, 'a-bridge', 'a-lobby', 'Stop the defuse on the Bridge'), mosh(60, 'b-site', 'b-main', 'Stop the defuse, up close'), mosh(76, 'b-site', 'b-main', 'Stop the defuse, another spot')],
      D: [],
    },
    bind: {
      A: [mosh(94, 'a-site', 'a-lobby', 'Stop the defuse, far back'), mosh(113, 'a-site', 'a-short', 'Stop the defuse'), mosh(188, 'b-site', 'b-short', 'Stop the defuse'), mosh(169, 'b-site', 'b-long', 'Stop the defuse')],
      D: [],
    },
    corrode: {
      A: [mosh(210, 'a-site', 'a-pocket', 'Stop the defuse'), mosh(226, 'a-site', [59, 20, 'A Main'], 'Stop the defuse, from A Main'), mosh(240, 'b-site', 'b-lobby', 'Stop the defuse, far back'), mosh(256, 'b-site', 'mid-stairs', 'Stop the defuse')],
      D: [],
    },
    haven: {
      A: [mosh(276, 'a-site', 'a-long', 'Stop the defuse'), mosh(292, 'a-site', 'a-garden', 'Stop the defuse'), mosh(321, 'b-site', 'a-garden', 'Stop the defuse'), mosh(363, 'c-site', 'c-lobby', 'Stop the defuse, far back')],
      D: [],
    },
    pearl: {
      A: [mosh(378, 'a-site', [91, 54, 'A Main'], 'Stop the defuse, from A Main'), mosh(393, 'a-site', 'attacker-spawn', 'Stop the defuse, far back'), mosh(425, 'b-site', seen, 'Stop the defuse, from Ramp'), mosh(440, 'b-site', seen, 'Stop the defuse, from mid')],
      D: [],
    },
    split: {
      A: [mosh(0, 'a-site', 'a-lobby', 'Stop the defuse, far back'), mosh(38, 'a-site', 'a-main', 'Stop the defuse, up close'), mosh(65, 'b-site', 'b-garage', 'Stop the defuse, up close'), mosh(51, 'b-site', 'b-lobby', 'Stop the defuse, far back')],
      D: [],
    },
  },
  team: [
    ['Fast duelists', ['raze', 'jett', 'neon'], 'They go the second Dizzy starts shooting.'],
    ['Smokes', ['omen', 'brimstone'], 'They hide Wingman while it plants or defuses.'],
    ['Stuns and holds', ['breach', 'fade'], "Someone who is stuck can't walk out of Mosh Pit."],
    ['Scouts', ['sova', 'fade'], 'They show the corner, you send a buddy there.'],
  ],
  jett: "Match is loading, so be quick. Four little monsters, six rules. Yes, one of them defuses for you. No, I'm not jealous.",
};
