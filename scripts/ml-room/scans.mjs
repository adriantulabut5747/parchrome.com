// Fetches the stone, wood and cloth the war room is built from. Poly Haven, public domain (CC0). Usage: node scans.mjs <work folder>
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = join(process.argv[2], 'tex'), UA = { headers: { 'user-agent': 'ParchromeBuild/1.0' } };
mkdirSync(out, { recursive: true });
await Promise.all('medieval_blocks_03 large_floor_tiles_02 wood_table_worn dark_wooden_planks'.split(' ').map(async t => {
  const j = await (await fetch('https://api.polyhaven.com/files/' + t, UA)).json();
  await Promise.all(['Diffuse', 'nor_gl', 'Rough'].map(async k => {
    const f = join(out, `${t}_${k}.jpg`), u = j[k]?.['2k']?.jpg?.url; if (!u || existsSync(f)) return;
    const r = await fetch(u, UA); if (!r.ok) throw Error(r.status + ' ' + u); writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }));
}));
