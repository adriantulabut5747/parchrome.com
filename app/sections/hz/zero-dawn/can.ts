// Can I...? What players ask about Zero Dawn. Answers hold for both versions unless they name one. `tells` = the answer gives the story away.
import type { Topic } from '../../ac/Can';
const Z = '/horizon/zero-dawn/';
export const TOPICS: readonly Topic[] = [
  { id: 'world', name: 'The world', asks: [
    { q: 'Can I play on after the story?', a: 'Yes', why: 'You are back before the last mission, with all your gear. Everything else stays open.' },
    { q: 'Can I start The Frozen Wilds early?', a: 'Yes', why: 'As soon as you leave the valley where Aloy grew up. It is made for level 30 and up, though.' },
    { q: 'Can I miss something for good?', a: 'No', why: 'One power cell gets locked in for a long time, but that place opens again.', more: ['Where it is', Z + 'shield-weaver'] },
    { q: 'Can I ride every machine?', a: 'No', why: 'Only the Strider, the Broadhead and the Charger. And nothing in this game lets you fly.' },
    { q: 'Can I get a Thunderjaw on my side?', a: 'Yes', why: 'Clear the cauldron ZETA first. You can’t ride it, and it fights for you only for a while.', more: ['See all machines', Z + 'machine-hunter'] }] },
  { id: 'aloy', name: 'Aloy', asks: [
    { q: 'Can I take my skill points back?', a: 'No', why: 'You don’t need to. In the end you have enough points for every skill.' },
    { q: 'Can I change how my armor looks?', a: 'No', why: 'What you wear is what you see. Only face paints are extra, and you get those from New Game+.' },
    { q: 'Can I change the difficulty?', a: 'Yes', why: 'Any time in the settings. Only in New Game+ it stays as you picked it.' },
    { q: 'Can Aloy fall in love?', a: 'No', why: 'Some people try, but there is no romance in this game.' }] },
  { id: 'saves', name: 'Saves and versions', asks: [
    { q: 'Can I take my old save to the Remastered?', a: 'Yes', why: 'On the same system: PC to PC, or PlayStation to PlayStation.', more: ['How it works on PC', Z + 'save-files#help'] },
    { q: 'Can I move my PlayStation save to a PC?', a: 'No', why: 'Sony has no way to do it.' },
    { q: 'Can I play again and keep my gear?', a: 'Yes', why: 'Finish the story and start New Game+. Your gear, skills and level come along, but not the machines you could override.' },
    { q: 'Can I play on PC without a PlayStation account?', a: 'Yes', why: 'In the Remastered it is optional. With one you get trophies and the outfit Nora Valiant.' }] },
  { id: 'story', name: 'Story', asks: [
    { q: 'Can I save Rost?', a: 'No', why: 'He dies at the end of the Proving, whatever you do.', tells: true },
    { q: 'Can I let Nil live?', a: 'Yes', why: 'Say no to his duel. Then he comes to help you in the last battle.', tells: true },
    { q: 'Can I change how the story ends?', a: 'No', why: 'The ending is always the same. What you change is who fights beside you.', tells: true, more: ['See who comes', Z + 'last-mission'] },
    { q: 'Can I try the last battle again?', a: 'Yes', why: 'After the credits you are back before it. Go to bed in Olin’s house once more.', tells: true }] },
];
/** One of the gallery's pictures for each topic. */
export const PICS: Record<string, number> = { world: 2, aloy: 1, saves: 5, story: 8 };
