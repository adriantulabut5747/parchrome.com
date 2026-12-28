// What the move tables say when you ask them something: what is unsafe, what is fast enough to punish it, which moves to learn first.
// Tekken 8's punishes were written down by wavu.wiki (Guide). Nobody did that for Tekken 7, so there they are worked out from the
// numbers. Checked by tests/tekken.test.mjs.
import { total, type Move } from './moves';

export type Line = [title: string, text: string];
/** With a third number the move launches: the damage of its combo, or 0 when nobody has written it down. */
export type Punish = [frames: number, cmd: string, combo?: number];
export interface Guide {
  glow: string; line: string; facts: [value: string, unit: string, label: string][];
  good: Line[]; bad: Line[]; learn: [cmd: string, use: string, text: string][];
  punish: { stand: Punish[]; crouch: Punish[] };
  /** from: what launched it, nothing for wall combos. counter: only when it hits them out of a move. Damage 0: not written down. */
  combos: { name: string; from: string[]; counter?: boolean; list: [tag: string, damage: number, combo: string][] }[];
  versus: Line[]; stances?: [code: string, name: string, cmd: string][]; taken: string;
  /** The picture's width as a share of the banner's height, and the point of it (0 to 1) that stands in the middle. */
  art?: [width: number, middle: number];
}

export const startOf = (m: Move) => Number(/\d+/.exec(m[4])?.[0] ?? 0);
export const blockOf = (m: Move) => parseInt(m[5], 10); // NaN when it can't be blocked or nobody measured it
/** Works from a normal stance: no Heat, Rage, crouch, sidestep, run or stance needed. */
export const plain = (m: Move) => !/\./.test(m[0]) && !/^(ws|wr|FC|SS|BT)/.test(m[0]);
export const isLow = (m: Move) => /(^|,)\s*s?l!?$/i.test(m[2].trim());
/** How soon it hits after you let go of block: the speed plus the frames the stick needs first. f,n,d,df+2 is i11, but three
 *  directions come before the button, so nobody punishes with it before 14. */
export const readyOf = (m: Move) => {
  const stick = /^(?:R\.|ws)?((?:[a-z]+,)*)[a-z]*\+?[1-4]/i.exec(m[0].replace(/qcf|qcb/, 'd,df,f').replace(/([fb]),\1(?=\+)/i, '$1,n,$1'));
  return startOf(m) + (stick?.[1].split(',').length ?? 1) - 1;
};
/** The buttons of the first hit: "f,n,d,df+2,1" is "f,n,d,df+2". */
export const opener = (cmd: string) => /^.*?[1-4](?:\+[1-4])*/.exec(cmd)?.[0] ?? cmd;

/** The moves to block and hit back, worst first, one per string. */
export function unsafe(moves: Move[], most = 6, from = -13): Move[] {
  const seen = new Set<string>(), named = moves.some(m => m[1]); // Tekken 7's sheet has no names
  return moves.filter(m => blockOf(m) <= from && !/^(H|R|DVK|FC)\./.test(m[0]) && !m[0].includes('DVK') && (named ? m[1] : plain(m)))
    .sort((a, b) => blockOf(a) - blockOf(b)).filter(m => { const k = m[0].split(/,(?=[1-4])/)[0]; return !seen.has(k) && seen.add(k); }).slice(0, most);
}

/** One button (or pair) per hit. Where they differ, the sheet's row is about the end of a string and its speed isn't the first hit's. */
const whole = (m: Move) => { const n = m[0].match(/[1-4](?:\+[1-4])*/g)?.length ?? 0; return n === 1 || n === m[2].split(',').filter(Boolean).length; };
export interface Answer { m: Move; lifts: boolean; dmg: number }
const best = (l: Answer[]) => l.sort((a, b) => +b.lifts - +a.lifts || b.dmg - a.dmg);
/** Tekken 8: what is written down for this many frames, best first. */
export const punish8 = (g: Guide, moves: Move[], gap: number, low: boolean): Answer[] =>
  best((low ? g.punish.crouch : g.punish.stand).filter(p => p[0] <= gap).flatMap(([, cmd, combo]) => { const m = moves.find(x => x[0] === cmd); return m ? [{ m, lifts: combo != null, dmg: combo ?? total(m[3]) }] : []; }));
/** Tekken 7: the moves that are fast enough, launchers first, then the hardest hits. No lows and no strings past two hits: the
 *  sheet doesn't say which of those land in full. */
