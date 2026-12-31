// The seven best things in Black Flag Resynced, step by step (Trail and WeaponView). The last step of each has the thing's own id
// from finds.ts, so it also counts on the checklist. The Templar Hunts share their ticks with Officers and quests.
import type { Hunt, Leg } from '../Trail';
import type { Weapon } from '../valhalla/weapons';

/** Pictures: public/aaa/ac/black-flag/g/<name>.webp */
export const pic = (name: string) => `/aaa/ac/black-flag/g/${name}.webp`;

const PP = 'PowerPyx', BG = 'Backseat Guides', AS = 'Assassin’s Creed Series', GR = 'PlayStationGrenade';
const STORE: Leg = { id: 'way-store', name: 'Raise the general store to level 3', where: 'The harbor of Great Inagua, from Sequence 4', how: 'Talk to the builder at the store. It costs 500 reales to build, then 2,500 and 5,000 to raise. Other stores don’t sell this.' };
const cave = (id: string, name: string, where: string, how: string): Leg => ({ id: 'way-' + id, name, where, how });
export const BEST = 'The best';
export const HUNTS: readonly Hunt[] = [
  { id: 'persian', pic: pic('big-persian'), what: 'Swords. Not even brutes stop you', name: 'Persian Scimitars', group: BEST, gives: 'Brutes can’t stop your takedowns.', when: 'From Sequence 4', tip: 'The same chest holds Gargoyle’s Breath, the pistols whose shots explode.', legs: [
    cave('jiguey', 'First piece: Jiguey', '535, 511', 'Five caves have a locked chest with a piece of the map in it. The pirate leader in the cave has the key. This chest is under water, and has the Cannon-Barrel Pistols too.'),
    cave('juan', 'Second piece: San Juan', '453, 461', 'Dive and swim through the tunnel to the camp. Take the key from the leader.'),
    cave('anotto', 'Third piece: Anotto Bay', '592, 246', 'All the way at the end of the cave. No key on anyone? Come back after two hours, when the enemies are back.'),
    cave('petite', 'Fourth piece: Petite Caverne', '865, 235', 'In the south-east of the camp.'),
    cave('amber', 'Fifth piece: Ambergris Key', '28, 160', 'In the camp inside the cave.'),
    cave('dealer', 'Buy the sixth piece', 'The Treasure Dealer, at the west of the docks of Great Inagua', 'Build his shop first. He wants 200 spice, which you take from ships in the south.'),
    cave('restore', 'Let him restore the map', 'The same shop', 'All six pieces and 150 more spice.'),
    { id: 'gear-persian', name: 'Dig up the swords', where: 'Mystery Island, 914, 124', how: 'In the east of the island. Dig in the middle of the round rocks, next to the haystack.', at: ['ZY3aMrPFyBo', 1992, PP] },
  ] },
  { id: 'golden-gun', pic: pic('big-golden-gun'), what: 'Pistols. A kill slows time', name: 'Golden Flintlock Pistols', group: BEST, gives: 'A kill slows time for a moment, so the next shot is easy.', when: 'From Sequence 4', tip: 'No other pistols reach further.', legs: [
    STORE, { id: 'gear-golden-gun', name: 'Buy the pistols', where: 'General store on Great Inagua', how: '18,000 reales.', at: ['4k3O9YysWOM', 377, BG] },
  ] },
  { id: 'templar', pic: pic('big-templar'), what: 'Outfit. Behind the gate in your manor', name: 'Templar Armor', group: BEST, gives: 'The armor only changes how Edward looks. The Templar Cross you get with it is a trinket: melee hits hurt you less.', when: 'From Sequence 6', tip: 'You also get 10,000 reales and 45 bones.', legs: [
    { id: 'way-first-key', name: 'The first key', where: 'Great Inagua', how: 'It comes with the story, before the island is yours. You can’t miss it.' },
    { id: 'q-h2', name: 'Help Rhona Dinsmore', where: 'Havana, 216, 569', how: 'Four missions. In the last one stay close to Rhona, and shoot the barrel next to Flint when he stops.', at: ['anOf2AKSjvI', 975, AS] },
    { id: 'q-h4', name: 'Help Upton Travers', where: 'South-east Nassau, 600, 756', how: 'Four missions. In the last one take the branches from the cliff and drop on Vance when he walks below.', at: ['anOf2AKSjvI', 2856, AS] },
    { id: 'q-h3', name: 'Help Antó', where: 'Kingston, 618, 161', how: 'Four missions. In the last one find Kenneth at the party.', at: ['anOf2AKSjvI', 1851, AS] },
    { id: 'q-h1', name: 'Help Opía Apito', where: 'Cayman Sound, 304, 311', how: 'Four missions, on three islands. In the last one use Eagle Vision to find Lucia near the ruins of Pinos Isle, then run after her.', at: ['anOf2AKSjvI', 65, AS] },
    { id: 'gear-templar', name: 'Open the gate', where: 'The main hall of your manor, 827, 444', how: 'The gate is next to the big table with the globe. All five keys open it.' },
  ] },
  { id: 'mayan', pic: pic('big-mayan'), what: 'Outfit, and a pendant that stops bullets', name: 'Mayan Outfit', group: 'More', gives: 'The outfit only changes how Edward looks. The Yax Tun Pendant that comes with it is the real prize: no gunshot hurts you.', when: 'Finish after Sequence 10', legs: [
    { id: 'way-stones', name: 'Solve the 16 Mayan stones', where: 'All over the map', how: 'Climb on top and line up the white lines. The one on Long Bay opens at the end of Sequence 10.', at: ['m3rU59L7258', 83, 'Arekkz Gaming'] },
    { id: 'gear-mayan', name: 'Go through the door', where: 'The north-west of Tulum', how: 'A marker shows you the way after the last stone. The outfit lies on the altar at the end.' },
  ] },
  { id: 'bourgeoys', pic: pic('big-bourgeoys'), what: 'Swords that shoot', name: 'Le Bourgeoys Blades', group: 'More', gives: 'A heavy hit fires three shots, and they cost no bullets.', when: 'From Sequence 4', tip: 'The Found Coin comes with them: you earn more reales.', legs: [
    { id: 'way-art', name: 'Collect 15 pieces for your manor', where: 'Everywhere', how: 'Art, paintings and ship models count. Portraits don’t. Fast ones: any general store sells six pieces for 9,050 reales, and you get a model the first time you beat each kind of ship.' },
    { id: 'gear-bourgeoys', name: 'Talk to Bernard, the butler', where: 'By the water wheel at your manor, 830, 444', how: 'A marker shows up once you have 15. Come back at 25 for the Aquila’s sails, wheel and figurehead, and at 30 for one more outfit.', at: ['q5v-5T4MBP8', 560, BG] },
  ] },
  { id: 'gold-order', pic: pic('big-gold-order'), what: 'Swords. A dodge fires a shot', name: 'Order of Gold', group: 'More', gives: 'After every perfect dodge it fires a shot by itself. Heavy hits shoot too.', when: 'From Sequence 4', legs: [
    STORE, { id: 'gear-gold-order', name: 'Buy the swords', where: 'General store on Great Inagua', how: '29,000 reales.', at: ['q5v-5T4MBP8', 835, BG] },
  ] },
  { id: 'drake', pic: pic('big-drake'), what: 'Swords, outfit and pistols', name: 'Captain Drake’s gear', group: 'More', gives: 'The swords do as much damage as any in the game, and you can take them early. The pistols kill captains in one shot, but not bosses.', when: 'Swords and outfit any time', legs: [
    { id: 'gear-drake-s', name: 'Captain Drake’s Swords', where: 'Sacrifice Island in the far west, 15, 550', how: 'In a chest.', at: ['brJo9KxRzHU', 368, GR] },
    { id: 'gear-drake', name: 'Captain Drake’s Outfit', where: 'Sacrifice Island, 23, 552', how: 'In a chest in the water east of the island.' },
    { id: 'gear-drake-gun', name: 'Captain Drake’s Flintlocks', where: 'The secret shop, 551, 637', how: 'On the island without a name south of Andreas Island. Smoke rises from the cave. They cost 22,000 reales.' },
  ] },
];
const step = (p: string, gets: string, icon: string, spot?: string, alt?: string) => ({ pic: p, gets, icon, spot, alt }), piece = 'One of the six map pieces';
export const WEAPONS: Record<string, Weapon> = {
  persian: { photo: 'big-persian', alt: 'The Persian Scimitars in the inventory', stats: [['Damage', 38], ['Takedowns in a row', 4]], note: 'No other sword has both numbers this high.', poster: 'way-dig-spot', steps: {
    'way-jiguey': step('way-jiguey', piece, 'way-drawing'), 'way-juan': step('way-juan', piece, 'way-drawing'), 'way-anotto': step('way-anotto', piece, 'way-drawing'), 'way-petite': step('way-petite', piece, 'way-drawing'), 'way-amber': step('way-amber', piece, 'way-drawing'),
    'way-dealer': step('way-dealer', 'The last map piece', 'way-drawing', undefined, 'The Treasure Dealer at the docks'), 'way-restore': step('way-restore', 'The Restored Weathered Map', 'way-drawing', undefined, 'The menu where he restores maps'), 'gear-persian': step('way-dig', 'Persian Scimitars and Gargoyle’s Breath', 'big-persian', 'way-dig-spot') } },
  'golden-gun': { photo: 'big-golden-gun', alt: 'The Golden Flintlock Pistols on the counter of the general store', stats: [['Range', 28]], note: 'Draw speed 1.20.', poster: 'way-store-gun', steps: {
    'way-store': step('way-harbor', 'The store sells legendary things', 'big-golden-gun'), 'gear-golden-gun': step('way-store-gun', 'Golden Flintlock Pistols', 'big-golden-gun', undefined, 'The pistols in the store’s menu') } },
  templar: { photo: 'big-templar', alt: 'Edward in the Templar Armor', stats: [], note: '', poster: 'way-lucia', parts: [['Opía Apito', 65], ['Rhona Dinsmore', 975], ['Antó', 1851], ['Upton Travers', 2856]], steps: {
    'way-first-key': step('way-cove', 'Key 1 of 5', 'big-templar'), 'q-h2': step('way-rhona', 'Key 2 of 5', 'big-templar'), 'q-h4': step('way-upton', 'Key 3 of 5', 'big-templar'), 'q-h3': step('way-anto', 'Key 4 of 5', 'big-templar'), 'q-h1': step('way-opia', 'Key 5 of 5 and the Rabbit’s Foot', 'big-templar', 'way-lucia'), 'gear-templar': step('way-manor', 'Templar Armor and the Templar Cross', 'big-templar', 'way-gate') } },
  mayan: { photo: 'big-mayan', alt: 'Edward in the Mayan Outfit', stats: [], note: '', poster: 'way-stone', steps: {
    'way-stones': step('way-stone-map', 'The way to the door', 'big-mayan', 'way-stone'), 'gear-mayan': step('way-tulum', 'Mayan Outfit and the Yax Tun Pendant', 'big-mayan', 'way-door') } },
  bourgeoys: { photo: 'big-bourgeoys', alt: 'Le Bourgeoys Blades in the inventory', stats: [['Damage', 38], ['Takedowns in a row', 2]], note: '', poster: 'big-bourgeoys', steps: {
    'way-art': step('way-model', 'A marker for Bernard on your map', 'big-bourgeoys', 'way-store-art', 'The shelf with ship models in the manor'), 'gear-bourgeoys': step('way-butler', 'Le Bourgeoys Blades and the Found Coin', 'big-bourgeoys') } },
  'gold-order': { photo: 'big-gold-order', alt: 'Order of Gold on the counter of the general store', stats: [['Damage', 38], ['Takedowns in a row', 3]], note: '', poster: 'way-store-swords', steps: {
    'way-store': step('way-harbor', 'The store sells legendary things', 'big-gold-order'), 'gear-gold-order': step('way-store-swords', 'Order of Gold', 'big-gold-order', undefined, 'The swords in the store’s menu') } },
  drake: { photo: 'big-drake', alt: 'Edward in Captain Drake’s Outfit', stats: [['Damage of the swords', 38], ['Takedowns in a row', 2], ['Range of the pistols', 24]], note: '', poster: 'way-drake-s', steps: {
    'gear-drake-s': step('way-chest-s', 'Captain Drake’s Swords', 'way-drake-s'), 'gear-drake': step('way-chest-o', 'Captain Drake’s Outfit', 'big-drake'), 'gear-drake-gun': step('way-shop', 'Captain Drake’s Flintlocks', 'way-drake-gun', 'way-shop-in') } },
};
