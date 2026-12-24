// The twelve battle spells. The words are the game's own effects told short; the numbers are patch 2.2.38 (December 2026), read from
// Moonton's patch notes where a patch changed them. Check them, and `changed`, with every big patch.
const f = (n: number) => Math.round(n).toLocaleString('en-US');

/** `say` tells what it does with the numbers of a hero at that level (Retribution goes by the minute). `no` is where it lets you down. */
export interface Spell { id: number; k: string; n: string; line: string; cd: number; lv: number; say: (at: number) => string; big?: [name: string, value: (at: number) => string]; use: string; no: string; clip: [from: number, to: number]; changed?: [when: string, what: string] }

export const SPELLS: Spell[] = [
  { id: 20100, k: 'flicker', n: 'Flicker', line: 'Blinks you a short way.', cd: 120, lv: 21,
    say: at => `Move a short distance at once, over walls too. For one second after it you have ${5 + at} more Physical and Magic Defense.`, big: ['Defense for 1 s', at => '+' + (5 + at)],
    clip: [160.3, 167.7], use: 'Jump into range for a big skill, or over a wall when you are caught.', no: 'It has the longest wait of all. Used too early, you go into the next fight without it.' },
  { id: 20020, k: 'retribution', n: 'Retribution', line: 'Takes a big piece out of a jungle monster.', cd: 35, lv: 1,
    say: at => `Deal ${f(1000 + 200 * at)} True Damage to a monster or minion. Monsters also hurt you 40% less. After five monsters, kills or assists, your jungle boots improve it.`, big: ['Damage', at => f(1000 + 200 * at)],
    clip: [138, 149.5], use: 'Every jungler takes it. Keep it ready for the last hit on the Turtle and the Lord.', no: 'Do not bring it to a lane. For five minutes you share no gold from minions with your team.',
    changed: ['patch 2.2.38, December 2026', 'The damage now grows with the minutes played and not with your level.'] },
  { id: 20150, k: 'execute', n: 'Execute', line: 'Finishes an enemy who is low on health.', cd: 90, lv: 1,
    say: at => `Deal ${f(100 + 10 * at)} True Damage to one hero, plus 13% of the health they have lost. Shields do not stop it. A kill takes 40% off the wait.`, big: ['Damage, before the 13%', at => f(100 + 10 * at)],
    clip: [38.3, 52.1], use: 'Wait until the enemy is almost dead. The more health is missing, the harder it hits.', no: 'On an enemy with full health it barely shows.' },
  { id: 20030, k: 'inspire', n: 'Inspire', line: 'Much faster basic attacks for five seconds.', cd: 75, lv: 5,
    say: at => `Your next 6 basic attacks within 5 seconds come 1.5 times as fast. They ignore ${8 + at} of the target’s defenses and give you health back.`, big: ['Defense ignored', at => String(8 + at)],
    clip: [108, 118.7], use: 'For marksmen who live off basic attacks. Start it when you are already in range.', no: 'Turrets give no health back, and it does nothing for a hero who fights with skills.',
    changed: ['June 2025', 'It counts 6 attacks and not 8, but it now ignores Magic Defense too.'] },
  { id: 20040, k: 'sprint', n: 'Sprint', line: 'Run half again as fast for six seconds.', cd: 75, lv: 9,
    say: () => 'Gain 50% Movement Speed for 6 seconds. Nothing can slow you while it lasts.', big: ['Movement Speed', () => '+50%'],
    clip: [202, 210.7], use: 'To chase, to get away, or to walk up to a target when your hero has no dash.', no: 'Stuns still stop you. Only slows do not.' },
  { id: 20050, k: 'revitalize', n: 'Revitalize', line: 'A healing circle for you and your team.', cd: 75, lv: 11,
    say: () => 'Set down a healing circle for 4 seconds. It gives 2.5% of your maximum health back every 0.4 seconds, so a quarter in all, and makes other healing and shields 20% stronger.', big: ['Healed in 4 s', () => '25%'],
    clip: [342.4, 352.6], use: 'When the whole team fights in one spot, like at the Turtle or the Lord.', no: 'Teammates who leave the circle get nothing.',
    changed: ['June 2025', 'Other healing gets 20% stronger in it and no longer 25%.'] },
  { id: 20060, k: 'aegis', n: 'Aegis', line: 'A shield for five seconds.', cd: 75, lv: 13,
    say: at => `Gain a shield of ${f(750 + 90 * at)} for 5 seconds.`, big: ['Shield', at => f(750 + 90 * at)],
    clip: [261.3, 268.4], use: 'Against an assassin who needs you dead in one combo. Press it as they jump.', no: 'It does not free you from a stun, and it only covers you.' },
  { id: 20070, k: 'petrify', n: 'Petrify', line: 'Turns the enemies around you to stone.', cd: 75, lv: 15,
    say: at => `Deal ${f(100 + 15 * at)} Magic Damage to enemies next to you. They cannot move for 0.8 seconds and are 50% slower for 0.8 more.`, big: ['Damage', at => f(100 + 15 * at)],
    clip: [396.9, 404.5], use: 'Go in, turn them to stone, then use your skills while they cannot dodge.', no: 'You have to stand right beside them.' },
  { id: 20080, k: 'purify', n: 'Purify', line: 'Removes stuns and slows, and blocks new ones.', cd: 90, lv: 17,
    say: () => 'Take every bad effect off you. For 1.2 seconds no new one lands, and you move 15% faster.', big: ['Safe for', () => '1.2 s'],
    clip: [291.9, 305], use: 'Against a team with many stuns. You can press it while you are stunned.', no: 'It cannot free you from the ultimates of Franco and Barats.' },
  { id: 20140, k: 'flameshot', n: 'Flameshot', line: 'A long shot that also pushes close enemies back.', cd: 50, lv: 19,
    say: () => 'Push back enemies beside you and fire a shot. It deals 200 Magic Damage up close and 680 far away, and more with Magic Power.', big: ['Damage, far away', () => '680'],
    clip: [73.4, 84.8], use: 'For mages who want to finish someone running away, or push a diver off.', no: 'It stops at the first enemy it meets, and a hero without Magic Power gets little from it.' },
  { id: 20190, k: 'vengeance', n: 'Vengeance', line: 'Take less damage and send some of it back.', cd: 75, lv: 23,
    say: () => 'For 3 seconds you take 35% less damage, and attackers take 25% of their own damage back as Magic Damage.', big: ['Damage taken', () => '−35%'],
    clip: [367, 376.9], use: 'For heroes who stand in the middle of the fight. Start it as everyone turns on you.', no: 'Enemies who wait three seconds hardly feel it.',
    changed: ['patch 2.1.40, December 2025', 'It sends 25% of the damage back and no longer 35%.'] },
  { id: 20160, k: 'arrival', n: 'Arrival', line: 'Takes you to a turret or minion far away.', cd: 75, lv: 25,
    say: () => 'Stand still for 3 seconds, then appear at one of your turrets, minions or your base. You start 60% faster, which fades over 3 seconds.', big: ['Time to start', () => '3 s'],
    clip: [228.9, 240.7], use: 'Push a lane on the far side, then join the fight at the Lord.', no: 'Any stun stops it. You then wait 30 seconds less for the next try.' },
];
/** One YouTube video shows all twelve; `clip` is a spell's part of it in seconds, from its title card to the end of the demonstration. The stills are in art/spells. */
export const VIDEO = { id: 'ND1b5OSF4oI', by: 'ISEKAI Z', secs: 481, patch: '2.2.23' };
export const LEVELS = 15;
/** Pull Yourself Together, a support talent: 12% off every wait, and 1% more for each kill or assist, up to 20%. */
export const TALENT = { id: 821, n: 'Pull Yourself Together', from: 12, to: 20 };
export const wait = (cd: number, off: number) => Math.round(cd * (100 - off)) / 100;
/** The moments a spell is ready in the first `secs`, when it is used each time. */
export const ready = (cd: number, off: number, secs: number) => Array.from({ length: Math.floor((secs - 1e-6) / wait(cd, off)) + 1 }, (_, k) => k * wait(cd, off));

/** What Retribution takes off a monster at that minute. */
export const strike = (minute: number) => 1000 + 200 * Math.floor(minute);
