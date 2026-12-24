# Turns the rendered parts into what the page loads. Usage: python pictures.py <work folder>
# shrine: the stone in the moonlight and the candles. light-0 to light-3: what the emblem's and the three talents' own light adds,
# as see-through white, so the page can give each its colour. The sum and the tone curve are the war room's (../ml-room/pictures.py).
import sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
sys.path.insert(0, str(Path(__file__).parent))
from layout import TALL, WIDE
OUT = Path(sys.argv[1]); ART = Path(__file__).parents[2] / 'app/sections/ml/art/shrine'; ART.mkdir(exist_ok=True)
WARM, W = np.array([1.0, .72, .42], np.float32), np.array([.3, .59, .11], np.float32)
load = lambda n: np.load(OUT / f'{n}.npy').astype(np.float32)
flat = load('flat'); half = cv2.resize(flat, (WIDE // 2, TALL // 2), interpolation=cv2.INTER_AREA)
tone = lambda c: np.clip(c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14), 0, 1) ** (1 / 2.2)
def full(n): # the light is rendered at half the size: spread it over the sharp colours
    l = load(n); return flat * cv2.resize(l / np.maximum(half, .02), (WIDE, TALL), interpolation=cv2.INTER_LINEAR)
small = lambda a, w: cv2.resize(a, (w, w * TALL // WIDE), interpolation=cv2.INTER_AREA)
base = tone(full('light-moon') * 1.15 + full('light-0') * WARM)
Image.fromarray((small(base, WIDE // 2) * 255 + .5).astype(np.uint8)).save(ART / 'shrine.webp', quality=82, method=4)
for i in range(4):
    a = small(tone((full(f'light-{i + 1}') @ W)[..., None] * [1, 1, 1] * (.8 if i else .9))[..., 0].astype(np.float32), WIDE // 4); a = np.clip((a - .03) / .97, 0, 1)
    p = np.full((*a.shape, 4), 255, np.uint8); p[..., 3] = (a * 255 + .5).astype(np.uint8); Image.fromarray(p).save(ART / f'light-{i}.webp', quality=60, alpha_quality=80, method=4)
for f in sorted(ART.glob('*')): print(f.name, f.stat().st_size // 1024, 'KB')
