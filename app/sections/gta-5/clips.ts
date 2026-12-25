// The videos these pages play, one place for all of them. Every one was looked up on YouTube with its channel's name.
import type { Clip } from '~/sections/aaa';

const GSV = 'GTA Series Videos';
/** A clip of GTA Series Videos, unless another channel is named. */
export const clip = (id: string, title: string, by = GSV, at?: number, end?: number): Clip => ({ id, title, by, at, end });

/** Gold medal walkthrough of each story mission (the ids of missionGoals.ts, without "gold-"). */
const GOLD: Record<string, string> = {
  arm1: 'AW8RaDww4mc', arm2: 'AMF6s90E9VQ', arm3: 'YyYYPn658IM', fam1: 'ypfywc46oJM', fam3: 't2hvxJ4BbcY', fam2: 'wBv-q-3s8QU', fra0: 'dZ4M7iAVgec', lam1: '7Kv6GdS6Wgs', les1a: 'BfTsKCJTvL8',
  jh1: 'Xeg1JK7AkVQ', jhp1a: 'hoQFpvx11-M', jhp2a: 'AaLqueMmERU', jhp1b: 'lTCHcJWrij0', jh2: 'E3tE92iLkJw', trv1: 'xOR2wP_OWiw', chi1: 'bPuPSNgxw3o', trv2: '8DRh_ZmSUzc', chi2: 'L0MjFMxzjJ0', trv3: '13_49MPF3C4',
  fam4: 'clGUFcvRFIw', fbi1: 'tr9m3c1vEyM', fbi2: '9jxm2cgfzKw', fam5: '2b3-h8sTFAU', fra1: 'SgRaCAkCvuk', dh1: 'UVTaBnA1WlE', dhp1: 'LE6mWbaIaxA', dhp2: 'wvAIbhONybQ', dh2a: 'ORn4Xc5w3Hg', dh2b: 'hlj9GfXUUOA',
  fbi3: 'WqmyyupKuAw', ass1: 'OBtLTs4K7to', fbi4p1: 'geCAAhEqy2s', fbi4p2: '5LqimmN3owI', fbi4p4: 'S4oKq5I-RoY', fbi4p5: 'x9tZxrgJGZc', fbi4: 'Q5DLa62jevE', sol1: '_4O7sbQQOGo', cs1: 'zcJH1LtE99o', cs2: 'r3tDGHNbz-0',
  mar1: 'TTBa_LeWr6U', cs3: '_8SoWXfoKGE', exl1: '3WjuidQg1Bg', rh1: 'fhqSS7zI-Zk', rh1p: 'NiX-wAdaM7E', rh2: 'RfBvlBG6SR0', exl2: 'oTW3cNSLRHk', exl3: 'gosyHAnoQAk', fbi5: '4640Qr0rct0', trv4: '_LtpAyyDnDw',
  fh1: 'sedQUV6LxeU', mic1: 'ur6elRujPZA', cs4: '8RnmoSp19uQ', mic2: 'zVbP50_5Wak', sol2: 'c8jhwAJDuiU', ah1: '-GTNsEG76aE', ah2: 'ixcYx_jYneU', ahp1: 'GEQj5kEgtMg', ah3a: 'rJ9Hq6Wx1Lk', ah3b: 'b_omYYjtq6I',
  mic3: 'B3RemOjwqM8', fam6: 'M6ac28rveMg', sol3: 'BiYLCLZTDlg', fra2: 'Sr0vYLFrY5o', mic4: 'pn7iu2V6YyU', fhpb: 'NTRpBAK71Q8', finpd: 'DRNG43U27vo', fh2b: '1PA5eVo3IOc', fhpa: '-XEU61pYFBw',
  finpc1: 'OTYOzFHGK1g', finpc2: 'OTYOzFHGK1g', finpc3: 'OTYOzFHGK1g', fh2a: 'DsziwcPWV6w', ass2: 'iG6RC_MILmM', ass3: 'YVV-vUFrhtA', ass4: '5RD4JqF2swI', ass5: 'NssTH0hCDWk', fina: 'mn27ShsFABQ', finb: 'pauHH8FfDFA', fin: 'mEERwVJjw7Y',
};
/** The jewel store the loud way, and the way out of town after two heists: missions without a medal of their own here. */
export const LOUD = 'lOArUsjH5DQ', GETAWAY = { bureau: 'kpRqgl4hOo8', score: 'LDR38XX6egE', blitz: 'yu9owXxwHiY' };
/** Side missions by the letters their medal ids start with: one video holds the whole story of that stranger. */
const SIDE: Record<string, string> = {
  ton: 'CwZokLdUy8g', hao: 'JJndOG14tSg', pap: 'SWE4QfxCurY', ext: '9sUMM4m8Fyk', ba: 'rTRo2mnYUn8', fa: 'L0KahbSUC34', ep: 'Ae7qpuOs2mw', hu: '6rkskLx_w-o', min: '7VTaElZzp98', ni: 'jKi0sybJNys', jo: 'M_0RMURDL4Y', ram: 'GJbDzt56Trw', tlo: '1EjVAKOoh_M',
};
export const goldClip = (id: string, name: string): Clip | undefined => { const k = id.replace('gold-', ''), v = GOLD[k] ?? SIDE[k.replace(/\d.*$/, '')]; return v ? clip(v, name) : undefined; };

