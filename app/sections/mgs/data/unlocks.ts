// The Phantom Pain: the 20 key items and what each one opens. Places and rewards agree in Gamer Guides, GameZone, Gosu Noob and Gamepressure.
export interface KeyItem { id: string; name: string; how: string; gets: string; kind: 'find' | 'earn'; /** It has a place on our map. */ pin?: boolean; hush?: boolean }
const find = (id: string, name: string, how: string, gets: string, hush?: boolean): KeyItem => ({ id: 'v-key-' + id, name, how, gets, kind: 'find', pin: true, hush });
const earn = (id: string, name: string, how: string, gets: string, hush?: boolean): KeyItem => ({ id: 'v-key-' + id, name, how, gets, kind: 'earn', hush });
export const KEYS: KeyItem[] = [
  find('childrens-reward', 'Children’s Reward', 'Finish Mission 18, Blood Runs Deep.', 'Water Pistol'),
  find('first-aid', 'First Aid Manual', 'Go back to Masa Village after Mission 18 and search it.', 'Tactical Fulton suit for D-Dog'),
  find('machete', 'Skulls Machete', 'Finish Mission 29, Metallic Archaea.', 'Task-Arm SM for D-Walker'),
  find('conch', 'Conch Shell', 'Win Side Op 113 with your hands only.', 'The Fulton that lifts children'),
  find('memento', 'Strangelove’s Memento', 'Use the computer in Side Op 143.', 'Bandana'),
  find('man-on-fire', 'Man on Fire (Corpse)', 'Look at the body in Side Op 144.', 'Furicorn uniform for D-Horse', true),
  find('quiet-report', 'Quiet’s Examination Report', 'Watch the scene where Quiet is questioned, or finish Mission 40.', 'Gray XOF uniform for Quiet'),
  find('handkerchief', 'Handkerchief', 'Finish Mission 40, the harder duel with Quiet.', 'Sniper Wolf uniform for Quiet'),
  find('emmerich', 'Emmerich’s Research Notes', 'Play on after Mission 43 until the scene where Emmerich leaves.', 'The full Stealth Camo', true),
  earn('mark', 'Master Certificate (Marking)', 'Mark 500 soldiers.', 'Your marks also tell decoys from soldiers'),
  earn('fulton', 'Master Certificate (Fulton)', 'Lift out 500 soldiers.', 'The best grade of Fulton'),
  earn('fulton-2', 'Grand Master Certificate (Fulton)', 'Lift out 1,000 soldiers.', 'Fulton Ballista for D-Walker'),
  earn('box', 'Master Certificate (Box)', 'Take every delivery invoice of one land: 12 in Afghanistan or 9 in Africa.', 'Wet-weather box, C-Box (WR)'),
  earn('box-2', 'Grand Master Certificate (Box)', 'Take all 21 invoices.', 'Smoke box, C-Box (SMK)'),
  earn('standard', 'Master Certificate (Standard)', 'Finish every normal story mission.', 'Cyborg Ninja suit'),
  earn('standard-2', 'Grand Master Certificate (Standard)', 'Get an S rank in every normal story mission.', 'Raiden suit'),
  earn('elite', 'Master Certificate (Elite)', 'Finish every harder repeat of a mission.', 'Naked (Silver) and a silver arm'),
  earn('elite-2', 'Grand Master Certificate (Elite)', 'Get an S rank in every harder repeat.', 'Naked (Gold)'),
  earn('star', 'Star of Bethlehem', 'Finish Mission 46.', 'Infinity Bandana', true),
  earn('codename', 'Codename: Big Boss', 'Finish Mission 46.', 'Leather Jacket', true),
];

/** Side Ops, missions and tapes on the way to Mission 46. Gamepressure, Gamer Guides, Shacknews and Twinfinite. */
export const TRUTH: { id: string; pic: string; name: string; text: string; hush?: string }[] = [
  { id: 'story', pic: 'mgv-st22', name: 'Finish Missions 1 to 31', text: 'That is all of Chapter 1.' },
  { id: 'm32', pic: 'mgv-m32-4', name: 'Mission 32, To Know Too Much', text: 'It opens at the start of Chapter 2.' },
  { id: 'm35', pic: 'mgv-m35-4', name: 'Mission 35, Cursed Legacy', text: 'You can skip the harder repeats in between, like Mission 33.' },
  { id: 'm38', pic: 'mgv-m38-1', name: 'Mission 38, Extraordinary', text: 'Find a film in the ruins and carry it out. A quiet, short job.' },
  { id: 'm41', pic: 'mgv-m41-2', name: 'Mission 41, Proxy War Without End', text: 'Bring rockets, or the best Fulton you have for the vehicles.' },
  { id: 'side', pic: 'mgv-so131-2', name: 'Every yellow Side Op', text: 'Yellow means important. Numbers 143 and 145 to 149 are the ones most players have left.' },
  { id: 'm43', pic: 'mgv-m43-2', name: 'Mission 43, Shining Lights, Even in Death', text: 'It plays at Mother Base and is mostly story.' },
  { id: 'tapes', pic: 'mgv-tapes-2', name: 'Play every tape with a yellow dot', text: 'Above all the six called “Questioning Huey”. They hold the door shut when you skip them.' },
  { id: 'scene', pic: 'mgv-st11', name: 'Go home when they call you', text: 'Fly to Mother Base each time a scene waits there.', hush: 'The last one is where the scientist is sent away.' },
  { id: 'm46', pic: 'mgv-m46-2', name: 'Play Mission 46', text: 'It shows up in the mission list. It is a long one, so keep time for it.' },
];
