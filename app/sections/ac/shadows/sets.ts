// Six sets, three for each hero. Pieces are named as in finds.ts, so a tick here is a tick on Legendary Gear.
import { GEAR, type Gear } from './finds';
export interface Piece { slot: string; gear: Gear; /** The effect to engrave on it. */ engrave?: string }
export interface Build {
  id: string; hero: 'Naoe' | 'Yasuke'; style: string; name: string; why: string; pieces: readonly Piece[]; /** Skill tree, then what to take in it. */ skills: readonly (readonly [string, string])[];
  fight: readonly string[]; by: string; href: string; clip?: { id: string; at: number; title: string; by: string }; stage: string;
}
export const gearOf = (name: string) => { const g = GEAR.find(x => x.name === name); if (!g) throw new Error('No gear called ' + name); return g; };
const p = (slot: string, name: string, engrave?: string): Piece => ({ slot, gear: gearOf(name), engrave });
const yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, G8 = 'https://game8.co/games/Assassins-Creed-Shadows/archives/';
export const BUILDS: readonly Build[] = [
  {
    id: 'one-throw', hero: 'Naoe', style: 'Quiet', name: 'Kunai headshots', why: 'You throw them from the roofs. Half of them come back to you, so you hardly run out.', stage: 'Works from the first hours and gets better with each knowledge rank. The video wears Oni’s Fury, but update 1.1.8 made that one weaker for this.',
    pieces: [p('Tanto', 'Shinobi’s Fury'), p('Headgear', 'Yurei-Walker Hood'), p('Light armor', 'Tools Master Gear'), p('Trinket', 'Tatsu’s Triumph', '50% chance to refill a tool on a kill')],
    skills: [['Tools', 'Kunai Assassination Damage first, then Larger Tool Bag and Smoke Bomb'], ['Assassin', 'Assassination Damage, Double Assassinate, Reinforced Blade'], ['Tanto', 'Hidden Hand and Shadow Piercer'], ['Shinobi', 'Igan Roll and faster climbing']],
    fight: ['Start on a roof and throw at the head.', 'After each kill your armor throws a second kunai by itself.', 'Six or more health segments? Whistle, wait under the roof’s edge and jump.', 'Seen? Smoke Bomb, or Hidden Hand and keep assassinating.'],
    by: '04AM', href: yt('pn7p7F730YU'), clip: { id: 'pn7p7F730YU', at: 120, title: 'One throw, one kill', by: '04AM' },
  },
  {
    id: 'from-afar', hero: 'Naoe', style: 'Quiet, big targets', name: 'Rush from afar', why: 'The chain pulls you to the target from far away and takes eight health segments. Even the toughest guards fall at once.', stage: 'You can have the weapon in the first hours.',
    pieces: [p('Kusarigama', 'Demon Tooth'), p('Headgear', 'Yurei-Walker Hood'), p('Light armor', 'Yurei-Walker Robes', 'Throw a kunai at the closest enemy after an assassination, from Tools Master Gear'), p('Trinket', 'Tatsu’s Triumph', '15% better stats with only a kusarigama, from Fluttering Moth')],
    skills: [['Assassin', 'Rush Assassinate and every Assassination Damage'], ['Tools', 'Kunai Assassination Damage. Each point here also feeds the trinket']],
    fight: ['Stay low or in the dark until the prompt shows, even if they are far off.', 'One rush for the big one, and your engraving throws a kunai at his neighbor.', 'Move on at once. They hear you less in these robes.'],
    by: 'ESO', href: yt('lzCa3hWHy7g'), clip: { id: 'lzCa3hWHy7g', at: 0, title: 'Rush from afar', by: 'ESO' },
  },
  {
    id: 'bleed-duel', hero: 'Naoe', style: 'Open fights', name: 'Bleed and dodge', why: 'For the moments when stealth is over. Dodge, hit a vulnerable enemy, and let the bleeding do the rest.', stage: 'From Act 2. Igan Sunset fills in for Call of the Void until then.',
    pieces: [p('Katana', 'Bloodshade'), p('Tanto', 'Call of the Void', 'Time slows down on an Escape Strike, from Igan Sunset'), p('Headgear', 'Legendary Onna-musha Headband'), p('Light armor', 'Peasant Clothes'), p('Trinket', 'Oni’s Bite')],
    skills: [['Katana', 'Dodge Attack with No Mercy, Eviscerate, Counter Attack'], ['Assassin', 'Vigor, for more adrenaline'], ['Tools', 'Armor Piercing']],
    fight: ['Tag them first. The tanto does 30% more to tagged enemies.', 'Vault over one while you sprint: he is vulnerable.', 'Dodge at the last moment and strike back.', 'Need room? Eviscerate throws them away from you.'],
    by: 'Game8', href: G8 + '504871', clip: { id: 'U7aZ3vP1knc', at: 370, title: 'Fighting with Bloodshade. He wears other armor', by: 'TheBoyGerald' },
  },
  {
    id: 'one-bleed', hero: 'Yasuke', style: 'One hit', name: 'Armor breaker', why: 'Break someone’s armor and he loses a health segment and starts to bleed, which kills most of them on the spot.', stage: 'Late in the game. The sword waits at the end of Nobutsuna’s Students.',
    pieces: [p('Long katana', 'Crimson’s Edge', 'Takes a health segment when armor breaks, from Flowing Peace'), p('Armor', 'Samurai Daimyo Armor of Legend', 'Parry unblockable attacks, from Protector’s Armor'), p('Helmet', 'Samurai Daimyo Helmet of Legend', 'A parry hurts the attacker for half of your damage, from Protector’s Helmet'), p('Amulet', 'Headhunter', 'More damage for every unspent mastery point, from Masakado’s Vengeance')],
    skills: [['Long katana', 'All of it. Payback gives health back'], ['Samurai', 'All of it. Samurai Stand has to be learned, or the helmet does nothing'], ['Naginata', 'Piercing Momentum'], ['The rest', 'Leave the points. Every unspent one adds 1% damage']],
    fight: ['Carry only the long katana. The amulet needs that.', 'Your health is a quarter of the usual, so parry everything.', 'Break the armor, go to the next one. On a boss, moves that break armor do only half.', 'Low? Payback, or the helmet saves you once per fight.'],
    by: 'NorZZa', href: yt('RNRo7CtX7ns'), clip: { id: 'RNRo7CtX7ns', at: 133, title: 'The bleed build', by: 'NorZZa' },
  },
  {
    id: 'castle', hero: 'Yasuke', style: 'Open fights', name: 'Long katana and kanabo', why: 'The long katana fills your health and adrenaline, the kanabo flattens the captains.', stage: 'From the middle of the game.',
    pieces: [p('Long katana', 'Myth Slayer', 'Sheathed Attacks make enemies vulnerable'), p('Kanabo', 'Venom Pillar', 'Your attacks can’t be interrupted'), p('Armor', 'Defense Master Clothing', 'Parry unblockable attacks, from Protector’s Armor'), p('Helmet', 'Helmet of the Legendary Samurai')],
    skills: [['Samurai', 'Regeneration and Vigor first, then Link Attack'], ['Long katana', 'Payback, Sheathed Attack, Adrenaline Builder'], ['Kanabo', 'Forward Momentum, Devastation, Crushing Shockwave']],
    fight: ['Long katana on the small ones: each kill gives health.', 'Change to the kanabo in the middle of a combo for a captain. On a boss, moves that break armor do only half.', 'Mix light and heavy attacks. That charges the kanabo at once.', 'Parry, then hit: 10% health back.'],
    by: 'Game8', href: G8 + '504872',
  },
  {
    id: 'bow', hero: 'Yasuke', style: 'Quiet', name: 'Silent bow', why: 'He can’t sneak well, but nobody hears a bow. Arrows are charged at once and hit for three times the damage out of combat.', stage: 'From the middle of the game.',
    pieces: [p('Bow', 'Dragon’s Wrath', 'Charged arrows break posture'), p('Long katana', 'Myth Slayer'), p('Armor', 'Master Archer Outfit'), p('Helmet', 'Master Archer Headband')],
    skills: [['Bow', 'Silent Arrows first, then Headshot Damage, Critical Damage and Larger Quiver'], ['Samurai', 'Vigor and Regeneration, for when they find you']],
    fight: ['Stand far off and higher than they are.', 'One silent arrow to the head each. Take the guard at the bell first.', 'Out of silent arrows? Leave, wait until they calm down, fill up at a kakurega.'],
    by: 'Game8', href: G8 + '504872', clip: { id: 'DqUQDUM6pvI', at: 358, title: 'Dragon’s Wrath and the Master Archer set. He carries another sword', by: 'TheBoyGerald' },
  },
];
