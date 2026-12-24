# Turns the rendered parts into what the page loads. Usage: python pictures.py <work folder> [the folder of another scene's layout.py]
# flat: the plain colours. moon: the moonlight, divided by them. lamps: the light of each lamp the same way, grey, on one sheet of
# two by five. room: all of it added up with every lamp on, for the first moment and for browsers without WebGL.
# app/sections/ml/room.ts does the same sum: MOON_TOP, LAMP_TOP and the last lines here must match it.
import sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
sys.path.insert(0, sys.argv[2] if len(sys.argv) > 2 else str(Path(__file__).parent))
from layout import CROPS, FLAT, LAMPS, REACH, SET, SPOTS, TALL, TILE, WIDE
OUT = Path(sys.argv[1]); ART = Path(__file__).parents[2] / 'app/sections/ml/art' / SET; ART.mkdir(exist_ok=True)
MOON_TOP, LAMP_TOP, WARM = 4.0, 2.2, np.array([1.0, .72, .42], np.float32)
load = lambda n: np.load(OUT / f'{n}.npy').astype(np.float32)
flat = load('flat'); half = cv2.resize(flat, (WIDE // 2, TALL // 2), interpolation=cv2.INTER_AREA)
code = lambda v, top: (np.clip(v / top, 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8)
save = lambda a, n, q: Image.fromarray(a).save(ART / f'{n}.webp', quality=q, method=6)
moon = load('light-moon') / np.maximum(half, .02)
W = np.array([.3, .59, .11], np.float32); lamps = [(load(f'light-{i}') @ W) / np.maximum(half @ W, .02) for i in range(LAMPS)]
print('lights', [tuple(round(v) for v in p) for p in SPOTS], 'brightest', round(float(np.percentile(moon, 99.9)), 2), [round(float(np.percentile(l, 99.8)), 2) for l in lamps])
for k, (x, w) in CROPS.items():
    h = slice(x // 2, (x + w) // 2); f = flat[:, x:x + w]; tw, th = TILE[k]; fit = lambda a: cv2.resize(a, (tw, th), interpolation=cv2.INTER_AREA)
    save(code(f if FLAT == 1 else cv2.resize(f, None, fx=FLAT, fy=FLAT, interpolation=cv2.INTER_AREA), 1), f'flat-{k}', 76); save(code(moon[:, h], MOON_TOP), f'moon-{k}', 88)
    sheet = np.zeros((th * 5, tw * 2), np.uint8)
    for i, l in enumerate(lamps): r, c = i // 2 * th, i % 2 * tw; sheet[r:r + th, c:c + tw] = code(fit(l[:, h]), LAMP_TOP)
    save(sheet, f'lamps-{k}', 86)
    up = lambda a: cv2.resize(a, (w, TALL), interpolation=cv2.INTER_LINEAR)
    c = f * (np.minimum(up(moon[:, h]), MOON_TOP) + sum(np.minimum(up(l[:, h]), LAMP_TOP) for l in lamps)[..., None] * WARM)
    X, Y = np.meshgrid(np.arange(w) + x, np.arange(TALL)); beam = np.zeros((TALL, w), np.float32); bulb = beam.copy()
    for x0, y0 in SPOTS: dx, dy = X - x0, Y - y0; q = REACH * .2 + np.maximum(0, dy) * .5; beam += (dy >= 0) * np.exp(-dx * dx / (q * q) * 2.2 - dy / REACH) * REACH * .2 / q; bulb += np.exp(-(dx * dx + dy * dy) / 200)
    c = c + (beam * .055 + bulb * .35)[..., None] * WARM; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14)
    save(cv2.resize(code(c, 1), (w * 3 // 4, TALL * 3 // 4) if k == 'pc' else (w, TALL), interpolation=cv2.INTER_AREA), f'room-{k}', 80)
for f in sorted(ART.glob('*')): print(f.name, f.stat().st_size // 1024, 'KB')
