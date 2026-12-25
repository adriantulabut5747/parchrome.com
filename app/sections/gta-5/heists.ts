// The five heists of the story. Crew, cuts, skills and slots come from the game's own files; the shares of Lester, the FIB and
// Franklin and what a weak pick costs from the GTA Wiki. work() puts them together, and its sums match the wiki's own tables.
export type Job = 'gunman' | 'hacker' | 'driver';
export interface Member { id: string; name: string; job: Job; cut: number; /** 0 weak, 1 fair, 2 good, before any heist. */ level: 0 | 1 | 2; /** The first heist he or she can be picked for. */ from: number; how: string; map?: string; skills: readonly (readonly [string, number])[] }
const GUN = ['Accuracy', 'Shoot rate', 'Weapon'], HACK = ['System knowledge', 'Decryption', 'Access speed'], DRIVE = ['Driving', 'Composure', 'Vehicle'];
const m = (id: string, name: string, job: Job, cut: number, level: 0 | 1 | 2, from: number, nums: number[], how: string, map?: string): Member =>
  ({ id, name, job, cut, level, from, how, map, skills: (job === 'gunman' ? GUN : job === 'hacker' ? HACK : DRIVE).map((s, i) => [s, nums[i]] as const) });
export const CREW: Member[] = [
  m('gus', 'Gustavo Mota', 'gunman', 14, 2, 0, [79, 83, 77], 'There from the start.'),
  m('packie', 'Packie McReary', 'gunman', 12, 2, 0, [91, 89, 71], 'Drive him away from the robbery at the Dollar Pills store, after Pulling Favors.', 'sf-packie'),
  m('chef', 'Chef', 'gunman', 12, 2, 2, [86, 78, 90], 'There for The Paleto Score.'),
  m('karl', 'Karl Abolaji', 'gunman', 8, 0, 4, [40, 28, 52], 'There for The Big Score.'),
  m('norm', 'Norm Richards', 'gunman', 7, 0, 0, [39, 40, 44], 'There from the start.'),
  m('hugh', 'Hugh Welsh', 'gunman', 7, 0, 3, [35, 32, 48], 'There for The Bureau Raid.'),
  m('daryl', 'Daryl Johns', 'gunman', 6, 0, 2, [42, 35, 46], 'There for The Paleto Score.'),
  m('paige', 'Paige Harris', 'hacker', 15, 2, 0, [85, 77, 93], 'There from the start.'),
  m('christian', 'Christian Feltz', 'hacker', 10, 1, 0, [59, 59, 43], 'There from the start.'),
  m('rickie', 'Rickie Lukens', 'hacker', 4, 0, 0, [36, 45, 39], 'Calls Michael after Friend Request and asks for work. Take the call.'),
  m('eddie', 'Eddie Toh', 'driver', 14, 2, 0, [72, 91, 86], 'There from the start.'),
  m('karim', 'Karim Denz', 'driver', 8, 0, 0, [60, 54, 24], 'There from the start.'),
  m('taliana', 'Taliana Martinez', 'driver', 5, 2, 3, [94, 83, 68], 'Pull her out of the crash on the freeway east of Paleto Bay and drive her to Sandy Shores, after Mr. Philips.', 'sf-taliana'),
];
export const member = (id: string) => CREW.find(c => c.id === id)!;

