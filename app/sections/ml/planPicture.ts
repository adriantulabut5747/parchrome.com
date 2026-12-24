// Draws steps of a plan on one picture, with everyone's orders under each map, and saves it (or opens the phone's share menu).
import { H, LANES } from './data';
import { laneArt } from './parts';
import { at, beast, clock, fallen, INKS, MARKS, PITS, TURRETS, walk, type Plan } from './plan';
import { away, towerPatch } from './things';
import { ART, band, BOX, inkPath, PC, see, WIDE } from './view';
import { pictures } from './Land';
import faces from './art/faces.webp';

const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('picture')); i.src = src; });
const SORA = 'Sora, sans-serif';

export async function savePicture(p: Plan, steps: number[], title: string) {
  const W = steps.length > 3 ? 1200 : 1600, u = W / 1600, field = W / PC.aspect, sky = 96 * u, mapH = field + sky, strip = 200 * u, H1 = mapH + strip; // small enough for a phone's canvas
  const [ground, bare, turtle, lordArt, heads, ...lanes] = await Promise.all([pictures.map, pictures.bare, pictures.turtle, pictures.lord, faces, ...LANES.map(l => laneArt(l.k))].map(load));
  await Promise.all([`700 20px ${SORA}`, `500 20px ${SORA}`, '800 20px Oxanium', "900 20px 'Orbitron Title'"].map(f => document.fonts.load(f)));
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Math.round(H1 * steps.length);
  const g = cv.getContext('2d')!; g.fillStyle = '#0a0a0b'; g.fillRect(0, 0, cv.width, cv.height);
  const say = (t: string, x: number, y: number, font: string, colour: string) => { g.font = font; g.fillStyle = colour; g.fillText(t, x, y); };
  const face = (i: number, x: number, y: number, r: number, ring: string) => {
    g.save(); g.beginPath(); g.arc(x, y, r + 5 * u, 0, 7); g.fillStyle = '#0a0c10'; g.fill(); g.beginPath(); g.arc(x, y, r + 3.500 * u, 0, 7); g.fillStyle = ring; g.fill();
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = i < 5 ? '#0e1626' : '#26100f'; g.fill(); g.clip();
    const h = p.hero[i], c = heads.naturalWidth / 12;
    if (h === null) g.drawImage(lanes[i % 5], x - r * 0.55, y - r * 0.55, r * 1.1, r * 1.1); else g.drawImage(heads, (h % 12) * c, Math.floor(h / 12) * c, c, c, x - r, y - r, r * 2, r * 2);
    g.restore();
  };
  const wrap = (t: string, x: number, y: number, w: number, line: number, most: number) => {
    const words = t.split(' '), out: string[] = []; let l = '';
    for (const s of words) { if (l && g.measureText(l + ' ' + s).width > w) { out.push(l); l = s; } else l = l ? l + ' ' + s : s; }
    out.push(l);
    out.slice(0, most).forEach((s, n) => g.fillText(n === most - 1 && out.length > most ? s + '…' : s, x, y + n * line));
  };
  steps.forEach((k, row) => {
    const s = p.steps[k], top = row * H1;
    g.save(); g.translate(0, top); g.beginPath(); g.rect(0, 0, W, mapH); g.clip(); g.translate(0, sky);
    const all = (i: HTMLImageElement) => g.drawImage(i, BOX.l * W, BOX.t * field, BOX.w * W, BOX.h * field); all(ground);
    for (const [x, y, a, b] of [...away(s.t).map(o => o.patch), ...[...fallen(p, k)].map(towerPatch)]) { const one = (BOX.w * W) / ART.w; g.save(); g.beginPath(); g.ellipse(BOX.l * W + x * one, BOX.t * field + y * one, a * 0.86 * one, b * 0.86 * one, 0, 0, 7); g.clip(); all(bare); g.restore(); }
    g.save(); g.scale(W / WIDE, W / WIDE); g.lineJoin = 'round';
    const paint = (d: string, fill: string, line: string, w: number, a = 1) => { const path = new Path2D(d); g.strokeStyle = line; g.lineWidth = w; g.stroke(path); g.globalAlpha = a; g.fillStyle = fill; g.fill(path); g.globalAlpha = 1; };
    for (const x of s.ink) if (x.k === 'zone') paint(inkPath(PC, x), INKS[x.c], INKS[x.c], 2.4, 0.2); else if (x.k !== 'mark' && x.k !== 'text') paint(inkPath(PC, x), INKS[x.c], 'rgba(6,7,10,.75)', 1.8);
    for (let i = 0; i < 10; i++) { const w = walk(p, k, i); if (w.length > 1) paint(band(PC, w, 0.35, 1.7), i < 5 ? '#45a6ff' : '#ff5550', 'rgba(4,10,20,.72)', 1.6); }
    g.restore();
    const b = beast(s.t), pet = b.name === 'Turtle' ? turtle : lordArt, q = see(PC, PITS[s.pit]), tall = (pet === turtle ? 0.058 : 0.068) * W * q.s, wide = (tall * pet.naturalWidth) / pet.naturalHeight;
    if (b.up) g.drawImage(pet, q.x * W - wide / 2, q.y * field - tall * 0.8, wide, tall);
    g.textAlign = 'center';
    for (const x of s.ink) if (x.k === 'mark' || x.k === 'text') { const q = see(PC, x.p[0]), t = x.k === 'text' ? x.s! : MARKS[x.m!]; g.font = `700 ${19 * u}px ${SORA}`; const w = g.measureText(t).width + 22 * u; g.fillStyle = '#0a0a0b'; g.beginPath(); g.roundRect(q.x * W - w / 2, q.y * field - 34 * u, w, 34 * u, 7 * u); g.fill(); g.fillStyle = x.k === 'text' ? INKS[x.c] : '#fff'; g.fillText(t, q.x * W, q.y * field - 11 * u); }
    Array.from({ length: 10 }, (_, i) => ({ i, q: see(PC, at(p, k, i)) })).filter(x => !p.out[x.i]).sort((a, b) => a.q.y - b.q.y).forEach(({ i, q }) => face(i, q.x * W, q.y * field - 20 * u * q.s, 27 * u * q.s, i < 5 ? '#45a6ff' : '#ff5550'));
    g.translate(0, -sky); g.textAlign = 'left'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 18 * u;
    say(title.toUpperCase(), 48 * u, 74 * u, `900 ${44 * u}px 'Orbitron Title', sans-serif`, '#f2f3f5'); say(`${clock(s.t)}  ${s.name}`, 48 * u, 116 * u, `700 ${27 * u}px ${SORA}`, '#e8dcd6'); g.shadowBlur = 0;
    g.restore();
    LANES.forEach((l, i) => {
      const x = (32 + i * 310) * u, y = top + mapH + 40 * u, h = p.hero[i]; face(i, x + 26 * u, y, 24 * u, '#45a6ff');
      say(h === null ? l.name : H[h].n, x + 64 * u, y + 7 * u, `700 ${21 * u}px ${SORA}`, '#fff');
      g.font = `500 ${19 * u}px ${SORA}`; g.fillStyle = '#c9ccd2'; wrap(s.say[i] || (p.out[i] ? 'Not on the map.' : !k ? 'Starts here.' : walk(p, k, i).length ? 'Follows the line.' : 'Stays where they are.'), x, y + 58 * u, 286 * u, 26 * u, 4);
    });
  });
  g.textAlign = 'right'; say('parchrome.com', W - 32 * u, 60 * u, `700 ${22 * u}px ${SORA}`, 'rgba(255,255,255,.75)');
  const blob = await new Promise<Blob>((ok, no) => cv.toBlob(b => (b ? ok(b) : no(Error('canvas'))), 'image/jpeg', 0.9));
  const file = new File([blob], `${title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase() || 'plan'}.jpg`, { type: 'image/jpeg' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) return navigator.share({ files: [file] });
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
