// The CODM sensitivity fields (the game's own groups and names) and Parchrome's share code for them.
// Kept apart from the page (Sensitivity.tsx) so the code can be tested on its own.
//
// The code: M or B (mode), one flags letter (1 = gyroscope on, 2 = firing copies camera), then each
// number as two base-36 letters (camera, then firing unless it copies camera, then gyroscope if on),
// then one check letter. Written in groups of four with dashes; reading ignores dashes and spaces.

export type Mode = 'mp' | 'br';
export type Group = 'camera' | 'firing' | 'gyro';
export interface Field { name: string; ratio: number }

// Ratios to Standard: ADS 1.25, Tactical scope 1.68, Sniper scope 0.5. Scopes the guides skip
// (BR 3x, 4x and gyroscope 6x, 8x) step evenly from Tactical down to Sniper.
const TAC = 1.68;
const SNIPER = 0.5;
const between = (i: number, n: number) => TAC - ((TAC - SNIPER) * i) / (n + 1);
const scopes = (names: string[]) => names.map((name, i) => ({ name, ratio: between(i + 1, names.length) }));

export const FIELDS: Record<Mode, Record<Group, Field[]>> = {
  mp: {
    camera: [{ name: 'Standard', ratio: 1 }, { name: 'ADS', ratio: 1.25 }, { name: 'Tactical scope', ratio: TAC }, { name: 'Sniper scope', ratio: SNIPER }],
    firing: [],
    gyro: [],
  },
  br: {
    camera: [{ name: 'Third-person', ratio: 1 }, { name: 'First-person', ratio: 1 }, { name: 'Red dot, holo', ratio: 1.25 }, { name: 'Tactical scope', ratio: TAC }, ...scopes(['3x scope', '4x scope']), { name: 'Sniper scope', ratio: SNIPER }],
    firing: [],
    gyro: [],
  },
};
// Firing has the same fields as Camera; the gyroscope adds BR's 6x and 8x scopes.
for (const m of ['mp', 'br'] as Mode[]) FIELDS[m].firing = FIELDS[m].camera;
FIELDS.mp.gyro = FIELDS.mp.camera;
FIELDS.br.gyro = [...FIELDS.br.camera.slice(0, 4), ...scopes(['3x scope', '4x scope', '6x scope', '8x scope']), { name: 'Sniper scope', ratio: SNIPER }];

export const GROUPS: { id: Group; name: string; text: string }[] = [
  { id: 'camera', name: 'Camera', text: 'How fast you look around when you swipe.' },
  { id: 'firing', name: 'Firing', text: 'How fast you look around while you shoot.' },
  { id: 'gyro', name: 'Gyroscope', text: 'How far the view turns when you tilt the phone.' },
];
export const MODES: Record<Mode, string> = { mp: 'Multiplayer', br: 'Battle Royale' };
export const MIN = 1;
export const MAX = 400;
export const START = 100;

export interface Setup { camera: number[]; firing: number[]; gyro: number[]; gyroOn: boolean; same: boolean }
export const clamp = (n: number) => Math.min(MAX, Math.max(MIN, Math.round(n)));
export const fill = (m: Mode, std: number, gyroOn = false): Setup => {
  const row = (g: Group) => FIELDS[m][g].map(f => clamp(std * f.ratio));
  return { camera: row('camera'), firing: row('firing'), gyro: row('gyro'), gyroOn, same: true };
};
export const fresh = (): Record<Mode, Setup> => ({ mp: fill('mp', START), br: fill('br', START) });

// ---- the share code ----
const B36 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const two = (n: number) => B36[Math.floor(n / 36)] + B36[n % 36];
const check = (body: string) => B36[[...body].reduce((s, ch, i) => s + B36.indexOf(ch) * (i + 1), 0) % 36];
export function toCode(m: Mode, s: Setup): string {
  const nums = [...s.camera, ...(s.same ? [] : s.firing), ...(s.gyroOn ? s.gyro : [])];
  const body = (m === 'mp' ? 'M' : 'B') + B36[(s.gyroOn ? 1 : 0) + (s.same ? 2 : 0)] + nums.map(two).join('');
  return (body + check(body)).match(/.{1,4}/g)!.join('-');
}
export function fromCode(text: string): { mode: Mode; setup: Setup } | null {
  const raw = text.toUpperCase().replace(/[^0-9A-Z]/g, '');
  if (raw.length < 4) return null;
  const body = raw.slice(0, -1);
  if (check(body) !== raw.slice(-1)) return null;
  const mode: Mode | null = body[0] === 'M' ? 'mp' : body[0] === 'B' ? 'br' : null;
  const flags = B36.indexOf(body[1]);
  if (!mode || flags < 0 || flags > 3) return null;
  const gyroOn = (flags & 1) === 1;
  const same = (flags & 2) === 2;
  const nums = (body.slice(2).match(/../g) || []).map(p => B36.indexOf(p[0]) * 36 + B36.indexOf(p[1]));
  const f = FIELDS[mode];
  const want = f.camera.length + (same ? 0 : f.firing.length) + (gyroOn ? f.gyro.length : 0);
  if (body.length % 2 || nums.length !== want || nums.some(n => n < MIN || n > MAX)) return null;
  const camera = nums.splice(0, f.camera.length);
  const firing = same ? [...camera] : nums.splice(0, f.firing.length);
  const base = fill(mode, camera[0]);
  return { mode, setup: { camera, firing, gyro: gyroOn ? nums : base.gyro, gyroOn, same } };
}

