// The three tavern games of Black Flag Resynced: their rules, and a search for the best move. No page code in here, so it runs in
// a worker (games.worker.ts) and in the tests. You are 1, the other side is 2; in checkers 3 and 4 are the kings.
export type GameId = 'morris' | 'fanorona' | 'checkers';
export interface State { b: number[]; /** Whose turn. */ turn: 1 | 2; /** Morris: pieces not on the board yet, yours and theirs. */ hand: [number, number] }
/** `taps`: the places to tap for this move, in order. Two moves can start the same way; the last tap tells them apart. */
export interface Move { taps: number[]; take: number[]; next: State }
interface Game { size: number; start: (flip?: boolean) => State; moves: (s: State) => Move[]; score: (s: State) => number }
const other = (t: 1 | 2): 1 | 2 => (t === 1 ? 2 : 1);

// ---------- Nine Men's Morris: three squares, points 0 to 7 round each, from the top left corner, outer square first ----------
export const MILLS: number[][] = [];
const NEAR: number[][] = Array.from({ length: 24 }, () => []);
for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) {
  const a = r * 8 + i, link = (b: number) => { NEAR[a].push(b); NEAR[b].push(a); };
  link(r * 8 + ((i + 1) % 8)); if (i % 2 && r < 2) link(a + 8);
  if (i % 2 === 0) MILLS.push([a, a + 1, r * 8 + ((i + 2) % 8)]);
}
for (const i of [1, 3, 5, 7]) MILLS.push([i, i + 8, i + 16]);
const OF = Array.from({ length: 24 }, (_, p) => MILLS.filter(m => m.includes(p)));
const milled = (b: number[], p: number) => OF[p].some(m => m.every(x => b[x] === b[p]));
const count = (b: number[], t: number) => { let n = 0; for (const x of b) if (x === t) n++; return n; };
const morris: Game = {
  size: 24, start: () => ({ b: Array(24).fill(0), turn: 1, hand: [9, 9] }),
  moves({ b, turn, hand }) {
    const out: Move[] = [], foe = other(turn), mine = count(b, turn), placing = hand[turn - 1] > 0;
    if (!placing && mine < 3) return out;
    const end = (taps: number[], nb: number[]) => {
      const h: [number, number] = [...hand]; if (placing) h[turn - 1]--;
      const next = (x: number[]): State => ({ b: x, turn: foe, hand: h });
      if (!milled(nb, taps.at(-1)!)) { out.push({ taps, take: [], next: next(nb) }); return; }
      const theirs = nb.flatMap((x, i) => (x === foe ? [i] : [])), free = theirs.filter(i => !milled(nb, i));
      for (const i of free.length ? free : theirs) { const z = [...nb]; z[i] = 0; out.push({ taps: [...taps, i], take: [i], next: next(z) }); }
      if (!theirs.length) out.push({ taps, take: [], next: next(nb) });
    };
    if (placing) b.forEach((x, i) => { if (!x) { const nb = [...b]; nb[i] = turn; end([i], nb); } });
    else b.forEach((x, i) => { if (x === turn) for (const j of mine === 3 ? b.keys() : NEAR[i]) if (!b[j]) { const nb = [...b]; nb[i] = 0; nb[j] = turn; end([i, j], nb); } });
    return out;
  },
  score({ b, turn, hand }) {
    const side = (t: 1 | 2) => { let s = (count(b, t) + hand[t - 1]) * 100; b.forEach((x, i) => { if (x === t) for (const j of NEAR[i]) if (!b[j]) s += 4; }); for (const m of MILLS) { const n = m.filter(x => b[x] === t).length, e = m.filter(x => !b[x]).length; if (n === 3) s += 24; else if (n === 2 && e) s += 12; } return s; };
    return side(turn) - side(other(turn));
  },
};

