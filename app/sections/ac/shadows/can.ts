// Can I...? What players type into Google about Shadows, each with a yes or a no. `tells` = the answer gives the story away.
import type { Topic } from '../Can';
const S = '/assassins-creed/shadows/';
export const TOPICS: readonly Topic[] = [
  { id: 'you', name: 'Naoe and Yasuke', asks: [
    { q: 'Can I play only as Naoe, or only as Yasuke?', a: 'No', why: 'You pick freely most of the time, but some missions belong to one of them.' },
    { q: 'Can I switch between them any time?', a: 'Yes', why: 'Once Yasuke joins at the end of Act 1. Do it in the inventory, or when you fast travel.' },
    { q: 'Can I take my skill points back?', a: 'Yes', why: 'For free, one skill or all of them. The button is in the Mastery menu.' },
    { q: 'Can I change the difficulty?', a: 'Yes', why: 'Any time: Options, Gameplay. Fights and stealth each have their own.' },
    { q: 'Can I move my save from PC to console?', a: 'Yes', why: 'Use the same Ubisoft account on both. The expansion and shop items don’t move with it.' }] },
  { id: 'world', name: 'The world', asks: [
    { q: 'Can I play on after the story?', a: 'Yes', why: 'Every region stays open, and some boards only start then.', more: ['All target boards', S + 'target-boards'] },
    { q: 'Can I change the season myself?', a: 'Yes', why: 'When the circle on the world map is full. Until then it stays as it is.', more: ['Season Planner', S + 'season-planner'] },
    { q: 'Can I skip to the night?', a: 'Yes', why: 'With the Nando at level 2 in your hideout. Then hold up, or L on a keyboard, in a safe place.' },
    { q: 'Can my horse follow the road by itself?', a: 'Yes', why: 'Put a marker on the map and turn on Pathfinder. The horse follows the road to it.' },
    { q: 'Can I go to Awaji early?', a: 'No', why: 'Claws of Awaji opens after the stories of Naoe, Yasuke and Junjiro. Ubisoft says to come at level 60 or higher.' }] },
  { id: 'gear', name: 'Gear', asks: [
    { q: 'Can I play again and keep my gear?', a: 'Yes', why: 'New Game Plus keeps gear, skills, allies and the hideout. It is in the Memory menu once all three stories are done.' },
    { q: 'Can I change how my gear looks?', a: 'Yes', why: 'Build the Forge first. You can also hide what is on your head.' },
    { q: 'Can I sell gear?', a: 'Yes', why: 'At any gear vendor, many pieces at once.' },
    { q: 'Can I kill everyone with one assassination?', a: 'Yes', why: 'Turn on Guaranteed Assassination: Options, Gameplay. You still get achievements.' },
    { q: 'Can I miss something for good?', a: 'Yes', why: 'Allies you turn away, and one amulet. Every place stays open.', more: ['How to get every ally', S + 'allies-and-romance'] }] },
  { id: 'story', name: 'Story', asks: [
    { q: 'Can I get another ending?', a: 'No', why: 'The main story ends the same way for everyone. Your answers only change side quests and who joins you.', tells: true },
    { q: 'Can I save Katsuhime?', a: 'Yes', why: 'You have about three minutes after you read her note. If she dies, load the save.', tells: true, more: ['The fastest way', S + 'allies-and-romance#ally-katsuhime'] },
    { q: 'Can I be with Lady Oichi?', a: 'No', why: 'Yasuke can flirt with her, but it never becomes more.', tells: true },
    { q: 'Can I play more of Naoe’s story after the end?', a: 'Yes', why: 'In the expansion Claws of Awaji she looks for her mother. It starts with the quest The Puppet Show.', tells: true }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/shadows/can/${id}.webp`;
