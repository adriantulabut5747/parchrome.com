// node --test tests/hk-save.test.mjs : reading Hollow Knight saves, no browser needed. The saves are made here, by Node's own AES.
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { decrypt, readSave } from '../app/sections/hk/save.ts';

const KEY = 'UKu52ePUBwetZ9wNX88o54dnfKRu0T1l';
const lock = t => { const c = crypto.createCipheriv('aes-256-ecb', KEY, null); return Buffer.concat([c.update(t, 'utf8'), c.final()]); };
const wrap = json => {
  const b64 = Buffer.from(lock(JSON.stringify(json)).toString('base64')), size = [];
  let n = b64.length; do { size.push((n & 127) | (n > 127 ? 128 : 0)); n >>= 7; } while (n);
  return new Uint8Array(Buffer.concat([Buffer.alloc(22, 1), Buffer.from(size), b64, Buffer.from([11])]));
};

test('decrypts what Node encrypts, at every length round a block', () => {
  for (let n = 0; n < 70; n++) { const t = 'é'.repeat(n % 3) + 'x'.repeat(n); assert.equal(Buffer.from(decrypt(new Uint8Array(lock(t)))).toString('utf8'), t); }
});
test('reads an encrypted PC save, short and long', () => {
  for (const fill of [0, 200, 40000]) {
    const s = readSave(wrap({ playerData: { geo: 7, pad: 'a'.repeat(fill) }, sceneData: { a: 1 } }));
    assert.equal(s.game, 'hk'); assert.equal(s.player.geo, 7); assert.equal(s.scene.a, 1);
  }
});
test('reads a plain JSON save, with or without a byte order mark', () => {
  const j = JSON.stringify({ playerData: { silkMax: 9 } });
  for (const t of [j, '\ufeff' + j]) assert.equal(readSave(new TextEncoder().encode(t)).game, 'ss');
});
test('anything else says so and never crashes some other way', () => {
  const good = wrap({ playerData: { geo: 1 } });
  for (const bad of [new Uint8Array(0), new Uint8Array(10), new Uint8Array(5000).fill(255), new TextEncoder().encode('{}'), new TextEncoder().encode('{"playerData":1}'), new TextEncoder().encode('null'), good.subarray(0, 60)])
    assert.throws(() => readSave(bad), { message: 'Not a save file' });
});
