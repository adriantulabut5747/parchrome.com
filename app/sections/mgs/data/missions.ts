// Metal Gear Solid V: the 50 missions, the simplest S rank for each and what kind of run it is.
// Routes: PowerPyx's S rank walkthrough, checked against the mission maps of Gamepressure and the 100% speedrun guide on speedrun.com. The words are ours.
/** quiet = nobody has to see you; fast = speed is enough; loud = a fight or a vehicle job; none = no rank. */
export type Run = 'quiet' | 'fast' | 'loud' | 'none';
export type Land = 'afg' | 'afr' | 'base';
export interface Mission { n: number; name: string; land: Land; run: Run; how: string; needs?: string }
const m = (n: number, name: string, land: Land, run: Run, how: string, needs?: string): Mission => ({ n, name, land, run, how, needs });
export const MISSIONS: Mission[] = [
  m(0, 'Prologue: Awakening', 'base', 'fast', 'Skip the scenes. In the lobby turn round, drop through the hole in the ceiling and crawl to the exit.'),
  m(1, 'Phantom Limbs', 'afg', 'quiet', 'Play it again once it is finished. Reach the village from the east, walk past every guard, put Miller on your horse and call the helicopter.'),
  m(2, 'Diamond Dogs', 'base', 'none', 'Training. It has no rank.'),
  m(3, 'A Hero’s Way', 'afg', 'quiet', 'Land in the east and ride to the hilltop above the village. Shoot the commander in the red hat from there and ride off.', 'Sniper rifle'),
  m(4, 'C2W', 'afg', 'fast', 'With the radar gone you can land inside the base. Shoot the antennas from the helicopter’s door gun.', 'Its radar destroyed before'),
  m(5, 'Over the Fence', 'afg', 'quiet', 'Climb the crack in the rock on the west side. Put the two guards by the engineer to sleep, carry him under the hole in the ceiling and Fulton him.'),
  m(6, 'Where Do the Bees Sleep?', 'afg', 'fast', 'Land close, shoot the anti-air guns from the helicopter door, run straight in for the weapon and ride out.', 'Its radar destroyed before'),
  m(7, 'Red Brass', 'afg', 'quiet', 'Land in the north. Put the three commanders to sleep and Fulton them: one on the north road, one in the village, one on the south road.', 'Sleep gun'),
  m(8, 'Occupation Forces', 'afg', 'loud', 'Land in the west and wait at the empty house. Stop the convoy with your horse and Fulton all three vehicles from behind.', 'Cargo +2'),
  m(9, 'Backup, Back Down', 'afg', 'loud', 'Block the north road with a tank and your horse, then Fulton the vehicles from behind as they queue up. Deal with the first seven quickly so the last four come.', 'Cargo +2, a tank'),
  m(10, 'Angel With Broken Wings', 'afg', 'fast', 'Ride north on the west road to start the convoy. Stop it with your horse, put the jeep guards to sleep and carry the prisoner to the helicopter.'),
  m(11, 'Cloaked in Silence', 'afg', 'loud', 'Mark Quiet and drop two supply boxes on her head. Each one takes half of her bar. Stay behind cover.'),
  m(12, 'Hellbound', 'afg', 'quiet', 'Go at night. Hang off the side of D-Horse past the posts, crawl when the searchlight comes, take Emmerich back the same way and leave in the south.'),
  m(13, 'Pitch Dark', 'afr', 'fast', 'Ride straight in, switch off the pump in the middle, ride out and shoot the red tank from far away.', 'Rocket launcher'),
  m(14, 'Lingua Franca', 'afr', 'quiet', 'Start at 06:00. The Viscount is always in the same place: go there, Fulton him, leave.'),
  m(15, 'Footprints of Phantoms', 'afr', 'fast', 'With the radar gone you land in the camp. Shoot the four Walker Gears from the helicopter’s door gun.', 'Its radar destroyed before'),
  m(16, 'Traitors’ Caravan', 'afr', 'quiet', 'The truck waits at the airport before it leaves. Fulton it there and ride away before the Skulls arrive.', 'Cargo +2'),
  m(17, 'Rescue the Intel Agents', 'afr', 'fast', 'Fulton the agent in the north first. Then ride round the camp in the south and carry the second one to the helicopter.'),
  m(18, 'Blood Runs Deep', 'afr', 'quiet', 'Deal with the target at the first camp. Clear the mine with a silent sniper rifle, then Fulton the children.', 'The children Fulton, from Side Op 113'),
  m(19, 'On the Trail', 'afr', 'quiet', 'Go straight to the commander. Sleep gas on his guards, Fulton him, ride away.', 'Sleep grenades'),
  m(20, 'Voices', 'afr', 'fast', 'Slip through the camps. At the pool, put C4 on the gas tank and set it off when the burning man walks between the tank and the water. Leave through the tunnel.', 'C4'),
  m(21, 'The War Economy', 'afr', 'fast', 'Go straight to the CFA official’s building at the airport, take him out and run.'),
  m(22, 'Retake the Platform', 'base', 'none', 'It has no rank.'),
  m(23, 'The White Mamba', 'afr', 'quiet', 'Enter the ship from behind, on the right side. Shoot the White Mamba in the head with a sleep dart while his back is turned, so there is no fight.', 'Sleep gun'),
  m(24, 'Close Contact', 'afr', 'fast', 'Hang off the side of D-Horse round the camp. Sleep gas on the guards, Fulton both engineers, ride out.', 'Sleep grenades'),
  m(25, 'Aim True, Ye Vengeful', 'afr', 'quiet', 'Put the child commander to sleep and carry him to the jeep. The second target lies under a roof in the middle of the camp. Drive both to the helicopter.', 'Sleep gun'),
  m(26, 'Hunting Down', 'afr', 'quiet', 'Go to the place where the target starts, shoot him from far away and leave.', 'Sniper rifle'),
  m(27, 'Root Cause', 'afr', 'fast', 'Ride to where the Intel man starts, put him to sleep, throw him on your horse and leave by land.'),
  m(28, 'Code Talker', 'afr', 'fast', 'Ride past the Skulls and into the jungle if they hit you. After the mansion run past the soldiers to the landing zone in the north.'),
  m(29, 'Metallic Archaea', 'afr', 'loud', 'Take Quiet and a machine gun. Stay in the hangar, mark the four Skulls and shoot them through the windows.', 'Machine gun, C4'),
  m(30, 'Skull Face', 'afg', 'quiet', 'Keep to the left or the right edge all the way up. Nobody needs to see you, so this is the best place to try No Traces.', 'Silent sniper rifle'),
  m(31, 'Sahelanthropus', 'afg', 'loud', 'Empty the grenade launcher first: that calls a supply drop. Then rockets into the glowing belly and the four white tanks on its back.', 'Grom-11, Isando'),
  m(32, 'To Know Too Much', 'afg', 'fast', 'Ride straight to the agent by the rocks, Fulton him, ride out.'),
  m(33, '[Subsistence] C2W', 'afg', 'fast', 'The same as mission 4: land inside and shoot the antennas from the helicopter door.', 'Its radar destroyed before'),
  m(34, '[Extreme] Backup, Back Down', 'afg', 'loud', 'The same road block as mission 9. Six vehicles taken without being seen are enough, or destroy all eleven.', 'Cargo +2, a tank'),
  m(35, 'Cursed Legacy', 'afr', 'fast', 'Land in the south. Fulton the container in the jungle, then climb on the one on the hill and fly out with it.', 'Decoys, Cargo +2'),
  m(36, '[Total Stealth] Footprints of Phantoms', 'afr', 'quiet', 'Go at night from the east. Decoys keep the guards busy while you put one C4 by each Walker Gear. Walk out, then set them off.', 'Decoys, C4, Sneaking Suit'),
  m(37, '[Extreme] Traitors’ Caravan', 'afr', 'quiet', 'The same as mission 16: Fulton the truck while it still stands at the airport.', 'Cargo +2'),
  m(38, 'Extraordinary', 'afg', 'quiet', 'Go at night. The film lies in one of three places in the ruins. Take it and leave.', 'Sneaking Suit, night vision'),
  m(39, '[Total Stealth] Over the Fence', 'afg', 'quiet', 'The same as mission 5: the crack in the west, two sleeping guards, out through the ceiling.'),
  m(40, '[Extreme] Cloaked in Silence', 'afg', 'loud', 'Stay at the start and use a sniper rifle. Lean out to make her shoot, then fire back within two seconds.', 'Sniper rifle'),
  m(41, 'Proxy War Without End', 'afr', 'loud', 'Land in the middle and go to the post in the west. Fulton the vehicles from behind as they stop, block the last one with your horse, then shoot the gunship down.', 'Rocket launcher, Cargo +2'),
  m(42, '[Extreme] Metallic Archaea', 'afr', 'loud', 'Take Quiet and your strongest sniper rifle. Shoot the first two from the hangar roof and call supplies early.', 'Serval AMR-7 or Brennan'),
  m(43, 'Shining Lights, Even in Death', 'base', 'none', 'It has no rank.'),
  m(44, '[Total Stealth] Pitch Dark', 'afr', 'quiet', 'The same as mission 13, without being seen: pump, out, then the red tank from far away.', 'Rocket launcher'),
  m(45, 'A Quiet Exit', 'afg', 'loud', 'Mines and C4 on the road, two rockets for each tank, cover behind the rocks. Call supplies early.', 'CGM 25'),
  m(46, 'The Man Who Sold the World', 'base', 'fast', 'Skip every scene and you have the S rank.'),
  m(47, '[Total Stealth] The War Economy', 'afr', 'quiet', 'There is a broken fence on the west side of the airport. Grab the two guards, take out the official and go back the same way.'),
  m(48, '[Extreme] Code Talker', 'afr', 'loud', 'Drive a light tank past the four Skulls. Use decoys at the mansion, go in from behind and run north at the end.', 'Light tank, decoys'),
  m(49, '[Subsistence] Occupation Forces', 'afg', 'loud', 'Land in the west and hide at the empty house. Run up to each vehicle from the side and Fulton it.', 'Cargo +2'),
  m(50, '[Extreme] Sahelanthropus', 'afg', 'loud', 'Start in a light tank and use it until it breaks. Then the same as mission 31, and never stand still.', 'ZHUK-BR 3, Isando, CGM 25'),
];
export const LANDS: Record<Land, string> = { afg: 'Afghanistan', afr: 'Central Africa', base: 'Elsewhere' };
export const RUNS: Record<Run, string> = { quiet: 'Unseen', fast: 'Fast', loud: 'Fight', none: 'No rank' };
/** The score lines two sources agree on. */
export const SCORE = [
  { id: 'traces', name: 'No Traces', pts: 100000, text: 'Nobody sees you and you touch nobody: no shots, no grabs, no sleeping guards.' },
  { id: 'perfect', name: 'Perfect Stealth, No Kills', pts: 20000, text: 'No alert and no kills. Sleep darts and grabs are fine.' },
  { id: 'kills', name: 'No Kills', pts: 5000, text: 'You may be seen, but nobody dies.' },
  { id: 'alerts', name: 'No Combat Alerts', pts: 5000, text: 'Nobody calls out that you are there.' },
  { id: 'retries', name: 'No Retries', pts: 5000, text: 'You never go back to a checkpoint. You lose it only once.' },
] as const;
/** A photo from each mission: Gamer Guides. A harder repeat shows the mission it repeats, which is the same place. */
export const PHOTO: Record<number, string> = { 0: 'mgv-m00-1', 1: 'mgv-m01-1', 2: 'mgv-m02-2', 3: 'mgv-m03-1', 4: 'mgv-m04-1', 5: 'mgv-m05-2', 6: 'mgv-m06-5', 7: 'mgv-m07-2', 8: 'mgv-m08-4', 9: 'mgv-m09-2', 10: 'mgv-m10-2', 11: 'mgv-m11-4', 12: 'mgv-m12-6', 13: 'mgv-m13-3', 14: 'mgv-m14-3', 15: 'mgv-m15-2', 16: 'mgv-m16-2', 17: 'mgv-m17-4', 18: 'mgv-m18-2', 19: 'mgv-m19-1', 20: 'mgv-m20-4', 21: 'mgv-m21-2', 22: 'mgv-m22-2', 23: 'mgv-m23-2', 24: 'mgv-m24-1', 25: 'mgv-m25-4', 26: 'mgv-m26-2', 27: 'mgv-m27-2', 28: 'mgv-m28-3', 29: 'mgv-m29-4', 30: 'mgv-m30-2', 31: 'mgv-m31-1', 32: 'mgv-m32-2', 33: 'mgv-m33-1', 34: 'mgv-m09-1', 35: 'mgv-m35-2', 36: 'mgv-m15-1', 37: 'mgv-m16-3', 38: 'mgv-m38-2', 39: 'mgv-m05-1', 40: 'mgv-m11-3', 41: 'mgv-m41-2', 42: 'mgv-m29-1', 43: 'mgv-m43-1', 44: 'mgv-m13-4', 45: 'mgv-m45-1', 46: 'mgv-m46-1', 47: 'mgv-m21-1', 48: 'mgv-m28-1', 49: 'mgv-m08-3', 50: 'mgv-m31-2' };
/** Another one, for the list of quiet runs. */
export const UNSEEN: Record<number, string> = { 1: 'mgv-m01-5', 3: 'mgv-m03-1', 5: 'mgv-m05-2', 7: 'mgv-m07-2', 12: 'mgv-m12-2', 14: 'mgv-m14-3', 16: 'mgv-m16-4', 18: 'mgv-m18-1', 19: 'mgv-m19-1', 23: 'mgv-m23-1', 25: 'mgv-m25-1', 26: 'mgv-m26-1', 30: 'mgv-m30-3', 36: 'mgv-m15-1', 37: 'mgv-m16-1', 38: 'mgv-m38-1', 39: 'mgv-m05-1', 44: 'mgv-m13-1', 47: 'mgv-m21-1' };
