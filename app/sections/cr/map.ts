// The card map's sums: where a card stands, and room for the ones that would cover each other.
export interface Spot { u: number; w: number }
const LOW = 44, HIGH = 56; // win rates, bottom to top
/** The box is W by H pixels and a card s wide. Usage runs on a log scale: 6 to 12% is as wide as 12 to 24%. */
export function scale(list: Spot[], W: number, H: number, s: number) {
  const from = Math.log(Math.min(...list.map(c => c.u))), to = Math.log(Math.max(...list.map(c => c.u)) * 1.02);
  return { x: (u: number) => s * 0.7 + ((Math.log(u) - from) / (to - from || 1)) * (W - s * 1.4), y: (w: number) => ((HIGH - w) / (HIGH - LOW)) * H };
}
/** Every card at its own numbers, then those that overlap push each other apart, sideways or up and down, whichever is nearer. */
export function settle(list: Spot[], W: number, H: number, s: number) {
  const { x, y } = scale(list, W, H, s), h = s * 1.36, within = (v: number, half: number, all: number) => Math.max(half, Math.min(all - half, v));
  const q = list.map(c => ({ x: x(c.u), y: y(c.w) }));
  for (let k = 0; k < 160; k++) for (const a of q) for (const b of q) {
    if (a === b) { a.x = within(a.x, s / 2, W); a.y = within(a.y, h / 2, H); continue; }
    const dx = b.x - a.x, dy = b.y - a.y, ox = s + 2 - Math.abs(dx), oy = h - Math.abs(dy);
    if (ox <= 0 || oy <= 0) continue;
    if (ox < oy) { const v = (ox / 4) * (dx < 0 ? -1 : 1); a.x -= v; b.x += v; }
    else { const v = (oy / 4) * (dy < 0 ? -1 : 1); a.y -= v; b.y += v; }
  }
  return q.map(c => ({ x: within(c.x, s / 2, W), y: within(c.y, h / 2, H) })); // the last push may have moved one past the edge
}
