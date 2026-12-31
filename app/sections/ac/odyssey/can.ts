// Can I...? What players type into Google about Odyssey, each with a yes or a no. `tells` = the answer gives the story away.
import type { Topic } from '../Can';
const O = '/assassins-creed/odyssey/';
export const TOPICS: readonly Topic[] = [
  { id: 'travel', name: 'Travel', asks: [
    { q: 'Can I go back to Kephallonia?', a: 'Yes', why: 'Any time, by ship or fast travel.' },
    { q: 'Can I sail anywhere right away?', a: 'Yes', why: 'Once you have your ship, no border stops you. The people there may be far too strong for you.', more: ['Where to go at your level', O + 'level-and-money'] },
    { q: 'Can I play on after the story?', a: 'Yes', why: 'The whole map stays open. The cult and the monsters each have an end of their own, too.' },
    { q: 'Can I start Atlantis early?', a: 'Yes', why: 'At level 28, once the door on Thera is open and The Heir of Memories is done. You don’t need the first expansion. Or take the shortcut from the main menu.', more: ['How each one starts', O + 'expansions-and-extras'] }] },
  { id: 'you', name: 'You', asks: [
    { q: 'Can I switch between Kassandra and Alexios?', a: 'No', why: 'You choose once, at the start. In New Game Plus you may choose again.' },
    { q: 'Can I take my skill points back?', a: 'Yes', why: 'All of them, in the skills menu. It costs a little money.' },
    { q: 'Can I hide my helmet?', a: 'Yes', why: 'In the inventory. You keep what it does.' },
    { q: 'Can I romance more than one person?', a: 'Yes', why: 'As many as you like. Only Kyra and Thaletas make you choose.', more: ['Everyone you can love', O + 'choices#romance'] },
    { q: 'Can I move my save from PC to console?', a: 'No', why: 'Odyssey is too old for that. From PS4 to PS5, or Xbox One to Series X, it works.' }] },
  { id: 'gear', name: 'Gear', asks: [
    { q: 'Can I play again and keep my gear?', a: 'Yes', why: 'New Game Plus opens after the main story. You keep your level, skills, gear and ship.' },
    { q: 'Can I keep a weapon I like?', a: 'Yes', why: 'Any blacksmith brings it up to your level.' },
    { q: 'Can I change how my gear looks?', a: 'Yes', why: 'In the inventory, for free. Any piece can look like another one you have owned, but a spear not like a sword.' },
    { q: 'Can I go past level 50?', a: 'Yes', why: 'Up to 99 since 2019.' },
    { q: 'Can I use a shield?', a: 'No', why: 'Only your enemies have them. You parry with both shoulder buttons.' },
    { q: 'Can I miss something for good?', a: 'Yes', why: 'Quests with an hourglass run out. And if you kill the one who gives a quest, it is gone.' }] },
  { id: 'story', name: 'Story', asks: [
    { q: 'Can I get my whole family back?', a: 'Yes', why: 'It takes six right answers, and the first comes early.', tells: true, more: ['Tap your choices', O + 'endings'] },
    { q: 'Can I save Phoibe?', a: 'No', why: 'Nothing you say changes it.', tells: true },
    { q: 'Can I save Perikles?', a: 'No', why: 'You always come too late.', tells: true },
    { q: 'Can I save Brasidas?', a: 'No', why: 'He falls at Amphipolis, whatever you did before.', tells: true },
    { q: 'Can I spare Lagos?', a: 'Yes', why: 'Only if you dealt with the Monger in the cave, with Brasidas.', tells: true, more: ['What each answer does', O + 'choices#choices'] }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/odyssey/can/${id}.webp`;
