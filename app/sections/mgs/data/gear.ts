// The Phantom Pain: what to build first, the four buddies and the jobs they are best at.
// Gamer Guides, Gamepressure, GamesRadar, Push Square, SegmentNext, Twinfinite and VideoGamer; only what two of them agree on.
export const FIRST: { id: string; pic?: string; name: string; tag: string; text: string }[] = [
  { id: 'fulton', pic: 'mgv-st14', name: 'More Fulton balloons', tag: 'Day one', text: 'You start with 12. Every soldier you lift out makes Mother Base grow, so this pays back first.' },
  { id: 'scope', pic: 'mgv-g-gr-3', name: 'Int-Scope, next grade', tag: 'R&D 7', text: 'It shows a soldier’s ranks before you lift him, so you only take the good ones.' },
  { id: 'suppressor', pic: 'mgv-qu-2', name: 'A better tranquilizer gun', tag: 'Early', text: 'Each grade of your start pistol brings a suppressor that lasts longer or a longer range.' },
  { id: 'sneaking', pic: 'mgv-c-jackal-1', name: 'Sneaking Suit', tag: 'R&D 12', text: 'Quiet steps. You can run up behind a guard where you had to crawl before.' },
  { id: 'cargo', pic: 'mgv-g-gr-6', name: 'Fulton for heavy cargo', tag: 'Specialist', text: 'Free the Transportation Specialist at Lamar Khaate Palace, in Mission 10 or later. Then guns, trucks, containers and tanks can fly home too.' },
  { id: 'sniper', name: 'Tranquilizer sniper rifle', tag: 'Mid game', text: 'The Renov-ickx TP puts guards to sleep from far away. The easiest way to a clean S rank.' },
  { id: 'cigar', pic: 'mgv-c-cigar-10', name: 'Phantom Cigar, next grade', tag: 'Medical 5', text: 'Makes time fly. Wait for night, for a guard shift or for a combat team to come home.' },
  { id: 'wormhole', pic: 'mgv-c-worm-5', name: 'Wormhole Fulton', tag: 'After Mission 31', text: 'Works under a roof and never fails. It opens after the Side Op “Capture the Legendary Jackal”.' },
];