export interface Slot { job: Job; name: string }
export interface Plan { id: string; name: string; line: string; setups: readonly (readonly [string, string])[]; slots: readonly Slot[] }
export interface Heist { id: string; name: string; short: string; line: string; plans: readonly Plan[]; pays: boolean; /** Best plan and crew for money. */ best: readonly string[]; plan: string; why: string; gold: readonly string[] }
const S = (job: Job, name: string = { gunman: 'Gunman', hacker: 'Hacker', driver: 'Driver' }[job]): Slot => ({ job, name });
export const HEISTS: Heist[] = [
  { id: 'jewel', name: 'The Jewel Store Job', short: 'Jewel Store', pays: true, line: 'Michael and Franklin empty 20 glass cases in Vangelico while a hacker holds back the alarm.', plan: 'smart', best: ['packie', 'rickie', 'karim'],
    why: 'Packie keeps his bag, Rickie gives you enough time to empty all 20 cases, and Karim is the cheapest driver. All three get better for later.',
    plans: [
      { id: 'smart', name: 'Smart', line: 'Sleeping gas through the roof, dressed as pest control. Quiet until the escape.', slots: [S('gunman'), S('hacker'), S('driver')], setups: [['Bugstars Equipment', 'Steal the van from the Bugstars yard at the docks.'], ['BZ Gas Grenades', 'Stop the van that drives through the city and take the gas.']] },
      { id: 'loud', name: 'Loud', line: 'Masks on, guns out, straight through the front door.', slots: [S('gunman'), S('hacker'), S('driver')], setups: [['Carbine Rifles', 'Steal the rifles from a police van that drives through the city.']] },
    ], gold: ['Empty all 20 cases', 'Be out of the store within 50 seconds', 'Keep Franklin safe in the river'] },
  { id: 'dock', name: 'The Merryweather Heist', short: 'Merryweather', pays: false, line: 'Trevor wants what a private army hides at the port. No crew to hire, and no money at the end.', plan: 'freighter', best: [],
    why: 'Neither way pays anything, so take the one that sounds like more fun. Offshore is the calmer one.',
    plans: [
      { id: 'freighter', name: 'Freighter', line: 'Blow up the ship in the harbor, then find the thing on the sea floor.', slots: [], setups: [['Minisub', 'Steal the small submarine at the docks.']] },
      { id: 'offshore', name: 'Offshore', line: 'Take it from the sea far out, with the submarine under a helicopter.', slots: [], setups: [['Minisub', 'Steal the small submarine at the docks.'], ['Cargobob', 'Steal the big helicopter from Fort Zancudo.']] },
    ], gold: [] },
  { id: 'paleto', name: 'The Paleto Score', short: 'Paleto', pays: true, line: 'A small town bank with far too much money in it, and an army that comes to get it back.', plan: 'one', best: ['norm'],
    why: 'Norm dies and still costs less than Packie, Chef or Gus. That keeps Daryl, the cheapest gunman of all, alive for the last heist. If you want nobody to die, take Packie or Chef.',
    plans: [{ id: 'one', name: 'The only way', line: 'Body armor, miniguns and a walk down the main street.', slots: [S('gunman')], setups: [['Military Hardware', 'Take the armor and the guns from an army convoy.']] }],
    gold: [] },
  { id: 'bureau', name: 'The Bureau Raid', short: 'Bureau Raid', pays: true, line: 'Into the FIB tower to make some files disappear. Franklin is the only one who earns here.', plan: 'roof', best: ['daryl', 'rickie', 'taliana'],
    why: 'Nobody dies on the roof plan, so the cheapest gunman is fine. Taliana waits with an ambulance, and you drive away without a chase.',
    plans: [
      { id: 'roof', name: 'Roof entry', line: 'Jump onto the roof with parachutes, hack a computer and fight your way down.', slots: [S('gunman'), S('hacker'), S('driver')], setups: [] },
      { id: 'fire', name: 'Fire crew', line: 'Michael mops floors, plants bombs and comes back as a fireman.', slots: [S('gunman', 'First gunman'), S('gunman', 'Second gunman')], setups: [['Fire Truck', 'Steal one. Any fire truck will do.'], ['Getaway Vehicle', 'Park a normal car where nobody looks.']] },
    ], gold: [] },
  { id: 'big', name: 'The Big Score', short: 'Big Score', pays: true, line: 'All the gold of the Union Depository. This one makes the other four look like pocket money.', plan: 'obvious', best: ['taliana', 'karim', 'daryl', 'hugh'],
    why: 'Taliana flies the first helicopter and drops nothing. The other three only have to be cheap. Every point you save on the crew is worth $672,000 to each of the three.',
    plans: [
      { id: 'obvious', name: 'Obvious', line: 'Drill into the vault from a tunnel and fly the gold out under two helicopters.', slots: [S('driver', 'First driver'), S('driver', 'Second driver'), S('gunman', 'First gunman'), S('gunman', 'Second gunman')], setups: [['Driller', 'Steal the tunnel machine.'], ['Sidetracked', 'Steal a train to carry the gold.'], ['Getaway Vehicle', 'Park a car near the bank.']] },
      { id: 'subtle', name: 'Subtle', line: 'Pretend to be the guards, take the gold in their own trucks and vanish in traffic.', slots: [S('driver', 'First driver'), S('driver', 'Second driver'), S('gunman', 'First gunman'), S('gunman', 'Second gunman'), S('hacker')], setups: [['Stingers', 'Take the spike strips from a police truck.'], ['Gauntlets', 'Steal three Gauntlets and have them tuned.']] },
    ], gold: ['20 enemies with shots to the head', 'At least 60% of your shots hit'] },
];

