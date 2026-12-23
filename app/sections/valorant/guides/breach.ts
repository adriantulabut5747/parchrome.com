import type { Clip, Guide, Place } from './types';

// Vitalytoly's videos show a whole plan per clip: stuns, flashes and Aftershocks together, so no key
const plan = (at: number, to: Place, text: string): Clip => ({ at, key: '', to, text });
const ult = (at: number, to: Place, text: string): Clip => ({ at, key: 'X', to, text });

export const breach: Guide = {
  quick: [
    ['Stun and flash first, your team goes in.', 'Your abilities go through walls, so stay behind one while you use them.'],
    ['Fault Line (E) is free. Use it every round.', 'Hold E longer to send it further. It comes back after 50 seconds.'],
    ['Count down, every time.', '"Stun in three." Your stuns and flashes hit your own team too.'],
    ['Flashpoint (Q) goes through the wall.', 'Stand at the wall, aim at it, flash. It pops on the other side.'],
    ['Someone right in front of you? Shoot.', 'Your stun starts 8 meters ahead, so it misses anyone close.'],
    ['Keep something for the spike.', 'A stun or an Aftershock (C) during the defuse wins rounds.'],
  ],
  kit: [
    { key: 'E', stats: 'Free · 1 stun · lasts 2.5 sec · back after 50 sec',
      yes: ['Hold E longer to reach further, up to 56 meters.', 'Aim it where they hide, then your team runs in.', 'On defense, stun the doorway as they run through it.', 'Spike planted: stun the spike when you hear the defuse.'],
      no: ['Use it on someone in your face. It starts 8 meters ahead.', 'Send it through your own team.'] },
    { key: 'Q', stats: '250 credits each · 2 flashes · blinds up to 2.25 sec',
      yes: ['Say "flashing" first. It pops after half a second.', 'Look away if you can see it. It blinds you too.', 'The first one makes them turn. Send the second 3 to 4 seconds later for the kill.', 'Works through walls up to 10 meters thick.'],
      no: ['Flash when nobody is ready to peek.', 'Use both before your team is at the door.'] },
    { key: 'X', stats: '8 points · 32 meters long, 18 wide · stuns 4 sec',
      yes: ['Fire it from outside the site, then everyone goes in.', 'Best for taking a site back. It hits every corner at once.', 'It goes through every wall, so you never have to show yourself.', 'Tell your team first: "Ult in three, wait for it."'],
      no: ['Use it while your team is still far away.', 'Stand too close. The first 8 meters in front of you are safe for them.'] },
    { key: 'C', stats: '200 credits · 1 charge · 80 damage, two times',
      yes: ['Put it on the wall behind a corner where someone sits.', 'It needs about 2 seconds, so stun or flash them first.', 'Spike planted next to a wall? Blast it during the defuse.', 'No kill? They still had to move. Tell your team.'],
      no: ['Expect it to hit someone who can walk away.', 'Buy it before your flashes.'] },
  ],
  plan: {
    A: [
      ['Buy', ['Rifle and armor first, then flashes, Aftershock last.', 'The full kit is 700 credits.', 'Saving? Your stun is still free, so you still matter.']],
      ['First 20 seconds', ['Stand behind your duelist, next to a wall.', 'Ask one thing: "Where are we going?"', 'One flash if your team wants to take a hallway.', 'Keep the stun and one flash for the site.']],
      ['Going in', ['Say "stun in three", then fire at the spot they hide in.', 'Flash through the wall right after it.', 'Walk in second or third, never first.', 'Need this round? Open with your ult instead.']],
      ['Spike is down', ['Keep a wall between you and the spike.', 'Your stun should be back. Use it when you hear the defuse.', 'They try again? Flash, then peek.', "Don't push them. Time is on your side."]],
    ],
    D: [
      ['Buy', ['Rifle and armor first, then flashes, Aftershock last.', 'Aftershock is good here if they always stand in the same spot.', 'Saving? Your stun is still free, so you still matter.']],
      ['First 20 seconds', ['Stand behind cover, close to your site.', 'Flash only with a teammate ready to peek.', 'Hear steps? Wait until they are in the doorway.', 'Keep your ult for taking the site back.']],
      ['They are coming', ['Stun the doorway as they run through it.', 'Flash for the teammate next to you, then peek together.', 'Too many? Call how many and fall back.', 'Stay alive. You are the best at taking a site back.']],
      ['Taking the site back', ['Wait for everyone, then count it out loud.', 'Ult or stun first, then flash, then all go at once.', 'One goes on the spike, the rest watch.', "Careful: don't stun the teammate who defuses."]],
    ],
  },
  learn: ['Stuns and flashes to learn', 'Clips to learn'],
  clips: {
    bind: {
      A: [plan(15, 'a-site', 'How to open A'), plan(190, 'b-site', 'How to open B'), plan(100, 'a-site', 'Spike on A: hold it'), plan(275, 'b-site', 'Spike on B: hold it')],
      D: [plan(357, 'a-site', 'How to hold A'), plan(527, 'b-site', 'How to hold B'), plan(468, 'a-site', 'Taking A back'), plan(631, 'b-site', 'Taking B back')],
    },
    haven: {
      A: [plan(12, 'a-site', 'How to open A'), plan(148, 'b-site', 'How to open B'), plan(277, 'c-site', 'How to open C')],
      D: [plan(405, 'a-site', 'How to hold A'), plan(541, 'b-site', 'How to hold B'), plan(748, 'c-site', 'How to hold C')],
    },
    sunset: {
      A: [plan(9, 'a-site', 'How to open A'), plan(107, 'b-site', 'How to open B')],
      D: [plan(194, 'a-site', 'How to hold A'), plan(319, 'b-site', 'How to hold B')],
    },
    lotus: {
      A: [plan(251, 'b-site', 'How to open B'), plan(393, 'c-site', 'How to open C'), plan(294, 'b-site', 'Spike on B: hold it'), plan(465, 'c-site', 'Spike on C: hold it')],
      D: [plan(776, 'b-site', 'How to hold B'), plan(981, 'c-site', 'How to hold C'), plan(863, 'b-site', 'Taking B back'), plan(1076, 'c-site', 'Taking C back')],
    },
    abyss: {
      A: [plan(119, 'a-site', 'How to open A'), plan(12, 'b-site', 'How to open B'), plan(186, 'a-site', 'Spike on A: hold it'), plan(70, 'b-site', 'Spike on B: hold it')],
      D: [plan(383, 'a-site', 'How to hold A'), plan(243, 'b-site', 'How to hold B'), plan(483, 'a-site', 'Taking A back'), plan(333, 'b-site', 'Taking B back')],
    },
    split: {
      A: [plan(239, 'a-site', 'How to open A'), plan(14, 'b-site', 'How to open B'), plan(320, 'a-site', 'Spike on A: hold it'), plan(147, 'b-site', 'Spike on B: hold it')],
      D: [plan(607, 'a-site', 'How to hold A'), plan(367, 'b-site', 'How to hold B'), plan(746, 'a-site', 'Taking A back'), plan(490, 'b-site', 'Taking B back')],
    },
    fracture: {
      A: [plan(10, 'a-site', 'How to open A, five minutes'), plan(339, 'b-site', 'How to open B, five minutes')],
      D: [plan(676, 'a-site', 'How to hold A'), plan(903, 'b-site', 'How to hold B')],
    },
    pearl: {
      A: [plan(923, 'a-site', 'How to open A'), plan(802, 'b-site', 'How to open B'), ult(1005, 'a-site', 'Where to ult on A'), ult(1077, 'b-site', 'Where to ult on B')],
      D: [plan(19, 'a-site', 'How to hold A'), plan(558, 'b-site', 'How to hold B'), plan(420, [54, 56], 'How to hold mid'), plan(293, 'a-site', 'Taking A back')],
    },
  },
  mind: [
    ['Their kill is your kill.', 'If a teammate shoots someone you stunned, you did your job.'],
    ['You are the start button.', 'Your team goes when you say so. Be loud and count.'],
    ["Don't play alone.", 'You are strong next to a teammate and weak without one.'],
    ['Walls are your friends.', 'Think "what is behind this wall?" and send something through it.'],
    ['One at a time.', 'Stun, then flash. Both at once does the same job twice.'],
    ['Late in the round you get stronger.', 'Your stun is back and you are great at taking a site back. Stay alive.'],
  ],
  mistakes: [
    ['Stunning without saying it', 'Count down out loud, then stun'],
    ['Flashing your own team as they run in', 'Flash first, let them go after it pops'],
    ['Stunning someone who is right in front of you', 'Up close, use your gun'],
    ['Using everything in the first 20 seconds', 'Keep the stun and one flash for the site'],
    ['Entering first because they are stunned', 'Let the duelist go, you follow'],
    ['Playing a corner alone', 'Stand near someone who can use your flash'],
  ],
  team: [
    ['Fast duelists:', 'Raze, Jett, Neon. They are in before the stun ends.'],
    ['Scouts:', 'Sova, Fade. They show where, you stun that spot.'],
    ['Fire and ults:', 'Brimstone, Viper. Someone who is stunned has a hard time getting out.'],
    ['One friend at your side:', 'Pick a teammate and flash for them all game.'],
  ],
  say: ['Stun in three, two, one', 'Flashing, look away', 'Two stunned, go', 'Stun is back in ten', 'Ult on site, wait for it', 'Blasting the corner', 'Stunning the spike'],
  jett: {
    quick: 'Match is loading, so be quick. Big arms, loud booms, six rules. Tell me before you shake the floor.',
    keys: "Buy screen's open? Flashes before fireworks. Read the ticks, skip the crosses.",
    round: "Pick your side and follow along. You count, I run. If I get stunned, we're talking after the match.",
    clips: 'Pick your map and tap a number. These YouTube clips are longer, a whole plan each. Take one stun and one flash from it.',
    mind: "You shake them, I drop them. That's the deal. Just say it before you do it.",
  },
};
