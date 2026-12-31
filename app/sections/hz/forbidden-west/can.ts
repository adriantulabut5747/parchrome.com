// Can I...? What players ask about Forbidden West and Burning Shores. `tells` = the answer gives the story away.
import type { Topic } from '../../ac/Can';
const F = '/horizon/forbidden-west/';
export const TOPICS: readonly Topic[] = [
  { id: 'world', name: 'The world', asks: [
    { q: 'Can I fly?', a: 'Yes', why: 'On a Sunwing, but only near the end. You learn it in the main quest The Wings of the Ten.' },
    { q: 'Can I breathe under water?', a: 'Yes', why: 'For as long as you like, once you have the Diving Mask from the main quest The Sea of Sands.' },
    { q: 'Can I play on after the story?', a: 'Yes', why: 'The whole map stays open. Only the place of the last quest closes.' },
    { q: 'Can I start Burning Shores early?', a: 'No', why: 'Finish the main story first, up to the quest Singularity. It needs a PS5 or a PC. The PS4 doesn’t have it.' },
    { q: 'Can I miss something for good?', a: 'Yes', why: 'Little: the scan of one machine, the Specter, and an errand.', more: ['How to be safe', F + 'stuck-at-99'] }] },
  { id: 'aloy', name: 'Aloy', asks: [
    { q: 'Can I take my skill points back?', a: 'Yes', why: 'For free, as often as you like. Open Skills and press the Options button.' },
    { q: 'Can I change how my armor looks?', a: 'Yes', why: 'Any outfit can look like another one you own. Its numbers stay the same.' },
    { q: 'Can I change the difficulty?', a: 'Yes', why: 'Any time, and you can set how hard you hit and get hit. Only Ultra Hard can’t be changed later.' },
    { q: 'Can I lose what doesn’t fit in my bag?', a: 'No', why: 'It goes to your stash. There is one in every settlement and shelter.' },
    { q: 'Can I get Platinum on Story difficulty?', a: 'Yes', why: 'Every trophy of the main game counts on Story. Only the extra set for New Game+ asks for Ultra Hard.' }] },
  { id: 'saves', name: 'Saves and versions', asks: [
    { q: 'Can I take my PS4 save to the PS5?', a: 'Yes', why: 'Copy the save to the PS5. Then pick the import in the title menu of the game.' },
    { q: 'Can I play again and keep my gear?', a: 'Yes', why: 'Finish the main story, then start New Game+ at the Base. Weapons, outfits, skills and level come along.' },
    { q: 'Can I start here without Zero Dawn?', a: 'Yes', why: 'It begins with a short look back. But it gives away how the first game ends.' }] },
  { id: 'story', name: 'Story', asks: [
    { q: 'Can I save Varl?', a: 'No', why: 'He dies in the quest Gemini, whatever you do.', tells: true },
    { q: 'Can I let Regalla live?', a: 'Yes', why: 'Then she fights beside you in Singularity. She doesn’t survive that quest either.', tells: true },
    { q: 'Can Aloy fall in love?', a: 'Yes', why: 'With Seyka, at the end of Burning Shores. You choose what Aloy says, and one answer is a kiss.', tells: true }] },
];
/** One of the gallery's pictures for each topic. */
export const PICS: Record<string, number> = { world: 2, aloy: 6, saves: 7, story: 5 };
