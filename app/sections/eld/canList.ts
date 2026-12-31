// Can I...? What people type into Google about Elden Ring, each with a yes or a no. `tells`: the answer gives the story away.
import type { Topic } from '~/sections/ac/Can';

const E = '/elden-ring/';
export const TOPICS: readonly Topic[] = [
  { id: 'start', name: 'Playing', asks: [
    { q: 'Can I pause?', a: 'Yes', why: 'With a trick, and only alone. Open Equipment, press the Help button (touchpad or View) and pick Menu Explanation. Everything stops while it is open.', more: ['Every button', E + 'tools/controls'] },
    { q: 'Can I make it easier?', a: 'No', why: 'There is no easy mode. More levels, a better weapon, a spirit or a friend make it easier.', more: ['What to get first', E + 'tools/get-these-early'] },
    { q: 'Can I walk past Margit?', a: 'Yes', why: 'A broken path along the cliffs, north and east of the castle, goes all the way around to Liurnia.', more: ['Where to go next', E + 'tools/areas'] },
    { q: 'Can I lose my runes for good?', a: 'Yes', why: 'They wait where you died. Die again before you touch them and they are gone.' },
    { q: 'Can I play on after the ending?', a: 'Yes', why: 'Say no when the game offers a new journey. You go on in your old world, and you can still start it later at Roundtable Hold.' },
    { q: 'Can I go back into the capital late in the game?', a: 'No', why: 'Not into the old one. After Maliketh it lies under ash, and what you left there is gone until a new journey.', tells: true, more: ['What to take first', E + 'tools/quests#before'] }] },
  { id: 'character', name: 'Your character', asks: [
    { q: 'Can I spend my levels again?', a: 'Yes', why: 'After you beat Rennala, for one Larval Tear each time. If you stop halfway, you keep the tear.', more: ['Where the tears are', E + 'map?kind=larval'] },
    { q: 'Can I change my class?', a: 'No', why: 'No stat goes below what your class started with. It matters little: you can move every point you added.' },
    { q: 'Can I change how I look?', a: 'Yes', why: 'For free, as often as you like. Use the mirror at Roundtable Hold, in the room next to the blacksmith.' },
    { q: 'Can I be forgiven for hitting someone?', a: 'Yes', why: 'Offer a Celestial Dew at the Church of Vows and they stop attacking you.', more: ['What it is', E + 'tools/what-for?q=Celestial%20Dew'] },
    { q: 'Can I bring back a dead merchant?', a: 'No', why: 'Their shop goes on, though. Pick up the bell they leave and give it to the Twin Maiden Husks.' },
    { q: 'Can I see every ending with one character?', a: 'Yes', why: 'One in each journey. You keep your level and your gear when you start again.', more: ['All six endings', E + 'tools/endings'] },
    { q: 'Can I undo the Frenzied Flame?', a: 'Yes', why: 'With Miquella’s Needle, in Farum Azula. You have to beat Malenia first.', tells: true, more: ['How to do it', E + 'tools/endings'] }] },
  { id: 'friends', name: 'Friends', asks: [
    { q: 'Can PC and PlayStation play together?', a: 'No', why: 'Only the same family of machines: PC with PC, PlayStation with PlayStation, Xbox with Xbox.' },
    { q: 'Can PS4 and PS5 play together?', a: 'Yes', why: 'And so can Xbox One and Xbox Series.' },
    { q: 'Can we play the whole game together?', a: 'Yes', why: 'On a PC, with the mod Seamless Co-op. The game’s own co-op ends after each boss.', more: ['Both ways', E + 'guides/co-op'] },
    { q: 'Can I help with a boss I already beat?', a: 'Yes', why: 'As the guest. You can’t call others for it into your own world any more.' },
    { q: 'Can someone attack me when I play alone?', a: 'No', why: 'Only when you have a guest or use the Taunter’s Tongue. Offline nobody can come in at all.' },
    { q: 'Can I play online with mods?', a: 'No', why: 'The anti-cheat has to be off for them, and with it off you play offline. Turning mods on and going online anyway gets accounts banned.', more: ['The best mods', E + 'tools/mods'] },
    { q: 'Can I take my save to another machine?', a: 'No', why: 'Only from PS4 to PS5, and between Xbox One and Xbox Series.' }] },
  { id: 'dlc', name: 'The expansion', asks: [
    { q: 'Can I start it right away?', a: 'No', why: 'Beat Radahn in Caelid and Mohg in Mohgwyn Palace. Then touch the arm that hangs out of the egg behind Mohg.', more: ['How to reach Mohg', E + 'tools/areas'] },
    { q: 'Can I go back and forth?', a: 'Yes', why: 'Any time, over the map. Your blessings only work in the Land of Shadow.' },
    { q: 'Can I play it after the ending?', a: 'Yes', why: 'In your old world. In a new journey you have to beat Radahn and Mohg again.' },
    { q: 'Can I use its weapons in the main game?', a: 'Yes', why: 'Everything you find there goes with you.' },
    { q: 'Can I get every achievement without it?', a: 'Yes', why: 'All 42 are from the main game.', more: ['The checklist', E + 'tools/checklist'] },
    { q: 'Can I get the Tarnished Pack in an old save?', a: 'Yes', why: 'Its weapons and armor lie in the world, and Torrent’s looks too. Only the two new classes need a new character.', more: ['Where each one lies', E + 'guides/tarnished-pack'] }] },
];
export const pic = (id: string) => `/aaa/elden-ring/can/${id}.webp`;