const FFG = 'Friendly Frenzy Games', IGN = 'IGN', PJF = 'Pro Jak Fan', JMB = 'James M Biondi Quality Assurance', PYX = 'PowerPyx';
export const CLIPS = {
  // secrets
  ufoSea: clip('2s0QdJt8NRs', 'The sunken UFO'), ufoChiliad: clip('P3MWWbB4nzg', 'The UFO over Mount Chiliad', IGN), ufoZancudo: clip('8kHA6laLehk', 'The UFO over Fort Zancudo', IGN), ufoSandy: clip('2vxs6IZwO8U', 'The UFO over the painted hill', IGN),
  mural: clip('FZrlsBdmndc', 'The mural of Mount Chiliad', 'Strange Man'), ghost: clip('pPT4j_a4qGU', 'The ghost of Mount Gordo'), hatch: clip('4u1IILb8BLs', 'The glowing hatch', 'Gator Keys'), bones: clip('zMPKFO1bgqs', 'The sea monster', 'Grohlvana'),
  alien: clip('CPn9Bfiardw', 'The frozen alien'), bigfoot: clip('gMW0tvp9ucY', 'Bigfoot in the mission Predator'), hunt: clip('1EjVAKOoh_M', 'The Last One'), snowman: clip('AIppiA6NG1c', 'The snowman in the cold store', 'Leonida Man'),
  dog: clip('u6H3_nGrKmA', 'The dog at the grave', '8echniy'), cliff: clip('q2xtlB5U1f0', 'Two women and a cliff', PJF), deal: clip('tpDk_vpPTQ4', 'A deal gone wrong', 'weused2bestoned'), party: clip('k4pyeAuX6ak', 'The party at the mansion', 'RSP'),
  clue: clip('JRVnQwRaKMM', 'Where the first clue is', 'Game Informer'), murder: clip('vFF22g5vfp0', 'The Murder Mystery, from the first clue to the filters'), epsilon: clip('Ae7qpuOs2mw', 'The Epsilon Program, from start to end'),
  // rampages
  rednecks: clip('pwWwB9Jrus4', 'Rednecks, for gold', FFG), vagos: clip('GoNe0v6e8W8', 'Vagos, for gold', FFG), ballas: clip('7pa15poAr4M', 'Ballas, for gold', FFG), hipsters: clip('Qr6_nQ7zDAE', 'Hipsters, for gold', FFG), rampages: clip('GJbDzt56Trw', 'All five rampages for gold'),
  // mods
  nve: clip('oumpnYJCMyw', 'NaturalVision Evolved', 'SquanderLobby'), forests: clip('7T8C-YrSwBU', 'Forests of San Andreas', 'RTX Heat'), zombiez: clip('_vH38XLSz_g', 'ZombieZ V'), fleeca: clip('X6CBT1qWy7s', 'Fleeca Bank Heists', 'Makinofaman29'),
  // rare cars
  adder: clip('IrWUBXGWRu0', 'Where the Adder stands', 'XpertThief'), fib: clip('CcZUI8Qojg4', 'The FIB Buffalo and its SUV', 'Typical Gamer'), ranger: clip('JqWlEdMww6k', 'The Park Ranger', 'GtaGam3r'), tractor: clip('bA3Zrw0wewI', 'The rusty tractor', 'Astra Gaming'),
  dozer: clip('k2_zxkmiGWE', 'The dozer', 'Olli43', 99, 171), tank: clip('-V6kUeBnJFg', 'How to take the tank', JMB), buzzard: clip('K8YZg4d2T18', 'The Buzzard on the roof', 'Vyrtex'), docker: clip('5qByinNB8NE', 'The Space Docker', 'Newport & Tessacheer Gaming'),
  // the five Epsilon cars, one after the other in one video
  tornado: clip('NUXm-eeYzxI', 'The Declasse Tornado', 'HellBoy 200120'), vacca: clip('sOijz3CgoU4', 'The Pegassi Vacca', 'HellBoy 200120'), surano: clip('oDjfH9zDxKU', 'The Benefactor Surano', 'HellBoy 200120'), diamond: clip('rRKGzGldE0E', 'The Enus Super Diamond', 'HellBoy 200120'), doublet: clip('2TK1DzAqHAE', 'The Dinka Double T', 'HellBoy 200120'),
  // hobbies and collectibles
  scraps: clip('Dh7UtspzP70', 'All 50 letter scraps'), parts: clip('FcQe3P0L5FE', 'All 50 spaceship parts'), sub: clip('iE1SJFINQGY', 'All 30 submarine pieces'), waste: clip('Bv6t-6PzD5g', 'All 30 barrels of nuclear waste'), tracts: clip('v4pFTJrE_eE', 'All 10 Epsilon tracts'), mosaics: clip('_dgZz2a7uH4', 'All 50 monkey mosaics'),
  peyote: clip('JLO06llBFyY', 'All 27 peyote plants'), golden: clip('xQeSnpsbSls', 'Bigfoot and the golden peyotes'), wildlife: clip('iebXwd4qbHU', 'The wildlife photos'), cases: clip('6wcMxpfYfts', 'The hidden briefcases'), jumps: clip('EA6C9z_wMVE', 'All 50 stunt jumps'), bridges: clip('xGiS2ZQirdo', 'Under the bridge'), knife: clip('jMW_SrAM2_A', 'All knife flights'),
  range: clip('TxQsGbENkh4', 'The shooting range, all gold'), flight: clip('bavYi5UtCAQ', 'Flight school, all gold'), triathlon: clip('O_DcLOCENnU', 'The triathlons'), offroad: clip('264-DsstXmk', 'The offroad races'), sea: clip('0O3SUyOsMh0', 'The sea races'), street: clip('JJndOG14tSg', 'The street races'),
  para: clip('dglUhQEh6qU', 'The parachute jumps'), hunting: clip('osn_vgKge-8', 'Hunting'), arms: clip('HXQDK5G5IxU', 'Arms trafficking by plane'), armsCar: clip('12ad58rpdBk', 'Arms trafficking by car'), trials: clip('9PIMGKXtYQ0', 'The stunt plane time trials'), stock: clip('WOOR0ZnSLE4', 'Stock car racing'),
  random: clip('zKu5l_drJiE', 'Every random event'), homes: clip('jX0Tg2rAndE', 'Every property to buy'), bonds: clip('JfBkgUOmH-Y', 'Maude’s bail bonds'), railgun: clip('kWLTE6GUIsc', 'The railgun and the hatchet'), duke: clip('V6V8mRl7M_o', 'The Duke O’Death'), marshall: clip('1KPF_61i-cQ', 'The Marshall'), dodo: clip('9tGLFbwuZqM', 'The Dodo'),
  altruist: clip('I8ZrsHiKIrU', 'The Altruist camp'), endings: clip('paVVJGAoHNY', 'All three endings'),
} as const satisfies Record<string, Clip>;
/** The seven stops of the Murder Mystery, each from its own second of the one video (its own chapters). */
const stop = (at: number, end: number, title: string) => clip('vFF22g5vfp0', title, GSV, at, end);
export const STOPS: Record<string, Clip> = {
  'mystery-1': stop(77, 115, 'The wall at the hotel'), 'mystery-2': stop(16, 47, 'The wall at the city hall'), 'mystery-3': stop(47, 77, 'The wall at the theater'), 'mystery-4': stop(115, 152, 'The wall at the observatory'),
  'mystery-5': stop(152, 201, 'The body in the sea'), 'mystery-6': stop(201, 247, 'The letter in the office'), 'mystery-7': stop(247, 356, 'The mine'),
};
