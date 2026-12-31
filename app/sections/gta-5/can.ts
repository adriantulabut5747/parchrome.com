// Can I...? The questions about GTA V's story mode, each with a yes or a no. `tells`: the answer gives the story away.
import type { Topic } from '../ac/Can';

export const TOPICS: readonly Topic[] = [
  { id: 'story', name: 'The story', asks: [
    { q: 'Can I keep playing after the last mission?', a: 'Yes', why: 'The world stays open, and side missions and collectibles wait for you.' },
    { q: 'Can I play a mission again?', a: 'Yes', why: 'Pause the game and open Game, then Replay Mission. Your story and your money stay as they are.', more: ['Every mission', '/gta-5/tools/missions'] },
    { q: 'Can I skip a mission that is too hard?', a: 'Yes', why: 'Fail three times at the same place and the game offers to skip that part. A few missions don’t offer it.' },
    { q: 'Can I start again with everything I own?', a: 'No', why: 'There is no New Game Plus. A new game starts from zero, so make it in another save slot.' },
    { q: 'Can I miss something for good?', a: 'Yes', why: 'Two crew members, a few cars and whatever one of the three had left when the story ends.', more: ['The save check', '/gta-5/tools/save-check'] },
    { q: 'Can all three stay alive?', a: 'Yes', why: 'Pick the third choice at the end, called Deathwish.', tells: true, more: ['The endings', '/gta-5/guides/endings'] },
  ] },
  { id: 'money', name: 'Money and cars', asks: [
    { q: 'Is there a cheat for money?', a: 'No', why: 'No version has one. The stock market does the same job without a cheat.', more: ['The stock market', '/gta-5/tools/stocks'] },
    { q: 'Can I give money to another character?', a: 'No', why: 'Each of the three has his own account.' },
    { q: 'Can I sell my cars?', a: 'No', why: 'Los Santos Customs only buys cars in GTA Online. In the story you can keep a car, not sell it.' },
    { q: 'Can I keep a car that I found?', a: 'Yes', why: 'Drive it into a garage you own.', more: ['Rare cars', '/gta-5/tools/rare-cars'] },
    { q: 'Can I get a lost car back?', a: 'Yes', why: 'Look at the police impound in Davis. It keeps some of the cars you leave behind, and you pay a fee for them.' },
    { q: 'Can I buy a house?', a: 'No', why: 'You can buy garages, hangars, a dock and businesses. The houses come with the story.' },
  ] },
  { id: 'world', name: 'The world', asks: [
    { q: 'Can I see the UFOs?', a: 'Yes', why: 'One lies in the sea from the first day. The other three wait for 100%.', more: ['Where they are', '/gta-5/tools/secrets'] },
    { q: 'Can I find the jetpack?', a: 'No', why: 'It is only painted on the wall of Mount Chiliad. Nobody ever found one in the story mode.' },
    { q: 'Can I play as an animal?', a: 'Yes', why: 'Eat one of the 27 peyote plants. They aren’t in the PS3 and Xbox 360 versions.', more: ['Where they grow', '/gta-5/guides/collectibles?kind=peyote'] },
    { q: 'Can I get into the army base?', a: 'Yes', why: 'You get four stars as soon as you are in, and tanks come after you.' },
    { q: 'Can I rob a bank on my own?', a: 'No', why: 'Banks belong to the missions. You can rob 19 stores, though.', more: ['All 19 stores', '/gta-5/map?kind=store'] },
    { q: 'Can I dive without a submarine?', a: 'Yes', why: 'Take the dinghy at the Sonar Collections Dock near Paleto Cove. When you jump off, you wear scuba gear.' },
  ] },
  { id: 'game', name: 'The game itself', asks: [
    { q: 'Can I play in first person?', a: 'Yes', why: 'On every version but PS3 and Xbox 360. Tap the camera button until you see through his eyes.' },
    { q: 'Can I make it easier?', a: 'No', why: 'There is no difficulty setting. You can change how much the aim helps you in the settings.' },
    { q: 'Can I get achievements with cheats on?', a: 'No', why: 'Cheats switch them off until you load a save made without them.', more: ['The cheats', '/gta-5/tools/cheats'] },
    { q: 'Can I use mods?', a: 'Yes', why: 'On PC, in the story mode. Never take them into GTA Online, it can get you banned.', more: ['The mods', '/gta-5/tools/mods'] },
    { q: 'Can I take my save from Legacy to Enhanced?', a: 'Yes', why: 'On PC, once for each account. It doesn’t work between a PC and a console.', more: ['How to move it', '/gta-5/tools/save-files#move'] },
    { q: 'Can I play the story on a Steam Deck?', a: 'Yes', why: 'Take Legacy. GTA Online doesn’t work there.', more: ['Set it up', '/gta-5/tools/fix#deck'] },
  ] },
];
const PIC: Record<string, string> = { story: 'crew', money: 'lambo', world: 'sign', game: 'desert' };
export const picOf = (id: string) => `/aaa/gta-5/pics/${PIC[id]}.webp`;
