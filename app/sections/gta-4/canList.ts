// The questions of the Can I page. Sources: Grand Theft Wiki, Rockstar's note on the PC update of 2020, and our own pages (each linked).
import type { Topic } from '../ac/Can';

const G = '/gta-4/';
export const TOPICS: readonly Topic[] = [
  { id: 'city', name: 'In the city', asks: [
    { q: 'Can I go to every island from the start?', a: 'No', why: 'The bridges are closed at first, and crossing one gives you six stars. The story opens them. The last island is free after Three Leaf Clover.', more: ['All missions', G + 'missions'] },
    { q: 'Can I fly a plane?', a: 'No', why: 'Only helicopters. Rockstar said there are no planes “because it’s just a city”.', more: ['Call a helicopter', G + 'cheats'] },
    { q: 'Can I swim?', a: 'Yes', why: 'But you can’t dive, and after a long time in the water Niko loses health.' },
    { q: 'Can I buy a house?', a: 'No', why: 'There are five safehouses, and the story gives them to you. One of them depends on a choice.', more: ['All choices', G + 'choices'] },
    { q: 'Can I go inside the statue?', a: 'Yes', why: 'Land a helicopter at her feet. Go through the door with the sign “No Hidden Content This Way” and climb the ladder. A beating heart hangs up there.' },
  ] },
  { id: 'niko', name: 'Niko', asks: [
    { q: 'Can I tune my car?', a: 'No', why: 'A Pay ’n’ Spray repairs it and gives it another color. That is all.', more: ['The best cars', G + 'cars'] },
    { q: 'Can I get a haircut or a tattoo?', a: 'No', why: 'You can only change Niko’s clothes.' },
    { q: 'Can I date more than one person?', a: 'Yes', why: 'There are five of them, and each one likes other places.', more: ['Who likes what', G + 'friends'] },
    { q: 'Can I keep dating Kate until the end?', a: 'No', why: 'She is gone after the mission That Special Someone.', tells: true, more: ['Friends and dates', G + 'friends'] },
  ] },
  { id: 'story', name: 'The story', asks: [
    { q: 'Can I play a mission again?', a: 'No', why: 'Not in the main game, so save in another slot before one you like. In The Ballad of Gay Tony you can.' },
    { q: 'Can I keep playing after the end?', a: 'Yes', why: 'The whole city stays open, and you can still finish everything that counts for 100%.', more: ['What counts', G + 'tracker'] },
    { q: 'Can I still get 100% after a choice?', a: 'Yes', why: 'None of the eight choices changes what the game counts.' },
    { q: 'Can I see both endings on one save?', a: 'Yes', why: 'Save in a free slot after the mission One Last Thing. Play one ending, load that save and pick the other.', more: ['What each one gives', G + 'choices#ending'] },
  ] },
  { id: 'game', name: 'On your PC or console', asks: [
    { q: 'Can I still play it online?', a: 'No', why: 'Rockstar took online play out of the PC version in 2020. HappinessMP is a free mod that brings it back.', more: ['See the mod', G + 'mods'] },
    { q: 'Can I play the two episodes too?', a: 'Yes', why: 'The Lost and Damned and The Ballad of Gay Tony are in the Complete Edition, the one that is sold now.' },
    { q: 'Can I play it on a PS5?', a: 'No', why: 'On PlayStation it only came out for the PS3. An Xbox One or Series X or S does run the Xbox 360 version.' },
    { q: 'Can I play it on a Steam Deck?', a: 'Yes', why: 'With a free mod and one line in the launch options.', more: ['What to do', G + 'fix#deck'] },
    { q: 'Can I use cheats and still get achievements?', a: 'Yes', why: 'Most cheats block nothing. The health, weapon and police numbers block four achievements on that save.', more: ['Which ones', G + 'cheats'] },
    { q: 'Can I take my save to a new PC?', a: 'Yes', why: 'Copy the folder by hand. Steam doesn’t do it for you.', more: ['Where it is', G + 'fix#save'] },
  ] },
];