export function punish7(moves: Move[], gap: number, low: boolean): Answer[] {
  const seen = new Set<string>();
  return best(moves.filter(m => {
    const hits = m[2].split(',').filter(Boolean);
    return startOf(m) >= 10 && readyOf(m) <= gap && (low ? /^ws/.test(m[0]) : plain(m)) && hits.length > 0 && hits.length <= 2 && whole(m) && hits.every(h => /^s?[hm]$/.test(h)) && !/\*/.test(m[0]) && total(m[3]) > 0;
  }).map(m => ({ m, lifts: m[6] === 'Launch', dmg: total(m[3]) }))).filter(a => { const k = opener(a.m[0]).toLowerCase(); return !seen.has(k) && seen.add(k); }).map(a => (a.lifts ? { ...a, dmg: 0 } : a)); // the sheet knows the hit, not the combo after it
}

const fastest = (l: Move[]) => l.filter(m => startOf(m) >= 10).sort((a, b) => readyOf(a) - readyOf(b) || total(b[3]) - total(a[3]))[0] as Move | undefined;
const one = (m: Move) => whole(m) && !/,/.test(m[2]) && m[2] !== '' && !/\*/.test(m[0]);
/** Tekken 7: the moves to learn first, each the best of its kind by the numbers. */
export function learn7(moves: Move[]): [use: string, text: string, m: Move][] {
  const p = moves.filter(plain), hits = p.filter(one), up = (m: Move) => m[6] === 'Launch', n = (m: Move) => parseInt(m[6], 10);
  const lows = hits.filter(m => m[2] === 'l' && startOf(m) <= 22 && blockOf(m) >= -14).sort((a, b) => (n(b) || 0) - (n(a) || 0) || blockOf(b) - blockOf(a));
  const all: [string, string, Move | undefined][] = [
    ['Launch punish', 'The fastest standing move that puts them in the air. Use it when they whiff or do something very unsafe.', fastest(hits.filter(m => up(m) && /^s?[hm]$/.test(m[2])))],
    ['After you block a low', 'Do it while you stand up from a crouch.', fastest(moves.filter(m => /^ws/.test(m[0]) && up(m))) ?? fastest(moves.filter(m => /^ws/.test(m[0]) && one(m)))],
    ['Safe mid', 'Hits people who crouch, and nobody can punish it when they block.', fastest(hits.filter(m => m[2] === 'm' && total(m[3]) >= 10 && blockOf(m) >= -9))], // a special mid (sm) can be blocked crouching
    ['Low', 'For people who never crouch.', lows[0]],
    ['Stops a sidestep', 'Follows them when they walk around you.', fastest(hits.filter(m => /\bhom\b/.test(m[8])))],
    ['Power crush', 'Takes a high or mid hit and keeps going. Lows and throws beat it.', fastest(p.filter(m => /\bpc\b/.test(m[8])))],
    ['Counter hit launcher', 'Launches when it hits them out of their own attack.', fastest(hits.filter(m => m[7] === 'Launch' && !up(m)))],
    ['Rage Drive', 'Only at low health. It uses up your Rage.', fastest(moves.filter(m => /\brd\b/.test(m[8])))],
    ['Rage Art', 'Only at low health. It hits harder the less health you have.', fastest(moves.filter(m => /\bra\b/.test(m[8])))],
  ];
  const seen = new Set<Move>(), has = all.filter((x): x is [string, string, Move] => !!x[2] && !seen.has(x[2]) && !!seen.add(x[2]));
  return has.slice(0, has.length - (has.length % 3)); // full rows of three
}
/** The four numbers of a Tekken 7 banner. */
export function facts7(moves: Move[]): Guide['facts'] {
  const stand = fastest(moves.filter(m => plain(m) && one(m) && m[6] === 'Launch' && /^s?[hm]$/.test(m[2]))), low = fastest(moves.filter(m => /^ws/.test(m[0]) && m[6] === 'Launch'));
  const homing = moves.filter(m => /\bhom\b/.test(m[8])).length, safe = moves.filter(m => blockOf(m) >= -9).length;
  const list: Guide['facts'] = [];
  if (stand) list.push([String(readyOf(stand)), 'frames', 'Fastest launch, standing']);
  if (low) list.push([String(startOf(low)), 'frames', 'Fastest launch after a low']);
  list.push([String(safe), 'moves', 'Can’t be punished on block'], [String(homing), homing === 1 ? 'move' : 'moves', 'Follow a sidestep']);
  if (list.length < 4) list.push([String(moves.length), 'moves', 'In the whole list']);
  return list;
}
