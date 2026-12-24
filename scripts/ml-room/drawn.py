# Draws the three flat pictures the room needs: the night outside, the map on the table and the window the moon shines through.
# Usage: python drawn.py <work folder>
import random, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
OUT = Path(sys.argv[1]); rnd = random.Random(5); np.random.seed(5)

# ---------- the night ----------
W, H = 1000, 1300
y = np.linspace(0, 1, H)[:, None, None]
sky = np.array([10, 18, 52]) * (1 - y) + np.array([64, 98, 172]) * y
im = Image.fromarray(np.broadcast_to(sky, (H, W, 3)).astype(np.uint8)); d = ImageDraw.Draw(im, 'RGBA')
for _ in range(150): x, v, a = rnd.random() * W, rnd.random() ** 1.6 * H * .7, rnd.randint(70, 230); r = rnd.choice([.8, 1, 1.6]); d.ellipse([x - r, v - r, x + r, v + r], fill=(220, 232, 255, a))
halo = Image.new('RGB', (W, H)); ImageDraw.Draw(halo).ellipse([330, 160, 790, 620], fill=(52, 72, 118)); halo = halo.filter(ImageFilter.GaussianBlur(70)); im = Image.fromarray(np.minimum(255, np.asarray(im).astype(int) + np.asarray(halo)).astype(np.uint8)); d = ImageDraw.Draw(im, 'RGBA')
d.ellipse([500, 330, 620, 450], fill=(236, 242, 255)); d.ellipse([522, 360, 548, 384], fill=(212, 221, 241)); d.ellipse([562, 398, 594, 424], fill=(216, 225, 244))
def ridge(base, amp, rough, c, snow=None):
    n = 257; h = np.zeros(n); step = n - 1; a = amp; h[0], h[-1] = rnd.uniform(-a, a) / 2, rnd.uniform(-a, a) / 2
    while step > 1:
        for i in range(0, n - 1, step): h[i + step // 2] = (h[i] + h[i + step]) / 2 + rnd.uniform(-a, a)
        step //= 2; a *= rough
    p = [(i * W / (n - 1), base - h[i]) for i in range(n)]; d.polygon([(0, H), *p, (W, H)], fill=c)
    if snow: d.line(p, fill=snow, width=5)
ridge(840, 150, .52, (52, 76, 136), (150, 176, 226)); ridge(980, 110, .5, (32, 48, 92), (92, 118, 172)); ridge(1130, 60, .55, (15, 23, 48))
for x, t in ((310, 330), (370, 420), (440, 280)): d.polygon([(x - 22, H), (x - 18, H - t), (x, H - t - 74), (x + 18, H - t), (x + 22, H)], fill=(12, 18, 38)); d.rectangle([x - 3, H - t + 26, x + 3, H - t + 42], fill=(120, 205, 255))
im.save(OUT / 'night.png')

# ---------- the map: ours, the same lanes as LaneMap in app/tabs/pages/mlGuide.tsx ----------
N = 1400; g = np.random.normal(0, 1, (N // 7, N // 7)); g = np.asarray(Image.fromarray(((g - g.min()) / np.ptp(g) * 255).astype(np.uint8)).resize((N, N), Image.BICUBIC).filter(ImageFilter.GaussianBlur(9))).astype(float) / 255
m = Image.fromarray((np.array([206, 176, 124]) * (.66 + .62 * g[..., None])).clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(m, 'RGBA'); s = N / 100; q = lambda *p: [(a * s, b * s) for a, b in p]
d.line(q((12, 12), (88, 88)), fill=(66, 110, 138, 150), width=int(10 * s)); d.line(q((12, 12), (88, 88)), fill=(66, 110, 138, 130), width=int(6 * s))
for w, c in ((7, (92, 62, 34, 210)), (4.6, (226, 202, 156, 255))): d.line(q((9, 91), (9, 9), (91, 9)), fill=c, width=int(w * s), joint='curve'); d.line(q((9, 91), (91, 91), (91, 9)), fill=c, width=int(w * s), joint='curve'); d.line(q((9, 91), (91, 9)), fill=c, width=int(w * s))
for _ in range(46):
    x, v = rnd.uniform(14, 86), rnd.uniform(14, 86)
    if min(abs(x - v), abs(x + v - 100)) < 11: continue
    for k in range(3): a, b = x + k * 1.5 - 1.5, v + (k % 2) * .8; d.polygon(q((a - 1.1, b + 1.1), (a, b - 1.7), (a + 1.1, b + 1.1)), fill=(84, 92, 52, 190))
for x, v, c in ((9, 91, (38, 86, 160)), (91, 9, (158, 44, 36))): d.ellipse([(x - 7) * s, (v - 7) * s, (x + 7) * s, (v + 7) * s], fill=(*c, 230), outline=(60, 40, 22), width=8)
d.rectangle([10, 10, N - 10, N - 10], outline=(88, 58, 30), width=16); d.rectangle([40, 40, N - 40, N - 40], outline=(88, 58, 30, 160), width=5); m.save(OUT / 'map.png')

# ---------- the moon's window: white lets light through ----------
o = Image.new('L', (900, 900)); d = ImageDraw.Draw(o)
for x in (150, 500):
    d.rectangle([x, 330, x + 250, 860], fill=255)
    big = Image.new('L', (900, 900)); e = ImageDraw.Draw(big); e.ellipse([x - 125, 80, x + 250, 580], fill=255); two = Image.new('L', (900, 900)); ImageDraw.Draw(two).ellipse([x, 80, x + 375, 580], fill=255)
    arch = Image.fromarray(np.minimum(np.asarray(big), np.asarray(two))); a = np.asarray(arch).copy(); a[331:] = 0; o = Image.fromarray(np.maximum(np.asarray(o), a)); d = ImageDraw.Draw(o)
    for k in (1, 2): d.rectangle([x + k * 83 - 6, 60, x + k * 83 + 6, 870], fill=0)
    for v in range(230, 860, 105): d.rectangle([x, v - 5, x + 250, v + 5], fill=0)
o.save(OUT / 'gobo.png')
