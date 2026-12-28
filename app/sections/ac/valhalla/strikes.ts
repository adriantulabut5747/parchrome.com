// The five choices that decide if Sigurd stays. PowerPyx and GamesRadar: three strikes and he goes. xLetalis names the same five.
export const STRIKES = [
  { id: 'cargo', when: 'Leaving Norway', what: 'Sigurd wants to leave the cargo behind', good: 'Leave it', bad: 'Take it', tip: 'Taking it helps with your first building, and that is all you gain.' },
  { id: 'randvi', when: 'After a few alliances', what: 'Randvi asks you to go out with her', good: 'Stay friends', bad: 'Start a romance', tip: 'Not going at all is fine too. She asks again after the story, and then it costs nothing.' },
  { id: 'punch', when: 'Oxenefordscire, Blood from a Stone', what: 'The argument with Basim and Sigurd', good: 'Take a breath', bad: 'Punch them', tip: 'The heat of the moment is a trap. Don’t hit either of them.' },
  { id: 'dag', when: 'Ravensthorpe, after Cent', what: 'Dag lies beaten before you', good: 'Give him his axe', bad: 'Deny him his axe', tip: 'With the axe in his hand he goes to Valhalla.' },
  { id: 'judge', when: 'Ravensthorpe, after Suthsexe and Essexe', what: 'Sigurd takes over as judge', good: 'Support his judgment', bad: 'Say it isn’t fair', tip: 'He walks in during the second dispute, when you go into the longhouse.' },
] as const;
export type StrikeId = (typeof STRIKES)[number]['id'];
export const LIMIT = 3;
export const stays = (bad: readonly string[]) => bad.length < LIMIT;
