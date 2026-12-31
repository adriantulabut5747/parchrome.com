// Can I...? What people ask about the game, with a yes or a no.
import type { Topic } from '~/sections/ac/Can';
import { HOME } from '../core';

export const TOPICS: readonly Topic[] = [
  { id: 'story', name: 'The story and the world', asks: [
    { q: 'Can I miss something for good?', a: 'No', why: 'Every side tale, collectible and trophy is still there after the story.' },
    { q: 'Can I go back to the first two regions in Act 3?', a: 'Yes', why: 'But not right away. Izuhara and Toyotama close when Act 3 starts, and open again a few tales later.' },
    { q: 'Can I go to Iki Island before I finish the story?', a: 'Yes', why: 'From Act 2 on. Play the tale Journey into the Past, which waits in Toyotama. Enemies there hit harder.' },
    { q: 'Can I leave Iki Island whenever I want?', a: 'No', why: 'You have to play the first tales there. After that you can sail back and forth.' },
    { q: 'Can I play a finished mission again?', a: 'No', why: 'Only by starting over in New Game+, with your gear and techniques.', more: ['What New Game+ adds', `${HOME}/tools/armor#baku`] },
    { q: 'Do my answers change the story?', a: 'No', why: 'They only change what people say to you. One choice at the very end is different.' },
    { q: 'Do I lose something with either ending?', a: 'No', tells: true, why: 'Spare Lord Shimura and the Ghost Armor gets a red dye, Vow of Vengeance. Kill him as he asks and it gets a white one, Righteous Punishment.' },
    { q: 'Can I choose my horse again later?', a: 'Yes', tells: true, why: 'Your first horse dies in the story. In Act 3 you pick a new color and a new name.' },
  ] },
  { id: 'fight', name: 'Fighting and gear', asks: [
    { q: 'Can I change the difficulty while I play?', a: 'Yes', why: 'At any time in the options, and no trophy asks for a hard one.' },
    { q: 'Can I give every armor its own charms?', a: 'Yes', why: 'Turn on loadouts in the options. The charms then change with the armor.' },
    { q: 'Can I sell what I don’t need?', a: 'Yes', why: 'Merchants pay supplies for linen and other materials. Keep what your next upgrade needs.', more: ['What each one is for', `${HOME}/tools/items`] },
    { q: 'Can I wear a mask and a helmet from another set?', a: 'Yes', why: 'Head and face are picked on their own. They only change how you look.' },
    { q: 'Can I start a Standoff everywhere?', a: 'No', why: 'Only when the button shows up, as you walk up to a group that hasn’t seen you.' },
    { q: 'Can I assassinate a Mongol leader?', a: 'No', why: 'A leader survives the first stab, but it takes a big part of his health.' },
  ] },
  { id: 'online', name: 'Online and saves', asks: [
    { q: 'Can I play the story with a friend?', a: 'No', why: 'The story is for one player. Legends is the part for two to four.', more: ['How Legends works', `${HOME}/tools/legends`] },
    { q: 'Can I play on PC without a PlayStation account?', a: 'Yes', why: 'The whole story and the achievements work without one. Only Legends asks for it.' },
    { q: 'Can PC and PlayStation play Legends together?', a: 'Yes', why: 'Invite each other from the friends list of your PlayStation account.' },
    { q: 'Can I play Legends on a Steam Deck?', a: 'No', why: 'Sony says online play doesn’t work there. The story does.' },
    { q: 'Can I take my PS4 save to a PS5?', a: 'Yes', why: 'The Director’s Cut on PS5 reads it, and the trophies you had come along. Back to a PS4 it doesn’t work.' },
    { q: 'Can I take my console save to a PC?', a: 'No', why: 'And not the other way either.', more: ['Saves to start from on PC', `${HOME}/tools/save-files`] },
  ] },
  { id: 'comfort', name: 'How it plays and looks', asks: [
    { q: 'Can I play in black and white like an old film?', a: 'Yes', why: 'That is Kurosawa Mode. On PC: Options, Game, Visuals. It also turns on Japanese voices with subtitles.' },
    { q: 'Can I skip the cutscenes?', a: 'Yes', why: 'But only in New Game+. The first time, you watch them.' },
    { q: 'Can I make the fights slower?', a: 'Yes', why: 'Lower Intensity Combat is in the accessibility options since patch 1.05. Enemies attack less often and you get more time.' },
    { q: 'Can I pet the foxes?', a: 'Yes', why: 'Follow one to its shrine and pray. Often it stays, and then a button shows up.' },
    { q: 'Can I turn on a small map in the corner?', a: 'No', why: 'There is none. Mark a place on the big map and the wind blows toward it.', more: ['The button for the wind', `${HOME}/tools/controls`] },
  ] },
];
