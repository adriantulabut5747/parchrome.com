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
  learn: 'Smokes and fire lineups',
  clips: {
    summit: {
      A: [fire(0, 'a-site', 'a-main', 'Stop the defuse, easiest'), fire(60, 'a-site', 'a-lobby', 'Stop the defuse, far back'), fire(310, 'b-site', 'b-main', 'Stop the defuse, up close'), fire(324, 'b-site', 'b-lobby', 'Stop the defuse, far back')],
      D: [fire(140, 'a-site', 'a-cave', 'Stop the plant'), fire(128, 'a-site', 'a-art', 'Stop the plant, other side'), fire(392, 'b-site', seen, 'Stop the plant, from spawn')],
    },
    abyss: { // B site and mid were changed after this video
      A: [fire(6, 'a-site', seen, 'Stop the defuse, easy and safe'), fire(91, 'a-bridge', seen, 'Stop the defuse on the Bridge')],
      D: [fire(259, 'a-site', seen, 'Stop the plant'), fire(269, 'a-site', seen, 'Stop the plant, other spot')],
    },
    bind: {
      A: [fire(3, 'a-site', 'a-short', 'Stop the defuse'), fire(108, 'a-site', 'a-lobby', 'Stop the defuse, far back'), fire(198, 'b-site', 'b-short', 'Stop the defuse'), fire(178, 'b-site', 'b-fountain', 'Stop the defuse, far back')],
      D: [],
    },
    corrode: { // the A plant spot and mid were changed after this video
      A: [fire(81, 'b-site', 'b-main', 'Stop the defuse, up close'), fire(95, 'b-site', 'b-lobby', 'Stop the defuse, far back')],
      D: [fire(427, 'b-site', 'b-elbow', 'Stop the plant'), fire(381, 'b-site', 'b-link', 'Stop the plant')],
    },
    haven: {
      A: [fire(82, 'a-site', 'a-sewer', 'Stop the defuse'), fire(0, 'a-site', 'a-long', 'Stop the defuse'), fire(125, 'b-site', 'a-garden', 'Stop the defuse, far back'), fire(182, 'c-site', 'c-long', 'Stop the defuse')],
      D: [fire(33, 'a-site', 'a-link', 'Stop the plant'), fire(156, 'b-site', seen, 'Stop the plant')],
    },
    lotus: {
      A: [fire(58, 'a-site', 'a-main', 'Stop the defuse, fastest'), fire(299, 'b-site', 'b-main', 'Stop the defuse, fastest'), fire(566, 'c-site', 'c-lobby', 'Stop the defuse, far back'), fire(534, 'c-site', 'c-mound', 'Stop the defuse')],
      D: [fire(167, 'a-site', 'a-stairs', 'Stop the plant'), fire(378, 'b-site', seen, 'Stop the plant'), fire(618, 'c-site', 'c-hall', 'Stop the plant')],
    },
    sunset: {
      A: [fire(32, 'a-site', 'a-lobby', 'Stop the defuse, far back'), fire(0, 'a-site', 'a-elbow', 'Stop the defuse'), fire(157, 'b-site', 'b-lobby', 'Stop the defuse, far back')],
      D: [fire(62, 'a-site', 'a-link', 'Stop the plant'), fire(187, 'b-site', 'b-market', 'Stop the plant')],
    },
    ascent: {
      A: [fire(8, 'a-site', 'a-wine', 'Stop the defuse'), fire(29, 'a-site', 'a-lobby', 'Stop the defuse, far back'), fire(430, 'b-site', 'b-main', 'Stop the defuse, up close'), fire(454, 'b-site', 'b-lobby', 'Stop the defuse, far back')],
      D: [fire(721, 'a-main', 'mid-market', 'Stop a rush'), fire(768, 'b-main', 'a-garden', 'Stop a rush'), fire(118, 'a-site', seen, 'Stop the plant'), fire(524, 'b-site', seen, 'Stop the plant')],
    },
    breeze: {
      A: [fire(52, 'a-site', [72, 83], 'Stop the defuse, far back'), fire(103, 'a-site', 'mid-bottom', 'Stop the defuse'), fire(123, 'b-site', 'b-main', 'Stop the defuse, up close'), fire(208, 'b-site', 'b-elbow', 'Stop the defuse')],
      D: [],
    },
    fracture: {
      A: [fire(0, 'a-site', seen, 'Stop the defuse, far back'), fire(124, 'a-site', 'a-rope', 'Stop the defuse'), fire(187, 'b-site', seen, 'Stop the defuse, far back'), fire(240, 'b-site', 'b-arcade', 'Stop the defuse')],
      D: [],
    },
    pearl: {
      A: [fire(0, 'a-site', seen, 'Stop the defuse, from A Main'), fire(33, 'a-site', seen, 'Stop the defuse, far back'), fire(156, 'b-site', seen, 'Stop the defuse, from B Ramp')],
      D: [fire(210, 'b-site', seen, 'Stop the plant')],
    },
    split: {
      A: [fire(3, 'a-site', 'a-lobby', 'Stop the defuse, far back'), fire(73, 'a-site', 'a-ramps', 'Stop the defuse'), fire(133, 'b-site', 'b-lobby', 'Stop the defuse, far back')],
      D: [],
    },
  },
  team: [
    ['Fast duelists', ['raze', 'jett', 'neon'], 'They go the second your smokes land.'],
    ['Stuns and slows', ['breach', 'sage'], "Someone stuck can't leave your fire or ult."],
    ['Scouts', ['sova', 'fade'], 'They tell you which corner to burn.'],
  ],
  jett: "Match is loading, so be quick. Six things, and the big one is simple: smokes down, then I run.",
};
