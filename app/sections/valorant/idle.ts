// How each agent stands in the lobby's banner: where they are, the light of the place, and what moves on them. scene.ts plays it.
// Every number is a pixel of Riot's 2048 x 1860 portrait (scripts/valorant-stage.py cuts the pictures from those).
import boxes from './cuts/boxes.json' with { type: 'json' };

export interface Look {
  map: string;
  /** the colour of the place and the colour of their power */
  place: string; light: string;
  /** the middle of the head: it turns a little, and the body is centred on it unless `cx` says otherwise */
  head: [x: number, y: number];
  cx?: number; top?: number;
  /** hair, capes, ribbons: how wide, how far they swing, then the points from where they hang on to their tip */
  cloth: [wide: number, swing: number, ...points: number[]][];
  /** things that hang in the air: they rise and sink as one */
  float?: [x: number, y: number, r: number, by: number][];
  /** power: it glows, and with `by` its paint runs like fire or smoke. The first one is where the sparks come from. Six at most. */
  power: [x: number, y: number, rx: number, ry: number, by: number][];
  air: keyof typeof AIR;
}
/** What fills the air: form (0 dot, 1 splinter, 2 streak, 3 puff), speed right and up in px a second, size, how long one lasts, how many */
export const AIR = {
  ember: { form: 0, x: 12, y: 46, size: 4, life: 5, n: 64 },
  splinter: { form: 1, x: -10, y: 22, size: 13, life: 7, n: 40 },
  spark: { form: 2, x: 26, y: 40, size: 12, life: 2.2, n: 46 },
  wind: { form: 2, x: -190, y: 14, size: 26, life: 2.6, n: 34 },
  smoke: { form: 3, x: 14, y: 26, size: 120, life: 8, n: 26 },
  star: { form: 0, x: 4, y: 9, size: 3.4, life: 6, n: 80 },
  leaf: { form: 1, x: 34, y: -20, size: 14, life: 8, n: 34 },
} as const;

