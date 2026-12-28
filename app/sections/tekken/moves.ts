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
const ANY = 'Unblockable'; // a lone ! in Tekken 7's sheets
/** "h,h,L" is "High, High, Low"; a ! can't be blocked. */
export const levels = (s: string) => s.split(',').map(x => { const k = x.trim().toLowerCase().replace(/\(.*/, ''), w = LEVEL[k.replace('!', '')]; return k === '!' ? ANY : w ? w + (k.includes('!') ? ', no block' : '') : ''; }).filter(Boolean).join(', ') || '–';

/** The words a combo needs beside its buttons. The first three belong to the hit after them. */
export const WORDS = ['CH', 'ws', 'FC', 'dash', 'T!', 'W!'] as const;
export type Word = (typeof WORDS)[number];
export type Step = [dir: Dir | Word | '', limbs: number[]];
export const isWord = (d: string): d is Word => (WORDS as readonly string[]).includes(d);
export const PADS: Record<string, Record<number, string> | null> = { Numbers: null, Arcade: { 1: 'LP', 2: 'RP', 3: 'LK', 4: 'RK' }, PlayStation: { 1: '□', 2: '△', 3: '✕', 4: '○' }, Xbox: { 1: 'X', 2: 'Y', 3: 'A', 4: 'B' } };
const ARROWS: Record<Dir, string> = { u: '↑', uf: '↗', f: '→', df: '↘', d: '↓', db: '↙', b: '←', ub: '↖', n: '☆' };
const glue = (parts: [string, string][]) => parts.reduce((s, [d, t], i) => s + t + (i === parts.length - 1 ? '' : d === 'ws' ? '' : d === 'FC' ? '.' : d === 'CH' ? ' ' : ', '), '');
export const command = (combo: Step[]) => glue(combo.map(([d, l]) => [d, [d, l.join('+')].filter(Boolean).join('+')]));
/** A combo as the short text a link carries, and back. What isn't a step is left out. */
export const packCombo = (combo: Step[]) => combo.map(([d, l]) => d + l.join('')).join('_');
export const unpackCombo = (text: string): Step[] => text.split('_').slice(0, 40).flatMap((s): Step[] => { if (isWord(s)) return [[s, []]]; const m = /^(uf|ub|df|db|[udfbn])?([1-4]{0,4})$/.exec(s); return m && s ? [[(m[1] ?? '') as Dir | '', [...new Set(m[2])].map(Number)]] : []; });
/** The combo as text, in the words of one controller. */
export function spell(combo: Step[], pad: string): string {
  const p = PADS[pad];
  return p ? combo.map(([d, l]) => [d && (isWord(d) ? d : ARROWS[d]), l.map(x => p[x]).join('+')].filter(Boolean).join(' ')).join('  ') : command(combo);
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

/** Tekken 7's online ranks, lowest first. The groups are named after the colour of their plate. */
export const RANKS7: [group: string, colour: string, names: string[]][] = [
  ['Dan', '#9aa1ad', ['1st Dan', '2nd Dan', '3rd Dan']],
  ['Light blue', '#6fb7dc', ['Initiate', 'Mentor', 'Expert', 'Grand Master']],
  ['Green', '#6fbf7f', ['Brawler', 'Marauder', 'Fighter', 'Vanguard']],
  ['Yellow', '#d9bd5a', ['Warrior', 'Vindicator', 'Juggernaut', 'Usurper']],
  ['Orange', '#e39a55', ['Vanquisher', 'Destroyer', 'Savior', 'Overlord']],
  ['Red', '#e0655c', ['Genbu', 'Byakko', 'Seiryu', 'Suzaku']],
  ['Ruler', '#c98a6a', ['Mighty Ruler', 'Revered Ruler', 'Divine Ruler', 'Eternal Ruler']],
  ['Blue', '#6d8fe0', ['Fujin', 'Raijin', 'Yaksa', 'Ryujin']],
  ['Purple', '#a987dc', ['Emperor', 'Tekken King']],
  ['Gold', '#f0c869', ['Tekken God', 'True Tekken God', 'Tekken God Prime', 'Tekken God Omega']],
];

const TYPED: [RegExp, string][] = [
  [/↖/g, 'ub'], [/↗/g, 'uf'], [/↘/g, 'df'], [/↙/g, 'db'], [/↑/g, 'u'], [/→/g, 'f'], [/↓/g, 'd'], [/←/g, 'b'], [/☆|★/g, 'n'], [/([ud])\/([fb])/gi, '$1$2'],
  [/\bLP\b|□|■|\bsquare\b/gi, '1'], [/\bRP\b|△|▲|\btriangle\b/gi, '2'], [/\bLK\b|✕|✖|×|\bcross\b/gi, '3'], [/\bRK\b|○|●|\bcircle\b/gi, '4'],
  [/\bewgf\b/gi, 'f,n,d,df#2'], [/\bwhile (standing|rising)\b\s*/gi, 'ws'], [/\bWS\s*\+?\s*(?=[1-4])/gi, 'ws'], [/\bfull crouch\b\s*/gi, 'FC.'],
];
/** Whatever someone types or pastes (d/f+2, arrows, △, LP) in the site's own way of writing. */
export function read(text: string): string {
  let s = text.trim(); for (const [a, b] of TYPED) s = s.replace(a, b);
  return s.replace(/([udfbn])\s+(?=[1-4])/gi, '$1+').replace(/([1-4])\s+(?=[1-4udfb])/g, '$1,').replace(/\s*([,+~])\s*/g, '$1').replace(/\b([UDFB])([FB])\b/g, x => x.toLowerCase());
}
/** A command in one controller's words: "↘ △, □". */
export function say(cmd: string, pad: string): string {
  const p = PADS[pad]; if (!p) return cmd;
  let out = ''; for (const t of tokens(cmd)) out += t.t === 'then' ? ', ' : (out && !out.endsWith(', ') ? ' ' : '') + (t.t === 'dir' ? (t.hold ? 'hold ' : '') + ARROWS[t.v] : t.t === 'limb' ? t.v.map(x => p[x]).join('+') : t.v);
  return out;
}
