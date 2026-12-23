import type { Clip, Guide, Place } from './types';

const fire = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'Q', to, from, text });
const seen = undefined; // the clip doesn't show clearly where to stand

export const brimstone: Guide = {
  quick: [
    ['Smoke first, then your team walks in.', 'Press E, click the spots, then right-click to drop them all at once.'],
    ['Smoke the doors they shoot from.', 'Not the middle of the site. Your team needs to see in there.'],
    ['Get close. You reach 55 meters.', "You can't smoke a site from spawn, so walk up with your team first."],
    ['A smoke lasts 19 seconds. Go right away.', 'Say "smokes down, go". If nobody moves, it is wasted.'],
    ['Keep your fire (Q) for the spike.', 'Once it is planted, burn it when you hear the defuse.'],
    ['Stay behind and stay alive.', 'Three smokes a round, and they do not come back. If you die early, your team has none.'],
  ],
  kit: [
    { key: 'E', stats: 'First one free, then 100 each · 3 smokes · 19 sec',
      yes: ['Mark every spot first, then drop them together.', 'Fill the whole doorway. A small gap gets your team shot.', "Open the map behind a wall. You can't shoot while it is open.", 'It makes a sound just before it fades. Warn your team.'],
      no: ["Block your own team's view.", 'Die with smokes you never used.'] },
    { key: 'Q', stats: '250 credits · 1 shot · 60 damage a second, about 7 sec',
      yes: ['Spike planted: land it there when you hear the defuse.', 'Burn a corner your team is scared of before they walk in.', 'On defense, burn the doorway when they rush.', 'Best on defense: smoke the door, then burn it as the smoke fades.'],
      no: ['Use it early just to do some damage.', 'Shoot it near your team. It burns them too.'] },
    { key: 'X', stats: '8 points · lands after 2 sec · kills anyone who stays in it',
      yes: ['Best on the spike: wait for the defuse, then fire.', 'Stop a plant, or clear the spot they hide in before a retake.', 'It goes through roofs, so cover does not save them.', "Someone stunned or slowed can't run out in time."],
      no: ['Use it on one player who can just walk away.', 'Drop it on your own team. It kills them too.'] },
    { key: 'C', stats: '200 credits · 1 beacon · 12 sec · faster shooting, reloading and running',
      yes: ['Throw it at the door your team is about to use.', 'On defense, throw it where you will stand and fight.', 'Say "stim here" so they step into it.'],
      no: ['Buy it before smokes, fire, rifle and armor.', 'Throw it where nobody is standing.'] },
  ],
  plan: {
    A: [
      ['Buy', ['Rifle and armor first, then smokes, then fire. Beacon last.', 'The full kit is 650 credits. One smoke is always free.', 'Low on money? Smokes come before fire and beacon.']],
      ['First 20 seconds', ['Ask one thing: "Where are we going?"', 'Walk up until that site is in reach on your smoke map.', 'They push you early? One smoke on that door buys time.', 'Keep at least two smokes for the site.']],
      ['Going in', ['Count down, then drop your smokes together.', 'Say "smokes down, go" and throw the beacon at the door.', 'Walk in third or fourth, never first.', 'Burn one scary corner, or keep the fire for the spike.']],
      ['Spike is down', ['Leave the site. Stand where your fire can still reach the spike.', 'Be quiet and listen. Burn it when you hear the defuse.', 'They try again? That is your ult.', 'Smoke left? Block the door they come back through.']],
    ],
    D: [
      ['Buy', ['Rifle and armor first, then smokes, then fire. Beacon last.', 'Fire is worth it here: it stops a rush by itself.', 'Low on money? Smokes come before fire and beacon.']],
      ['First 20 seconds', ['Stand behind cover, close to your site.', 'One smoke on the main door can slow an early rush.', 'Keep the other two until you know where they go.', "Can't reach the other site? Move to the middle of the map."]],
      ['They are coming', ['Smoke the door they want to run through.', 'As it fades, burn the same door. They lose about 25 seconds.', 'Call how many, so your team can come and help.', "Don't fight all of them alone. Fall back."]],
      ['Taking the site back', ['Wait for your team, then smoke where they are holding from.', 'Still planting? Burn or ult the plant spot.', 'Beacon down, then walk in together.', 'Careful: no fire on the spike while a teammate defuses.']],
    ],
  },
  smokes: {
    rules: ['Press E, left-click each spot, right-click to drop them.', "A spot is outside your circle? Walk closer, it won't reach.", 'Put the smoke in the doorway, right against the wall.', 'Two for their doors. Keep the third one if you can.', 'Trick: smoke one site, then hit the other.'],
    maps: {
      summit: {
        A: [{ text: 'Going A', at: ['a-cave', 'a-art'], why: 'Cave and the way they come back' }, { text: 'Going B', at: ['b-tower', 'b-drop'], why: 'Tower and the back of the site' }, { text: 'Taking mid', at: ['mid-window'], why: 'They watch mid from there' }],
        D: [{ text: 'Holding A', at: ['a-main', 'a-link'], why: 'The two ways into A' }, { text: 'Holding B', at: ['b-main'], why: 'One smoke stops the rush' }],
      },
      abyss: {
        A: [{ text: 'Going A', at: ['a-link', 'a-security'], why: 'The two sides they shoot from' }, { text: 'Going B', at: ['b-link', 'b-tower'], why: 'Tower and the way they come back' }],
        D: [{ text: 'Holding A', at: ['a-main'], why: 'Their main way in' }, { text: 'Holding B', at: ['b-main'], why: 'Their main way in' }],
      },
      bind: {
        A: [{ text: 'Going A', at: ['a-tower', 'a-lamps'], why: 'High spot and the corner next to site' }, { text: 'Going B', at: ['b-hall', 'b-elbow'], why: 'Both ways they come back' }],
        D: [{ text: 'Holding A', at: ['a-short', 'a-bath'], why: 'The two ways into A' }, { text: 'Holding B', at: ['b-long', 'b-window'], why: 'The two ways into B' }],
      },
      corrode: {
        A: [{ text: 'Going A', at: ['a-crane', 'a-link'], why: 'Always smoke Link when you hit A' }, { text: 'Going B', at: ['b-tower', 'b-arch', 'b-link'], why: 'Three doors, three smokes' }],
        D: [{ text: 'Holding A', at: ['a-yard'], why: 'Their main way in' }, { text: 'Holding B', at: ['b-main'], why: 'Their main way in' }, { text: 'Holding mid', at: ['mid-bottom'], why: 'Where they come in from their lobby' }],
      },
      haven: {
        A: [{ text: 'Going A', at: ['a-tower', 'a-link'], why: 'High spot and the way they come back' }, { text: 'Going B', at: ['b-back', 'a-link'], why: 'Cuts help from A and from spawn' }, { text: 'Going C', at: ['c-link', 'c-window'], why: 'Link is how they come from B' }],
        D: [{ text: 'Holding A', at: ['a-long', 'a-sewer'], why: 'The two ways into A' }, { text: 'Holding B', at: ['mid-courtyard'], why: 'The only front door of B' }, { text: 'Holding C', at: ['c-long'], why: 'Their main way in' }],
      },
      lotus: {
        A: [{ text: 'Going A', at: ['a-top', 'a-stairs', 'a-drop'], why: 'Where the A defenders play' }, { text: 'Going B', at: ['b-upper', 'c-waterfall'], why: 'High spot and the C side' }, { text: 'Going C', at: ['c-hall', 'c-waterfall'], why: 'Both ways they come back' }],
        D: [{ text: 'Holding A', at: ['a-main'], why: 'Their main way in' }, { text: 'Holding B', at: ['b-main'], why: 'Their only front door' }, { text: 'Holding C', at: ['c-main'], why: 'Their main way in' }],
      },
      sunset: {
        A: [{ text: 'Going A', at: ['a-link', 'a-alley'], why: 'Both ways they come back' }, { text: 'Going B', at: ['b-market', 'b-boba'], why: 'Both ways they come back' }],
        D: [{ text: 'Holding A', at: ['a-main', 'a-elbow'], why: 'The two ways into A' }, { text: 'Holding B', at: ['b-main', 'b-market'], why: 'The two ways into B' }],
      },
      ascent: {
        A: [{ text: 'Going A', at: ['a-rafters', 'a-tree'], why: 'High spot and the way they come back' }, { text: 'Going B', at: ['mid-market', 'b-boat-house'], why: 'Market and the back of the site' }],
        D: [{ text: 'Holding A', at: ['a-main'], why: 'Their main way in' }, { text: 'Holding B', at: ['b-main'], why: 'Their main way in' }],
      },
      breeze: {
        A: [{ text: 'Going A', at: ['a-bridge', 'a-ramp'], why: 'Both ways they come back' }, { text: 'Going B', at: ['b-back', 'b-tunnel'], why: 'Both ways they come back' }, { text: 'Taking mid', at: ['mid-nest'], why: 'Nest sees most of mid' }],
        D: [{ text: 'Holding A', at: ['a-shop'], why: 'Their main way in' }, { text: 'Holding B', at: ['b-main'], why: 'Their main way in' }],
      },
      fracture: {
        A: [{ text: 'Going A', at: ['a-drop', 'a-link'], why: 'Both ways they come back' }, { text: 'Going B', at: ['b-tower', 'b-generator'], why: 'High spot and the way they come back' }],
        D: [{ text: 'Holding A', at: ['a-main', 'a-dish'], why: 'They come from both sides here' }, { text: 'Holding B', at: ['b-main', 'b-arcade'], why: 'They come from both sides here' }],
      },
      icebox: {
        A: [{ text: 'Going A', at: ['a-rafters', 'a-screen'], why: 'High spot and the way they come back' }, { text: 'Going B', at: ['b-kitchen', 'b-back'], why: 'Both ways they come back' }, { text: 'Taking mid', at: ['mid-boiler'], why: 'They watch mid from there' }],
        D: [{ text: 'Holding A', at: ['a-belt'], why: 'Their main way in' }, { text: 'Holding B', at: ['b-garage'], why: 'Their main way in' }],
      },
      split: {
        A: [{ text: 'Going A', at: ['a-rafters', 'a-screens'], why: 'High spot and the way they come back' }, { text: 'Going B', at: ['b-rafters', 'b-alley'], why: 'High spot and the way they come back' }, { text: 'Taking mid', at: ['mid-mail', 'mid-vent'], why: 'Opens the way behind both sites' }],
        D: [{ text: 'Holding A', at: ['a-main'], why: 'Their main way in' }, { text: 'Holding B', at: ['b-garage'], why: 'Their main way in' }],
      },
    },
  },
  learn: ['Fire lineups to learn', 'Fire lineups'],
  clips: {
    summit: {
      A: [fire(0, 'a-site', 'a-main', 'Spike on A: the easiest one'), fire(60, 'a-site', 'a-lobby', 'Spike on A: from far back'), fire(310, 'b-site', 'b-main', 'Spike on B: from close'), fire(324, 'b-site', 'b-lobby', 'Spike on B: from far back')],
      D: [fire(140, 'a-site', 'a-cave', 'Stop the A plant'), fire(128, 'a-site', 'a-art', 'Stop the A plant, other side'), fire(392, 'b-site', seen, 'Stop the B plant, from spawn')],
    },
    abyss: { // B site and mid were changed after this video
      A: [fire(6, 'a-site', seen, 'Spike on A: easy and safe'), fire(91, 'a-bridge', seen, 'Spike at A Bridge: the fast one')],
      D: [fire(259, 'a-site', seen, 'Stop the A plant'), fire(269, 'a-site', seen, 'Stop the A plant, other spot')],
    },
    bind: {
      A: [fire(3, 'a-site', 'a-short', 'Spike on A: from Short'), fire(108, 'a-site', 'a-lobby', 'Spike on A: from far back'), fire(198, 'b-site', 'b-short', 'Spike on B: from Short'), fire(178, 'b-site', 'b-fountain', 'Spike on B: from far back')],
      D: [],
    },
    corrode: { // the A plant spot and mid were changed after this video
      A: [fire(81, 'b-site', 'b-main', 'Spike on B: from close'), fire(95, 'b-site', 'b-lobby', 'Spike on B: from far back')],
      D: [fire(427, 'b-site', 'b-elbow', 'Stop the B plant'), fire(381, 'b-site', 'b-link', 'Stop the B plant, from Link')],
    },
    haven: {
      A: [fire(82, 'a-site', 'a-sewer', 'Spike on A: from Sewer'), fire(0, 'a-site', 'a-long', 'Spike on A: from Long'), fire(125, 'b-site', 'a-garden', 'Spike on B: from far back'), fire(182, 'c-site', 'c-long', 'Spike on C: from Long')],
      D: [fire(33, 'a-site', 'a-link', 'Stop the A plant'), fire(156, 'b-site', seen, 'Stop the B plant')],
    },
    lotus: {
      A: [fire(58, 'a-site', 'a-main', 'Spike on A: the fastest one'), fire(299, 'b-site', 'b-main', 'Spike on B: the fastest one'), fire(566, 'c-site', 'c-lobby', 'Spike on C: from far back'), fire(534, 'c-site', 'c-mound', 'Spike on C: from Mound')],
      D: [fire(167, 'a-site', 'a-stairs', 'Stop the A plant'), fire(378, 'b-site', seen, 'Stop the B plant'), fire(618, 'c-site', 'c-hall', 'Stop the C plant')],
    },
    sunset: {
      A: [fire(32, 'a-site', 'a-lobby', 'Spike on A: from far back'), fire(0, 'a-site', 'a-elbow', 'Spike on A: from Elbow'), fire(157, 'b-site', 'b-lobby', 'Spike on B: from far back')],
      D: [fire(62, 'a-site', 'a-link', 'Stop the A plant'), fire(187, 'b-site', 'b-market', 'Stop the B plant')],
    },
    ascent: {
      A: [fire(8, 'a-site', 'a-wine', 'Spike on A: from Wine'), fire(29, 'a-site', 'a-lobby', 'Spike on A: from far back'), fire(430, 'b-site', 'b-main', 'Spike on B: from close'), fire(454, 'b-site', 'b-lobby', 'Spike on B: from far back')],
      D: [fire(721, 'a-main', 'mid-market', 'Stop a rush on A'), fire(768, 'b-main', 'a-garden', 'Stop a rush on B'), fire(118, 'a-site', seen, 'Stop the A plant'), fire(524, 'b-site', seen, 'Stop the B plant')],
    },
    breeze: {
      A: [fire(52, 'a-site', [72, 83], 'Spike on A: from far back'), fire(103, 'a-site', 'mid-bottom', 'Spike on A: from mid'), fire(123, 'b-site', 'b-main', 'Spike on B: from close'), fire(208, 'b-site', 'b-elbow', 'Spike on B: from Elbow')],
      D: [],
    },
    fracture: {
      A: [fire(0, 'a-site', seen, 'Spike on A: from far back'), fire(124, 'a-site', 'a-rope', 'Spike on A: from Rope'), fire(187, 'b-site', seen, 'Spike on B: from far back'), fire(240, 'b-site', 'b-arcade', 'Spike on B: from Arcade')],
      D: [],
    },
    pearl: {
      A: [fire(0, 'a-site', seen, 'Spike on A: from A Main'), fire(33, 'a-site', seen, 'Spike on A: from far back'), fire(156, 'b-site', seen, 'Spike on B: from B Ramp')],
      D: [fire(210, 'b-site', seen, 'Stop the B plant')],
    },
    split: {
      A: [fire(3, 'a-site', 'a-lobby', 'Spike on A: from far back'), fire(73, 'a-site', 'a-ramps', 'Spike on A: from Ramps'), fire(133, 'b-site', 'b-lobby', 'Spike on B: from far back')],
      D: [],
    },
  },
  mind: [
    ['Smokes are your kills.', 'If your team walks in without getting shot, you did your job.'],
    ['You are the clock.', 'Your team goes when your smokes land. Count down for them.'],
    ['Think in doors.', 'Ask "where can they shoot us from?" and smoke that.'],
    ['Use them all.', 'A smoke you still have when the round ends helped nobody.'],
    ['After the plant, time is on your side.', "You don't need a kill. Just stop the defuse."],
    ['One fire lineup per site is enough.', 'Learn the easy one first, more later.'],
  ],
  mistakes: [
    ['Smoking the middle of the site', 'Smoke the doors they look from'],
    ['Smoking while your team is still far away', 'Wait until they are ready, then drop them'],
    ['Opening the smoke map out in the open', 'Step behind a wall first'],
    ['Dropping all three as the round starts', 'One early at most, keep two'],
    ['Running through your own smoke first', 'Let them come out to you'],
    ['Ulting the first steps you hear', 'Save it for the spike'],
  ],
  team: [
    ['Fast duelists:', 'Raze, Jett, Neon. They go the second your smokes land.'],
    ['Stuns and slows:', "Breach, Sage. Someone stuck can't leave your fire or ult."],
    ['Scouts:', 'Sova, Fade. They tell you which corner to burn.'],
    ['Smokes and guns:', 'They push through your smoke? Shoot into it together.'],
  ],
  say: ['Smokes in three, two, one', 'Smokes down, go', 'Smoke is fading, careful', 'Stim at the door', 'No smokes left', 'Burning the spike', 'Ult on the spike, stay out'],
  jett: {
    quick: "Match is loading, so be quick. Six things, and the big one is simple: smokes down, then I run.",
    keys: "Buy screen's open? Smokes before toys, old man. Read the ticks, skip the crosses.",
    round: "Pick your side and follow along. Count me in and I'll be through that door before the smoke settles.",
    smokes: 'Pick your map and copy the circles. Block their doors, not mine.',
    clips: 'Tap a number and a YouTube clip shows you the shot. Spike goes down, you hide, you burn it. Even I respect this one.',
    mind: "You blind them, I drop them. That's the deal. Just don't smoke my face.",
  },
};