type Shown = readonly [title: string, text: string, pic: string];
export interface Buddy { id: string; name: string; pic: string; eye?: string; how: readonly (readonly [text: string, pic: string])[]; does: readonly Shown[]; get: string; best: string; bond: string; watch: string; build: string }
export const BUDDIES: Buddy[] = [
  { id: 'horse', pic: 'mgv-st15', eye: '60% 50%',
    how: [['He waits for you in Mission 1, Phantom Limbs. There is nothing to do.', 'mgv-m01-2'], ['Call him with the iDroid or a whistle, on any mission with open land.', 'mgv-buddies-1']],
    does: [['Hides you', 'Hang on his side and ride past a base. The guards only see a horse.', 'mgv-m01-1'], ['Carries people', 'Throw a sleeping man over his back and ride out with him.', 'mgv-c-dhorse-1'], ['Leaves fast', 'Riding out of the mission area ends the mission. No helicopter needed.', 'mgv-buddies-2']],
    name: 'D-Horse', get: 'He is yours from Mission 1.', best: 'Long rides, and getting to a target fast.', bond: 'Ride him.', watch: 'Get off about 150 m before a base, and don’t shoot from the saddle: they shoot him back.', build: 'Nothing you need. The Furicorn is for fun.' },
  { id: 'dog', pic: 'mgv-c-puppy-6', eye: '50% 30%',
    how: [['He sits at the landing zone of Mission 4, C2W, a small gray puppy. Come close slowly.', 'mgv-c-puppy-7'], ['Send him home with a Fulton and forget about him.', 'mgv-c-puppy-5'], ['After about six more story missions Ocelot calls you to Mother Base. Now he is ready.', 'mgv-st12']],
    does: [['Finds everyone', 'He smells guards, prisoners, animals and plants and marks them, even inside buildings.', 'mgv-ddog-1'], ['Attacks', 'Send him at one guard. With the right suit he stuns him or lifts him out.', 'mgv-ddog-2'], ['Rides along', 'He jumps into a jeep with you.', 'mgv-st16']],
    name: 'D-Dog', get: 'Mission 4, as a puppy.', best: 'Marks guards, prisoners, animals and plants by smell, before you can see them.', bond: 'Take him along, use his commands and build things for him.', watch: 'Three or more armed guards are too much for him. He finds them, you deal with them.', build: 'The Fulton suit first, then the stun suit.' },
  { id: 'quiet', pic: 'mgv-g-p-quiet-1', eye: '40% 20%',
    how: [['Mission 11, in the Aabe Shifap ruins. She shoots at once, so stay behind walls.', 'mgv-m11-1'], ['Mark where she lies and order a supply drop on that spot. Twice, and she is out, alive. Carry her to the helicopter and don’t shoot when the game lets you.', 'mgv-m11-4'], ['After Mission 14 do Side Op 111, Visit Quiet. Her cell is on the Medical Platform.', 'mgv-so111-1'], ['Listen to Ocelot at the cell. Then she is yours to call.', 'mgv-so111-2']],
    does: [['Marks a whole base', 'Send her to a spot on the map. She marks everyone before you arrive.', 'mgv-qu-1'], ['Covers you', 'From then on she shoots who comes near you.', 'mgv-st21'], ['Fights the Skulls', 'She keeps their eyes off you and hits hard from a roof.', 'mgv-m28-2']],
    name: 'Quiet', get: 'Win the duel in Mission 11 without killing her.', best: 'Scouts a whole base from a ridge, marks everyone, then covers you.', bond: 'Give her orders, and visit her cell on the Medical Platform.', watch: 'Without a suppressor every shot gives her away. Water and rain make her weak.', build: 'A suppressor for her rifle, then the tranquilizer rifle.' },
  { id: 'walker', pic: 'mgv-st20', eye: '60% 30%',
    how: [['Bring Emmerich home in Mission 12, Hellbound. He builds D-Walker for you at Mother Base.', 'mgv-m12-6'], ['He is ready after Mission 12 or 13. Guides don’t agree which.', 'mgv-m13-3']],
    does: [['Rolls', 'In his fast mode he moves like a small motorbike.', 'mgv-dwalker-1'], ['Burns or shoots', 'Give him a Gatling gun or a flamethrower.', 'mgv-dwalker-2'], ['Grabs', 'He can pick up a guard with his arm.', 'mgv-st26']],
    name: 'D-Walker', get: 'Built for you after Mission 12 or 13.', best: 'Vehicles and heavy soldiers. He shields you and carries big guns.', bond: 'He has no bond to raise.', watch: 'He is no sneaker, and his Fulton Ballista caps your rank at A.', build: 'The Gatling for vehicles, and a stun gun so he can fight without killing.' },
];
/** What you are about to do -> who to take and why. */
export const JOBS: { id: string; pic: string; name: string; who: string; why: string; also?: string }[] = [
  { id: 'sneak', pic: 'mgv-st27', name: 'Sneak into a base', who: 'dog', why: 'He points out every guard near you, even inside buildings.', also: 'Quiet, if you want the whole base marked before you go in.' },
  { id: 'find', pic: 'mgv-so141-6', name: 'Find prisoners, plants or animals', who: 'dog', why: 'He smells all three and marks them for you.' },
  { id: 'ride', pic: 'mgv-c-dhorse-6', name: 'Cross the map', who: 'horse', why: 'Fast, cheap and always there. Hang on his side to pass guards unseen.' },
  { id: 'tank', pic: 'mgv-m09-2', name: 'Stop tanks and trucks', who: 'walker', why: 'His Gatling does the work and his armor covers you.', also: 'D-Horse, for a trick: his droppings on the road make a truck spin and stop.' },
  { id: 'duel', pic: 'mgv-m28-1', name: 'Fight Skulls or a sniper', who: 'quiet', why: 'She keeps their eyes off you and hits hard from far away.', also: 'D-Walker, for a wall of bullets.' },
  { id: 'srank', pic: 'mgv-g-ts-9', name: 'A fast S rank', who: 'horse', why: 'He gets you to the target and out of the mission area, and riding out ends the mission.', also: 'D-Dog, when nobody may see you.' },
];
