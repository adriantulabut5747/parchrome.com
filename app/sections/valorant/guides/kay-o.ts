import type { Clip, Guide, Place } from './types';

const knife = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'E', to, from, text });
const flash = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'Q', to, from, text });
const frag = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'C', to, from, text });
const seen = undefined; // the clip doesn't show clearly where to stand

export const kayo: Guide = {
  quick: [
    ['Your knife turns their abilities off.', 'Whoever it hits has no abilities for 8 seconds. No dash, no smoke, no heal.'],
    ['ZERO/point (E) is free. Use it every round.', 'It comes back after 50 seconds.'],
    ['Someone got hit? Go now.', 'Say "suppressed, go". After 8 seconds they have everything back.'],
    ['Flash (Q): left click for your team, right click for you.', 'Left flies far and pops after 1.6 seconds. Right pops after 1 second.'],
    ['Keep the grenade (C) for the spike.', 'Once it is planted, throw it there when you hear the defuse.'],
    ['Ult with your team, never alone.', 'If you go down during it, a teammate can pick you up.'],
  ],
  kit: [
    { key: 'E', stats: 'Free · 1 knife · reaches 15 meters · back after 50 sec',
      yes: ['Throw it deep into the site, then go in right away.', 'It needs one second to work, so land it where they are not looking.', 'Someone got hit? Say it. It means they are close to the knife.', 'Best against Jett, Reyna, Chamber and Sage.'],
      no: ['Throw it and wait. They get everything back.', 'Expect a spot on the map. It tells you who, not where.'] },
    { key: 'Q', stats: '250 credits each · 2 flashes · blinds up to 2.25 sec',
      yes: ['Left click: a long throw for your team. Pops after 1.6 seconds.', 'Right click: a quick one for your own peek. Pops after 1 second.', 'Throw it over a wall or box, so they see it late.', "Flash right after the knife. They can't dash away from it."],
      no: ['Throw it where your own team is looking.', 'Use both before you reach the site.'] },
    { key: 'X', stats: '8 points · 12 sec · turns off abilities up to 42 meters away',
      yes: ['Use it right before your team goes in.', 'It goes off every 3 seconds, so keep walking with your team.', 'You shoot faster for 12 seconds. Take the fight.', 'Stay close to a teammate, so they can pick you up.'],
      no: ['Ult alone on the other side of the map.', 'Use it when your team has no rifles.'] },
    { key: 'C', stats: '200 credits · 1 grenade · goes off 4 times · up to 60 damage each',
      yes: ['Spike planted: throw it there when you hear the defuse.', "Push someone out of a corner you can't peek.", 'On defense, throw it where they plant.', 'It sticks to the floor and covers 4 meters.'],
      no: ['Throw it early just to do some damage.', 'Run into it yourself.'] },
  ],
  plan: {
    A: [
      ['Buy', ['Rifle and armor first, then flashes, then the grenade.', 'The full kit is 700 credits.', 'Saving? Your knife is still free, so you still matter.']],
      ['First 20 seconds', ['Stand next to your duelist.', 'Ask one thing: "Where are we going?"', 'One flash if your team wants to take a hallway.', 'Get to your knife spot for that site and wait.']],
      ['Going in', ['Knife first, deep into the site.', 'Say who got hit, then flash and go in together.', 'You can walk in first or second. You are good in a gunfight.', 'Ult ready? Use it at the door, not on the site.']],
      ['Spike is down', ['Leave the site. Stand where your grenade still reaches the spike.', 'Hear the defuse? Throw the grenade.', 'Your knife should be back. Throw it when they come in.', "Without abilities they can't smoke the defuse."]],
    ],
    D: [
      ['Buy', ['Rifle and armor first, then flashes, then the grenade.', 'The grenade is good here: it stops a plant.', 'Saving? Your knife is still free, so you still matter.']],
      ['First 20 seconds', ['Throw the knife into the main way in.', 'Nobody got hit? Say "nobody A main". That helps too.', 'Somebody got hit? They are close. Get ready.', 'Stay behind cover. Keep both flashes.']],
      ['They are coming', ['Flash the door, then peek with a teammate.', 'Too many? Call how many and fall back.', 'Grenade on the spot where they plant.', 'Stay alive for taking the site back.']],
      ['Taking the site back', ['Wait for everyone. Never go one by one.', 'Knife or ult first, so nobody can stop your push.', 'Then flash, then all go at once.', 'One goes on the spike, the rest watch.']],
    ],
  },
  learn: ['Throws to learn first', 'Throws to learn'],
  clips: {
    summit: {
      A: [knife(5, 'a-site', 'a-lobby', 'Turn off A, then go in'), knife(54, 'b-site', 'b-lobby', 'Turn off B, then go in'), flash(101, 'a-site', 'a-main', 'Flash A site'), flash(172, 'b-site', 'b-main', 'Flash B site'), frag(207, 'a-site', 'a-main', 'Spike on A: stop the defuse')],
      D: [knife(297, 'a-main', 'a-site', 'Turn off a push on A'), knife(354, 'b-main', 'b-site', 'Turn off a push on B'), flash(393, 'a-main', 'a-garden', 'Flash A Main'), flash(446, 'b-lobby', 'b-main', 'Flash B Lobby'), frag(517, 'a-main', 'a-garden', 'Slow a push on A')],
    },
    abyss: {
      A: [knife(401, 'a-site', seen, 'Turn off A, then go in'), knife(429, 'b-site', seen, 'Turn off B, then go in'), flash(24, 'a-site', seen, 'Flash A site, the easy one'), flash(109, 'b-site', seen, 'Flash B site'), frag(528, 'a-site', seen, 'Spike on A: stop the defuse')],
      D: [knife(455, 'a-main', seen, 'Is anyone coming A?'), knife(490, 'b-main', seen, 'Is anyone coming B?'), flash(200, 'a-main', seen, 'Flash A Main for a teammate'), flash(307, 'b-main', seen, 'Flash B Main, then peek'), knife(470, 'a-site', seen, 'Taking A back')],
    },
    bind: {
      A: [knife(448, 'a-site', seen, 'Turn off A, then go in'), knife(566, 'b-site', seen, 'Turn off B, then go in'), flash(39, 'a-site', seen, 'Flash A site, the easy one'), flash(137, 'b-site', seen, 'Flash B site'), frag(660, 'b-site', seen, 'Spike on B: stop the defuse')],
      D: [knife(598, 'a-short', seen, 'Is anyone in A Short? From B'), knife(620, 'a-bath', seen, 'Is anyone in Showers? From B'), flash(296, 'b-long', seen, 'Flash B Long'), flash(346, 'b-window', seen, 'Flash Hookah'), flash(392, 'b-site', seen, 'Taking B back')],
    },
    corrode: {
      A: [knife(5, 'a-elbow', seen, 'Turn off A, then go in'), knife(77, 'b-site', 'b-lobby', 'Turn off B, then go in'), flash(138, 'a-site', [59, 20], 'Flash A site'), flash(228, 'b-site', 'b-main', 'Flash B site'), frag(250, 'a-site', 'a-yard', 'Spike on A: stop the defuse')],
      D: [knife(411, [59, 20], 'b-site', 'Is anyone coming A? From B'), knife(392, 'b-main', 'b-tower', 'Is anyone coming B?'), flash(435, [59, 20], 'a-yard', 'Flash A Main'), flash(530, 'b-main', 'b-site', 'Flash B Main'), flash(493, 'mid-stairs', 'mid-top', 'Flash mid')],
    },
    haven: { // the video itself says attacker or defender
      A: [knife(250, 'a-site', seen, 'Turn off A, then go in'), knife(294, 'b-site', seen, 'Turn off B, then go in'), knife(326, 'c-site', seen, 'Turn off C, then go in'), flash(38, 'a-site', seen, 'Flash A site'), flash(121, 'c-site', seen, 'Flash C site')],
      D: [flash(541, 'a-long', seen, 'Flash A Long'), flash(605, 'c-long', seen, 'Flash C Long'), knife(720, 'mid-doors', seen, 'Is anyone at Mid Doors?'), knife(755, 'c-site', seen, 'Taking C back'), frag(812, 'a-site', seen, 'Stop the A plant')],
    },
    lotus: {
      A: [knife(29, 'a-site', 'a-main', 'Turn off A, then go in'), knife(49, 'b-site', 'b-main', 'Turn off B, then go in'), knife(76, 'c-mound', 'c-lobby', 'Turn off C Mound'), flash(164, 'b-site', 'b-main', 'Flash B site'), frag(222, 'a-site', 'a-main', 'Spike on A: stop the defuse')],
      D: [knife(402, 'a-main', seen, 'Is anyone coming A? From C'), knife(426, 'b-main', 'c-site', 'Is anyone coming B? From C'), knife(320, 'c-mound', 'a-top', 'Is anyone coming C? From A'), flash(493, 'a-tree', seen, 'Flash A Tree'), flash(590, 'c-mound', 'c-waterfall', 'Flash C Mound')],
    },
    sunset: {
      A: [knife(19, 'a-elbow', 'a-lobby', 'Turn off A, then go in'), knife(58, 'b-market', 'b-lobby', 'Turn off Market'), flash(116, 'a-site', 'a-main', 'Flash A site'), flash(177, 'b-site', 'b-main', 'Flash B site'), frag(280, 'b-site', 'b-main', 'Spike on B: stop the defuse')],
      D: [knife(295, 'a-main', 'a-link', 'Is anyone coming A?'), knife(414, 'b-main', seen, 'Is anyone coming B?'), flash(459, 'a-main', 'a-site', 'Flash A Main'), flash(501, 'b-main', 'b-site', 'Flash B Main'), frag(603, 'b-site', 'b-boba', 'Stop the B plant')],
    },
    ascent: {
      A: [knife(547, 'a-site', seen, 'Turn off A, then go in'), knife(564, 'b-site', seen, 'Turn off B, then go in'), flash(266, 'a-site', seen, 'Flash A site, the easy one'), flash(335, 'b-site', seen, 'Flash B site, the easy one'), frag(637, 'a-site', seen, 'Spike by the generator: stop the defuse')],
      D: [knife(413, 'a-main', seen, 'Is anyone coming A?'), knife(459, 'b-main', seen, 'Is anyone coming B?'), flash(21, 'a-main', seen, 'Flash A Main, the easy one'), flash(101, 'b-main', seen, 'Flash B Main, then peek'), flash(71, 'a-site', seen, 'Taking A back')],
    },
    breeze: {
      A: [knife(5, 'a-site', seen, 'Turn off A, then go in'), knife(74, 'b-site', seen, 'Turn off B, then go in'), flash(105, 'a-site', 'a-shop', 'Flash A site'), flash(148, 'b-site', 'b-main', 'Flash B site'), frag(207, 'b-site', 'b-main', 'Spike on B: stop the defuse')],
      D: [knife(223, 'a-shop', 'a-bridge', 'Is anyone coming A?'), knife(287, 'b-main', 'b-site', 'Is anyone coming B?'), flash(302, 'a-shop', 'a-site', 'Flash A Main'), flash(384, 'b-main', 'b-site', 'Flash B Main'), frag(461, 'b-site', 'mid-top', 'Stop the B plant')],
    },
    fracture: {
      A: [knife(178, 'a-site', seen, 'Turn off A, then go in'), knife(95, 'b-site', seen, 'Turn off B, then go in'), flash(505, 'a-site', seen, 'Flash A site'), flash(404, 'b-site', seen, 'Flash B site'), frag(552, 'b-site', seen, 'Spike on B: stop the defuse')],
      D: [knife(7, 'a-main', seen, 'Is anyone coming A? From B'), knife(27, 'b-main', seen, 'Is anyone coming B?'), flash(232, 'a-main', seen, 'Flash A Main'), flash(300, 'b-main', seen, 'Flash B Main'), flash(391, 'b-site', seen, 'Taking B back')],
    },
    pearl: { // A Main is the outer hallway, B Main the long one on the left
      A: [knife(20, 'a-site', [91, 54], 'Turn off A, then go in'), flash(101, 'a-site', [91, 54], 'Flash A site'), flash(163, 'b-site', [9, 52], 'Flash B site'), frag(206, 'a-site', [91, 54], 'Spike on A: stop the defuse'), frag(283, 'b-site', [9, 52], 'Spike on B: stop the defuse')],
      D: [knife(306, [91, 54], 'a-site', 'Is anyone coming A?'), knife(370, [91, 54], 'b-site', 'Is anyone coming A? From B'), flash(394, [91, 54], 'a-site', 'Flash A Main'), flash(471, [9, 62], seen, 'Flash B Main'), frag(588, 'b-site', seen, 'Stop the B plant')],
    },
    split: {
      A: [knife(251, 'a-site', seen, 'Turn off A, then go in'), knife(301, 'b-site', seen, 'Turn off B, then go in'), flash(7, 'a-site', seen, 'Flash A site'), flash(67, 'b-site', seen, 'Flash B site')],
      D: [knife(407, 'a-main', seen, 'Is anyone coming A?'), knife(438, 'b-garage', seen, 'Is anyone coming B?'), flash(122, 'a-main', seen, 'Flash A Main'), flash(173, 'b-garage', seen, 'Flash B Main'), flash(212, 'a-site', seen, 'Taking A back')],
    },
  },
  mind: [
    ['You make it a gunfight.', 'No abilities means whoever shoots better wins. So shoot well.'],
    ['Eight seconds, then it is over.', 'The knife is a starting gun. Move when it lands.'],
    ['Nobody hit is news too.', '"Knife hit nobody on B" lets your team go there.'],
    ['Look at who they picked.', 'Jett, Reyna, Chamber? Your knife hurts them the most.'],
    ['Talk before you flash.', 'Your flash blinds friends as well as enemies.'],
    ['One knife spot per site is enough.', 'Learn the easy one first, more later.'],
  ],
  mistakes: [
    ['Throwing the knife with nobody ready to go', 'Wait until your team is at the door'],
    ['Landing the knife in plain view', 'Put it behind a box or up high'],
    ['Flashing your own team', 'Throw it past them, and say "flash"'],
    ['Ulting at spawn', 'Start it at the door of the site'],
    ['Playing far from everyone during your ult', 'Stay close enough to be picked up'],
    ['Using the grenade as soon as the round starts', 'Keep it for the spike'],
  ],
  team: [
    ['Fast duelists:', 'Raze, Neon, Jett. They go the second you say "suppressed".'],
    ['Scouts:', "Sova, Fade. Your knife doesn't show where. Theirs does."],
    ['Smokes:', "They smoke, you turn them off. Now they can't smoke back."],
    ['A friend at your side:', 'Someone has to pick you up when you fall in your ult.'],
  ],
  say: ['Knife in three, two, one', 'Two suppressed, go', 'Nobody hit', 'Flashing over you', 'Ulting, stay close', 'Pick me up', 'Grenade on the spike'],
  jett: {
    quick: 'Match is loading, so be quick. He turns their powers off, not mine. Six rules and I already like this robot.',
    keys: "Buy screen's open? The knife is free, so spend on flashes. Read the ticks, skip the crosses.",
    round: "Pick your side and follow along. Knife lands, you shout, I'm in. Eight seconds is plenty for me.",
    clips: 'Pick your map, tap a number, and a YouTube clip shows you the throw. One knife per site is a great start.',
    mind: "You take their toys away, I do the rest. That's the deal. And yes, I'd win without the knife too.",
  },
};