export const LOOKS: Record<string, Look> = {
  hush: { map: 'summit', place: '#6a2f86', light: '#ff62b8', head: [1135, 360], cx: 1020, air: 'splinter',
    cloth: [[64, 15, 1175, 300, 1230, 420, 1320, 560, 1408, 652], [56, 10, 1190, 420, 1230, 560, 1208, 692], [24, 7, 1120, 430, 1190, 520, 1266, 612], [30, 12, 1200, 215, 1130, 110, 1010, 90, 840, 140]],
    float: [[700, 220, 150, 12], [630, 395, 88, 9], [745, 590, 80, 8]],
    power: [[700, 225, 200, 200, 4], [1110, 110, 160, 90, 5], [640, 400, 120, 130, 4], [860, 660, 210, 110, 3], [1130, 900, 110, 130, 5]] },
  miks: { map: 'ascent', place: '#3a3fa0', light: '#7df0b4', head: [1003, 365], cx: 1080, top: -60, air: 'splinter', cloth: [[40, 5, 1080, 420, 1090, 330, 1000, 270]],
    float: [[857, 844, 90, 5]], power: [[1450, 260, 190, 180, 8], [1480, 600, 170, 270, 8], [730, 570, 90, 230, 7], [1010, 90, 110, 110, 5], [880, 800, 150, 140, 3]] },
  veto: { map: 'bind', place: '#14667a', light: '#38dcf5', head: [1055, 250], cx: 1070, air: 'ember', cloth: [[26, 5, 848, 450, 842, 580, 842, 720], [40, 4, 1110, 420, 1150, 560, 1150, 690]],
    power: [[1420, 330, 120, 180, 6], [1310, 580, 130, 130, 5]] },
  waylay: { map: 'lotus', place: '#5a3cb4', light: '#a98bff', head: [980, 420], cx: 1090, air: 'splinter',
    cloth: [[130, 10, 1100, 420, 1350, 600, 1600, 700], [110, 18, 1200, 1000, 1450, 1200, 1780, 1400], [90, 14, 860, 880, 680, 1080, 520, 1200], [50, 10, 860, 500, 700, 520, 535, 535]],
    power: [[1480, 720, 330, 330, 7], [1500, 1250, 320, 230, 7], [610, 1180, 140, 280, 6], [660, 530, 160, 70, 6]] },
  tejo: { map: 'fracture', place: '#8a5a20', light: '#ffc061', head: [1000, 290], air: 'ember', cloth: [[60, 5, 1060, 480, 1120, 700, 1130, 860], [40, 4, 880, 480, 860, 640, 870, 760]], power: [[1230, 830, 60, 110, 0]] },
  vyse: { map: 'abyss', place: '#4632a8', light: '#9a7bff', head: [1008, 282], cx: 1010, air: 'splinter',
    cloth: [[70, 14, 900, 560, 760, 600, 600, 560, 500, 430], [70, 12, 930, 180, 760, 130, 600, 220], [90, 13, 1150, 180, 1330, 160, 1460, 260, 1480, 420], [45, 10, 1160, 800, 1300, 800, 1400, 795], [30, 8, 1100, 900, 950, 970, 780, 990]],
    power: [[1400, 330, 200, 280, 5], [640, 200, 220, 180, 5], [600, 580, 210, 200, 5], [1310, 830, 160, 140, 5], [975, 295, 60, 40, 0]] },
  clove: { map: 'corrode', place: '#5a34b8', light: '#ff7ad6', head: [1015, 330], cx: 960, air: 'splinter',
    cloth: [[80, 15, 960, 250, 830, 200, 700, 270, 590, 430, 560, 560], [60, 9, 720, 560, 690, 700, 730, 830], [100, 13, 1120, 950, 1230, 1150, 1290, 1330]], power: [[1290, 1250, 150, 270, 11], [1150, 1050, 190, 170, 8], [670, 480, 180, 330, 6]] },
  iso: { map: 'split', place: '#4a38b4', light: '#a58aff', head: [1020, 350], air: 'splinter', cloth: [[50, 22, 880, 560, 760, 500, 640, 440, 480, 400], [15, 9, 1148, 398, 1230, 370, 1314, 356]], power: [[1040, 900, 580, 540, 0]] },
  deadlock: { map: 'abyss', place: '#3a5f86', light: '#bfe6ff', head: [930, 350], cx: 950, air: 'star', cloth: [[35, 6, 870, 280, 840, 380, 830, 440], [30, 5, 1000, 300, 1020, 390, 1010, 430]], power: [[1110, 410, 100, 110, 3]] },
  gekko: { map: 'sunset', place: '#4a7a26', light: '#c4f542', head: [930, 350], cx: 1040, air: 'ember', cloth: [[40, 9, 1150, 950, 1290, 1000, 1360, 1040]],
    float: [[1350, 550, 110, 6], [1390, 830, 130, 7]], power: [[1108, 726, 75, 75, 3]] },
  harbor: { map: 'lotus', place: '#14708c', light: '#6fd0ff', head: [1060, 330], cx: 1040, air: 'star', cloth: [[60, 11, 1130, 900, 1220, 1040, 1320, 1180]], power: [[1050, 580, 110, 140, 7], [1260, 370, 140, 120, 9], [1130, 440, 90, 80, 6]] },
  fade: { map: 'haven', place: '#29477c', light: '#ff5566', head: [1040, 380], cx: 1000, air: 'smoke',
    cloth: [[35, 7, 1060, 290, 1110, 400, 1120, 520], [110, 11, 900, 300, 740, 380, 650, 560], [90, 13, 930, 760, 780, 780, 690, 900]], power: [[740, 500, 230, 320, 8], [730, 900, 190, 230, 9], [1280, 250, 120, 130, 7]] },
  neon: { map: 'split', place: '#2c54c4', light: '#66e4ff', head: [1015, 370], cx: 1010, air: 'spark',
    cloth: [[40, 9, 960, 300, 970, 210, 1000, 150], [60, 11, 1080, 280, 1150, 210, 1190, 110], [35, 11, 1090, 390, 1180, 410, 1310, 380], [50, 11, 1030, 680, 1180, 580, 1380, 500], [45, 13, 1000, 700, 820, 740, 640, 890]],
    power: [[1260, 520, 200, 130, 7], [750, 800, 170, 130, 7], [1160, 200, 110, 130, 5], [1430, 1250, 400, 190, 7]] },
  chamber: { map: 'corrode', place: '#8a6424', light: '#ffc850', head: [1020, 310], cx: 990, air: 'ember', cloth: [[70, 7, 850, 1050, 820, 880, 760, 700]], power: [[820, 870, 120, 240, 8]] },
  'kay-o': { map: 'fracture', place: '#345aa8', light: '#8fdcff', head: [1010, 290], air: 'spark', cloth: [], power: [[1380, 410, 160, 140, 11], [1420, 740, 120, 100, 11], [1010, 490, 100, 70, 0], [1220, 850, 140, 90, 0], [985, 270, 60, 70, 0], [570, 660, 130, 60, 8]] },
  astra: { map: 'pearl', place: '#6c30a8', light: '#ff96dc', head: [1030, 400], cx: 1000, top: 8, air: 'star', cloth: [[70, 9, 620, 900, 460, 980, 340, 1060], [50, 5, 1000, 480, 900, 560, 880, 640]],
    power: [[1150, 1170, 490, 180, 7], [1110, 950, 80, 210, 5], [960, 20, 130, 40, 8]] },
  yoru: { map: 'split', place: '#2440b8', light: '#5a94ff', head: [1050, 330], cx: 1000, air: 'splinter', cloth: [[50, 5, 1040, 330, 1020, 250, 1000, 200]], power: [[770, 730, 115, 160, 11], [800, 960, 90, 100, 10]] },
  skye: { map: 'breeze', place: '#36784a', light: '#8dffb8', head: [1010, 360], cx: 1030, air: 'leaf', cloth: [[45, 6, 1080, 330, 1110, 450, 1120, 600], [80, 10, 1290, 1050, 1290, 850, 1400, 620]], power: [[1330, 770, 120, 270, 10], [845, 430, 90, 170, 7]] },
  killjoy: { map: 'fracture', place: '#5238a0', light: '#ffd84a', head: [1060, 360], cx: 1020, air: 'spark', cloth: [[35, 5, 1100, 300, 1160, 350, 1170, 420], [110, 12, 850, 650, 680, 580, 560, 720]], power: [[640, 600, 200, 190, 9], [540, 880, 130, 240, 9], [1230, 440, 90, 120, 8]] },
  reyna: { map: 'sunset', place: '#78288e', light: '#ff5ae6', head: [1030, 370], cx: 1040, top: 8, air: 'ember',
    cloth: [[25, 6, 980, 420, 960, 500, 950, 540], [35, 8, 1100, 400, 1130, 480, 1160, 540], [60, 11, 1260, 1000, 1400, 1080, 1380, 1200], [40, 12, 1280, 1140, 1180, 1190, 1040, 1260]], power: [[1310, 1130, 150, 200, 11], [1250, 820, 90, 200, 7], [1004, 557, 70, 70, 0]] },
  breach: { map: 'icebox', place: '#94421e', light: '#ff9a3c', head: [1025, 310], cx: 1040, air: 'ember', cloth: [], power: [[1020, 510, 110, 130, 3], [690, 390, 150, 170, 9], [1410, 400, 170, 180, 9], [1270, 560, 110, 90, 2]] },
  raze: { map: 'pearl', place: '#1c6e64', light: '#ffb03c', head: [1020, 360], cx: 1070, air: 'ember', cloth: [[110, 11, 1290, 310, 1330, 180, 1400, 60], [60, 6, 1200, 1050, 1270, 1150, 1310, 1250]], float: [[1310, 317, 78, 9]], power: [[1290, 170, 220, 160, 10], [1340, 560, 110, 180, 9]] },
  jett: { map: 'ascent', place: '#3a7698', light: '#d8f4ff', head: [1040, 370], cx: 1090, air: 'wind',
    cloth: [[45, 11, 960, 310, 890, 290, 830, 220], [25, 6, 1090, 310, 1130, 370, 1130, 420], [45, 12, 1060, 520, 1130, 610, 1240, 640], [45, 22, 1040, 920, 900, 980, 780, 1080, 760, 1240]], float: [[1388, 480, 72, 11]], power: [[1440, 660, 170, 110, 11], [1388, 520, 40, 40, 0]] },
  sage: { map: 'haven', place: '#1c7a74', light: '#6cf5d8', head: [1020, 400], cx: 1000, air: 'star',
    cloth: [[70, 16, 950, 260, 900, 480, 820, 660, 690, 840, 620, 1040, 720, 1200, 880, 1350], [35, 8, 1110, 720, 1120, 850, 1150, 1000], [50, 7, 1060, 1060, 1130, 1200, 1170, 1320]], float: [[770, 540, 74, 8]], power: [[770, 540, 80, 80, 2], [790, 350, 110, 120, 9], [900, 960, 130, 90, 0]] },
  sova: { map: 'icebox', place: '#2c5aa8', light: '#8cccff', head: [1015, 320], cx: 1090, air: 'star',
    cloth: [[35, 5, 1080, 250, 1120, 320, 1130, 390], [70, 17, 1180, 450, 1370, 490, 1550, 540, 1680, 640], [90, 15, 1250, 600, 1450, 640, 1620, 690], [110, 20, 1150, 700, 1350, 760, 1480, 860, 1510, 980]], power: [[1190, 600, 55, 55, 0], [785, 370, 60, 45, 0]] },
  cypher: { map: 'bind', place: '#80643c', light: '#7cc4ff', head: [1030, 320], cx: 1020, air: 'star', cloth: [[110, 14, 1120, 850, 1200, 1050, 1280, 1350], [60, 11, 880, 900, 830, 1150, 760, 1450]], power: [[770, 548, 220, 45, 0], [1045, 345, 50, 22, 0]] },
  phoenix: { map: 'bind', place: '#94501c', light: '#ffbe5a', head: [1030, 310], cx: 1060, air: 'ember', cloth: [[60, 11, 900, 1330, 720, 1290, 620, 1130], [35, 5, 1080, 560, 1170, 500, 1230, 500]], power: [[1325, 740, 130, 260, 9], [680, 1080, 150, 240, 9]] },
  omen: { map: 'haven', place: '#4038a0', light: '#86c4ff', head: [1015, 380], cx: 1010, air: 'smoke',
    cloth: [[70, 20, 950, 560, 800, 570, 650, 550, 530, 450], [50, 11, 880, 640, 760, 700, 690, 800], [90, 14, 1230, 650, 1320, 800, 1390, 1000, 1440, 1150]], power: [[1310, 780, 130, 250, 9], [1400, 1150, 160, 330, 11], [870, 1330, 170, 230, 10], [1015, 400, 60, 50, 0]] },
  viper: { map: 'fracture', place: '#1c7446', light: '#46ff8c', head: [1020, 350], cx: 1050, air: 'smoke', cloth: [[35, 8, 980, 300, 920, 380, 870, 430], [90, 12, 1200, 1000, 1310, 1080, 1290, 1250]], power: [[1340, 810, 170, 180, 12], [1290, 1080, 140, 260, 12], [1180, 1450, 250, 150, 12], [780, 880, 70, 80, 8]] },
  brimstone: { map: 'icebox', place: '#8a3e22', light: '#ff9a46', head: [1030, 320], cx: 1040, air: 'ember', cloth: [], power: [[1400, 930, 70, 110, 5]] },
};

