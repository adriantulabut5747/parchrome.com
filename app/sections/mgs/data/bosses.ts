// Snake Eater Delta: the nine boss fights in story order. How to win without killing and the quick lethal way, what each boss
// does, and where the reward lies. Every step, attack and pickup agrees in Gameranx's own boss guides and in one of GamingBolt,
// Game8, PowerPyx or Into Indie Games. The seconds are from Ben-Gun's own video. A picture's name is its file in public/aaa/metal-gear/g/.
/** What to do, and the photo that shows it. */
export type Shown = readonly [text: string, pic: string];
export interface Way { answer: string; steps: readonly Shown[] }
export interface Boss {
  id: string; name: string; where: string; /** The big picture, and the part of it to keep in view. */ pic: string; eye: string; /** How it ends: the picture on the video. */ end?: string; at: number;
  gets?: string; pin?: string; /** Which uniform it is: its file is camo-<skin>. */ skin?: string; needs: string; time?: string;
  /** Where the reward lies, with the game's own map or a photo of the spot. */ pick?: { how: string; pics: readonly (readonly [pic: string, alt: string])[] };
  soft: Way; hard: Way; /** What it does and what to do then. */ does: readonly (readonly [name: string, text: string, pic: string])[]; lose?: { title: string; before: string };
}
export const VIDEO = { id: 'c-kuGmu3SNA', by: 'Ben-Gun' };
export const BOSSES: Boss[] = [
  { id: 'ocelot', name: 'Ocelot', where: 'Bolshaya Past Crevice', pic: 'boss-ocelot', eye: '50% 20%', end: 'mgs-ocelot-end', at: 0, gets: 'Animals camouflage', pin: 'd-camo-animals', skin: 'animals', needs: 'Mk22 and a stun grenade',
    pick: { how: 'After the fight you drop into a dark cave. The box lies on the floor right beside you, so put on the thermal goggles or a torch before you walk off.', pics: [['mgs-ocelot-outfit-map', 'The game’s map of the cave: you and the box in the south'], ['mgs-ocelot-outfit', 'The box beside Snake through the thermal goggles']] },
    soft: { answer: 'Hide behind the rocks and put sleep darts in his head each time he changes guns or reloads.', steps: [
      ['Get behind the rock on your left as soon as you can move. A gap lies between you, so he can only shoot.', 'mgs-ocelot-battle'],
      ['Count his shots. After six he changes to his second gun: lean out and shoot his head.', 'mgs-ocelot-switch'],
      ['When both guns are empty he reloads out in the open. The first time is only a short scene, but every time after it is your best moment.', 'mgs-ocelot-reload'],
      ['If he stays behind a rock, shoot a hornet nest in the trees above him.', 'mgs-ocelot-hive'],
      ['A stun grenade takes a big piece of his STAMINA and leaves him open for a few darts.', 'mgs-ocelot-stun']] },
    hard: { answer: 'The same cover with real bullets. Shoot when he reloads.', steps: [
      ['Stay behind the rock on the left while he fires.', 'mgs-ocelot-battle'],
      ['Shoot his head when he reloads in the open. A frag grenade knocks him over, and then you can fire freely.', 'mgs-ocelot-reload'],
      ['A nest above his head does the work of a grenade.', 'mgs-ocelot-hive']] },
    does: [
      ['He fights off the hornets', 'He runs out and spins his guns to hit them. Nothing covers him then, so keep shooting.', 'mgs-ocelot-bees'],
      ['He hides behind a rock', 'Climb the tree on your side and shoot over it. Nothing covers you up there, so come down again soon.', 'mgs-ocelot-overlook']] },
  { id: 'pain', name: 'The Pain', where: 'Chyornaya Peschera Cave', pic: 'boss-pain', eye: '50% 30%', end: 'mgs-pain-end', at: 428, gets: 'Hornet Stripe camouflage', pin: 'd-camo-hornet', skin: 'hornet', needs: 'Mk22, stun or smoke grenades, Bug Juice', lose: { title: 'Take the camouflage first', before: 'you go north out of the cave' },
    pick: { how: 'It lies on the rock he stood on. Go to the north end of the cave, take the cliff path on the east side, turn right and jump over to his rock.', pics: [['mgs-pain-outfit-map', 'The game’s map of the cave: the box in the north'], ['mgs-pain-outfit-jump', 'Snake jumps from the cliff path to the rock of The Pain']] },
    soft: { answer: 'Blow the hornets off him with a stun or smoke grenade, then shoot his head with the Mk22.', steps: [
      ['Stand on one of the two rocks that face him. The hornets round his body stop your darts. A stun or smoke grenade strips them off.', 'mgs-pain-armor'],
      ['Shoot his head while he is bare. Jump into the water when a swarm comes: it washes the hornets off you.', 'mgs-pain-bees'],
      ['At half his STAMINA he takes his mask off. From now on dive as soon as you see red trails.', 'mgs-pain-red'],
      ['Hit by one of those? Open the Cure menu and cut it out with the knife, or it keeps eating your LIFE.', 'mgs-pain-heal']] },
    hard: { answer: 'Strip the hornets with the M37 shotgun and keep shooting.', steps: [
      ['The M37 or the AK-47 blows the hornets off and hurts him right after.', 'mgs-pain-armor'],
      ['Dive when you see red trails, and stay down until they stop circling.', 'mgs-pain-bullet'],
      ['Cut the hornet out in the Cure menu if one gets you.', 'mgs-pain-heal']] },
    does: [
      ['He throws a bottle', 'The smell on you draws the hornets. Step away from where it lands.', 'mgs-pain-throw'],
      ['He calls “Grenade!”', 'A ball of hornets carries it over to you. Shoot the ball early and he gets it himself.', 'mgs-pain-grenade'],
      ['He calls “Tommy gun!”', 'Get into the water and keep the rock you stood on between you.', 'mgs-pain-gun']] },
  { id: 'fear', name: 'The Fear', where: 'Graniny Gorki South', pic: 'boss-fear', eye: '45% 25%', end: 'mgs-fear-end', at: 798, gets: 'Spider camouflage', pin: 'd-camo-spider', skin: 'spider', needs: 'Thermal goggles, Mk22, rotten or poisonous food',
    pick: { how: 'It lies in the middle of the clearing, on the spot where he blows up.', pics: [['mgs-fear-outfit-map', 'The game’s map of Graniny Gorki South: the box in the middle'], ['mgs-fear-outfit', 'Snake in front of the box in the forest']] },
    soft: { answer: 'Follow him with the thermal goggles, feed him something poisonous and shoot him while he is sick.', steps: [
      ['His first arrow poisons you. Open the Cure menu: Serum for the poison, then the knife, disinfectant and styptic for the arrow.', 'mgs-fear-heal'],
      ['Put on the thermal goggles. In them he glows in the trees.', 'mgs-fear-heat'],
      ['Shoot his head each time he lands on a branch.', 'mgs-fear-shoot'],
      ['Below half his STAMINA he climbs down to look for food. Fly Agaric mushrooms grow right here: pick some up and throw them on the ground.', 'mgs-fear-mushroom-pickup'],
      ['He eats one and gets sick. That costs him a lot of STAMINA, and he stands still for your darts.', 'mgs-fear-vomit']] },
    hard: { answer: 'Thermal goggles and any automatic gun. He falls quickly.', steps: [
      ['Cure the poison and the arrow first.', 'mgs-fear-heal'],
      ['Find him with the thermal goggles.', 'mgs-fear-heat'],
      ['Fire when he lands on a branch, and again when he drops to the ground to eat.', 'mgs-fear-shoot']] },
    does: [
      ['He is nearly invisible', 'Without the goggles, look for a shimmer in the trees and the place his arrows come from.', 'mgs-fear-invisible'],
      ['He shoots many arrows', 'Keep a tree between you and run sideways.', 'mgs-fear-arrow2'],
      ['One arrow explodes', 'It goes off a moment after it lands. Dive away from it.', 'mgs-fear-arrow3']] },
  { id: 'end', name: 'The End', where: 'Sokrovenno, three areas', pic: 'boss-end', eye: '50% 15%', end: 'mgs-end', at: 1011, gets: 'Moss camouflage, and his Mosin-Nagant', pin: 'd-camo-moss', skin: 'moss', needs: 'Mk22, thermal goggles', lose: { title: 'Hold him up first', before: 'you empty his STAMINA. Kill him, here or in the warehouse, and you get neither' },
    pick: { how: 'Moss falls off him when you hold him up: aim at him three times. The rifle comes after the fight. Go to the northwest of Sokrovenno North and walk into the floating black case.', pics: [['mgs-end-mosin-map', 'The game’s map of Sokrovenno North'], ['mgs-end-mosin', 'The case with the Mosin-Nagant floats over the grass']] },
    soft: { answer: 'Walk up behind him slowly and hold him up for Moss. Then finish with darts to the head for his rifle.', steps: [
      ['Open the map. White circles are the places he can lie, and a red one is where he is now.', 'mgs-end-map'],
      ['Take the small path east to Sokrovenno North, then come back south along the raised path to his cliff. On Normal he starts on the east one, on Extreme on the west one.', 'mgs-end-glint'],
      ['Stalk the last meters and aim at his back until he gives up.', 'mgs-end-holdup'],
      ['Look away and aim at his head again, three times in all. Moss drops.', 'mgs-end-moss'],
      ['Now put darts in his head. He throws a flash grenade and runs: follow the footprints with the thermal goggles and do it again.', 'mgs-end-thermal-1']] },
    hard: { answer: 'The same walk, with a shotgun or the SVD at the end.', steps: [
      ['Look at the map for the red circle, and for the glint of his scope.', 'mgs-end-map'],
      ['Come up behind him and fire at close range, or use the SVD from far away.', 'mgs-end-shoot'],
      ['He runs after a few hits. Follow the footprints with the thermal goggles.', 'mgs-end-thermal-1']] },
    does: [
      ['He shoots sleep darts', 'Your view blurs and your STAMINA falls fast. Pull the dart out in the Cure menu.', 'mgs-end-vision'],
      ['He talks to himself', 'Aim the Directional Microphone round you. You hear him breathe, and his parrot too.', 'mgs-end-mic'],
      ['His parrot knows the way', 'Put it to sleep with a dart and pick it up. Throw it, and it flies straight back to him.', 'mgs-end-parrot-throw'],
      ['He runs out of breath', 'He stops to rest while he flees. Running costs him STAMINA too.', 'mgs-end-run']] },
  { id: 'fury', name: 'The Fury', where: 'Groznyj Grad Underground Tunnel', pic: 'boss-fury', eye: '50% 25%', end: 'mgs-fury-end', at: 1830, gets: 'Fire camouflage', pin: 'd-camo-fire', skin: 'fire', needs: 'Mosin-Nagant, thermal goggles, stun grenades', lose: { title: 'Pick up the camouflage and the duck', before: 'you climb out of the tunnel' },
    pick: { how: 'The hall falls apart after the fight. The box lies directly to your left, so take it before you run.', pics: [['mgs-fury-outfit-map-1', 'The game’s map of the tunnel: the box beside you']] },
    soft: { answer: 'Shoot him from a full corridor away with the Mosin-Nagant, and move after every few hits.', steps: [
      ['There are six corridors. Put on the thermal goggles and stay a full corridor away from him.', 'mgs-fury-heat-1'],
      ['Crouch at a corner and hit his body with the Mosin-Nagant. His helmet stops darts.', 'mgs-fury-run-1'],
      ['After a few hits he says his suit is torn. From now on stun grenades work well on him.', 'mgs-fury-stun'],
      ['He falls after about three hits, and shots at him on the floor do nothing. Use that time to move.', 'mgs-fury-shoot']] },
    hard: { answer: 'Tear his suit with the SVD, or lure him past the fuel barrels.', steps: [
      ['Hit him with the SVD from the far end of a corridor.', 'mgs-fury-run-1'],
      ['Shoot a barrel when he walks past it. Once his suit is torn, fire hurts him as well.', 'mgs-fury-suit'],
      ['Stay out of the corridor he looks down: his flames fill all of it.', 'mgs-fury-fire2']] },
    does: [
      ['He flies down a corridor', 'He crouches and counts down first. Leave the corridor, and shoot him where he comes to a stop.', 'mgs-fury-fire3'],
      ['Fire stays on the floor', 'Shoot the red pipe on the wall. The water puts the fire out.', 'mgs-fury-water'],
      ['You burn', 'Roll on the floor, stand under a broken pipe, or put on a cardboard box.', 'mgs-fury-burn']] },
  { id: 'sorrow', name: 'The Sorrow', where: 'The river after the sewers', pic: 'boss-sorrow', eye: '50% 30%', at: 2317, gets: 'Spirit camouflage', pin: 'd-camo-spirit', skin: 'spirit', needs: 'The Revival Pill, which you already carry', lose: { title: 'Don’t drown early', before: 'you reach the end of the river: a skip at the start loses the camouflage' },
    pick: { how: 'There is no box to find. If you touched him at the end of the river, Spirit is in your list when EVA gives you your gear back.', pics: [['mgs-sorrow-outfit', 'Spirit in the camouflage menu']] },
    soft: { answer: 'Don’t fight. Walk up the river to its end, touch him, then use the Revival Pill.', steps: [
      ['Everyone you killed walks towards you, and the bosses too. Fewer kills means a shorter walk.', 'mgs-sorrow-ghost'],
      ['Step round the ghosts. They hurt, and nothing here can be shot.', 'mgs-sorrow-attack'],
      ['Touch his body in the water at the end. You die: this is meant to happen.', 'mgs-sorrow-end'],
      ['On the Continue screen open the item window and use the Revival Pill.', 'mgs-sorrow-pill']] },
    hard: { answer: 'There is nothing to shoot here. Do it the same way.', steps: [
      ['Walk round the ghosts to the end of the river.', 'mgs-sorrow-ghost'],
      ['Touch his body in the water. You die: this is meant to happen.', 'mgs-sorrow-end'],
      ['On the Continue screen use the Revival Pill.', 'mgs-sorrow-pill']] },
    does: [] },
  { id: 'volgin', name: 'Volgin', where: 'Weapons Lab, Main Wing', pic: 'boss-volgin', eye: '60% 20%', end: 'mgs-volgin-end', at: 2978, gets: 'Cold War camouflage', pin: 'd-camo-cold-war', skin: 'cold-war', needs: 'Your hands, Mosin-Nagant or Mk22, the Mask', time: '5 minutes, then the bombs go off', lose: { title: 'Take the camouflage at once', before: 'the scene after the fight starts' },
    pick: { how: 'The box drops where he falls. You have a few seconds, so run to him the moment he goes down.', pics: [['mgs-volgin-war', 'Snake runs to the box at the edge of the room']] },
    soft: { answer: 'Stay close, throw him with CQC and shoot darts while he is down.', steps: [
      ['When he runs at you and punches, the CQC button shows. Press it just before the hit and you throw him.', 'mgs-volgin-counter-cue'],
      ['Shoot his head while he is down, then step in again.', 'mgs-volgin-sniper'],
      ['Put on the Mask. He takes you for somebody he knows and drops his guard for a free throw. A live Tree Frog on the floor scares him the same way.', 'mgs-volgin-mask-distract'],
      ['Halfway through, the room gets smaller and he gets faster. Keep doing the same.', 'mgs-volgin2']] },
    hard: { answer: 'Throw him, then shoot. Put the gun away again while he glows.', steps: [
      ['Counter his punch with the CQC button and throw him.', 'mgs-volgin-counter-cue'],
      ['Fire while he is down. The SVD or the M63 is the fastest.', 'mgs-volgin-sniper'],
      ['When he walks to a power box he heals. Shoot him in the back.', 'mgs-volgin-panel']] },
    does: [
      ['He glows', 'Bullets and throws do nothing then. Keep away until the light goes out.', 'mgs-volgin-reflect'],
      ['He throws lightning', 'He only does it when you hold a gun. A hit costs you every bullet in it, so put it away.', 'mgs-volgin-ball'],
      ['He raises his arm', 'He charges up and shoots bullets in a line. Run sideways, then step in: he stays open for a moment.', 'mgs-volgin-bullets'],
      ['He raises both hands', 'Only in the second half. Bullets fly out all round him: get away and lie down.', 'mgs-volgin-aoe'],
      ['Ocelot calls to him', 'In the first half he looks up and shouts back. That is a free throw.', 'mgs-volgin-ocelot']] },
  { id: 'shagohod', name: 'Shagohod', where: 'Groznyj Grad Rail Bridge', pic: 'boss-shagohod', eye: '70% 50%', end: 'mgs-shagohod-end', at: 3887, needs: 'RPG-7, and the Mosin-Nagant for a run without kills',
    soft: { answer: 'Break its treads with the RPG-7, then finish Volgin on top with the Mosin-Nagant.', steps: [
      ['From the motorcycle, hit a tread with the RPG-7. Rockets never run out here.', 'mgs-shagohod-tread1'],
      ['EVA drives round to the back. Shoot the glowing weak spot, and start again.', 'mgs-shagohod-weak'],
      ['In the second half you are on foot and rockets are limited. Break one tread to make it stop.', 'mgs-shagohod-volgin-tread'],
      ['Volgin looks down at the broken tread. Shoot his head with the Mosin-Nagant from the side: his shield only covers the front.', 'mgs-shagohod-volgin-aim']] },
    hard: { answer: 'RPG-7 into the treads, then into the back.', steps: [
      ['Tread first. Put the RPG-7 away and take it out again: that is faster than a reload.', 'mgs-shagohod-tread1'],
      ['Then the glowing weak spot at the back, and again.', 'mgs-shagohod-weak'],
      ['On foot, stop a tread and shoot Volgin on top while he looks down at it.', 'mgs-shagohod-volgin-look']] },
    does: [
      ['Fire from the middle', 'Run to the left or right. On the motorcycle, a rocket in the tread stops it.', 'mgs-shagohod-flurry2'],
      ['Rockets that follow you', 'Shoot them out of the air.', 'mgs-shagohod-missiles1'],
      ['Two guns that sweep', 'Lie down flat, or run through the gap in front of it. You can also shoot the guns off.', 'mgs-shagohod-volgin-cross']] },
  { id: 'boss', name: 'The Boss', where: 'Rokovoj Bereg', pic: 'boss-boss', eye: '50% 30%', end: 'mgs-boss-end', at: 4598, gets: 'Snake camouflage', pin: 'd-camo-snake', skin: 'snake', needs: 'Snow camouflage and paint, Mosin-Nagant, Mk22', time: '10 minutes. Nothing counts down, but when the song ends it is over', lose: { title: 'Take the camouflage at once', before: 'the last scene starts' },
    pick: { how: 'The box drops beside her. You have a few seconds, so run to it before you do anything else.', pics: [['mgs-boss-snake', 'Snake beside the box in the white flowers']] },
    soft: { answer: 'Wear Snow, stay low, counter her when she grabs you, then shoot her head with the Mosin-Nagant.', steps: [
      ['She charges when she sees you. Put big guns away and hold only the pistol, the knife or nothing.', 'mgs-boss-run'],
      ['Everything goes slow for a moment when she grabs you. Press the CQC button then and you throw her. Below half she needs two counters in a row.', 'mgs-boss-elbow'],
      ['Shoot her head with the Mosin-Nagant while she is on the ground.', 'mgs-boss-shoot'],
      ['Lose her behind a tree and crawl up from behind. If you surprise her, no counter is needed.', 'mgs-boss-surprise'],
      ['From far away, shoot when she hasn’t seen you. If she has, she dodges every shot.', 'mgs-boss-snipe']] },
    hard: { answer: 'Counter her grab, then fire while she is on the ground.', steps: [
      ['Counter when everything goes slow.', 'mgs-boss-elbow'],
      ['Use the M37 while she is down.', 'mgs-boss-shoot'],
      ['Hit her with the SVD from far away while she looks for you.', 'mgs-boss-snipe']] },
    does: [
      ['Your hands are empty', 'She elbows you: counter when the elbow goes back. The second one is a punch.', 'mgs-boss-punch'],
      ['You hold the knife', 'She goes for your stomach with the knee. The second one is an elbow to the head.', 'mgs-boss-knee'],
      ['You hold a pistol', 'Counter when the gun is over her head. The second one is a hit with the back of her hand.', 'mgs-boss-gun'],
      ['You hold a big gun', 'No counter helps. She takes it and throws it into the flowers. Go and pick it up, with its ammo.', 'mgs-boss-m37-throw']] },
];
