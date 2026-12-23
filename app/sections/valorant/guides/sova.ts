import type { Clip, Guide, Place } from './types';

const recon = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'E', to, from, text });
const shock = (at: number, to: Place, from: Place | undefined, text: string): Clip => ({ at, key: 'Q', to, from, text });
const seen = undefined; // the clip doesn't show clearly where to stand

export const sova: Guide = {
  quick: [
    ['You find them, others go in.', 'Shoot the arrow, say what it shows, then walk in second or third. Never first.'],
    ['Recon Bolt (E) is free. Use it every round.', 'It comes back after 50 seconds, so most rounds give you two.'],
    ['Shoot when your team is ready to move.', 'An arrow nobody follows is a wasted arrow.'],
    ['Say how many and where, right away.', '"Two on site, one back." That call is your best weapon.'],
    ['Keep a Shock Bolt for the spike.', 'Once it is planted, shock it when you hear the defuse.'],
    ["Don't know any lineup? Shoot straight.", 'Hit the wall just past the corner that worries you. It works on every map.'],
  ],
  kit: [
    { key: 'E', stats: 'Free · 1 arrow · back after 50 sec',
      yes: ['Peek the moment it lands, while they are busy shooting it.', 'If they break it, someone is close. Say that too.', 'Land it where it sees the whole site. It cannot see through walls.', 'Change the spot every round.'],
      no: ['Fire it alone with nobody ready to use it.', 'Scan a place you already know about.'] },
    { key: 'Q', stats: '150 credits each · 2 arrows · up to 75 damage each',
      yes: ['Two direct hits kill a player with full armor.', 'Spike planted: shoot the spike when you hear the defuse.', 'Break Cypher trips and other traps before you walk in.', "Use one to push someone out of a corner you can't peek."],
      no: ['Shoot near yourself or a teammate. It hurts you too.', 'Waste both in the first 20 seconds.'] },
    { key: 'C', stats: '400 credits · 1 drone · flies 7 sec',
      yes: ['Hide first, with a teammate close. You stand still while it flies.', 'Fly it with your team right behind it.', 'Best when your arrow is recharging, or an Operator is watching.', 'Shoot the dart. A hit shows that player twice.'],
      no: ['Drone while your team is still far away.', 'Fly it from the open. You will die at your own body.'] },
    { key: 'X', stats: '8 points · 3 shots · 80 damage each, through walls',
      yes: ['Fire right after an arrow or dart shows someone.', 'Two hits kill, even with full armor.', 'Best after the plant: aim at the spike and they must leave it.', "Ask a teammate to cover you. You can't move while you charge a shot."],
      no: ['Open the round with it on a guess.', 'Keep it forever. Use it to win one important round.'] },
  ],
  plan: {
    A: [
      ['Buy', ['Rifle and armor first, then Shock Bolts, drone last.', 'The full kit is 700 credits.', 'Saving? Your arrow is still free, so you still matter.']],
      ['First 20 seconds', ['Stay behind your duelist.', 'Ask one thing: "Where are we going?"', 'Get to your arrow spot for that site and wait.', 'Use an early arrow only if your team needs a corner cleared.']],
      ['Going in', ['Say "arrow in three", then shoot when everyone is at the door.', 'Walk in on the first scan, second or third in line.', 'Call how many and where before the second scan.', 'Arrow not ready? Drone, with the team right behind it.']],
      ['Spike is down', ['Leave the site. Stand where your shocks can still reach the spike.', 'Be quiet and listen for the defuse, then shock.', 'Your second arrow should be back. Use it when they come in.', 'Ult ready? This is the best moment for it.']],
    ],
    D: [
      ['Buy', ['Rifle and armor first, then Shock Bolts, drone last.', 'Drone is great for taking a site back, so buy it when you can.', 'Saving? Your arrow is still free, so you still matter.']],
      ['First 20 seconds', ['Shoot an arrow into the main entrance of your site.', 'Nobody there? Say "A main clear". That helps too.', 'Go back behind cover. Your job was to look, not to push.', 'They broke it or hid? Wait 5 to 10 seconds, then look again.']],
      ['They are coming', ['Hear many steps? Hold the arrow until they walk in.', 'Call how many, then fall back. Stay alive for the retake.', 'Shock the doorway they have to run through.', '30 seconds left and still no idea? Drone the main entrance.']],
      ['Taking the site back', ['Wait for your team. Never go one by one.', 'Arrow first, then everyone goes together.', 'No arrow? Drone and tag the one on the spike.', 'Still planting? Shock the usual plant spot.']],
    ],
  },
  // current ranked maps first
  learn: ['Arrows to learn first', 'Arrows to learn'],
  clips: {
    summit: {
      A: [recon(0, 'a-site', 'a-main', 'See A site before you walk in'), recon(138, 'b-site', 'b-main', 'See B site before you walk in'), recon(229, 'mid-fountain', 'a-lobby', 'Who is in mid?'),
        shock(618, 'a-site', 'a-main', 'Spike on A: stop the defuse'), shock(645, 'b-site', seen, 'Spike on B: stop the defuse')],
      D: [recon(376, 'a-main', 'a-site', 'Is anyone coming A?'), recon(468, 'b-main', 'b-site', 'Is anyone coming B?'), recon(269, 'mid-bottom', 'a-link', 'Is anyone coming mid?'),
        recon(413, 'a-site', seen, 'Taking A back'), recon(547, 'b-site', seen, 'Taking B back')],
    },
    abyss: {
      A: [recon(32, 'a-site', seen, 'See A site before you walk in'), recon(169, 'b-site', seen, 'See B site before you walk in'), recon(146, 'mid-bottom', seen, 'Who is in mid?'),
        recon(213, 'b-site', 'attacker-spawn', 'Fake B, then go A'), shock(97, 'a-site', seen, 'Spike on A: stop the defuse')],
      D: [recon(297, 'a-main', 'a-site', 'Is anyone coming A?'), recon(490, 'b-main', seen, 'Is anyone coming B?'), recon(447, 'mid-bottom', 'b-link', 'Is anyone coming mid?'),
        recon(537, 'b-site', seen, 'Taking B back'), shock(378, 'a-site', seen, 'Stop the A plant')],
    },
    bind: {
      A: [recon(83, 'a-site', 'a-link', 'See A site before you walk in'), recon(142, 'b-site', 'b-short', 'See B site before you walk in'), recon(49, 'a-lamps', seen, 'Is anyone in lamps?'),
        recon(159, 'b-window', seen, 'Is anyone in B window?'), shock(69, [72, 41], 'a-link', 'Spike on A: stop the defuse')],
      D: [recon(357, 'a-bath', 'a-site', 'Is anyone in showers?'), recon(333, 'a-short', seen, 'Is anyone in A short?'), recon(411, 'b-fountain', 'b-garden', 'Is anyone coming B long?'),
        recon(424, 'b-short', seen, 'Is anyone in B short?'), shock(272, 'a-site', seen, 'Stop the A plant')],
    },
    corrode: {
      A: [recon(77, 'a-site', 'a-pocket', 'See A site before you walk in'), recon(223, 'b-site', 'b-main', 'See B site before you walk in'), recon(180, 'b-main', seen, 'Is anyone holding B main?'),
        recon(115, 'mid-top', 'mid-bottom', 'Who is in mid?'), shock(64, 'a-site', seen, 'Spike on A: stop the defuse')],
      D: [recon(313, 'a-yard', seen, 'Is anyone coming A?'), recon(411, 'b-main', 'b-tower', 'Is anyone coming B?'), recon(448, 'mid-bottom', 'b-tower', 'Is anyone coming mid?'),
        recon(245, 'a-site', 'a-crane', 'Taking A back'), recon(355, 'b-site', 'mid-top', 'Taking B back')],
    },
    haven: {
      A: [recon(185, 'a-site', 'a-long', 'See A site before you walk in'), recon(204, 'c-site', 'c-lobby', 'See C site before you walk in'), recon(117, 'a-long', 'a-garden', 'Is anyone in A long?'),
        shock(64, 'b-site', 'a-garden', 'Spike on B: stop the defuse')],
      D: [recon(335, 'a-lobby', 'a-site', 'Is anyone coming A?'), recon(452, 'c-long', 'c-site', 'Is anyone coming C?'), recon(575, 'c-site', seen, 'Taking C back'),
        shock(317, 'a-site', seen, 'Stop the A plant')],
    },
    lotus: {
      A: [recon(83, 'a-site', 'a-tree', 'See A site before you walk in'), recon(189, 'b-site', 'b-pillars', 'See B site before you walk in'), recon(344, 'c-site', 'c-mound', 'See C site before you walk in'),
        shock(107, 'a-site', 'a-root', 'Spike on A: stop the defuse'), shock(215, 'b-site', 'a-rubble', 'Spike on B: stop the defuse')],
      D: [recon(439, 'a-main', 'a-site', 'Is anyone coming A?'), recon(776, 'c-mound', 'b-site', 'Is anyone coming C?'), recon(648, 'a-site', seen, 'Taking A back'),
        shock(623, 'a-site', seen, 'Stop the A plant'), shock(838, 'c-site', 'c-waterfall', 'Stop the C plant')],
    },
    sunset: {
      A: [recon(86, 'a-site', seen, 'See A site before you walk in'), recon(230, 'b-site', 'b-main', 'See B site before you walk in'), recon(106, 'mid-courtyard', seen, 'Who is in mid?'),
        recon(252, 'b-market', seen, 'Is anyone in market?'), shock(215, 'b-site', seen, 'Break the Cypher trips on B')],
      D: [recon(329, 'a-main', seen, 'Is anyone coming A?'), recon(466, 'b-main', seen, 'Is anyone coming B?'), recon(349, 'a-site', seen, 'Taking A back'),
        recon(487, 'b-site', seen, 'Taking B back'), shock(367, 'a-site', seen, 'Stop the A plant')],
    },
    ascent: {
      A: [recon(418, 'a-site', 'a-lobby', 'See A site before you walk in'), recon(592, 'b-site', 'b-main', 'See B site before you walk in'), recon(654, 'mid-courtyard', 'mid-top', 'Who is in mid?'),
        shock(688, 'a-site', 'a-wine', 'Spike on A: stop the defuse'), recon(455, 'a-site', seen, 'Spike on A: who is on it?')],
      D: [recon(6, 'a-main', seen, 'Is anyone coming A?'), recon(166, 'b-main', seen, 'Is anyone coming B?'), recon(287, 'mid-courtyard', seen, 'Is anyone coming mid?'),
        recon(102, 'a-site', seen, 'Taking A back'), recon(246, 'b-site', seen, 'Taking B back')],
    },
    breeze: {
      A: [recon(122, 'a-site', 'a-shop', 'See A site before you walk in'), recon(206, 'b-site', seen, 'See B site before you walk in'), recon(352, 'mid-pillar', seen, 'Who is in mid?'),
        shock(773, 'a-site', seen, 'Spike on A: stop the defuse'), shock(820, 'b-site', seen, 'Spike on B: stop the defuse')],
      D: [recon(406, 'a-shop', 'a-site', 'Is anyone coming A?'), recon(533, 'b-main', 'b-site', 'Is anyone coming B?'), recon(736, 'mid-pillar', seen, 'Is anyone coming mid?'),
        recon(487, 'a-site', seen, 'Taking A back'), recon(675, 'b-site', seen, 'Taking B back')],
    },
    fracture: {
      A: [recon(36, 'a-main', 'attacker-spawn', 'Is anyone in A main?'), recon(21, 'a-drop', seen, 'Is anyone in A drop?'), recon(89, 'b-site', 'b-tree', 'See B site before you walk in'), recon(109, 'b-tower', 'attacker-spawn', 'Is anyone in B tower?')],
      D: [recon(191, 'a-hall', 'a-link', 'Is anyone coming A?'), recon(318, 'b-main', 'b-generator', 'Is anyone coming B?'), recon(391, 'b-tree', seen, 'Is anyone in B tree?')],
    },
    icebox: {
      A: [recon(35, 'a-site', 'a-pipes', 'See A site before you walk in'), recon(49, 'b-site', 'b-cubby', 'See B site before you walk in'), recon(64, 'b-yellow', seen, 'Is anyone in B yellow?'), shock(12, 'b-site', 'b-cubby', 'Spike on B: stop the defuse')],
      D: [recon(100, 'a-nest', 'a-site', 'Is anyone coming A?'), recon(115, 'b-garage', 'b-kitchen', 'Is anyone coming B?'), shock(85, 'a-site', seen, 'Stop the A plant')],
    },
    pearl: {
      A: [recon(178, 'a-site', [69, 60], 'See A site before you walk in'), recon(162, 'b-site', [10, 49], 'See B site before you walk in'), shock(35, 'a-site', [69, 69], 'Shock A site from outside')],
      D: [recon(336, [69, 69], seen, 'Is anyone in A restaurant?'), recon(355, [3, 68], 'a-site', 'Is anyone coming B? Shot from A'), recon(377, [54, 56], seen, 'Is anyone coming mid?'), recon(397, 'b-site', seen, 'Taking B back')],
    },
    split: {
      A: [recon(110, 'a-site', 'a-lobby', 'See A site before you walk in'), recon(145, 'b-site', 'b-lobby', 'See B site before you walk in'), recon(127, 'b-garage', 'b-lobby', 'Is anyone in B main?')],
      D: [recon(354, 'a-main', seen, 'Is anyone coming A?'), recon(403, 'b-lobby', seen, 'Is anyone coming B?'), recon(462, 'mid-bottom', seen, 'Is anyone coming mid?')],
    },
  },
  mind: [
    ['Their kill is your kill.', 'If a teammate shoots someone your arrow showed, you did your job.'],
    ['Stay alive.', 'A living Sova gives a new arrow every 50 seconds. A dead one gives none.'],
    ['Look where you are blind.', "Don't spend abilities on places you already know."],
    ['Nothing is news too.', '"B main clear" lets your team move.'],
    ["Don't be a habit.", 'The same arrow at the same time gets shot every round.'],
    ['Three arrows per map is enough.', 'One for each site and one for defense. Learn more later.'],
    ['Missed it? Say "missed".', 'Then hold your corner until the next one is ready.'],
  ],
  mistakes: [
    ['Droning while your team is still far away', 'Wait until two teammates are at the door'],
    ['Taking 20 seconds to line up while your team is fighting', 'Shoot a straight arrow now'],
    ['Watching the arrow with your bow still out', 'Gun out, and peek as it lands'],
    ['Entering first because you know where they are', 'Tell the duelist, then follow'],
    ['Using both shocks for early damage', 'Keep at least one for the spike'],
    ['Ulting on a guess', 'Arrow or dart first, then ult'],
  ],
  team: [
    ['Fast duelists:', 'Jett, Raze, Neon. Count your arrow down so they go in as it lands.'],
    ['Flashes:', 'Breach, Skye, KAY/O. You have none, so ask: arrow, flash, go.'],
    ['Stuns and slows:', 'Breach, Sage. Someone who is stuck is an easy ult.'],
    ['Shooting through walls:', 'Your arrow shows them behind a thin wall? Shoot the wall.'],
  ],
  say: ['Arrow in three, two, one', 'Two A site, one back', 'Arrow broken, someone is close', 'B main clear', 'Arrow back in ten', 'Droning, go behind it', 'Shocking the spike'],
  jett: {
    quick: "Match is loading, so be quick. Learn these six and you're already useful. The rest can wait for the next round.",
    keys: "Buy screen's open? Check the price, read the ticks, skip the crosses. Easy.",
    round: "Pick your side and follow along. I'll be the one running in. You just tell me where they are.",
    clips: "Pick your map, tap a number, and a YouTube clip shows you the shot. One per site is plenty. I'm not waiting for a trick shot.",
    mind: "You see them, I drop them. That's the deal. Don't make it weird by running in first.",
  },
};
