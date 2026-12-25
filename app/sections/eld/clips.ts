// A video of each puzzle, by the id of its pin. The seconds are the ones its maker wrote under the video, and a video about
// one puzzle starts at 0. A painting has two: where it hangs, and "-p" for the spot where the painter stood.
import type { Clip } from '~/sections/aaa';

const clip = (id: string, by: string, title: string, at = 0): Clip => ({ id, by, title, at });
const OLD = (name: string, hangs: number, stood: number) => [clip('DRekBv5Fgmo', 'Missable Content', `${name}, the painting`, hangs), clip('DRekBv5Fgmo', 'Missable Content', `${name}, where the painter stood`, stood)] as const;
const NEW = (name: string, hangs: number, stood: number) => [clip('p0PKExbzdvI', '100% Guides', `${name}, the painting`, hangs), clip('p0PKExbzdvI', '100% Guides', `${name}, where the painter stood`, stood)] as const;
const HANGS = {
  homing: OLD('Homing Instinct', 0, 26), prophecy: OLD('Prophecy', 58, 88), redmane: OLD('Redmane', 119, 145), resurrection: OLD('Resurrection', 208, 228), champion: OLD('Champion’s Song', 267, 302), bird: OLD('Flightless Bird', 348, 391), sorcerer: OLD('Sorcerer', 422, 474),
  incursion: NEW('Incursion', 0, 27), sacred: NEW('The Sacred Tower', 45, 64), dragons: NEW('Domain of Dragons', 144, 237),
};
const CROWN = clip('hDC7JOorC8g', 'Gamerpillar', 'The key, the gesture and the crown for the Converted Towers');
export const CLIPS: { readonly [pin: string]: Clip | undefined } = {
  zoridys: clip('YB8dtmqSZak', 'Joe Hammer Gaming', 'The three turtles of Oridys’s Rise'),
  ztestu: clip('fXeNMHgFzVk', 'Dark Silence Reviews', 'The three turtles of Testu’s Rise'),
  zchelona: clip('rVN3TYxdh_E', 'Funnyu Gaming', 'The three turtles of Chelona’s Rise'),
  m60460: clip('JcT-msmtEFw', 'How To Souls', 'The way into Lenne’s Rise'),
  zheretical: clip('i4llXCH-A1s', 'YourSixGaming', 'The bridge you can’t see at Heretical Rise'),
  zmirage: clip('xGOGg-gIeqg', 'Gamer Guru', 'The three seals of Mirage Rise'),
  zalbinauric: clip('ObCK14PElT8', 'Mista FiOth', 'How Albinauric Rise opens'),
  zconverted: CROWN, m60410: CROWN,
  zsiofra: clip('q5HWIRqXe2k', 'HarryNinetyFour', 'All eight fires of Siofra River'),
  znokron: clip('rAVyGOr2njY', 'HarryNinetyFour', 'All six fires of Nokron'),
  zsellia: clip('6sG5IS9jr1w', 'Gamer Guru', 'The three towers of Sellia'),
  zordina: clip('7M6E0eVhXkY', 'SpookyFairy', 'The four figures of Ordina'),
  zbelfries: clip('Ovde9d-7q3A', 'Gamer Guru', 'All three Imbued Sword Keys'),
  zstudy: clip('4_DfhGOa2lk', 'The gaming hive', 'The Study Hall, and how to turn it over'),
  zfringefolk: clip('6WU2bLBDy_s', 'GeekStinkGaming', 'How to break the Fringefolk chariot'),
  zauriza: clip('4KNV7KnIETg', 'CaptRobGames', 'How to break the three Auriza chariots'),
  zmother: clip('UW84VZ2x_dw', 'Gamer Guru', 'The gesture and the way to the Hinterland'),
  zdam: clip('Vr1uGo47xqM', 'SpookyFairy', 'The way to the lever in the Church District'),
  zprayer: clip('JGMVO2n_WG4', 'Maxemilio Gaming', 'The door the Prayer Room Key opens'),
  ztaylew: clip('pvRzuxW-Cd8', 'RedChems', 'Taylew’s Ruined Forge from start to end'),
  zstarfall: clip('q-lr1A4uvCY', 'HarryNinetyFour', 'Starfall Past with every item'),
  zlava: clip('_VEExn0PKhc', 'OverHyped Gamer', 'Lava Intake from start to end'),
  ...Object.fromEntries(Object.entries(HANGS).flatMap(([id, [art, spot]]) => [['z' + id, art], ['z' + id + '-p', spot]])),
};
