// Tekken without the page: reading a command, searching the moves, spelling a combo, the rank ladder.
// Checked by tests/tekken.test.mjs.

/** command, name, level, damage, startup, on block, on hit, on counter hit, tags */
export type Move = [cmd: string, name: string, level: string, dmg: string, speed: string, block: string, hit: string, counter: string, tags: string];
export interface Fighter { id: string; name: string; style: string; ac: string; n: number }

export type Dir = 'u' | 'uf' | 'f' | 'df' | 'd' | 'db' | 'b' | 'ub' | 'n';
export type Token = { t: 'word'; v: string } | { t: 'dir'; v: Dir; hold: boolean } | { t: 'limb'; v: number[] } | { t: 'then' };
/** "df+2,1" as the pieces the page draws: a stick direction, buttons, a word like Heat, or the break between two hits. */
const ROLL: Record<string, string> = { qcf: 'd,df,f', qcb: 'd,db,b', hcf: 'b,db,d,df,f', hcb: 'f,df,d,db,b' };
export function tokens(cmd: string): Token[] {
  const out: Token[] = [];
  let s = cmd.trim().replace(/[qh]c[fb]/g, c => ROLL[c]), m: RegExpExecArray | null;
  while (s) {
    if ((m = /^(H|R)\.(?=.)/.exec(s))) out.push({ t: 'word', v: m[1] === 'H' ? 'Heat' : 'Rage' });
    else if ((m = /^(ws|wr|hFC|FC|SSL|SSR|SS|BT|OTG)\.?/.exec(s))) out.push({ t: 'word', v: m[1] });
    else if ((m = /^([A-Z][A-Za-z0-9]{1,4})\.(?=.)/.exec(s))) out.push({ t: 'word', v: m[1] });
    else if ((m = /^(uf|ub|df|db|[udfb])(?![a-z])/i.exec(s))) { const v = m[1].toLowerCase() as Dir; out.push({ t: 'dir', v, hold: m[1] !== v }); }
    else if ((m = /^n(?![a-z])/.exec(s))) out.push({ t: 'dir', v: 'n', hold: false });
    else if ((m = /^[1-4](?:\+[1-4])*/.exec(s))) out.push({ t: 'limb', v: m[0].match(/\d/g)!.map(Number) });
    else if ((m = /^\*+/.exec(s))) out.push({ t: 'word', v: 'hold' });
    else if ((m = /^[,+#~:]/.exec(s))) { if (',~:'.includes(m[0])) out.push({ t: 'then' }); }
    else if ((m = /^[^,+.~:]+\.?/.exec(s))) out.push({ t: 'word', v: m[0] });
    s = s.slice(m ? m[0].length : 1).trimStart();
  }
  return out;
}

const squash = (s: string) => s.toLowerCase().replace(/\s+/g, '');
/** "jin 2,4" is Jin and "2,4"; without a fighter's name in front, everything is the move. */
export function split(q: string, all: Fighter[]): [Fighter | null, string] {
  const t = q.trim().toLowerCase();
  const full = all.filter(f => t === f.name.toLowerCase() || t.startsWith(f.name.toLowerCase() + ' ')).sort((a, b) => b.name.length - a.name.length)[0];
  if (full) return [full, t.slice(full.name.length).trim()];
  const [w, ...rest] = t.split(' ');
  const part = w.length > 2 && rest.length ? all.find(f => f.name.toLowerCase().startsWith(w)) : undefined;
  return part ? [part, rest.join(' ')] : [null, t];
}
/** Every move that fits, best first: the exact command, then names that start with it, then the rest.
 *  For a fighter alone, the named moves from a normal stance come first. */
export function search(q: string, all: Fighter[], table: Record<string, Move[]>): [Fighter, Move][] {
  const [who, rest] = split(q, all), n = squash(rest), hits: [number, Fighter, Move][] = [];
  for (const f of who ? [who] : all) for (const m of table[f.id]) {
    const c = squash(m[0]), k = squash(m[1]);
    const s = !n ? (m[1] && !m[0].includes('.') ? 3 : 4) : c === n ? 0 : k.startsWith(n) ? 1 : c.startsWith(n) ? 2 : k.includes(n) ? 3 : c.includes(n) ? 4 : 9;
    if (s < 9) hits.push([s, f, m]);
  }
  return hits.sort((a, b) => a[0] - b[0]).map(([, f, m]) => [f, m]);
}

/** "5,6,14" is 25: the damage of a string that hits. */
export const total = (dmg: string) => dmg.replace(/\(.*?\)/g, '').split(',').reduce((n, d) => n + (parseInt(d, 10) || 0), 0);
const LEVEL: Record<string, string> = { h: 'High', m: 'Mid', l: 'Low', sl: 'Low', sm: 'Mid', th: 'Throw', t: 'Throw' };
/** "h,h,L" is "High, High, Low"; a ! can't be blocked. */
export const levels = (s: string) => s.split(',').map(x => { const k = x.trim().toLowerCase().replace(/\(.*/, ''), w = LEVEL[k.replace('!', '')]; return w ? w + (k.includes('!') ? ', no block' : '') : ''; }).filter(Boolean).join(', ') || '–';

export type Step = [dir: Dir | '', limbs: number[]];
export const PADS: Record<string, Record<number, string> | null> = { Numbers: null, Arcade: { 1: 'LP', 2: 'RP', 3: 'LK', 4: 'RK' }, PlayStation: { 1: '□', 2: '△', 3: '✕', 4: '○' }, Xbox: { 1: 'X', 2: 'Y', 3: 'A', 4: 'B' } };
const ARROWS: Record<Dir, string> = { u: '↑', uf: '↗', f: '→', df: '↘', d: '↓', db: '↙', b: '←', ub: '↖', n: '☆' };
export const command = (combo: Step[]) => combo.map(([d, l]) => [d, l.join('+')].filter(Boolean).join('+')).join(', ');
/** The combo as text, in the words of one controller. */
export function spell(combo: Step[], pad: string): string {
  const p = PADS[pad];
  return p ? combo.map(([d, l]) => [d && ARROWS[d], l.map(x => p[x]).join('+')].filter(Boolean).join(' ')).join('  ') : command(combo);
}

/** name, picture, the points it starts at */
export const RANKS: [name: string, pic: string, at: number][] = [
  ['Beginner', 'beginner', 0], ['1st Dan', 'first-dan', 4000], ['2nd Dan', 'second-dan', 8000],
  ['Fighter', 'fighter', 12000], ['Strategist', 'strategist', 17000], ['Combatant', 'combatant', 22000],
  ['Brawler', 'brawler', 27000], ['Ranger', 'ranger', 33000], ['Cavalry', 'cavalry', 39000],
  ['Warrior', 'warrior', 45000], ['Assailant', 'assaliant', 51000], ['Dominator', 'dominator', 57000],
  ['Vanquisher', 'vanquisher', 63000], ['Destroyer', 'destroyer', 70000], ['Eliminator', 'eliminator', 77000],
  ['Garyu', 'ganryu', 84000], ['Shinryu', 'shinryu', 94000], ['Tenryu', 'tenryu', 104000],
  ['Mighty Ruler', 'mighty-ruler', 114000], ['Flame Ruler', 'flame-ruler', 125000], ['Battle Ruler', 'battle-ruler', 136000],
  ['Fujin', 'fujin', 147000], ['Raijin', 'raijin', 159000], ['Kishin', 'kishin', 171000],
  ['Bushin', 'bushin', 183000], ['Tekken King', 'tekken-king', 195000], ['Tekken Emperor', 'tekken-emperor', 208000],
  ['Tekken God', 'tekken-god', 222000], ['Tekken God Supreme', 'tekken-god-supreme', 237000], ['God of Destruction', 'god-of-destruction', 253000],
];
export const TOP = RANKS[RANKS.length - 1][2];
export const rankAt = (points: number) => RANKS.findLastIndex(r => r[2] <= points);
