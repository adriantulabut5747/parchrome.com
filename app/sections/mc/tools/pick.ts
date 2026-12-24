// The target selector: what's chosen on /minecraft/tools/selector -> "@e[type=zombie,distance=..20]", and who in a made-up
// crowd it would catch (the picture beside it). Java 26.4; everything here also works back to 1.13.
export interface Ask {
  who: 'e' | 'a' | 'p' | 'r' | 's';
  type: string; not: boolean;
  min: number; max: number; // blocks; 0 = no limit
  limit: number; sort: 'arbitrary' | 'nearest' | 'furthest' | 'random';
  mode: string; lvMin: string; lvMax: string;
  name: string; tag: string; team: string;
  box: { x: string; y: string; z: string; dx: string; dy: string; dz: string };
}
export const EMPTY: Ask = { who: 'e', type: 'zombie', not: false, min: 0, max: 20, limit: 0, sort: 'nearest', mode: '', lvMin: '', lvMax: '', name: '', tag: '', team: '', box: { x: '', y: '', z: '', dx: '', dy: '', dz: '' } };

const range = (a: number | string, b: number | string) => (a === b ? String(a) : `${a || ''}..${b === '' || b === 0 ? '' : b}`);
/** A word the game takes bare, or in quotes. A leading ! (leave these out) stays in front. */
const word = (t: string) => {
  const no = t.startsWith('!') ? '!' : '', w = no ? t.slice(1).trim() : t.trim();
  return no + (/^[\w.+-]*$/.test(w) ? w : `"${w.replace(/[\\"]/g, '\\$&')}"`);
};
const int = (t: string) => (/^-?\d+(\.\d+)?$/.test(t.trim()) ? t.trim() : '');

export function selector(s: Ask): string {
  const a: string[] = [], players = s.who !== 'e';
  if (!players && s.type) a.push(`type=${s.not ? '!' : ''}${s.type}`);
  if (s.name.trim()) a.push('name=' + word(s.name));
  if (s.tag.trim()) a.push('tag=' + word(s.tag));
  if (s.team.trim()) a.push('team=' + word(s.team));
  if (players && s.mode) a.push('gamemode=' + s.mode);
  if (players && (int(s.lvMin) || int(s.lvMax))) a.push('level=' + range(int(s.lvMin), int(s.lvMax)));
  for (const k of ['x', 'y', 'z', 'dx', 'dy', 'dz'] as const) if (int(s.box[k])) a.push(`${k}=${int(s.box[k])}`);
  if (s.min || s.max) a.push('distance=' + (s.min && s.max ? range(s.min, Math.max(s.min, s.max)) : s.max ? '..' + s.max : s.min + '..'));
  if (s.who === 'e' || s.who === 'a') {
    if (s.limit) a.push('limit=' + s.limit);
    if (s.limit && s.sort !== 'arbitrary') a.push('sort=' + s.sort);
  } else if ((s.who === 'p' || s.who === 'r') && s.limit > 1) a.push('limit=' + s.limit);
  return '@' + s.who + (a.length ? `[${a.join(',')}]` : '');
}

export interface Body { id: string; x: number; z: number; you?: true }
/** The ones a selector catches, by what the picture can show: who, type, distance, limit and order. */
export function caught(s: Ask, crowd: Body[], seed = 0): Set<Body> {
  const far = (b: Body) => Math.hypot(b.x, b.z);
  if (s.who === 's') return new Set(crowd.filter(b => b.you));
  let l = crowd.filter(b => (s.who === 'e' ? !s.type || (b.id === s.type) !== s.not : b.id === 'player')).filter(b => far(b) >= s.min && (!s.max || far(b) <= Math.max(s.min, s.max)));
  const order = s.who === 'p' ? 'nearest' : s.who === 'r' ? 'random' : s.sort;
  const n = s.who === 'p' || s.who === 'r' ? s.limit || 1 : s.limit;
  if (n) {
    const roll = (b: Body) => Math.abs(Math.sin((crowd.indexOf(b) + 1) * 12.9898 + seed * 78.233) * 43758.5453) % 1;
    l = [...l].sort((a, b) => (order === 'furthest' ? far(b) - far(a) : order === 'random' ? roll(a) - roll(b) : far(a) - far(b))).slice(0, n);
  }
  return new Set(l);
}
