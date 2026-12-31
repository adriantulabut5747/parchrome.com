// Can I...? What players ask about each game, with a yes or a no. `tells` = the answer gives the story away.
import type { Topic } from '../../ac/Can';
import { HOME, onMap, type Which } from '../core';
const T = HOME + '/tools/', G = HOME + '/guides/';
export const TOPICS: Record<Which, readonly Topic[]> = {
  v: [
    { id: 'v-play', name: 'Playing', asks: [
      { q: 'Can I change the difficulty?', a: 'No', why: 'There is only one. If you die a few times in one place, the game offers you the Chicken Hat: guards go easy on you while you wear it.' },
      { q: 'Can I play a mission again?', a: 'Yes', why: 'Any of them, from the helicopter, as often as you like.' },
      { q: 'Can I miss something for good?', a: 'No', why: 'Every mission and Side Op can be played again.', more: ['What you still miss', T + 'save-check?game=v'] },
      { q: 'Can I play without the internet?', a: 'Yes', why: 'The whole story. Only three trophies need it.', more: ['See which', T + 'trophies?game=v'] },
      { q: 'Can I bring my Ground Zeroes save?', a: 'Yes', why: 'Upload it in Ground Zeroes, then load it here. Its online service ended in May 2022 on PS4 and Xbox One. A PS4 player could still do it in 2024, but we can’t promise it.' }] },
    { id: 'v-home', name: 'Base and buddies', asks: [
      { q: 'Can I take two buddies at once?', a: 'No', why: 'One at a time. You can call another one in the middle of a mission.', more: ['All four buddies', T + 'gear#buddies'] },
      { q: 'Can I drive the tanks I steal?', a: 'Yes', why: 'Send them home with a balloon, then have them dropped where you need them.' },
      { q: 'Can I make my weapons fit me?', a: 'Yes', why: 'Once the gunsmith works for you. He comes from three Side Ops.', more: ['The three Side Ops', G + 'v-side-ops'] },
      { q: 'Can I bring Hideo Kojima home?', a: 'Yes', why: 'He is the man in Side Op 112, Intel Agent Extraction.' },
      { q: 'Can I be invisible?', a: 'Yes', why: 'With the Stealth Camo. You can’t get an S rank with it.', more: ['How to get it', T + 'unlocks'] }] },
    { id: 'v-gear', name: 'S ranks and gear', asks: [
      { q: 'Can I get an S rank with a loud fight?', a: 'Yes', why: 'The score counts speed most of all. A fast mission with an alarm can still be an S.', more: ['The easy ways', T + 's-rank'] },
      { q: 'Can I do the tasks in another run?', a: 'Yes', why: 'Tasks add up. Get the S rank in one run and the tasks in the next.' },
      { q: 'Can I have ammo without end?', a: 'Yes', why: 'With the Infinity Bandana. It opens late, after the real ending.', more: ['The way there', T + 'unlocks#ending'] },
      { q: 'Can I use a helicopter in an S rank?', a: 'No', why: 'Support helicopters and rockets from above cap your rank at A.' }] },
    { id: 'v-story', name: 'Story', asks: [
      { q: 'Can I skip the old missions in Chapter 2?', a: 'Yes', why: 'All of them with Extreme, Subsistence or Total Stealth in the name.', more: ['What to do instead', T + 'unlocks#ending'] },
      { q: 'Can I keep Quiet?', a: 'Yes', why: 'She stays as long as you don’t start Side Op 150. Gone already? Play Mission 11 again and again until its name says Reunion.', tells: true, more: ['All about Quiet', T + 'gear#quiet'] },
      { q: 'Can I save everyone in Mission 43?', a: 'No', why: 'The people who are sick can’t be saved, whatever you do.', tells: true },
      { q: 'Can I play Mission 51?', a: 'No', why: 'It was never finished. Half-done scenes of it are on the disc of the Collector’s Edition.', tells: true }] },
  ],
  delta: [
    { id: 'd-play', name: 'Playing', asks: [
      { q: 'Can I change the difficulty?', a: 'No', why: 'Not during a run. You pick it when you start a new game, also with New Game Plus.', more: ['The six levels', T + 'styles#levels'] },
      { q: 'Can I switch between New and Legacy Style?', a: 'Yes', why: 'Any time in the options, but you start the area again from its entrance.', more: ['The difference', T + 'styles'] },
      { q: 'Can I play again and keep my things?', a: 'Yes', why: 'Camos, frogs and ducks stay with you.' },
      { q: 'Can I miss something?', a: 'Yes', why: 'Six doors close behind you. What you miss waits in your next run.', more: ['What to take first', G + 'delta-last-chances'] },
      { q: 'Can I get the platinum without playing online?', a: 'Yes', why: 'No trophy needs Fox Hunt.' }] },
    { id: 'd-gear', name: 'Camo and gear', asks: [
      { q: 'Can I be invisible?', a: 'Yes', why: 'With the Stealth Camo, for all 64 frogs or a run without an alert. FOXHOUND doesn’t allow it.', more: ['Both ways', T + 'no-alert?game=delta'] },
      { q: 'Can I have ammo without end?', a: 'Yes', why: 'With the Infinity face paint: bring a live Tsuchinoko to the end.', more: ['Where to catch it', onMap('d-food-tsuchinoko')] },
      { q: 'Can I get every camo without paying?', a: 'No', why: 'A few belong to the Deluxe Edition. They are only for looks, and no trophy needs them.', more: ['All camos', T + 'camo#camos'] },
      { q: 'Can I be a crocodile?', a: 'Yes', why: 'Take the cap in the swamp and swim. Guards run from you.', more: ['On the map', onMap('d-gear-croc')] }] },
    { id: 'd-modes', name: 'Other modes', asks: [
      { q: 'Can I play Fox Hunt with friends on another console?', a: 'No', why: 'Only with players on the same platform.' },
      { q: 'Can I catch the apes on Xbox?', a: 'No', why: 'Snake vs Monkey is on PlayStation and Steam. Xbox gets Bomberman instead.' },
      { q: 'Can I play the old Snake Eater in it?', a: 'No', why: 'Legacy Style only brings back its camera and buttons. The game from 2004 is in the Master Collection Vol. 1.' },
      { q: 'Can I take photos?', a: 'Yes', why: 'The game has a photo mode, and a camera to find in the lab.', more: ['The camera', onMap('d-gear-camera')] }] },
    { id: 'd-story', name: 'Bosses and story', asks: [
      { q: 'Can I finish without killing anyone?', a: 'Yes', why: 'Bosses too. Take their STAMINA down to nothing and they leave you their camo.', more: ['Every boss', T + 'bosses'] },
      { q: 'Can I skip the fight with The End?', a: 'Yes', why: 'Two ways: one shot long before the fight, or a clock set eight days ahead.', more: ['How', T + 'easter-eggs?game=delta'] },
      { q: 'Can I go back to an earlier area?', a: 'Yes', why: 'Until a door closes for good. There are six of them.', more: ['The six doors', G + 'delta-last-chances'] },
      { q: 'Can I save The Boss?', a: 'No', why: 'The story always ends the same way. You have to pull the trigger yourself.', tells: true }] },
  ],
};
/** The picture over a topic. */
export const CAN_PIC: Record<string, string> = { 'v-play': 'mgv-st15', 'v-home': 'mgv-st19', 'v-gear': 'mgv-st25', 'v-story': 'mgv-st13', 'd-play': 'mgs-st04', 'd-gear': 'mgs-st02', 'd-modes': 'mgs-st10', 'd-story': 'mgs-st03' };
