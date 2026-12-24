// Reads a Hollow Knight or Silksong save in the browser. The file never leaves the visitor's device.
// PC saves are JSON, encrypted (AES-256, block by block), written as base64 and wrapped in a small .NET header.
// A save that is already plain JSON (Switch) is read as it is.
export type Json = Record<string, unknown>;
export interface Save { game: 'hk' | 'ss'; player: Json; scene: Json }

const KEY = new TextEncoder().encode('UKu52ePUBwetZ9wNX88o54dnfKRu0T1l');
const HEAD = 22; // the .NET header, then the text's length in 7-bit steps, the text, and one closing byte

// AES tables, worked out once.
const SBOX = new Uint8Array(256), INV = new Uint8Array(256);
const twice = (a: number) => ((a << 1) ^ (a & 128 ? 0x11b : 0)) & 255;
const mul = (a: number, b: number) => { let r = 0; for (; b; b >>= 1, a = twice(a)) if (b & 1) r ^= a; return r; };
for (let i = 0, p = 1, q = 1; i < 255; i++) {
  const s = q ^ (q << 1 | q >> 7) ^ (q << 2 | q >> 6) ^ (q << 3 | q >> 5) ^ (q << 4 | q >> 4);
  SBOX[p] = (s ^ 0x63) & 255;
  p = p ^ twice(p); // times 3
  q = mul(q, 0xf6); // divided by 3
}
SBOX[0] = 0x63;
SBOX.forEach((v, i) => { INV[v] = i; });
const M = [14, 11, 13, 9].map(k => Uint8Array.from({ length: 256 }, (_, i) => mul(i, k)));

function roundKeys(key: Uint8Array): Uint8Array {
  const w = new Uint8Array(240); w.set(key);
  for (let i = 32, r = 1; i < 240; i += 4) {
    let t = [w[i - 4], w[i - 3], w[i - 2], w[i - 1]];
    if (i % 32 === 0) { t = [SBOX[t[1]] ^ r, SBOX[t[2]], SBOX[t[3]], SBOX[t[0]]]; r = twice(r); }
    else if (i % 32 === 16) t = t.map(b => SBOX[b]);
    for (let k = 0; k < 4; k++) w[i + k] = w[i - 32 + k] ^ t[k];
  }
  return w;
}

export function decrypt(data: Uint8Array): Uint8Array {
  if (!data.length || data.length % 16) throw new Error('Not a save file');
  const w = roundKeys(KEY), out = new Uint8Array(data.length), s = new Uint8Array(16), t = new Uint8Array(16);
  for (let at = 0; at < data.length; at += 16) {
    for (let i = 0; i < 16; i++) s[i] = data[at + i] ^ w[224 + i];
    for (let r = 13; r >= 0; r--) {
      for (let i = 0; i < 16; i++) t[(i + 4 * (i % 4)) % 16] = INV[s[i]];
      for (let i = 0; i < 16; i++) t[i] ^= w[r * 16 + i];
      if (r) for (let c = 0; c < 16; c += 4) for (let i = 0; i < 4; i++) s[c + i] = M[0][t[c + i]] ^ M[1][t[c + (i + 1) % 4]] ^ M[2][t[c + (i + 2) % 4]] ^ M[3][t[c + (i + 3) % 4]];
      else s.set(t);
    }
    out.set(s, at);
  }
  const pad = out[out.length - 1];
  if (!pad || pad > 16 || out.subarray(-pad).some(b => b !== pad)) throw new Error('Not a save file');
  return out.subarray(0, -pad);
}

function text(file: Uint8Array): string {
  const utf = new TextDecoder();
  const start = file[0] === 0xef && file[1] === 0xbb && file[2] === 0xbf ? 3 : 0;
  if (file[start] === 0x7b) return utf.decode(file.subarray(start)); // "{": plain JSON
  let at = HEAD, size = 0, shift = 0, b = 0;
  do { if (at >= file.length || shift > 28) throw new Error('Not a save file'); b = file[at++]; size |= (b & 127) << shift; shift += 7; } while (b & 128);
  if (size < 1 || at + size > file.length) throw new Error('Not a save file');
  let raw: string;
  try { raw = atob(utf.decode(file.subarray(at, at + size))); } catch { throw new Error('Not a save file'); }
  return utf.decode(decrypt(Uint8Array.from(raw, c => c.charCodeAt(0))));
}

/** Throws with a plain message when the file isn't a save. */
export function readSave(file: Uint8Array): Save {
  let j: Json;
  try { j = JSON.parse(text(file)) as Json; } catch { throw new Error('Not a save file'); }
  const player = j?.playerData as Json | undefined;
  if (!player || typeof player !== 'object') throw new Error('Not a save file');
  // Silksong is told apart by the crests and silk only Hornet has.
  const game = 'ToolEquips' in player || 'CurrentCrestID' in player || 'silkMax' in player ? 'ss' : 'hk';
  return { game, player, scene: (j.sceneData as Json) ?? {} };
}
