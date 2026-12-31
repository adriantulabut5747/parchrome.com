// Can I...? What players type into Google about Valhalla, each with a yes or a no. `tells` = the answer gives the story away.
export interface Ask { q: string; a: 'Yes' | 'No'; why: string; tells?: true; more?: readonly [text: string, href: string] }
const V = '/assassins-creed/valhalla/';
export const TOPICS: readonly { id: string; name: string; asks: readonly Ask[] }[] = [
  { id: 'travel', name: 'Travel', asks: [
    { q: 'Can I go back to Norway?', a: 'Yes', why: 'Any time. Open the Atlas and pick it.' },
    { q: 'Can I go back to Vinland?', a: 'Yes', why: 'The Atlas takes you there too.' },
    { q: 'Can I go back to Asgard and Jotunheim?', a: 'Yes', why: 'Drink the potion in Valka’s hut again.' },
    { q: 'Can I play on after the story?', a: 'Yes', why: 'Every region stays open. Finished quests don’t come back.' },
    { q: 'Can I start the expansions early?', a: 'Yes', why: 'Once you have your village and one alliance.', more: ['How each one starts', V + 'expansions-and-extras'] }] },
  { id: 'you', name: 'You', asks: [
    { q: 'Can I switch between the two Eivors?', a: 'Yes', why: 'Any time, in the Animus menu.' },
    { q: 'Can I change my hair and tattoos?', a: 'Yes', why: 'At a tattoo shop. Your village can build one at level 2.' },
    { q: 'Can I take my skill points back?', a: 'Yes', why: 'All of them, for free, as often as you like.' },
    { q: 'Can I change the difficulty?', a: 'Yes', why: 'Any time: Options, Gameplay. Fights, stealth and exploring each have their own.' },
    { q: 'Can I move my save from PC to console?', a: 'Yes', why: 'It is in the cloud. Use the same Ubisoft account on both.' }] },
  { id: 'gear', name: 'Gear', asks: [
    { q: 'Can I play again and keep my gear?', a: 'Yes', why: 'New Game Plus came with update 1.8.0. Finish the quest Holy Day, then load that save and save once more.' },
    { q: 'Can I change how my gear looks?', a: 'Yes', why: 'Your blacksmith makes any piece look like another one you own.' },
    { q: 'Can I sell weapons and armor?', a: 'No', why: 'Only trinkets. What you don’t use goes in the Stash at home.' },
    { q: 'Can I miss something for good?', a: 'No', why: 'Not since patch 1.1.0. You can go back for everything.' }] },
  { id: 'story', name: 'Story', asks: [
    { q: 'Can I save Dag?', a: 'No', why: 'You only choose if he gets his axe. Give it to him.', tells: true },
    { q: 'Can I save Soma?', a: 'No', why: 'She falls later in the story, whoever you name as the traitor.', tells: true },
    { q: 'Can I beat Odin?', a: 'Yes', why: 'Not with a weapon. Lose once, take the axe out of your hand in the inventory, then run for the door.', tells: true },
    { q: 'Can I keep Sigurd with me?', a: 'Yes', why: 'Make fewer than three wrong choices.', tells: true, more: ['See your five choices', V + 'choices-and-romance'] }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/valhalla/can/${id}.webp`;