/** What is picked for one heist: the plan and one member per slot ('' = nobody yet). */
export interface Pick { plan: string; crew: readonly string[] }
export interface Line { who: string; cut: number; money: number; tone?: 'us' | 'cost' }
export interface Result { lines: Line[]; notes: { bad?: boolean; text: string }[]; ready: boolean; dead: string[]; take: number }
const LEVEL = ['weak', 'fair', 'good'];
export const levelName = (n: number) => LEVEL[Math.min(2, n)];

/** Works out one heist. `used` = who has already done a heist with you and lived. */
export function work(h: Heist, pick: Pick, used: ReadonlySet<string>): Result {
  const plan = h.plans.find(p => p.id === pick.plan) ?? h.plans[0], crew = plan.slots.map((_, i) => pick.crew[i] ?? ''), notes: Result['notes'] = [], dead: string[] = [];
  const ready = crew.every(Boolean) && h.pays, lv = (i: number) => (crew[i] ? Math.min(2, member(crew[i]).level + (used.has(crew[i]) ? 1 : 0)) : 2), name = (i: number) => member(crew[i]).name.split(' ')[0];
  const weak = (i: number) => !!crew[i] && lv(i) === 0;
  let gross = 0, extra: Line[] = [], pool = 0, split: readonly string[] = [], lester = 0.12, franklin = 0;
  if (h.id === 'jewel') {
    gross = 4946153;
    if (weak(0)) { dead.push(crew[0]); notes.push({ bad: true, text: `${name(0)} falls off the bike on the way out and dies. Ride over the bag as Franklin, or that money is gone too.` }); }
    if (plan.id === 'loud' && (weak(0) || weak(2))) { gross = 4500000; notes.push({ bad: true, text: `${weak(2) ? name(2) : name(0)} loses some of the jewels. You keep about $4.5 million of $4.9 million.` }); }
    if (crew[1]) notes.push({ text: { paige: 'Paige holds the alarm back for 90 seconds, far more than you need.', christian: 'Christian holds the alarm back for 60 seconds.', rickie: 'Rickie holds the alarm back for about 50 seconds. Start at the door and go round once.' }[crew[1]]! });
    if (weak(2) && plan.id === 'smart') notes.push({ text: `${name(2)} is slow to answer in the tunnels, so you find your own way for a moment.` });
    extra = [{ who: 'Madrazo, for his house', cut: 0, money: 2500000, tone: 'cost' }]; pool = gross - 2500000; lester = 0.14; franklin = 0.12; split = ['Michael'];
  } else if (h.id === 'paleto') {
    gross = 8016020; if (weak(0)) { dead.push(crew[0]); notes.push({ bad: true, text: `A police car hits ${name(0)} on the way out. Pick up the bag next to the body and you lose nothing.` }); } else if (crew[0]) notes.push({ text: `${name(0)} lives, and keeps some of the soldiers busy for you.` });
    notes.push({ text: 'Every shot you take in the back costs money, so keep moving from cover to cover.' });
    extra = [{ who: 'The FIB, 78%', cut: 0, money: Math.round(gross * 0.78), tone: 'cost' }]; pool = gross - extra[0].money; split = ['Michael', 'Franklin', 'Trevor'];
  } else if (h.id === 'bureau') {
    gross = pool = 331985; split = ['Franklin'];
    if (plan.id === 'fire') { const w = [0, 1].filter(weak); if (w.length) { dead.push(crew[w[0]]); notes.push({ bad: true, text: `${name(w[0])} dies in the explosion.` }); } else if (ready) notes.push({ text: 'Both gunmen live.' }); }
    else { notes.push({ text: 'Nobody can die on this plan.' }); if (weak(2)) notes.push({ bad: true, text: `${name(2)} comes late, with a slow van, and you have four stars.` }); else if (crew[2]) notes.push({ text: `${name(2)} waits outside with an ambulance. No chase.` }); if (weak(1)) notes.push({ text: `${name(1)} forgets the sprinklers, so it is wet and hard to see in there.` }); }
    notes.push({ text: 'Michael gives his share away.' });
  } else if (h.id === 'big') {
    gross = 201600000; split = ['Michael', 'Franklin', 'Trevor']; let left = gross;
    if (plan.id === 'subtle') { extra.push({ who: 'Casey, the guard', cut: 0, money: 300000, tone: 'cost' }); left -= 300000; }
    let slow = 0;
    if (plan.id === 'subtle') for (const i of [0, 2]) if (weak(i)) { slow += Math.round((left + 0) * 0.09); notes.push({ bad: true, text: `${name(i)} loads slowly. That leaves 9% of the gold behind.` }); }
    left -= slow;
    if (weak(0)) { const lost = Math.round(left * (plan.id === 'obvious' ? 0.5 : 0.25)); notes.push({ bad: true, text: plan.id === 'obvious' ? `${name(0)} crashes the first helicopter. Half of the gold is gone. Put ${name(0)} in the second place.` : `${name(0)} crashes a car, and a quarter of the gold is gone. Put ${name(0)} in the second place.` }); left -= lost; slow += lost; }
    else if (crew[0]) notes.push({ text: `${name(0)} makes it, so nothing is lost on the way.` });
    if (plan.id === 'subtle' && crew[4] === 'rickie') notes.push({ text: 'Rickie changes the traffic lights a few seconds late. Look ahead.' });
    if (slow) extra.push({ who: 'Lost on the way', cut: 0, money: slow, tone: 'cost' });
    pool = left;
  } else notes.push({ text: 'Nobody gets paid, but the Sonar Collections Dock can now be bought.' });
  const cutOf = (id: string) => member(id).cut / 100, people = crew.filter(Boolean);
  const share = people.reduce((s, id) => s + cutOf(id) * (dead.includes(id) ? 1.5 : 1), 0), rest = pool * (1 - lester - franklin - share);
  const lines: Line[] = h.pays ? [
    ...split.map(who => ({ who, cut: 0, money: Math.round(rest / split.length), tone: 'us' as const })), ...(franklin ? [{ who: 'Franklin', cut: 12, money: Math.round(pool * franklin), tone: 'us' as const }] : []),
    ...people.map(id => ({ who: member(id).name + (dead.includes(id) ? ', and the funeral' : ''), cut: member(id).cut * (dead.includes(id) ? 1.5 : 1), money: Math.round(pool * cutOf(id) * (dead.includes(id) ? 1.5 : 1)) })),
    { who: 'Lester', cut: Math.round(lester * 100), money: Math.round(pool * lester) }, ...extra,
  ] : [];
  return { lines, notes, ready, dead, take: gross };
}
