import type { Clip, Guide, Place } from './types';

const bird = (at: number, to: Place, text: string): Clip => ({ at, key: 'E', to, text });

export const skye: Guide = {
  quick: [
    ['Flash first, then your team peeks.', 'Send a bird around the corner, pop it, and go together.'],
    ['Guiding Light (E): count to one, then pop it.', 'Press E again to pop. Too early and they are blind for only 1 second.'],
    ['Say "flash out" every time.', 'A flash nobody peeks with is a wasted flash.'],
    ['The tiger (Q) is your camera.', 'Hide first, then drive it into the corner that worries you.'],
    ['Heal after the fight, not in it.', "Hold C with hurt teammates close by. You can't heal yourself."],
    ['Stay alive. Be second or third.', 'You flash, scout and heal. Your team misses all three if you die first.'],
  ],
  kit: [
    { key: 'E', stats: 'First one free, then 250 · 2 birds · blinds up to 2.25 sec',
      yes: ['Steer it around the corner with your mouse, then pop it.', 'Send it high over a wall, so they see it late.', 'Flash for a teammate who is ready, then both peek.', 'They shot it? Someone is there. Say where.'],
      no: ['Pop it the moment you throw it.', 'Flash with nobody ready to peek.'] },
    { key: 'Q', stats: '300 credits · 1 tiger · runs 6 sec · stuns up to 4 sec',
      yes: ['Hide first. You stand still while you drive it.', 'Look into every corner, leap only when you see someone.', 'Your team walks right behind it.', 'They shot it? Now you know where they are.'],
      no: ['Leap next to a teammate. It stuns them too.', 'Drive it far ahead with nobody following.'] },
    { key: 'X', stats: '8 points · 3 seekers · run 15 sec to the 3 closest enemies',
      yes: ['Send them from just outside the site, then walk behind them.', 'Watch where they run. That is where people hide.', 'A hit makes them almost blind and slow for a few seconds.', 'Great for taking a site back.'],
      no: ['Send them from your spawn. It is too far.', 'Send them and stay behind.'] },
    { key: 'C', stats: '150 credits · heals 100 in total · not yourself',
      yes: ['Heal when it is quiet: before you go in, or after the plant.', 'Stay within 18 meters. You must see them.', 'Your duelist first. They fight next.', 'Share it. The 100 is for the whole team.'],
      no: ["Heal in the middle of a fight. You can't shoot.", 'Stand in the open while you do it.'] },
  ],
  plan: {
    A: [
      ['Buy', ['Rifle and armor first, then the second bird, then the tiger.', 'The full kit is 700 credits.', 'Saving? One bird is still free, so you still matter.']],
      ['First 20 seconds', ['Stand behind your duelist, next to a corner.', 'One bird so your team can take a hallway.', 'Someone hurt already? Heal them now.', 'Keep the tiger and one bird for the site.']],
      ['Going in', ['Tiger first. Call every corner it sees.', 'Then the bird. Say "flash out" as it pops.', 'Walk in second or third.', 'Ult ready? Send the seekers and walk behind them.']],
      ['Spike is down', ['Heal whoever is hurt.', 'Hide where your bird can still reach the spike.', 'Hear the defuse? Flash it, then peek.', 'Your free bird comes back after 50 seconds, so take your time.']],
    ],
    D: [
      ['Buy', ['Rifle and armor first, then the second bird, then the tiger.', 'The tiger is great for taking a site back.', 'Saving? One bird is still free, so you still matter.']],
      ['First 20 seconds', ['Flash the main way in once, with a teammate peeking.', 'Nobody there? Say "A main clear". That helps too.', 'Go back behind cover.', "Don't use the tiger yet."]],
      ['They are coming', ['Flash the door as they walk in, then peek with a teammate.', 'Too many? Call how many and fall back.', 'Keep one bird for taking the site back.', 'Heal while you wait for help.']],
      ['Taking the site back', ['Wait for everyone. Never go one by one.', 'Seekers or tiger first, then the bird, then all go.', 'One goes on the spike, the rest watch.', 'Flash again if someone peeks the defuse.']],
    ],
  },
  learn: ['Flashes to learn first', 'Flashes to learn'],
  // the 2024 clips (Zq8b0OSbpj8) don't say which side they are for: the same hallway fight from both
  clips: {
    bind: {
      A: [bird(163, 'b-long', 'B Long and Showers: flash, then peek'), bird(171, 'a-short', 'A Short: flash, then peek'), bird(117, 'b-window', 'Go into Hookah')],
      D: [bird(171, 'a-short', 'A Short: flash, then peek'), bird(83, 'b-window', 'Stop a push in Hookah'), bird(189, 'a-site', 'Taking A back'), bird(214, 'b-site', 'Taking B back')],
    },
    haven: {
      A: [bird(195, 'a-long', 'A Long: flash, then peek'), bird(201, 'mid-doors', 'Mid Doors: flash, then peek'), bird(598, 'a-site', 'Go into A'), bird(650, 'c-site', 'Go into C')],
      D: [bird(195, 'a-long', 'A Long: flash, then peek'), bird(201, 'mid-doors', 'Mid Doors: flash, then peek'), bird(682, 'a-site', 'Taking A back'), bird(738, 'c-site', 'Taking C back')],
    },
    lotus: {
      A: [bird(205, 'c-main', 'C Long: flash, then peek'), bird(211, 'c-mound', 'C Long, another way'), bird(217, 'b-main', 'B Main: flash, then peek')],
      D: [bird(205, 'c-main', 'C Long: flash, then peek'), bird(211, 'c-mound', 'C Long, another way'), bird(217, 'b-main', 'B Main: flash, then peek')],
    },
    sunset: {
      A: [bird(249, 'a-main', 'A Main: flash, then peek'), bird(243, 'b-main', 'B Main: flash, then peek')],
      D: [bird(249, 'a-main', 'A Main: flash, then peek'), bird(243, 'b-main', 'B Main: flash, then peek')],
    },
    abyss: {
      A: [bird(143, 'a-main', 'A Main: flash, then peek'), bird(147, 'b-main', 'B Main: flash, then peek')],
      D: [bird(143, 'a-main', 'A Main: flash, then peek'), bird(147, 'b-main', 'B Main: flash, then peek')],
    },
    ascent: {
      A: [bird(157, 'a-main', 'A Main: flash, then peek'), bird(153, 'b-main', 'B Main: flash, then peek'), bird(270, 'a-site', 'Go into A')],
      D: [bird(157, 'a-main', 'A Main: flash, then peek'), bird(153, 'b-main', 'B Main: flash, then peek'), bird(309, 'a-garden', 'Flash from Garden'), bird(368, 'a-site', 'Taking A back')],
    },
    split: {
      A: [bird(235, 'a-main', 'A Ramps and A Main: flash, then peek'), bird(229, 'b-garage', 'B Main: flash, then peek')],
      D: [bird(235, 'a-main', 'A Ramps and A Main: flash, then peek'), bird(229, 'b-garage', 'B Main: flash, then peek')],
    },
  },
  mind: [
    ['Your flash is for a teammate.', 'Pick the one next to you and flash for them all game.'],
    ['Look first, then go.', "The tiger costs 300. A teammate's life costs the round."],
    ['Nothing is news too.', '"Tiger found nobody on site" lets your team run in.'],
    ["You can't heal yourself.", 'So take fewer risks than everyone you heal.'],
    ['Change the way you send it.', 'Low, high, left, right. The same bird gets shot every round.'],
    ['Missed it? Say "missed".', 'Then hold your corner until the next one is ready.'],
  ],
  mistakes: [
    ['Popping the bird right away', 'Count to one, then pop it'],
    ['Flashing alone, then peeking late', 'Peek the moment it pops, with a teammate'],
    ['Driving the tiger from the open', 'Hide, with a teammate next to you'],
    ['Healing while they are still shooting', 'Win the fight, then heal'],
    ['Sending seekers from spawn', 'Walk up to the site first'],
    ['Keeping the heal all round', 'Use it before you go in'],
  ],
  team: [
    ['Fast duelists:', 'Jett, Raze, Neon. They go the second your bird pops.'],
    ['Smokes:', 'Omen, Brimstone. Smoke the door, then your bird comes out of nowhere.'],
    ['Whoever takes the first fight:', 'Heal them up before the second one.'],
    ['Other scouts:', 'Sova, Fade. They show where, you blind that spot.'],
  ],
  say: ['Flash out, go', 'Tiger in, follow it', 'Two on site, one back', 'Missed, wait', 'Come here, I heal you', 'Seekers out, walk behind them', 'Flash back in ten'],
  jett: {
    quick: "Match is loading, so be quick. Birds, a tiger and free healing. Learn these six and I'll actually wait for you.",
    keys: "Buy screen's open? Second bird first, then the big cat. Read the ticks, skip the crosses.",
    round: "Pick your side and follow along. You pop the bird, I'm already around the corner. Then you patch me up.",
    clips: "Pick your map, tap a number, and a YouTube clip shows you the flash. Some are only four seconds. Watch it twice, that's still faster than me explaining it.",
    mind: "You blind them, I drop them, you heal me. That's the deal. I like this deal.",
  },
};
