// Draws a tier list as one picture and saves it, or opens the phone's share menu.
import { COLOURS, SIZES, type List } from './maker';

/** Where somebody's face is: the picture, its left and top, and its size. */
export type Faces = (i: number) => [img: HTMLImageElement, x: number, y: number, size: number];
export const loadImage = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('picture')); i.src = src; });
const W = 1200, PAD = 28, LABEL = 158, HEAD = 104, FOOT = 26;

export async function savePicture(l: List, names: string[], faces: () => Promise<Faces>) {
  const at = await faces(), font = (px: number, w = 700, f = 'Sora') => `${w} ${px}px ${f}, 'Segoe UI', sans-serif`;
  await Promise.all(['700 20px Sora', '600 20px Sora', "900 20px 'Orbitron Title'"].map(f => document.fonts.load(f)));
  const face = SIZES[l.size][1] * 1.5, cell = Math.max(face, l.names ? 92 : 0) + 14, tall = face + (l.names ? 34 : 0) + 14;
  const across = Math.floor((W - 2 * PAD - LABEL - 20) / cell), high = l.rows.map(r => Math.max(1, Math.ceil(r.h.length / across)) * tall + 14);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = HEAD + high.reduce((a, b) => a + b, 0) + FOOT;
  const g = cv.getContext('2d')!, box = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  g.fillStyle = '#0a0a0b'; g.fillRect(0, 0, W, cv.height); g.textBaseline = 'middle';
  g.fillStyle = '#f2f3f5'; g.font = font(40, 900, "'Orbitron Title'"); g.fillText((l.title.trim() || 'My tier list').toUpperCase(), PAD, HEAD / 2 + 4, W - 2 * PAD - 220);
  g.textAlign = 'right'; g.fillStyle = 'rgba(255,255,255,.7)'; g.font = font(20); g.fillText('parchrome.com', W - PAD, HEAD / 2 + 6); g.textAlign = 'center';
  let y = HEAD; const line = 'rgba(255,255,255,.1)';
  g.beginPath(); g.roundRect(PAD, y, W - 2 * PAD, cv.height - HEAD - FOOT, 10); g.fillStyle = '#17181c'; g.fill(); g.strokeStyle = line; g.stroke(); g.clip(); // one sheet, as the board on the page
  l.rows.forEach((r, k) => {
    box(PAD, y, LABEL, high[k], COLOURS[r.c][1] + '17'); box(PAD + LABEL, y, 1, high[k], line); if (k) box(PAD, y, W - 2 * PAD, 1, line);
    const words = r.name.split(' '), px = Math.min(46, 200 / Math.max(...words.map(w => w.length), 1)); g.fillStyle = COLOURS[r.c][1]; g.font = r.name.length < 3 ? font(px, 900, "'Orbitron Title'") : font(Math.min(28, px));
    words.forEach((w, n) => g.fillText(w, PAD + LABEL / 2, y + high[k] / 2 + (n - (words.length - 1) / 2) * 32, LABEL - 16));
    r.h.forEach((i, n) => {
      const x = PAD + LABEL + 14 + (n % across) * cell + cell / 2, top = y + 12 + Math.floor(n / across) * tall, [img, sx, sy, c] = at(i);
      g.save(); g.beginPath(); g.arc(x, top + face / 2, face / 2, 0, 7); g.clip(); g.drawImage(img, sx, sy, c, c, x - face / 2, top, face, face); g.restore();
      if (l.names) { g.fillStyle = '#e6e7ea'; g.font = font(names[i].length > 12 ? 13 : 16, 600); g.fillText(names[i], x, top + face + 17, cell - 6); }
    });
    y += high[k];
  });
  const blob = await new Promise<Blob>((ok, no) => cv.toBlob(b => (b ? ok(b) : no(Error('canvas'))), 'image/jpeg', 0.92));
  const file = new File([blob], `${l.title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase() || 'tier-list'}.jpg`, { type: 'image/jpeg' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) return navigator.share({ files: [file] });
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