/** Where the picture is cut from the portrait, and the row of it that stands at the top of the banner. */
export function placeOf(slug: string) {
  const [x, y, w, h] = (boxes as unknown as Record<string, [number, number, number, number]>)[slug] ?? [0, 0, 1, 1], look = LOOKS[slug];
  return { x, y, w, h, cx: look?.cx ?? look?.head[0] ?? 1024, top: look?.top ?? Math.max(8, y - 90) };
}

// ---------- how it moves ----------
const CELL = 22, TAU = Math.PI * 2, BEAT = 9.5; // BEAT: every so often the power flares and a wind passes
export const smooth = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
/** 0 at rest, up in half a second, gone after three. */
export const flare = (t: number) => { const s = t % BEAT; return smooth(0, 0.5, s) * (1 - smooth(0.7, 3.2, s)); };

/** Every knot of a net over the portrait: how much of each movement reaches it. Only the knots something reaches are kept per strand. */
export function net(look: Look, box: { x: number; y: number; w: number; h: number; top: number }) {
  const nx = Math.ceil(box.w / CELL), ny = Math.ceil(box.h / CELL), n = (nx + 1) * (ny + 1);
  const at = new Float32Array(n * 2), up = new Float32Array(n), turn = new Float32Array(n), [hx, hy] = look.head;
  for (let j = 0, i = 0; j <= ny; j++) for (let k = 0; k <= nx; k++, i++) {
    const x = box.x + (box.w * k) / nx, y = box.y + (box.h * j) / ny;
    at[i * 2] = x; at[i * 2 + 1] = y;
    up[i] = 1 - smooth(hy + 420, hy + 900, y); // the breath lifts what is over the hips
    turn[i] = (1 - smooth(120, 290, Math.hypot(x - hx, (y - hy) * (y > hy ? 1.25 : 0.8))));
  }
  const cloth = look.cloth.map(([wide, swing, ...p], s) => {
    // the strand as 40 even steps from root to tip
    const pts = Array.from({ length: p.length / 2 }, (_, i) => [p[i * 2], p[i * 2 + 1]]), len = [0];
    for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const all = len[len.length - 1], line = Array.from({ length: 41 }, (_, i) => {
      const d = (all * i) / 40; let q = 1; while (q < len.length - 1 && len[q] < d) q++;
      const f = (d - len[q - 1]) / (len[q] - len[q - 1]);
      return [pts[q - 1][0] + (pts[q][0] - pts[q - 1][0]) * f, pts[q - 1][1] + (pts[q][1] - pts[q - 1][1]) * f];
    });
    const id: number[] = [], w: number[] = [], u: number[] = [], sx: number[] = [], sy: number[] = [];
    for (let i = 0; i < n; i++) {
      const x = at[i * 2], y = at[i * 2 + 1];
      let near = Infinity; for (const [a, b] of line) near = Math.min(near, (x - a) ** 2 + (y - b) ** 2);
      if (near > (wide * 2.6) ** 2) continue;
      // a soft choice of the nearest step, so neighbours never jump to another part of a curve
      let sum = 0, su = 0, nxs = 0, nys = 0;
      line.forEach(([a, b], q) => {
        const g = Math.exp(-((x - a) ** 2 + (y - b) ** 2 - near) / (wide * wide * 0.35)), c = line[Math.max(0, q - 1)], e = line[Math.min(40, q + 1)], l = Math.hypot(e[0] - c[0], e[1] - c[1]) || 1;
        sum += g; su += (g * q) / 40; nxs -= (g * (e[1] - c[1])) / l; nys += (g * (e[0] - c[0])) / l;
      });
      const v = su / sum;
      id.push(i); u.push(v); w.push(Math.exp(-near / (wide * wide)) * v * swing); sx.push(nxs / sum); sy.push(nys / sum);
    }
    return { id: Uint16Array.from(id), w: Float32Array.from(w), u: Float32Array.from(u), sx: Float32Array.from(sx), sy: Float32Array.from(sy), p: s * 0.37 + 0.11, f: 0.34 + 0.07 * (s % 3) };
  });
  const float = (look.float ?? []).map(([x, y, r, by], s) => {
    const id: number[] = [], w: number[] = [];
    for (let i = 0; i < n; i++) { const v = by * (1 - smooth(r, r * 1.35, Math.hypot(at[i * 2] - x, at[i * 2 + 1] - y))); if (v > 0) { id.push(i); w.push(v); } }
    return { id, w, p: s * 0.31 };
  });
  const tris = new Uint16Array(nx * ny * 6);
  for (let j = 0, q = 0; j < ny; j++) for (let k = 0; k < nx; k++) { const a = j * (nx + 1) + k, b = a + nx + 1; tris.set([a, b, a + 1, a + 1, b, b + 1], q); q += 6; }
  return { n, at, up, turn, cloth, float, tris, head: look.head };
}
export type Net = ReturnType<typeof net>;

