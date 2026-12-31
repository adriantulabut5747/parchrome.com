// Can I...? What players type into Google about Mirage, each with a yes or a no. `tells` = the answer gives the story away.
import type { Ask } from '../Can';
const M = '/assassins-creed/mirage/';
export const TOPICS: readonly { id: string; name: string; asks: readonly Ask[] }[] = [
  { id: 'travel', name: 'Travel and missions', asks: [
    { q: 'Can I play on after the story?', a: 'Yes', why: 'The game puts you back in Baghdad, and everything you didn’t do is still there.' },
    { q: 'Can I go back to Alamut?', a: 'No', why: 'You only see it in the story, and there is nothing to collect in it.' },
    { q: 'Can I play a mission again?', a: 'Yes', why: 'Since update 1.1.0. Open the investigation board and pick Animus Sequences. Main missions and contracts are both in there.' },
    { q: 'Can I start Valley of Memory early?', a: 'Yes', why: 'Even as a new game, straight from the main menu. The expansion is free.', more: ['How to start it', M + 'valley-of-memory'] },
    { q: 'Can I travel between Baghdad and AlUla?', a: 'Yes', why: 'Any time once the expansion is open. The button is on the world map.' }] },
  { id: 'game', name: 'Your game', asks: [
    { q: 'Can I play again and keep my gear?', a: 'Yes', why: 'Finish the story, then pick New Game+ in the main menu. Gear, skills, tools and what you collected come along, and you can skip the first chapter.' },
    { q: 'Can I change the difficulty?', a: 'Yes', why: 'Any time: Options, Gameplay. There are five, and a Custom one that you set yourself.' },
    { q: 'Can I play with only one life?', a: 'Yes', why: 'Turn on Full Synchronization when you start New Game+. If you die, you begin again after Alamut. It has no saves by hand and none in the cloud.' },
    { q: 'Can I move my save to another console or PC?', a: 'Yes', why: 'It is in the cloud. Use the same Ubisoft account on both. Things you bought in a shop don’t come along.' },
    { q: 'Can I miss something for good?', a: 'Yes', why: 'One achievement: You Snooze, You Lose. Only some guards carry a key, so do it early.', more: ['How to get it', M + 'checklist'] }] },
  { id: 'gear', name: 'Gear and skills', asks: [
    { q: 'Can I take my skill points back?', a: 'Yes', why: 'For free, as often as you like. Hold the reset button in the Skills menu. Only Extra Tool Capacity can’t be taken back. If you take back Engineer, your tools lose those upgrades until you visit the Banu Musa again.' },
    { q: 'Can I change how my gear looks?', a: 'Yes', why: 'A costume covers any outfit and keeps its power. A sword or dagger can look like any other one you own.' },
    { q: 'Can I wear one outfit and use the power of another?', a: 'No', why: 'Only costumes change the look. They have no power of their own.' },
    { q: 'Can I jump by myself, like in the old games?', a: 'Yes', why: 'Turn on Free Jump in the options. It came with update 1.1.0, with a Modern set of buttons that fits it.' }] },
  { id: 'story', name: 'Story', asks: [
    { q: 'Can I choose how the story goes?', a: 'No', why: 'You pick some answers, but the missions and the ending are the same for everyone.' },
    { q: 'Can I have a romance?', a: 'No', why: 'There is none in this game.' },
    { q: 'Do I need Valhalla to understand it?', a: 'No', why: 'It plays years before Valhalla. If you know that game, the ending says more to you.' },
    { q: 'Is the jinni from Basim’s dreams real?', a: 'No', why: 'It is a part of Basim himself: a memory of someone who lived long before him.', tells: true }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/mirage/can/${id}.webp`;
