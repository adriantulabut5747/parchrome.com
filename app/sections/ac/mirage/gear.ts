// Mirage's swords, daggers and outfits, what each does and where it comes from, and the sets we put together from them.
export type Slot = 'sword' | 'dagger' | 'outfit';
export const SLOTS: readonly (readonly [Slot, string])[] = [['sword', 'Sword'], ['dagger', 'Dagger'], ['outfit', 'Outfit']];
export interface Gear { id: string; slot: Slot; name: string; perk: string; from: string; go?: string }
const at = '/assassins-creed/mirage/', c = (where: string, q: string) => ({ from: `Three gear chests in ${where}`, go: `${at}gear-chests?q=${encodeURIComponent(q)}` });
const room = (n: number) => ({ from: `The hidden chamber, for ${n} shards`, go: `${at}mysterious-shards#use` });
const paid = (p: string) => ({ from: `Paid: the ${p}` }), start = { from: 'You get it in the story' }, job = (name: string) => ({ from: `The contract ${name}` });
export const GEAR: readonly Gear[] = [
  { id: 'shamshir', slot: 'sword', name: 'Shamshir-e Zomorrodnegar', perk: '50% more damage, but only half your health.', ...room(3) },
  { id: 'hidden-s', slot: 'sword', name: 'Hidden One Sword', perk: 'Every fifth hit poisons.', ...c('the Wilderness', 'Hidden One Sword') },
  { id: 'rostam-s', slot: 'sword', name: 'Rostam Sword', perk: 'Every hit in a row adds 5% damage, up to 50%.', ...job('The Weapons Dealer') },
  { id: 'zanj-s', slot: 'sword', name: 'Zanj Uprising Sword', perk: 'After a perfect dodge, the next hit does more damage.', ...c('Harbiyah', 'Zanj Uprising Sword') },
  { id: 'knight-s', slot: 'sword', name: 'Abbasid Knight Sword', perk: 'Light hits do more damage while you are under half health.', ...c('Abbasiyah', 'Abbasid Knight Sword') },
  { id: 'alamut-s', slot: 'sword', name: 'Initiate of Alamut Sword', perk: 'After a parry, the next hit does more damage.', ...start },
  { id: 'sand-s', slot: 'sword', name: 'Sand Sword', perk: 'A kill in slowed time gives back 20% health.', ...paid('Deluxe Edition') },
  { id: 'lightning-s', slot: 'sword', name: 'Lightning Sword', perk: 'Every third hit strikes four guards nearby with lightning.', ...paid('Lightning Weapons Pack') },
  { id: 'jinn-s', slot: 'sword', name: 'Jinn Sword', perk: '50% more damage to anyone poisoned or otherwise weakened.', ...paid('Jinn Pack') },
  { id: 'demon-s', slot: 'sword', name: 'Demon Claw', perk: 'Hitting a burning guard sets your weapons on fire for 10 seconds.', ...paid('Fire Demon Pack') },
  { id: 'samsaama', slot: 'dagger', name: 'The Samsaama', perk: 'Every fifth hit gives back 10% health.', ...room(2) },
  { id: 'hidden-d', slot: 'dagger', name: 'Hidden One Dagger', perk: 'Killing a poisoned guard leaves a cloud that poisons the rest.', ...c('the Wilderness', 'Hidden One Dagger') },
  { id: 'rostam-d', slot: 'dagger', name: 'Rostam Dagger', perk: 'Throwing knives do more damage up close.', from: 'A contract on the bureau board' },
  { id: 'zanj-d', slot: 'dagger', name: 'Zanj Uprising Dagger', perk: 'Every dodge that works gives back 10% stamina.', ...c('Abbasiyah', 'Zanj Uprising Dagger') },
  { id: 'knight-d', slot: 'dagger', name: 'Abbasid Knight Dagger', perk: 'You take 30% less damage while under half health.', ...c('Karkh', 'Abbasid Knight Dagger') },
  { id: 'alamut-d', slot: 'dagger', name: 'Initiate of Alamut Dagger', perk: 'Parries break a guard’s defense faster.', ...start },
  { id: 'time-d', slot: 'dagger', name: 'Dagger of Time', perk: 'A perfect parry slows time for 3 seconds.', ...paid('Deluxe Edition') },
  { id: 'lightning-d', slot: 'dagger', name: 'Lightning Dagger', perk: '50% more damage and defense with more than two guards around you.', ...paid('Lightning Weapons Pack') },
  { id: 'jinn-d', slot: 'dagger', name: 'Jinn Dagger', perk: 'Parrying a weakened guard makes it last 4 seconds longer.', ...paid('Jinn Pack') },
  { id: 'demon-d', slot: 'dagger', name: 'Demon Fang', perk: 'Parries set the guard on fire.', ...paid('Fire Demon Pack') },
  { id: 'milad', slot: 'outfit', name: 'Milad’s Outfit', perk: 'An air assassination confuses everyone within 15 meters.', ...room(5) },
  { id: 'rostam-o', slot: 'outfit', name: 'Rostam Outfit', perk: 'Guards hear you less when you move.', ...job('The Marked Coins') },
  { id: 'hidden-o', slot: 'outfit', name: 'Hidden One Outfit', perk: 'Stealth kills fill more of your Assassin’s Focus.', ...c('the Round City', 'Hidden One Outfit') },
  { id: 'knight-o', slot: 'outfit', name: 'Abbasid Knight Outfit', perk: 'Unseen, your health comes back by itself up to half.', ...c('Karkh', 'Abbasid Knight Outfit') },
  { id: 'zanj-o', slot: 'outfit', name: 'Zanj Uprising Outfit', perk: 'Crimes make you less wanted.', ...c('Harbiyah', 'Zanj Uprising Outfit') },
  { id: 'alamut-o', slot: 'outfit', name: 'Initiate of Alamut Outfit', perk: 'Assassinations make less noise.', ...start },
  { id: 'sand-o', slot: 'outfit', name: 'Sand Outfit', perk: 'Once in a fight you survive a deadly hit and time slows.', ...paid('Deluxe Edition') },
];
export const FIT = [
  { id: 'ghost', name: 'Never seen', why: 'Quiet steps for you, and a poison cloud to finish the ones who do notice.', set: ['hidden-s', 'hidden-d', 'rostam-o'] },
  { id: 'focus', name: 'Focus kills', why: 'Stealth kills fill your Focus faster, so you can mark a whole group more often.', set: ['hidden-s', 'hidden-d', 'hidden-o'] },
  { id: 'fight', name: 'Open fights', why: 'The hardest hits in the game. The dagger gives back the health that the sword costs you.', set: ['shamshir', 'samsaama', 'knight-o'] },
  { id: 'edge', name: 'On the edge', why: 'Both blades wake up under half health, and the outfit heals you only to that half.', set: ['knight-s', 'knight-d', 'knight-o'] },
  { id: 'dodge', name: 'Dodge a lot', why: 'A dodge gives back stamina and makes the next hit stronger.', set: ['zanj-s', 'zanj-d', 'knight-o'] },
  { id: 'roof', name: 'From the roofs', why: 'Drop on one guard, and the lightning confuses the others long enough to leave.', set: ['rostam-s', 'samsaama', 'milad'] },
  { id: 'time', name: 'Slow time', why: 'A perfect parry slows time, and every kill in it heals you. All three come with the Deluxe Edition.', set: ['sand-s', 'time-d', 'sand-o'] },
] as const;
/** What is kept on the device, or the first set where a piece is unknown. */
export function setOf(raw: string): string[] {
  const s = raw.split(',');
  return SLOTS.map(([slot], i) => (GEAR.some(g => g.id === s[i] && g.slot === slot) ? s[i] : FIT[0].set[i]));
}
/** Costumes and talismans: a name and where it comes from. */
export const LOOKS: readonly (readonly [string, string])[] = [
  ['Scholar Costume', 'Bring the lost books to Al-Jahiz'], ['Treasure Hunter Costume', 'Bring all 18 artifacts to Dervis'], ['Master Assassin Costume', 'Reach the last rank in the story'], ['Far East Merchant Costume', 'Buy it from traders'], ['White Patient Robe', 'The Great Symposium, in the story'], ['Eunuch Tunic', 'The Servant and the Impostor, in the story'],
  ['Altaïr, Ezio and Valhalla Basim', 'Ubisoft Connect rewards'], ['The four Dhahabi costumes', 'Paid: the Master Assassin Pack'],
  ['Knight’s Talisman', 'Enigma: The Gift'], ['Horned Lion Talisman', 'Enigma: Left Behind'], ['Bedouin Talisman', 'Enigma: A Gift For You'], ['Rebel’s Talisman', 'Enigma: Surrender'], ['Eldritch Talisman', 'Enigma: Reap from the Ruins'], ['Mysterious Talisman', 'Enigma: Delight by the Dome'],
  ['Monstrous Talisman', 'Bring all seven lost books to Al-Jahiz'], ['Lion’s Head, Scarab and Jeweled', 'Buy them from traders'], ['The five rank talismans', 'One for each Order member, in the story'], ['Hourglass of Time', 'Paid: the Deluxe Edition'],
];