/** Where every knot has gone `t` seconds in, written to `out` in portrait pixels. */
export function pose(m: Net, t: number, out: Float32Array) {
  const s = (t / 4.4) % 1, breath = s < 0.42 ? smooth(0, 0.42, s) : 1 - smooth(0.42, 1, s), wind = flare(t);
  const side = 3.4 * (Math.sin(TAU * t / 8.6) + 0.45 * Math.sin(TAU * t / 5.3 + 1));
  const nod = 0.017 * (Math.sin(TAU * (t - 0.6) / 8.6) + 0.5 * Math.sin(TAU * (t - 0.6) / 6.1 + 2)), [hx, hy] = m.head, ny = hy + 130;
  for (let i = 0; i < m.n; i++) {
    const x = m.at[i * 2], y = m.at[i * 2 + 1], up = m.up[i], r = m.turn[i] * nod;
    const chest = 0.011 * breath * Math.exp(-(((x - hx) / 170) ** 2 + ((y - hy - 270) / 130) ** 2));
    out[i * 2] = x + side * up - r * (y - ny) + (x - hx) * chest;
    out[i * 2 + 1] = y - 5 * breath * up + r * (x - hx) + (y - hy - 270) * chest;
  }
  for (const c of m.cloth) for (let q = 0; q < c.id.length; q++) {
    const u = c.u[q], v = (0.68 * Math.sin(TAU * (c.f * t - u * 0.7 + c.p)) + 0.32 * Math.sin(TAU * (c.f * 1.63 * t - u * 1.15 + c.p * 2.3))) * (1 + 0.5 * wind) + wind * (0.6 + 0.35 * Math.sin(TAU * (t * 1.1 - u))), i = c.id[q] * 2;
    out[i] += c.sx[q] * v * c.w[q]; out[i + 1] += c.sy[q] * v * c.w[q];
  }
  for (const f of m.float) { const dx = 0.35 * Math.sin(TAU * (t / 6.7 + f.p)), dy = Math.sin(TAU * (t / 4.9 + f.p * 1.7)) - wind * 0.8; f.id.forEach((i, q) => { out[i * 2] += dx * f.w[q]; out[i * 2 + 1] += dy * f.w[q]; }); }
}