// ---------- Fanorona: 9 by 5, take a line by walking up to it or away from it, go on with the same piece ----------
const W = 9, H = 5, DIRS = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const step = (p: number, d: number[]) => { const r = ((p / W) | 0) + d[0], c = (p % W) + d[1]; return r < 0 || c < 0 || r >= H || c >= W ? -1 : r * W + c; };
export const ways = (p: number) => DIRS.filter((d, i) => (i < 4 || (((p / W) | 0) + (p % W)) % 2 === 0) && step(p, d) >= 0);
const line = (b: number[], from: number, d: number[], foe: number) => { const l: number[] = []; for (let p = step(from, d); p >= 0 && b[p] === foe; p = step(p, d)) l.push(p); return l; };
const fanorona: Game = {
  size: W * H,
  start(flip) { const m = [2, 1, 2, 1, 0, 2, 1, 2, 1]; return { b: [...Array(18).fill(2), ...(flip ? [...m].reverse() : m), ...Array(18).fill(1)], turn: 1, hand: [0, 0] }; },
  moves({ b, turn, hand }) {
    const out: Move[] = [], foe = other(turn), end = (x: number[]): State => ({ b: x, turn: foe, hand });
    const go = (nb: number[], p: number, taps: number[], take: number[], seen: number[], last?: number[]) => {
      for (const d of ways(p)) {
        const q = step(p, d); if (nb[q] || seen.includes(q) || (last && d[0] === last[0] && d[1] === last[1])) continue;
        const up = line(nb, q, d, foe), away = line(nb, p, [-d[0], -d[1]], foe);
        for (const got of [up, away]) if (got.length) {
          const z = [...nb]; z[p] = 0; z[q] = turn; for (const x of got) z[x] = 0;
          const tap = [...taps, q, ...(up.length && away.length ? [got[0]] : [])], all = [...take, ...got];
          out.push({ taps: tap, take: all, next: end(z) }); go(z, q, tap, all, [...seen, q], d);
        }
      }
    };
    b.forEach((x, p) => { if (x === turn) go(b, p, [p], [], [p]); });
    if (!out.length) b.forEach((x, p) => { if (x === turn) for (const d of ways(p)) { const q = step(p, d); if (!b[q]) { const z = [...b]; z[p] = 0; z[q] = turn; out.push({ taps: [p, q], take: [], next: end(z) }); } } });
    return out;
  },
  score: ({ b, turn }) => { const a = count(b, turn), z = count(b, other(turn)); return (a - z) * 100 + ((a - z) * 60) / (a + z || 1); },
};

// ---------- Checkers: 8 by 8, you start at the bottom, you must jump, one who jumps goes on, a new king stops ----------
const who = (x: number) => (x === 0 ? 0 : x % 2 ? 1 : 2);
const checkers: Game = {
  size: 64,
  start: () => ({ b: Array.from({ length: 64 }, (_, p) => { const r = p >> 3; return (r + p) % 2 === 0 ? 0 : r < 3 ? 2 : r > 4 ? 1 : 0; }), turn: 1, hand: [0, 0] }),
  moves({ b, turn, hand }) {
    const out: Move[] = [], foe = other(turn), end = (x: number[]): State => ({ b: x, turn: foe, hand }), home = turn === 1 ? 0 : 7;
    const at = (p: number, dr: number, dc: number) => { const r = (p >> 3) + dr, c = (p & 7) + dc; return r < 0 || c < 0 || r > 7 || c > 7 ? -1 : r * 8 + c; };
    const rows = (x: number) => (x > 2 ? [-1, 1] : turn === 1 ? [-1] : [1]);
    const jump = (nb: number[], p: number, taps: number[], take: number[]) => {
      let more = false;
      for (const dr of rows(nb[p])) for (const dc of [-1, 1]) {
        const m = at(p, dr, dc), q = at(p, dr * 2, dc * 2); if (q < 0 || nb[q] || who(nb[m]) !== foe) continue;
        more = true; const z = [...nb], king = nb[p] < 3 && q >> 3 === home; z[q] = king ? nb[p] + 2 : nb[p]; z[p] = z[m] = 0;
        const tap = [...taps, q], all = [...take, m]; if (king || !jump(z, q, tap, all)) out.push({ taps: tap, take: all, next: end(z) });
      }
      return more;
    };
    b.forEach((x, p) => { if (who(x) === turn) jump(b, p, [p], []); });
    if (!out.length) b.forEach((x, p) => { if (who(x) === turn) for (const dr of rows(x)) for (const dc of [-1, 1]) { const q = at(p, dr, dc); if (q >= 0 && !b[q]) { const z = [...b]; z[q] = x < 3 && q >> 3 === home ? x + 2 : x; z[p] = 0; out.push({ taps: [p, q], take: [], next: end(z) }); } } });
    return out;
  },
  score({ b, turn }) { let s = 0; b.forEach((x, p) => { if (x) { const w = who(x), r = p >> 3, v = x > 2 ? 165 - Math.abs(3.5 - r) * 2 : 100 + (w === 1 ? 7 - r : r) * 3 + (r === (w === 1 ? 7 : 0) ? 8 : 0); s += w === turn ? v : -v; } }); return s; },
};

