// A fresh import-old lacks about 2,200 pictures and a few newer files that Adrian's own copy of public/ has (Mobile Legends
// skins, the menu icons of Tekken, Valorant and Mobile Legends, Town Hall 19, the Minecraft and Call of Duty icons).
// They are all in his last push of the test site, so this takes them from there. Run it after import-old and before a build
// that goes to gh-pages. Safe to run twice. Usage: node scripts/fill-public.mjs
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const FROM = 'a96c1b8d'; // gh-pages, Dec 24 2026, 18:18 UTC: the last one built on his PC
const NEWER = ['icons/minecraft.png', 'icons/codm.png', 'coc-equipment.json', 'coc-max-levels.json']; // better there than in the import
const git = (...a) => execFileSync('git', a, { maxBuffer: 1 << 28 });
const root = git('rev-parse', '--show-toplevel').toString().trim(), pub = path.join(root, 'public');
process.chdir(root);
try { git('cat-file', '-e', FROM); } catch { git('fetch', '-q', 'origin', 'gh-pages'); }

const all = git('ls-tree', '-r', '-z', '--name-only', FROM).toString().split('\0').filter(Boolean);
const want = all.filter(f => !/^assets\/|\.(html|data)$|^\./.test(f) && !existsSync(path.join(pub, f))).concat(NEWER.filter(f => all.includes(f)));
const tar = path.join(mkdtempSync(path.join(tmpdir(), 'fill-')), 'files.tar');
for (let i = 0; i < want.length; i += 400) {
  git('archive', '-o', tar, FROM, ...want.slice(i, i + 400));
  const r = spawnSync('tar', ['-xf', tar, '-C', pub]);
  if (r.status) throw new Error(String(r.stderr));
}
rmSync(path.dirname(tar), { recursive: true });
execFileSync('node', ['scripts/coc-th19.mjs'], { stdio: 'inherit' });
console.log(`${want.length - NEWER.length} missing files filled in, ${NEWER.length} newer ones taken.`);
