// The picture of each story mission (GTABase), public/aaa/gta-5/g/gm-<file>.webp, by the ids of missionGoals.ts without "gold-".
// The three endings have none in the lists: a picture would give them away.
const FILE: Record<string, string> = {
  arm1: '002-franklin-and-lamar', arm2: '003-repossession', arm3: '004-complications', fam1: '006-father-son', fam3: '007-marriage-counseling', fam2: '008-daddy-s-little-girl', fra0: '005-chop', lam1: '010-the-long-stretch', les1a: '009-friend-request',
  jh1: '012-casing-the-jewel-store', jhp1a: '015-bugstars-equipment', jhp2a: '016-bz-gas-grenades', jhp1b: '013-carbine-rifles', jh2: '017-the-jewel-store-job-smart', jh2b: '014-the-jewel-store-job-loud', trv1: '018-mr-philips', chi1: '019-trevor-philips-industries', trv2: '020-nervous-ron', chi2: '021-crystal-maze', trv3: '022-friends-reunited',
  fam4: '023-fame-or-shame', fbi1: '024-dead-man-walking', fbi2: '025-three-s-company', fam5: '028-did-somebody-say-yoga', fra1: '027-hood-safari', dh1: '029-scouting-the-port', dhp1: '030-minisub', dhp2: '032-cargobob', dh2a: '031-the-merryweather-heist-freighter', dh2b: '033-the-merryweather-heist-offshore',
  fbi3: '026-by-the-book', ass1: '034-hotel-assassination', fbi4p1: '038-trash-truck', fbi4p2: '039-tow-truck', fbi4p4: '037-masks', fbi4p5: '036-boiler-suits', fbi4: '040-blitz-play', sol1: '043-mr-richards', cs1: '041-i-fought-the-law', cs2: '042-eye-in-the-sky', mar1: '046-caida-libre', cs3: '047-deep-inside',
  exl1: '048-minor-turbulence', rh1: '050-paleto-score-setup', rh1p: '052-military-hardware', rh2: '053-the-paleto-score', exl2: '051-predator', exl3: '054-derailed', fbi5: '055-monkey-business', trv4: '056-hang-ten', fh1: '057-surveying-the-score', mic1: '058-bury-the-hatchet', cs4: '059-pack-man', mic2: '060-fresh-meat', sol2: '061-the-ballad-of-rocco',
  ah1: '062-cleaning-out-the-bureau', ah2: '063-architect-s-plans', ahp1: '064-fire-truck', ah3a: '065-the-bureau-raid-fire-crew', ah3b: '066-the-bureau-raid-roof-entry', mic3: '067-the-wrap-up', fam6: '068-reuniting-the-family', sol3: '070-legal-trouble', fra2: '071-lamar-down', mic4: '072-meltdown',
  fhpb: '079-driller', finpd: '078-sidetracked', fh2b: '080-the-big-score-obvious', fhpa: '075-stingers', finpc3: '076-gauntlet-mission-row', fh2a: '077-the-big-score-subtle',
  ass2: '035-the-multi-target-assassination', ass3: '044-the-vice-assassination', ass4: '045-the-bus-assassination', ass5: '049-the-construction-assassination',
};
export const missionPic = (id: string) => { const f = FILE[id.replace('gold-', '')]; return f && 'gm-' + f; };
/** The jobs before a heist, by their name in heistMath.ts. */
export const SETUP: Record<string, string> = { 'Bugstars Equipment': 'jhp1a', 'BZ Gas Grenades': 'jhp2a', 'Carbine Rifles': 'jhp1b', Minisub: 'dhp1', Cargobob: 'dhp2', 'Military Hardware': 'rh1p', 'Fire Truck': 'ahp1', Driller: 'fhpb', Sidetracked: 'finpd', Stingers: 'fhpa', Gauntlets: 'finpc3' };