export const GAMES: Record<GameId, Game> = { morris, fanorona, checkers };
const WIN = 1e6;
/** The best move for the side whose turn it is, looking as far ahead as `ms` allows. `win`: how many moves until it is won. */
export function best(id: GameId, s: State, ms = 900): { move: Move; score: number; depth: number; win?: number } | null {
  // jumps are played out before a position is judged; in Fanorona nearly every move takes, so there only one more
  const g = GAMES[id], deep = id === 'checkers' ? -8 : id === 'fanorona' ? -1 : 0, stop = Date.now() + ms, seen = new Map<string, [depth: number, score: number, kind: number, taps: string]>(); let n = 0, late = false;
  const key = (x: State) => x.b.join('') + x.turn + x.hand.join('');
  const look = (x: State, depth: number, lo: number, hi: number, ply: number): number => {
    if ((++n & 255) === 0 && Date.now() > stop) late = true; if (late) return 0;
    const k = key(x), old = seen.get(k); if (old && old[0] >= depth && (old[2] === 0 || (old[2] > 0 ? old[1] >= hi : old[1] <= lo))) return old[1];
    const l = g.moves(x); if (!l.length) return ply - WIN;
    if (depth <= 0 && (depth <= deep || !l[0].take.length)) return g.score(x);
    sort(l, old?.[3]); let top = -Infinity, pick = ''; const from = lo;
    for (const m of l) { const v = -look(m.next, l.length === 1 && ply < 40 ? depth : depth - 1, -hi, -lo, ply + 1); if (late) return 0; if (v > top) { top = v; pick = m.taps.join(); } if (v > lo) lo = v; if (lo >= hi) break; }
    if (Math.abs(top) < WIN - 500) seen.set(k, [depth, top, top >= hi ? 1 : top <= from ? -1 : 0, pick]); return top;
  };
  const sort = (l: Move[], first?: string) => { l.sort((a, b) => b.take.length - a.take.length); const i = first ? l.findIndex(m => m.taps.join() === first) : -1; if (i > 0) l.unshift(...l.splice(i, 1)); };
  let list = g.moves(s); if (!list.length) return null; sort(list); let ans = { move: list[0], score: 0, depth: 0 };
  for (let d = 1; d < 40 && !late; d++) {
    let lo = -Infinity; const got: [Move, number][] = [];
    for (const m of list) { const v = -look(m.next, d - 1, -Infinity, -lo, 1); if (late) break; got.push([m, v]); if (v > lo) { lo = v; ans = { move: m, score: v, depth: d }; } }
    if (!late) list = got.sort((a, b) => b[1] - a[1]).map(x => x[0]); if (Math.abs(ans.score) > WIN - 500 || list.length === 1) break;
  }
  return { ...ans, win: ans.score > WIN - 500 ? Math.ceil((WIN - ans.score) / 2) : undefined };
}
