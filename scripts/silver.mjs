// Turns a painted icon (gta-icons.mjs, mgs-icons.mjs) into the silver of the Triple A menu set (aaa-icons.mjs): each part is
// cut down its middle, light on the left and one tone darker on the right, and no colour is left.
const A = '#f4ede7', B = '#cdc7c4', C = '#96969c', D = '#5f646e', E = '#3f434c', K = '#24272e';
const CUT = {
  iv: [A, B], wt: [A, B], ye: [A, B], cy: [A, B], gd: [B, C], or: [B, C], sk: [B, C], pk: [B, C], cb: [B, C], st: [B, C], gn: [C, D], bl: [C, D], rd: [C, D],
  pu: [C, D], br: [C, D], ol: [C, D], ds: [D, E], db: [D, E], dg: [D, E], dr: [D, E], db2: [D, E], do: [D, E], bk: [E, K],
};
const LEVELS = [[A, 215], [B, 175], [C, 120], [D, 78], [E, 48], [K, 0]];
const flat = hex => { const [r, g, b] = (hex.length === 4 ? [...hex.slice(1)].map(x => x + x) : hex.slice(1).match(/../g)).map(x => parseInt(x, 16)); return LEVELS.find(([, from]) => 0.3 * r + 0.59 * g + 0.11 * b >= from)[0]; };
export const silver = svg => {
  const [, defs, body] = /^(?:<defs>([\s\S]*?)<\/defs>)?([\s\S]*)$/.exec(svg);
  const keys = [...(defs ?? '').matchAll(/id="(\w+)"/g)].map(m => { if (!CUT[m[1]]) throw new Error('no silver for ' + m[1]); return m[1]; });
  return `<defs>${keys.map(k => `<linearGradient id="${k}"><stop offset=".5" stop-color="${CUT[k][0]}"/><stop offset=".5" stop-color="${CUT[k][1]}"/></linearGradient>`).join('')}</defs>`
    + body.replace(/<path d="[^"]*" fill="#fff" opacity="[^"]*"\/>/g, '').replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi, flat);
};
