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
  learn: 'Arrows to learn first',
  clips: {
    summit: {
      A: [recon(0, 'a-site', 'a-main', 'Look before you walk in'), recon(138, 'b-site', 'b-main', 'Look before you walk in'), recon(229, 'mid-fountain', 'a-lobby', 'Who is in mid?'),
        shock(618, 'a-site', 'a-main', 'Stop the defuse'), shock(645, 'b-site', seen, 'Stop the defuse')],
      D: [recon(376, 'a-main', 'a-site', 'Is anyone coming?'), recon(468, 'b-main', 'b-site', 'Is anyone coming?'), recon(269, 'mid-bottom', 'a-link', 'Is anyone coming mid?'),
        recon(413, 'a-site', seen, 'Taking the site back'), recon(547, 'b-site', seen, 'Taking the site back')],
    },
    abyss: {
      A: [recon(32, 'a-site', seen, 'Look before you walk in'), recon(169, 'b-site', seen, 'Look before you walk in'), recon(146, 'mid-bottom', seen, 'Who is in mid?'),
        recon(213, 'b-site', 'attacker-spawn', 'Fake B, then go A'), shock(97, 'a-site', seen, 'Stop the defuse')],
      D: [recon(297, 'a-main', 'a-site', 'Is anyone coming?'), recon(490, 'b-main', seen, 'Is anyone coming?'), recon(447, 'mid-bottom', 'b-link', 'Is anyone coming mid?'),
        recon(537, 'b-site', seen, 'Taking the site back'), shock(378, 'a-site', seen, 'Stop the plant')],
    },
    bind: {
      A: [recon(83, 'a-site', 'a-link', 'Look before you walk in'), recon(142, 'b-site', 'b-short', 'Look before you walk in'), recon(49, 'a-lamps', seen, 'Is anyone in lamps?'),
        recon(159, 'b-window', seen, 'Is anyone in B window?'), shock(69, [72, 41, 'A Site'], 'a-link', 'Spike on A: stop the defuse')],
      D: [recon(357, 'a-bath', 'a-site', 'Is anyone in showers?'), recon(333, 'a-short', seen, 'Is anyone in A short?'), recon(411, 'b-fountain', 'b-garden', 'Is anyone coming B long?'),
        recon(424, 'b-short', seen, 'Is anyone in B short?'), shock(272, 'a-site', seen, 'Stop the plant')],
    },
    corrode: {
      A: [recon(77, 'a-site', 'a-pocket', 'Look before you walk in'), recon(223, 'b-site', 'b-main', 'Look before you walk in'), recon(180, 'b-main', seen, 'Is anyone holding B main?'),
        recon(115, 'mid-top', 'mid-bottom', 'Who is in mid?'), shock(64, 'a-site', seen, 'Stop the defuse')],
      D: [recon(313, 'a-yard', seen, 'Is anyone coming?'), recon(411, 'b-main', 'b-tower', 'Is anyone coming?'), recon(448, 'mid-bottom', 'b-tower', 'Is anyone coming mid?'),
        recon(245, 'a-site', 'a-crane', 'Taking the site back'), recon(355, 'b-site', 'mid-top', 'Taking the site back')],
    },
    haven: {
      A: [recon(185, 'a-site', 'a-long', 'Look before you walk in'), recon(204, 'c-site', 'c-lobby', 'Look before you walk in'), recon(117, 'a-long', 'a-garden', 'Is anyone in A long?'),
        shock(64, 'b-site', 'a-garden', 'Stop the defuse')],
      D: [recon(335, 'a-lobby', 'a-site', 'Is anyone coming?'), recon(452, 'c-long', 'c-site', 'Is anyone coming?'), recon(575, 'c-site', seen, 'Taking the site back'),
        shock(317, 'a-site', seen, 'Stop the plant')],
    },
    lotus: {
      A: [recon(83, 'a-site', 'a-tree', 'Look before you walk in'), recon(189, 'b-site', 'b-pillars', 'Look before you walk in'), recon(344, 'c-site', 'c-mound', 'Look before you walk in'),
        shock(107, 'a-site', 'a-root', 'Stop the defuse'), shock(215, 'b-site', 'a-rubble', 'Stop the defuse')],
      D: [recon(439, 'a-main', 'a-site', 'Is anyone coming?'), recon(776, 'c-mound', 'b-site', 'Is anyone coming?'), recon(648, 'a-site', seen, 'Taking the site back'),
        shock(623, 'a-site', seen, 'Stop the plant'), shock(838, 'c-site', 'c-waterfall', 'Stop the plant')],
    },
    sunset: {
      A: [recon(86, 'a-site', seen, 'Look before you walk in'), recon(230, 'b-site', 'b-main', 'Look before you walk in'), recon(106, 'mid-courtyard', seen, 'Who is in mid?'),
        recon(252, 'b-market', seen, 'Is anyone in market?'), shock(215, 'b-site', seen, 'Break the Cypher trips')],
      D: [recon(329, 'a-main', seen, 'Is anyone coming?'), recon(466, 'b-main', seen, 'Is anyone coming?'), recon(349, 'a-site', seen, 'Taking the site back'),
        recon(487, 'b-site', seen, 'Taking the site back'), shock(367, 'a-site', seen, 'Stop the plant')],
    },
    ascent: {
      A: [recon(418, 'a-site', 'a-lobby', 'Look before you walk in'), recon(592, 'b-site', 'b-main', 'Look before you walk in'), recon(654, 'mid-courtyard', 'mid-top', 'Who is in mid?'),
        shock(688, 'a-site', 'a-wine', 'Stop the defuse'), recon(455, 'a-site', seen, 'Who is on the spike?')],
      D: [recon(6, 'a-main', seen, 'Is anyone coming?'), recon(166, 'b-main', seen, 'Is anyone coming?'), recon(287, 'mid-courtyard', seen, 'Is anyone coming mid?'),
        recon(102, 'a-site', seen, 'Taking the site back'), recon(246, 'b-site', seen, 'Taking the site back')],
    },
    breeze: {
      A: [recon(122, 'a-site', 'a-shop', 'Look before you walk in'), recon(206, 'b-site', seen, 'Look before you walk in'), recon(352, 'mid-pillar', seen, 'Who is in mid?'),
        shock(773, 'a-site', seen, 'Stop the defuse'), shock(820, 'b-site', seen, 'Stop the defuse')],
      D: [recon(406, 'a-shop', 'a-site', 'Is anyone coming?'), recon(533, 'b-main', 'b-site', 'Is anyone coming?'), recon(736, 'mid-pillar', seen, 'Is anyone coming mid?'),
        recon(487, 'a-site', seen, 'Taking the site back'), recon(675, 'b-site', seen, 'Taking the site back')],
    },
    fracture: {
      A: [recon(36, 'a-main', 'attacker-spawn', 'Is anyone in A main?'), recon(21, 'a-drop', seen, 'Is anyone in A drop?'), recon(89, 'b-site', 'b-tree', 'Look before you walk in'), recon(109, 'b-tower', 'attacker-spawn', 'Is anyone in B tower?')],
      D: [recon(191, 'a-hall', 'a-link', 'Is anyone coming?'), recon(318, 'b-main', 'b-generator', 'Is anyone coming?'), recon(391, 'b-tree', seen, 'Is anyone in B tree?')],
    },
    icebox: {
      A: [recon(35, 'a-site', 'a-pipes', 'Look before you walk in'), recon(49, 'b-site', 'b-cubby', 'Look before you walk in'), recon(64, 'b-yellow', seen, 'Is anyone in B yellow?'), shock(12, 'b-site', 'b-cubby', 'Stop the defuse')],
      D: [recon(100, 'a-nest', 'a-site', 'Is anyone coming?'), recon(115, 'b-garage', 'b-kitchen', 'Is anyone coming?'), shock(85, 'a-site', seen, 'Stop the plant')],
    },
    pearl: {
      A: [recon(178, 'a-site', [69, 60], 'Look before you walk in'), recon(162, 'b-site', [10, 49, 'B Main'], 'Look before you walk in'), shock(35, 'a-site', [69, 69, 'A Restaurant'], 'Shock the site from outside')],
      D: [recon(336, [69, 69, 'A Restaurant'], seen, 'Is anyone in A restaurant?'), recon(355, [3, 68], 'a-site', 'Is anyone coming B? Shot from A'), recon(377, [54, 56, 'Mid'], seen, 'Is anyone coming mid?'), recon(397, 'b-site', seen, 'Taking the site back')],
    },
    split: {
      A: [recon(110, 'a-site', 'a-lobby', 'Look before you walk in'), recon(145, 'b-site', 'b-lobby', 'Look before you walk in'), recon(127, 'b-garage', 'b-lobby', 'Is anyone in B main?')],
      D: [recon(354, 'a-main', seen, 'Is anyone coming?'), recon(403, 'b-lobby', seen, 'Is anyone coming?'), recon(462, 'mid-bottom', seen, 'Is anyone coming mid?')],
    },
  },
  team: [
    ['Fast duelists', ['jett', 'raze', 'neon'], 'Count your arrow down so they go in as it lands.'],
    ['Flashes', ['breach', 'skye', 'kay-o'], 'You have none, so ask: arrow, flash, go.'],
    ['Stuns and slows', ['breach', 'sage'], 'Someone who is stuck is an easy ult.'],
  ],
  jett: "Match is loading, so be quick. Learn these six and you're already useful. The rest can wait for the next round.",
};
