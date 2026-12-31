// Mirage's swords, daggers and outfits, what each does and where it comes from, and the sets we put together from them.
export type Slot = 'sword' | 'dagger' | 'outfit';
export const SLOTS: readonly (readonly [Slot, string])[] = [['sword', 'Sword'], ['dagger', 'Dagger'], ['outfit', 'Outfit']];
export interface Gear { id: string; slot: Slot; name: string; perk: string; /** Damage and defense damage, fully upgraded. */ hits?: readonly [number, number]; from: string; go?: string }
/** Its picture, without a background. */
export const pic = (id: string) => `/aaa/ac/mirage/gear/${id}.webp`;
const at = '/assassins-creed/mirage/', c = (where: string, q: string) => ({ from: `Three gear chests in ${where}`, go: `${at}gear-chests?q=${encodeURIComponent(q)}` });
const room = (n: number) => ({ from: `The hidden chamber, for ${n} shards`, go: `${at}mysterious-shards#use` });
const paid = (p: string) => ({ from: `Paid: the ${p}` }), start = { from: 'You get it in the story' }, seq = (n: number) => ({ from: `${n} challenges in the Animus Sequences`, go: `${at}animus-sequences` }), job = (name: string) => ({ from: `The contract ${name}` });
export const GEAR: readonly Gear[] = [
  { id: 'shamshir', slot: 'sword', name: 'Shamshir-e Zomorrodnegar', perk: '50% more damage, but only half your health.', hits: [46, 78], ...room(3) },
  { id: 'hidden-s', slot: 'sword', name: 'Hidden One Sword', perk: 'Every fifth hit poisons.', hits: [46, 78], ...c('the Wilderness', 'Hidden One Sword') },
  { id: 'rostam-s', slot: 'sword', name: 'Rostam Sword', perk: 'Every hit in a row adds 5% damage, up to 50%.', hits: [78, 46], ...job('The Weapons Dealer') },
  { id: 'zanj-s', slot: 'sword', name: 'Zanj Uprising Sword', perk: 'After a perfect dodge, the next hit does 50% more damage.', hits: [78, 46], ...c('Harbiyah', 'Zanj Uprising Sword') },
  { id: 'knight-s', slot: 'sword', name: 'Abbasid Knight Sword', perk: 'Light hits do 30% more damage while you are under half health.', hits: [65, 65], ...c('Abbasiyah', 'Abbasid Knight Sword') },
  { id: 'alamut-s', slot: 'sword', name: 'Initiate of Alamut Sword', perk: 'After a parry, the next hit does 50% more damage.', hits: [65, 65], ...start },
  { id: 'nimlot', slot: 'sword', name: 'Nimlot’s Sword', perk: 'Every hit on a poisoned or otherwise weakened enemy heals you by 10%, up to half your health.', hits: [46, 78], from: 'The end of Valley of Memory', go: `${at}valley-of-memory` },
  { id: 'wander-s', slot: 'sword', name: 'Eternal Wanderer Sword', perk: 'Heavy attacks do 30% more damage.', hits: [65, 65], ...seq(18) },
  { id: 'sand-s', slot: 'sword', name: 'Sand Sword', perk: 'A kill in slowed time gives back 20% health.', hits: [72, 59], ...paid('Deluxe Edition') },
  { id: 'lightning-s', slot: 'sword', name: 'Lightning Sword', perk: 'Every third hit strikes four guards nearby with lightning.', hits: [65, 65], ...paid('Lightning Weapons Pack') },
  { id: 'jinn-s', slot: 'sword', name: 'Jinn Sword', perk: '50% more damage to anyone poisoned or otherwise weakened.', hits: [68, 68], ...paid('Jinn Pack') },
  { id: 'demon-s', slot: 'sword', name: 'Demon Claw', perk: 'Hitting a burning guard sets your weapons on fire for 10 seconds.', hits: [65, 65], ...paid('Fire Demon Pack') },
  { id: 'celestial-s', slot: 'sword', name: 'Celestial Sword', perk: 'Kills in a fight refill your Assassin’s Focus.', hits: [72, 59], ...paid('Celestial Weapons Pack') },
  { id: 'scorpion-s', slot: 'sword', name: 'Desert Scorpion Sword', perk: 'Someone who dies while burning explodes.', hits: [78, 46], ...paid('Desert Scorpion Pack') },
  { id: 'samsaama', slot: 'dagger', name: 'The Samsaama', perk: 'Every fifth hit gives back 10% health.', hits: [27, 47], ...room(2) },
  { id: 'hidden-d', slot: 'dagger', name: 'Hidden One Dagger', perk: 'Killing a poisoned guard leaves a cloud that poisons the rest.', hits: [27, 47], ...c('the Wilderness', 'Hidden One Dagger') },
  { id: 'rostam-d', slot: 'dagger', name: 'Rostam Dagger', perk: 'Throwing knives do 10% more damage up close.', hits: [47, 27], ...job('The Satiric Poet') },
  { id: 'zanj-d', slot: 'dagger', name: 'Zanj Uprising Dagger', perk: 'Every dodge that works gives back 10% stamina.', hits: [47, 27], ...c('Abbasiyah', 'Zanj Uprising Dagger') },
  { id: 'knight-d', slot: 'dagger', name: 'Abbasid Knight Dagger', perk: 'You take 30% less damage while under half health.', hits: [39, 50], ...c('Karkh', 'Abbasid Knight Dagger') },
  { id: 'alamut-d', slot: 'dagger', name: 'Initiate of Alamut Dagger', perk: 'Parries break a guard’s defense faster.', hits: [39, 39], ...start },
  { id: 'abis', slot: 'dagger', name: 'The Abis Dagger', perk: 'Bodies vanish when you kill unseen.', hits: [27, 47], from: 'Valley of Memory, the quest The Heart of Corruption', go: `${at}valley-of-memory` },
  { id: 'wander-d', slot: 'dagger', name: 'Eternal Wanderer Dagger', perk: '20% more damage while your health is full.', hits: [39, 39], ...seq(3) },
  { id: 'time-d', slot: 'dagger', name: 'Dagger of Time', perk: 'A perfect parry slows time for 3 seconds.', hits: [43, 35], ...paid('Deluxe Edition') },
  { id: 'lightning-d', slot: 'dagger', name: 'Lightning Dagger', perk: '50% more damage and defense with more than two guards around you.', hits: [39, 39], ...paid('Lightning Weapons Pack') },
  { id: 'jinn-d', slot: 'dagger', name: 'Jinn Dagger', perk: 'Parrying a weakened guard makes it last 4 seconds longer.', hits: [47, 50], ...paid('Jinn Pack') },
  { id: 'demon-d', slot: 'dagger', name: 'Demon Fang', perk: 'Parries set the guard on fire.', hits: [39, 39], ...paid('Fire Demon Pack') },
  { id: 'celestial-d', slot: 'dagger', name: 'Celestial Dagger', perk: 'One more charge of Assassin’s Focus.', hits: [43, 35], ...paid('Celestial Weapons Pack') },
  { id: 'scorpion-d', slot: 'dagger', name: 'Desert Scorpion Dagger', perk: 'A dodge that works sets the enemy on fire, three times in a fight.', hits: [47, 27], ...paid('Desert Scorpion Pack') },
  { id: 'milad', slot: 'outfit', name: 'Milad’s Outfit', perk: 'An air assassination confuses everyone within 15 meters.', ...room(5) },
  { id: 'rostam-o', slot: 'outfit', name: 'Rostam Outfit', perk: 'Guards hear you less when you move.', ...job('The Marked Coins') },
  { id: 'hidden-o', slot: 'outfit', name: 'Hidden One Outfit', perk: 'Stealth kills fill more of your Assassin’s Focus.', ...c('the Round City', 'Hidden One Outfit') },
  { id: 'knight-o', slot: 'outfit', name: 'Abbasid Knight Outfit', perk: 'Unseen, your health comes back by itself up to half.', ...c('Karkh', 'Abbasid Knight Outfit') },
  { id: 'zanj-o', slot: 'outfit', name: 'Zanj Uprising Outfit', perk: 'Crimes make you less wanted.', ...c('Harbiyah', 'Zanj Uprising Outfit') },
  { id: 'alamut-o', slot: 'outfit', name: 'Initiate of Alamut Outfit', perk: 'Assassinations make less noise.', ...start },
  { id: 'toxic-o', slot: 'outfit', name: 'Toxic Shroud', perk: 'Poison can’t hurt you.', from: 'Valley of Memory, the contract Player of Games', go: `${at}valley-of-memory` },
  { id: 'wander-o', slot: 'outfit', name: 'Eternal Wanderer Outfit', perk: 'You make no sound at all, but you have only half your health.', ...seq(33) },
  { id: 'bayek-o', slot: 'outfit', name: 'Bayek Outfit', perk: 'Every assassination gives back 20% health.', from: 'New Game Plus, right after the start' },
  { id: 'sand-o', slot: 'outfit', name: 'Sand Outfit', perk: 'Once in a fight you survive a deadly hit and time slows.', ...paid('Deluxe Edition') },
  { id: 'demon-o', slot: 'outfit', name: 'Fire Demon Outfit', perk: 'Whoever you assassinate burns away, body and all.', ...paid('Fire Demon Pack') },
  { id: 'jinn-o', slot: 'outfit', name: 'Jinn Outfit', perk: 'Poison and other weaknesses last twice as long.', ...paid('Jinn Pack') },
  { id: 'scorpion-o', slot: 'outfit', name: 'Desert Scorpion Outfit', perk: 'The first three blows of a fight do nothing and set the attacker on fire.', ...paid('Desert Scorpion Pack') },
];
export const FIT = [
  { id: 'ghost', name: 'Never seen', why: 'Quiet steps for you, and a poison cloud to finish the ones who do notice.', set: ['hidden-s', 'hidden-d', 'rostam-o'] },
  { id: 'focus', name: 'Focus kills', why: 'Stealth kills fill your Focus faster, so you can mark a whole group more often.', set: ['hidden-s', 'hidden-d', 'hidden-o'] },
  { id: 'fight', name: 'Open fights', why: 'The sword does 50% more damage, and the dagger gives back the health it costs you.', set: ['shamshir', 'samsaama', 'knight-o'] },
  { id: 'edge', name: 'Low health', why: 'Both blades wake up under half health, and the outfit heals you only to that half.', set: ['knight-s', 'knight-d', 'knight-o'] },
  { id: 'dodge', name: 'Dodge a lot', why: 'A dodge gives back stamina and makes the next hit stronger.', set: ['zanj-s', 'zanj-d', 'knight-o'] },
  { id: 'roof', name: 'From the roofs', why: 'Drop on one guard, and the lightning confuses the others long enough to leave.', set: ['rostam-s', 'samsaama', 'milad'] },
  { id: 'time', name: 'Slow time', why: 'A perfect parry slows time, and every kill in it heals you. All three come with the Deluxe Edition.', set: ['sand-s', 'time-d', 'sand-o'] },
] as const;
/** What is kept on the device, or the first set where a piece is unknown. */
export function setOf(raw: string): string[] {
  const s = raw.split(',');
  return SLOTS.map(([slot], i) => (GEAR.some(g => g.id === s[i] && g.slot === slot) ? s[i] : FIT[0].set[i]));
}
/** Costumes and talismans: picture, name and where it comes from. They change nothing but your looks. */
export const LOOKS: readonly (readonly [group: string, items: readonly (readonly [pic: string, name: string, from: string])[]])[] = [
  ['Costumes', [
    ['scholar', 'Scholar Costume', 'Bring all lost books to Al-Jahiz'], ['hunter', 'Treasure Hunter Costume', 'Bring all 18 artifacts to Dervis'], ['master', 'Master Assassin Costume', 'Reach the last rank in the story'], ['east', 'Far East Merchant Costume', 'Buy it from a trader, 500 dirhams'],
    ['patient', 'White Patient Robe', 'The Great Symposium, in the story'], ['eunuch', 'Eunuch Tunic', 'The Servant and the Impostor, in the story'], ['traveler', 'Desert Traveler Costume', 'Finish the story'], ['bayek', 'Bayek Original Costume', 'Finish the story'],
    ['rayhan', 'Rayhan White Costume', 'Finish New Game Plus with Full Synchronization, on Assassin or harder'], ['thieves', 'King of Thieves Costume', 'The bonus quest The Forty Thieves'], ['prisoner', 'Prisoner Costume', 'Valley of Memory, The Heart of Corruption'], ['astrologer', 'Astrologer Costume', 'Valley of Memory, near the end'], ['warlord', 'Sandstorm Warlord Costume', 'Finish Valley of Memory'],
    ['altair', 'Altaïr Costume', 'Ubisoft Connect'], ['ezio', 'Ezio Costume', 'Ubisoft Connect'], ['old-basim', 'Old Basim Costume', 'Ubisoft Connect'], ['dhahabi', 'The four Dhahabi costumes', 'Paid: the Master Assassin Pack'], ['guardian', 'Guardian Costume', 'Paid: the Guardian Pack'],
  ]],
  ['Talismans', [
    ['knight', 'Knight’s Talisman', 'Enigma: The Gift'], ['lion-horn', 'Horned Lion Talisman', 'Enigma: Left Behind'], ['bedouin', 'Bedouin Talisman', 'Enigma: A Gift For You'], ['rebel', 'Rebel’s Talisman', 'Enigma: Surrender'], ['eldritch', 'Eldritch Talisman', 'Enigma: Reap from the Ruins'], ['mystery', 'Mysterious Talisman', 'Enigma: Delight by the Dome'],
    ['monster', 'Monstrous Talisman', 'Bring all seven lost books to Al-Jahiz'], ['lion', 'Lion’s Head Talisman', 'Buy it from a trader'], ['scarab', 'Scarab Talisman', 'Buy it from a trader'], ['jewel', 'Jeweled Talisman', 'Buy it from a trader'], ['rank', 'The five rank talismans', 'One for each Order member, in the story'], ['hourglass', 'Hourglass of Time', 'Paid: the Deluxe Edition'],
  ]],
];
