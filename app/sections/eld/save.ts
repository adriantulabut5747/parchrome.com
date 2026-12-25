// Reads an Elden Ring PC save (ER0000.sl2, or .co2 from Seamless Co-op) in the visitor's browser. Nothing leaves the device.
// Where each part of the file sits is worked out from @zebbedaja/er-save-parser 0.1.14, and ours also reads the bags and the chest:
//   MIT License. Copyright (c) 2026 Daniel Zsebedits. Permission is hereby granted, free of charge, to any person obtaining a copy of this
//   software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation
//   the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom
//   the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be
//   included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
//   IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT
//   SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
//   OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

export interface Character {
  slot: number; name: string; level: number; /** Hours played. */ hours: number; deaths: number; runes: number;
  /** Vigor, Mind, Endurance, Strength, Dexterity, Intelligence, Faith, Arcane. */ stats: number[]; /** Runes spent and found in all. */ earned: number;
  /** Is this bit of the game's own memory on? `bit` counts from the start of its flags. */ flag: (bit: number) => boolean;
  /** Everything in the bags and the chest, everything this character ever had, and the gestures: what kind of thing, and its number in the game. */ items: Set<string>;
}

const SLOTS = 10, SLOT = 0x280010, FLAGS = 0x1bf99f, PROFILES = 0x1901d04;
/** What a handle in the bags starts with: weapon, armor, talisman, goods, Ash of War. */
const KINDS: Record<number, string> = { 8: 'w', 9: 'p', 10: 't', 11: 'g', 12: 'a' };
/** The same letters in the game's list of all it ever gave you. */
const EVER: Record<number, string> = { 0: 'w', 1: 'p', 2: 't', 4: 'g', 8: 'a' };

export function readSave(buf: ArrayBuffer): Character[] {
  const d = new DataView(buf), u32 = (at: number) => d.getUint32(at, true), utf = new TextDecoder('utf-16le');
  const text = (at: number) => utf.decode(new Uint8Array(buf, at, 32)).split('\0')[0].trim();
  const magic = buf.byteLength > PROFILES ? u32(0) : 0;
  if (magic !== 0x34444e42 && magic !== 0x00324c53) throw new Error('not a save'); // "BND4" on PC, "SL2"
  const out: Character[] = [];
  for (let slot = 0; slot < SLOTS; slot++) {
    if (!d.getUint8(PROFILES + slot)) continue; // an empty place
    const card = PROFILES + SLOTS + slot * 0x24c;
    let at = 0x300 + slot * SLOT + 0x10;
    const version = u32(at);
    if (!version) continue;
    at += 4 + 4 + 24;
    // Every weapon, piece of armor and Ash of War that was ever picked up: which handle stands for which item.
    const real = new Map<number, number>();
    for (let i = 0, n = version <= 81 ? 0x13fe : 0x1400; i < n; i++) {
      const handle = u32(at), kind = handle >>> 28;
      if (handle) real.set(handle, u32(at + 4));
      at += 8 + (handle && kind !== 12 ? 8 + (kind === 8 ? 5 : 0) : 0);
    }
    const me = at, level = u32(me + 0x60);
    at = me + 0x94 + 34 + 10 + 0x18 + 0x21 + 2 + 0x15 + 6 * 18 + 0x34 + 13 * 16 + 88 + 28 + 88 + 88;
    const items = new Set<string>();
    const bag = (n: number) => {
      for (let i = 0; i < n; i++, at += 12) {
        const handle = u32(at), kind = KINDS[handle >>> 28];
        if (!kind || !u32(at + 4)) continue;
        const id = kind === 't' || kind === 'g' ? handle & 0xfffffff : (real.get(handle) ?? 0) & 0xfffffff;
        if (id) items.add(kind + id);
      }
    };
    at += 4; bag(2688); at += 4; bag(384); at += 8; // what you carry, then key items
    at += 116 + 140 + 24;
    at += 4 + u32(at) * 8;
    at += 156 + 12 + 303;
    at += 4; bag(0x780); at += 4; bag(0x80); at += 8; // the chest at a grace
    // The gestures: 64 numbers. An odd one is a gesture you have, and the even one below it is the same gesture, not learned yet.
    for (let i = 0; i < 64; i++, at += 4) { const n = u32(at); if (n % 2 && n < 1000) items.add('e' + n); }
    at += 4 + u32(at) * 4;
    at += 40 + 1 + 68 + 8 + 4;
    const menu = u32(at); at += 4 + (menu > 0x10000 ? 0x1000 : menu);
    at += 52;
    // Everything this character ever had, also what was sold or given away later.
    for (let i = 0, n = Math.min(u32(at), 7000); i < n; i++) { const id = u32(at + 8 + i * 16), kind = EVER[id >>> 28]; if (id && kind) items.add(kind + (id & 0xfffffff)); }
    at += 0x1b588 + 4;
    const taught = u32(at); at += 4 + (taught > 0x10000 ? 0x400 : taught);
    at += 3;
    const deaths = u32(at), flags = new Uint8Array(buf, at + 4 + 4 + 1 + 4 + 4 + 1 + 4 + 4, FLAGS);
    out.push({
      slot: slot + 1, name: text(me + 0x94) || text(card), level, hours: u32(card + 38) / 3600, deaths, runes: u32(me + 0x64), earned: u32(me + 0x68),
      stats: Array.from({ length: 8 }, (_, i) => u32(me + 0x34 + i * 4)),
      flag: bit => (flags[bit >> 3] >> (7 - (bit & 7)) & 1) === 1, items,
    });
  }
  return out;
}
