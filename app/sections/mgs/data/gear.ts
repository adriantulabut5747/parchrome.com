// The Phantom Pain: what to build first, the four buddies and the jobs they are best at.
// Gamer Guides, Gamepressure, GamesRadar, Push Square, SegmentNext, Twinfinite and VideoGamer; only what two of them agree on.
export const FIRST: { id: string; name: string; tag: string; text: string }[] = [
  { id: 'fulton', name: 'More Fulton balloons', tag: 'Day one', text: 'You start with 12. Every soldier you lift out makes Mother Base grow, so this pays back first.' },
  { id: 'scope', name: 'Int-Scope, next grade', tag: 'R&D 7', text: 'It shows a soldier’s ranks before you lift him, so you only take the good ones.' },
  { id: 'suppressor', name: 'A better tranquilizer gun', tag: 'Early', text: 'Each grade of your start pistol brings a suppressor that lasts longer or a longer range.' },
  { id: 'sneaking', name: 'Sneaking Suit', tag: 'R&D 12', text: 'Quiet steps. You can run up behind a guard where you had to crawl before.' },
  { id: 'cargo', name: 'Fulton for heavy cargo', tag: 'Specialist', text: 'Free the Transportation Specialist at Lamar Khaate Palace, in Mission 10 or later. Then guns, trucks, containers and tanks can fly home too.' },
  { id: 'sniper', name: 'Tranquilizer sniper rifle', tag: 'Mid game', text: 'The Renov-ickx TP puts guards to sleep from far away. The easiest way to a clean S rank.' },
  { id: 'cigar', name: 'Phantom Cigar, next grade', tag: 'Medical 5', text: 'Makes time fly. Wait for night, for a guard shift or for a combat team to come home.' },
  { id: 'wormhole', name: 'Wormhole Fulton', tag: 'After Mission 31', text: 'Works under a roof and never fails. It opens after the Side Op “Capture the Legendary Jackal”.' },
];

export interface Buddy { id: string; name: string; art?: string; get: string; best: string; bond: string; watch: string; build: string }
export const BUDDIES: Buddy[] = [
  { id: 'horse', name: 'D-Horse', get: 'He is yours from Mission 1.', best: 'Long rides, and getting to a target fast.', bond: 'Ride him.', watch: 'Get off about 150 m before a base, and don’t shoot from the saddle: they shoot him back.', build: 'Nothing you need. The Furicorn is for fun.' },
  { id: 'dog', name: 'D-Dog', get: 'Lift the puppy out with a Fulton in Mission 4, right at your landing zone. He is grown after about six more story missions.', best: 'Marks guards, prisoners, animals and plants by smell, before you can see them.', bond: 'Take him along, use his commands and build things for him.', watch: 'Three or more armed guards are too much for him. He finds them, you deal with them.', build: 'The Fulton suit first, then the stun suit.' },
  { id: 'quiet', name: 'Quiet', get: 'Beat her without killing her in Mission 11 and take her home. After Mission 14 do Side Op 111, “Visit Quiet”.', best: 'Scouts a whole base from a ridge, marks everyone, then covers you.', bond: 'Give her orders, and visit her cell on the Medical Platform.', watch: 'Without a suppressor every shot gives her away. Water and rain make her weak.', build: 'A suppressor for her rifle, then the tranquilizer rifle.' },
  { id: 'walker', name: 'D-Walker', get: 'Huey builds him after Mission 12 or 13. Guides don’t agree which.', best: 'Vehicles and heavy soldiers. He shields you and carries big guns.', bond: 'He has no bond to raise.', watch: 'He is no sneaker, and his Fulton Ballista caps your rank at A.', build: 'The Gatling for vehicles, and a stun gun so he can fight without killing.' },
];
/** What you are about to do -> who to take and why. */
export const JOBS: { id: string; name: string; who: string; why: string; also?: string }[] = [
  { id: 'sneak', name: 'Sneak into a base', who: 'dog', why: 'He points out every guard near you, even inside buildings.', also: 'Quiet, if you want the whole base marked before you go in.' },
  { id: 'find', name: 'Find prisoners, plants or animals', who: 'dog', why: 'He smells all three and marks them for you.' },
  { id: 'ride', name: 'Cross the map', who: 'horse', why: 'Fast, cheap and always there. Hang on his side to pass guards unseen.' },
  { id: 'tank', name: 'Stop tanks and trucks', who: 'walker', why: 'His Gatling does the work and his armor covers you.', also: 'D-Horse, for a trick: his droppings on the road make a truck spin and stop.' },
  { id: 'duel', name: 'Fight Skulls or a sniper', who: 'quiet', why: 'She keeps their eyes off you and hits hard from far away.', also: 'D-Walker, for a wall of bullets.' },
  { id: 'srank', name: 'A fast S rank', who: 'horse', why: 'He gets you to the target and out of the mission area, and riding out ends the mission.', also: 'D-Dog, when nobody may see you.' },
];
