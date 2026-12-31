// Can I...? What players ask about Resynced, each with a yes or a no.
import type { Topic } from '../Can';
const B = '/assassins-creed/black-flag/';
export const TOPICS: readonly Topic[] = [
  { id: 'game', name: 'The game', asks: [
    { q: 'Can I play again and keep my gear?', a: 'Yes', why: 'New Game+ came with update 1.0.8. You keep weapons, outfits, money, the Jackdaw and your fleet’s ships. The quests, the officers and the forts start again. It works up to five times.' },
    { q: 'Can I play a single mission again?', a: 'No', why: 'There is no menu for it. Load an older save, or start New Game+.' },
    { q: 'Can I move my save from PC to console?', a: 'Yes', why: 'It is in the cloud. Use the same Ubisoft account on both.' },
    { q: 'Can I play without internet?', a: 'Yes', why: 'You only have to be online once, to install it.' },
    { q: 'Can I play with friends?', a: 'No', why: 'The multiplayer of the 2013 game is gone.' },
    { q: 'Can I play Freedom Cry?', a: 'No', why: 'Adéwalé’s own story isn’t in Resynced. It is still sold with the 2013 game.' }] },
  { id: 'you', name: 'Edward', asks: [
    { q: 'Can I change the difficulty?', a: 'Yes', why: 'Any time. Fights, sneaking, the sea and activities each have their own. Nightmare is there too: enemies hit 1.8 times as hard and one shot can kill you.' },
    { q: 'Can I turn off running out of air?', a: 'Yes', why: 'System, Options, Gameplay, Play Style, Unlimited Oxygen. You can also stop the sharks from attacking.' },
    { q: 'Can I change how my weapons look?', a: 'Yes', why: 'In the inventory, press Customize on a weapon. It can look like any other one of its kind that you own.' },
    { q: 'Can I wear an outfit for its power?', a: 'No', why: 'The ones you find only change your looks. Swords, pistols and trinkets have the powers.', more: ['See them all', B + 'weapons-and-outfits'] },
    { q: 'Can I climb like in the old game?', a: 'Yes', why: 'Turn on Advanced Parkour in the options. Then you jump and drop where you want.' },
    { q: 'Can I miss something for good?', a: 'No', why: 'Every place stays open after the story.' }] },
  { id: 'sea', name: 'The sea', asks: [
    { q: 'Can the ship sail by itself?', a: 'Yes', why: 'Put a marker on the map, then hold triangle, Y or E at the wheel. It is called Follow Sea.' },
    { q: 'Can I pick the song?', a: 'Yes', why: 'Hold down on the pad, or C on a keyboard. Press right, or V, to turn the singing on or off.' },
    { q: 'Can I keep a legendary ship?', a: 'No', why: 'You can only sink them, but you get their hull, sails, wheel and figurehead.', more: ['How to beat each one', B + 'legendary-ships'] },
    { q: 'Can I fight them again?', a: 'Yes', why: 'They come back after a while.' },
    { q: 'Can I swim over and climb on board?', a: 'No', why: 'That trick from 2013 is gone. The fight has its own piece of sea.' },
    { q: 'Can I have a pet on the ship?', a: 'Yes', why: 'Change it in the captain’s cabin. In the quest Cat Distribution System a stray joins you.' }] },
  { id: 'places', name: 'Places', asks: [
    { q: 'Can I go everywhere from the start?', a: 'No', why: 'The map opens in Sequence 4. Príncipe comes in Sequence 9 and Long Bay at the end of Sequence 10.' },
    { q: 'Can I dig without a treasure map?', a: 'No', why: 'You need the map in your bag, even when you know the spot.', more: ['All 30 maps', B + 'treasure-maps'] },
    { q: 'Can I raid a warehouse twice?', a: 'Yes', why: 'The guards come back after two hours, and missions of your fleet fill the stores again.' },
    { q: 'Can I win a board game with help?', a: 'Yes', why: 'Our tool shows you the best move.', more: ['Open Board Games', B + 'board-games'] },
    { q: 'Can I dive anywhere?', a: 'Yes', why: 'In every sea and lake. Only the big shipwrecks need the diving bell, which comes with the story in Sequence 6.' },
    { q: 'Can I skip the night?', a: 'Yes', why: 'Hold right on the pad, or X on a keyboard.' }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/black-flag/can/${id}.webp`;
